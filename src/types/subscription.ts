/**
 * Subscription represents an account subscription
 */
export interface Subscription {
  id: string;
  account_id: string;
  plan_id: string;
  status: string;
  stripe_subscription_id?: string;
  stripe_customer_id?: string;
  current_period_start?: string;
  current_period_end?: string;
  cancel_at_period_end: boolean;
  created_at: string;
  updated_at: string;
}

/**
 * Plan represents a subscription plan
 */
export interface Plan {
  id: string;
  name: string;
  max_assets: number;
  max_layouts: number;
  stripe_price_id?: string;
}

/**
 * QuotaInfo represents account quota information
 */
export interface QuotaInfo {
  plan: string;
  status: string;
  layouts: {
    used: number;
    max: number;
    archived: number;
  };
  assets_per_layout: {
    max: number;
  };
}
