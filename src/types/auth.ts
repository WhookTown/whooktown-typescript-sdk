import type { TokenType } from './enums.js';

/**
 * Account represents a user account
 */
export interface Account {
  id?: string;
  email?: string;
  validated?: boolean;
  locked?: boolean;
  locked_at?: string;
  lock_reason?: string;
  created_at?: string;
}

/**
 * Token represents an authentication token
 */
export interface Token {
  app_token?: string;
  validation_link?: string;
  name?: string;
  type?: string;
  roles?: Record<string, string>;
  account_id?: string;
  account?: Account;
  created_at?: string;
  updated_at?: string;
  expired_at?: string;
}

/**
 * SignupRequest represents a signup request
 */
export interface SignupRequest {
  email: string;
  type: TokenType | string;
  name?: string;
  app_id?: string;
}

/**
 * LoginRequest represents a login request
 */
export interface LoginRequest {
  email: string;
  type: TokenType | string;
  name?: string;
  app_id?: string;
}

/**
 * CreateTokenRequest represents a request to create a new token
 */
export interface CreateTokenRequest {
  name?: string;
  type: TokenType | string;
}

/**
 * ValidationStatus represents the validation state of a token
 */
export interface ValidationStatus {
  validated: boolean;
  expired: boolean;
}

/**
 * LoginWithTokenRequest represents a login request using an existing app token
 */
export interface LoginWithTokenRequest {
  token: string;
  app_id?: string;
}

/**
 * ExchangeCreateRequest represents a request to create an exchange code
 */
export interface ExchangeCreateRequest {
  token: string;
}

/**
 * ExchangeCreateResponse represents the response from creating an exchange code
 */
export interface ExchangeCreateResponse {
  code: string;
}

/**
 * ExchangeRedeemRequest represents a request to redeem an exchange code
 */
export interface ExchangeRedeemRequest {
  code: string;
  app_id?: string;
}
