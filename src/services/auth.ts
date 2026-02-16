import type { HttpClient } from '../http.js';
import type {
  Token,
  SignupRequest,
  LoginRequest,
  CreateTokenRequest,
  ValidationStatus,
  LoginWithTokenRequest,
  ExchangeCreateRequest,
  ExchangeCreateResponse,
  ExchangeRedeemRequest,
} from '../types/auth.js';

/**
 * AuthService provides access to the authentication service
 */
export class AuthService {
  constructor(private readonly http: HttpClient) {}

  /**
   * Create a new account
   */
  async signup(request: SignupRequest): Promise<Token> {
    const response = await this.http.post<{ app_token: string }>(
      '/auth/signup',
      request
    );
    return { app_token: response.app_token };
  }

  /**
   * Login to an existing account
   */
  async login(request: LoginRequest): Promise<Token> {
    const response = await this.http.post<{ app_token: string }>(
      '/auth/login',
      request
    );
    return { app_token: response.app_token };
  }

  /**
   * Logout and optionally revoke the current token
   */
  async logout(appId?: string): Promise<void> {
    const body = appId ? { app_id: appId } : {};
    await this.http.post<void>('/auth/logout', body);
  }

  /**
   * Get available role types
   */
  async getRoles(): Promise<Record<string, Record<string, string>>> {
    return this.http.get<Record<string, Record<string, string>>>('/auth/roles');
  }

  /**
   * Validate a token and return its details
   */
  async checkToken(token: string): Promise<Token> {
    return this.http.get<Token>(`/auth/check/${token}`);
  }

  /**
   * List all tokens for the authenticated account
   */
  async listTokens(): Promise<Token[]> {
    return this.http.get<Token[]>('/account/token');
  }

  /**
   * Create a new token for the authenticated account
   */
  async createToken(request: CreateTokenRequest): Promise<Token> {
    return this.http.post<Token>('/account/token', request);
  }

  /**
   * Revoke a token
   */
  async revokeToken(token: string): Promise<void> {
    await this.http.delete(`/account/token/${token}`);
  }

  /**
   * Delete the authenticated user's account
   */
  async deleteAccount(): Promise<void> {
    await this.http.delete('/account/delete');
  }

  /**
   * Check validation status of a token (polling endpoint)
   */
  async checkValidationStatus(token: string): Promise<ValidationStatus> {
    return this.http.get<ValidationStatus>(`/auth/check/validation/${token}`);
  }

  /**
   * Login with an existing validated app token (sets session cookies)
   */
  async loginWithToken(request: LoginWithTokenRequest): Promise<Token> {
    return this.http.post<Token>('/auth/login/token', request);
  }

  /**
   * Create an exchange code for a token (used for cross-app authentication)
   */
  async exchangeCreate(request: ExchangeCreateRequest): Promise<ExchangeCreateResponse> {
    return this.http.post<ExchangeCreateResponse>('/auth/exchange/create', request);
  }

  /**
   * Redeem an exchange code to get a token
   */
  async exchangeRedeem(request: ExchangeRedeemRequest): Promise<Token> {
    return this.http.post<Token>('/auth/exchange/redeem', request);
  }
}
