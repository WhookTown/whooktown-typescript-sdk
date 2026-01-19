import type { HttpClient } from '../http.js';
import type { Account, Token } from '../types/auth.js';
import type { LayoutDB } from '../types/layout.js';
import type { Subscription, Plan } from '../types/subscription.js';

/**
 * Stats represents dashboard statistics
 */
export interface Stats {
  total_accounts: number;
  active_accounts: number;
  locked_accounts: number;
  total_tokens: number;
  total_layouts: number;
}

/**
 * SubscriptionStats represents subscription statistics
 */
export interface SubscriptionStats {
  total_subscriptions: number;
  by_plan: Record<string, number>;
  by_status: Record<string, number>;
  mrr: number;
}

/**
 * AssetTypeConfig represents an asset type configuration
 */
export interface AssetTypeConfig {
  type_name: string;
  enabled: boolean;
  description?: string;
}

/**
 * CreateAccountRequest represents a request to create an account
 */
export interface CreateAccountRequest {
  email: string;
  name?: string;
  type: string;
}

/**
 * UpdateAccountRequest represents a request to update an account
 */
export interface UpdateAccountRequest {
  email?: string;
  validated?: boolean;
}

/**
 * CreateAccountTokenRequest represents a request to create a token for an account
 */
export interface CreateAccountTokenRequest {
  type: string;
  name?: string;
  expiration?: string;
}

/**
 * BackofficeService provides admin functionality via the backoffice API
 */
export class BackofficeService {
  constructor(private readonly http: HttpClient) {}

  // === Health & Stats ===

  /**
   * Check the backoffice API health
   */
  async health(): Promise<void> {
    await this.http.get<void>('/api/health');
  }

  /**
   * Get dashboard statistics
   */
  async getStats(): Promise<Stats> {
    return this.http.get<Stats>('/api/stats');
  }

  // === Account Management ===

  /**
   * List all accounts
   */
  async listAccounts(): Promise<Account[]> {
    return this.http.get<Account[]>('/api/accounts');
  }

  /**
   * Get an account by ID
   */
  async getAccount(accountId: string): Promise<Account> {
    return this.http.get<Account>(`/api/accounts/${accountId}`);
  }

  /**
   * Create a new account
   */
  async createAccount(request: CreateAccountRequest): Promise<Account> {
    return this.http.post<Account>('/api/accounts', request);
  }

  /**
   * Update an account
   */
  async updateAccount(
    accountId: string,
    request: UpdateAccountRequest
  ): Promise<Account> {
    return this.http.put<Account>(`/api/accounts/${accountId}`, request);
  }

  /**
   * Delete an account
   */
  async deleteAccount(accountId: string): Promise<void> {
    await this.http.delete(`/api/accounts/${accountId}`);
  }

  /**
   * Lock an account with an optional reason
   */
  async lockAccount(accountId: string, reason?: string): Promise<void> {
    const body = reason ? { reason } : {};
    await this.http.put<void>(`/api/accounts/${accountId}/lock`, body);
  }

  /**
   * Unlock an account
   */
  async unlockAccount(accountId: string): Promise<void> {
    await this.http.put<void>(`/api/accounts/${accountId}/unlock`, null);
  }

  // === Token Management ===

  /**
   * List all tokens for an account
   */
  async listAccountTokens(accountId: string): Promise<Token[]> {
    return this.http.get<Token[]>(`/api/accounts/${accountId}/tokens`);
  }

  /**
   * Create a new token for an account
   */
  async createAccountToken(
    accountId: string,
    request: CreateAccountTokenRequest
  ): Promise<Token> {
    return this.http.post<Token>(`/api/accounts/${accountId}/tokens`, request);
  }

  /**
   * Revoke a token
   */
  async deleteToken(token: string): Promise<void> {
    await this.http.delete(`/api/tokens/${token}`);
  }

  // === Layout Management ===

  /**
   * List all layouts for an account
   */
  async listAccountLayouts(accountId: string): Promise<LayoutDB[]> {
    return this.http.get<LayoutDB[]>(`/api/accounts/${accountId}/layouts`);
  }

  /**
   * Delete a layout for an account
   */
  async deleteAccountLayout(
    accountId: string,
    layoutId: string
  ): Promise<void> {
    await this.http.delete(`/api/accounts/${accountId}/layouts/${layoutId}`);
  }

  // === Subscription Management ===

  /**
   * Get subscription statistics
   */
  async getSubscriptionStats(): Promise<SubscriptionStats> {
    return this.http.get<SubscriptionStats>('/api/subscriptions/stats');
  }

  /**
   * List all subscriptions
   */
  async listSubscriptions(): Promise<Subscription[]> {
    return this.http.get<Subscription[]>('/api/subscriptions');
  }

  /**
   * List all available subscription plans
   */
  async listPlans(): Promise<Plan[]> {
    return this.http.get<Plan[]>('/api/subscriptions/plans');
  }

  /**
   * Get the subscription for an account
   */
  async getAccountSubscription(accountId: string): Promise<Subscription> {
    return this.http.get<Subscription>(`/api/accounts/${accountId}/subscription`);
  }

  /**
   * Update the subscription for an account
   */
  async updateAccountSubscription(
    accountId: string,
    planId: string
  ): Promise<Subscription> {
    return this.http.put<Subscription>(
      `/api/accounts/${accountId}/subscription`,
      { plan_id: planId }
    );
  }

  // === Asset Types ===

  /**
   * List all asset type configurations
   */
  async listAssetTypes(): Promise<AssetTypeConfig[]> {
    return this.http.get<AssetTypeConfig[]>('/api/asset-types');
  }

  /**
   * Update an asset type configuration
   */
  async updateAssetType(
    typeName: string,
    enabled: boolean
  ): Promise<AssetTypeConfig> {
    return this.http.put<AssetTypeConfig>(`/api/asset-types/${typeName}`, {
      enabled,
    });
  }
}
