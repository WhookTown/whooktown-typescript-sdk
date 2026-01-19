import { ErrorCode, WhooktownError, QuotaExceededError } from './errors.js';
import type { ResolvedConfig } from './config.js';

/**
 * HTTP method type
 */
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

/**
 * HTTP client for making API requests
 */
export class HttpClient {
  private baseUrl: string;
  private token: string = '';
  private adminToken: string = '';
  private timeout: number;
  private maxRetries: number;
  private retryWait: number;
  private debug: boolean;

  constructor(baseUrl: string, config: ResolvedConfig) {
    this.baseUrl = baseUrl.replace(/\/$/, '');
    this.timeout = config.timeout;
    this.maxRetries = config.maxRetries;
    this.retryWait = config.retryWait;
    this.debug = config.debug;
  }

  /**
   * Set the Bearer token for authentication
   */
  setToken(token: string): void {
    this.token = token;
  }

  /**
   * Set the admin token (X-Admin-Token header)
   */
  setAdminToken(token: string): void {
    this.adminToken = token;
  }

  /**
   * Perform a GET request
   */
  async get<T>(path: string): Promise<T> {
    return this.request<T>('GET', path);
  }

  /**
   * Perform a POST request
   */
  async post<T>(path: string, body?: unknown): Promise<T> {
    return this.request<T>('POST', path, body);
  }

  /**
   * Perform a PUT request
   */
  async put<T>(path: string, body?: unknown): Promise<T> {
    return this.request<T>('PUT', path, body);
  }

  /**
   * Perform a PATCH request
   */
  async patch<T>(path: string, body?: unknown): Promise<T> {
    return this.request<T>('PATCH', path, body);
  }

  /**
   * Perform a DELETE request
   */
  async delete(path: string): Promise<void> {
    await this.request<void>('DELETE', path);
  }

  /**
   * Execute HTTP request with retry logic
   */
  private async request<T>(
    method: HttpMethod,
    path: string,
    body?: unknown
  ): Promise<T> {
    let lastError: Error | undefined;

    for (let attempt = 0; attempt <= this.maxRetries; attempt++) {
      if (attempt > 0) {
        await this.sleep(this.retryWait * attempt);
      }

      try {
        return await this.executeRequest<T>(method, path, body);
      } catch (error) {
        // Don't retry on client errors (4xx)
        if (error instanceof WhooktownError && error.statusCode) {
          if (error.statusCode >= 400 && error.statusCode < 500) {
            throw error;
          }
        }
        lastError = error instanceof Error ? error : new Error(String(error));
      }
    }

    throw lastError ?? new WhooktownError(ErrorCode.NetworkError, 'Request failed');
  }

  /**
   * Execute a single HTTP request
   */
  private async executeRequest<T>(
    method: HttpMethod,
    path: string,
    body?: unknown
  ): Promise<T> {
    const url = `${this.baseUrl}${path}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    if (this.adminToken) {
      headers['X-Admin-Token'] = this.adminToken;
    }

    if (this.debug) {
      console.log(`[Whooktown SDK] ${method} ${url}`);
    }

    try {
      const response = await fetch(url, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      const responseText = await response.text();

      if (!response.ok) {
        throw this.parseHttpError(response.status, responseText);
      }

      if (!responseText) {
        return undefined as T;
      }

      return JSON.parse(responseText) as T;
    } catch (error) {
      clearTimeout(timeoutId);

      if (error instanceof WhooktownError) {
        throw error;
      }

      if (error instanceof Error && error.name === 'AbortError') {
        throw new WhooktownError(ErrorCode.Timeout, 'Request timed out');
      }

      throw new WhooktownError(
        ErrorCode.NetworkError,
        'Network request failed',
        { cause: error instanceof Error ? error : undefined }
      );
    }
  }

  /**
   * Parse HTTP error response into SDK error
   */
  private parseHttpError(statusCode: number, body: string): WhooktownError {
    let message = '';
    let details: Record<string, unknown> | undefined;
    let errorCode: string | undefined;

    try {
      const parsed = JSON.parse(body);
      message = parsed.message ?? parsed.error ?? '';
      details = parsed.details;
      errorCode = parsed.code;
    } catch {
      message = body || `HTTP ${statusCode}`;
    }

    // Check for quota exceeded error
    if (
      errorCode === 'QUOTA_EXCEEDED' ||
      errorCode === 'ASSET_QUOTA_EXCEEDED' ||
      errorCode === 'LAYOUT_QUOTA_EXCEEDED'
    ) {
      return new QuotaExceededError(message, {
        statusCode,
        plan: String(details?.plan ?? ''),
        current: Number(details?.current ?? 0),
        limit: Number(details?.limit ?? 0),
        quotaType: (details?.type as 'assets' | 'layouts') ?? 'assets',
      });
    }

    const code = this.statusToErrorCode(statusCode);
    return new WhooktownError(code, message || this.defaultMessage(code), {
      statusCode,
      details,
    });
  }

  private statusToErrorCode(status: number): ErrorCode {
    switch (status) {
      case 401:
        return ErrorCode.Unauthorized;
      case 402:
        return ErrorCode.QuotaExceeded;
      case 403:
        return ErrorCode.Forbidden;
      case 404:
        return ErrorCode.NotFound;
      case 400:
        return ErrorCode.BadRequest;
      default:
        return ErrorCode.InternalServer;
    }
  }

  private defaultMessage(code: ErrorCode): string {
    const messages: Record<ErrorCode, string> = {
      [ErrorCode.Unauthorized]: 'Unauthorized',
      [ErrorCode.Forbidden]: 'Forbidden',
      [ErrorCode.NotFound]: 'Not found',
      [ErrorCode.BadRequest]: 'Bad request',
      [ErrorCode.QuotaExceeded]: 'Quota exceeded',
      [ErrorCode.InternalServer]: 'Internal server error',
      [ErrorCode.NetworkError]: 'Network error',
      [ErrorCode.ValidationError]: 'Validation error',
      [ErrorCode.Timeout]: 'Request timeout',
    };
    return messages[code];
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
