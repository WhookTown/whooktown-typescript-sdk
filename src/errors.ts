/**
 * Error codes for SDK errors
 */
export const ErrorCode = {
  Unauthorized: 'unauthorized',
  Forbidden: 'forbidden',
  NotFound: 'not_found',
  BadRequest: 'bad_request',
  QuotaExceeded: 'quota_exceeded',
  InternalServer: 'internal_server',
  NetworkError: 'network_error',
  ValidationError: 'validation_error',
  Timeout: 'timeout',
} as const;

export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode];

/**
 * Base SDK error class
 */
export class WhooktownError extends Error {
  readonly code: ErrorCode;
  readonly statusCode?: number;
  readonly details?: Record<string, unknown>;
  override readonly cause?: Error;

  constructor(
    code: ErrorCode,
    message: string,
    options?: {
      statusCode?: number;
      details?: Record<string, unknown>;
      cause?: Error;
    }
  ) {
    super(message);
    this.name = 'WhooktownError';
    this.code = code;
    this.statusCode = options?.statusCode;
    this.details = options?.details;
    this.cause = options?.cause;
  }
}

/**
 * Quota exceeded error with additional quota information
 */
export class QuotaExceededError extends WhooktownError {
  readonly plan: string;
  readonly current: number;
  readonly limit: number;
  readonly quotaType: 'assets' | 'layouts';

  constructor(
    message: string,
    options: {
      statusCode?: number;
      plan: string;
      current: number;
      limit: number;
      quotaType: 'assets' | 'layouts';
    }
  ) {
    super(ErrorCode.QuotaExceeded, message, { statusCode: options.statusCode });
    this.name = 'QuotaExceededError';
    this.plan = options.plan;
    this.current = options.current;
    this.limit = options.limit;
    this.quotaType = options.quotaType;
  }
}

/**
 * Type guard to check if an error is a WhooktownError
 */
export function isWhooktownError(error: unknown): error is WhooktownError {
  return error instanceof WhooktownError;
}

/**
 * Type guard to check if an error is a QuotaExceededError
 */
export function isQuotaExceededError(error: unknown): error is QuotaExceededError {
  return error instanceof QuotaExceededError;
}

/**
 * Check if an error is an authorization error (401)
 */
export function isUnauthorized(error: unknown): boolean {
  return isWhooktownError(error) && error.code === ErrorCode.Unauthorized;
}

/**
 * Check if an error is a forbidden error (403)
 */
export function isForbidden(error: unknown): boolean {
  return isWhooktownError(error) && error.code === ErrorCode.Forbidden;
}

/**
 * Check if an error is a not found error (404)
 */
export function isNotFound(error: unknown): boolean {
  return isWhooktownError(error) && error.code === ErrorCode.NotFound;
}

/**
 * Check if an error is a bad request error (400)
 */
export function isBadRequest(error: unknown): boolean {
  return isWhooktownError(error) && error.code === ErrorCode.BadRequest;
}

/**
 * Check if an error is a network error
 */
export function isNetworkError(error: unknown): boolean {
  return isWhooktownError(error) && error.code === ErrorCode.NetworkError;
}

/**
 * Check if an error is a timeout error
 */
export function isTimeout(error: unknown): boolean {
  return isWhooktownError(error) && error.code === ErrorCode.Timeout;
}
