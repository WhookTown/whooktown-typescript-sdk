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
 * QuotaInfo represents account quota information (from ui-endpoint)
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

/**
 * SubscriptionWithPlan combines subscription with plan details
 */
export interface SubscriptionWithPlan extends Subscription {
  plan?: Plan;
}

/**
 * QuotaUsage represents usage vs limits for a resource
 */
export interface QuotaUsage {
  used: number;
  max: number;
}

/**
 * SubscriptionUsage represents resource usage from the subscription service
 */
export interface SubscriptionUsage {
  plan: string;
  status: string;
  layouts: QuotaUsage;
  assets: QuotaUsage;
}

/**
 * CheckoutResponse represents the Stripe checkout session URL
 */
export interface CheckoutResponse {
  checkout_url: string;
}

/**
 * PortalResponse represents the Stripe billing portal URL
 */
export interface PortalResponse {
  portal_url: string;
}
