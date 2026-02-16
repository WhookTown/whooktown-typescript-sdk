import type { HttpClient } from '../http.js';
import type {
  Plan,
  SubscriptionWithPlan,
  SubscriptionUsage,
  CheckoutResponse,
  PortalResponse,
} from '../types/subscription.js';

/**
 * SubscriptionService provides access to the subscription service
 */
export class SubscriptionService {
  constructor(private readonly http: HttpClient) {}

  /**
   * List available subscription plans
   */
  async listPlans(): Promise<Plan[]> {
    return this.http.get<Plan[]>('/subscription/plans');
  }

  /**
   * Get the current account subscription
   */
  async getSubscription(): Promise<SubscriptionWithPlan> {
    return this.http.get<SubscriptionWithPlan>('/subscription');
  }

  /**
   * Get resource usage and quota for the current account
   */
  async getUsage(): Promise<SubscriptionUsage> {
    return this.http.get<SubscriptionUsage>('/subscription/usage');
  }

  /**
   * Create a Stripe checkout session for upgrading to a plan
   */
  async createCheckout(planId: string): Promise<CheckoutResponse> {
    return this.http.post<CheckoutResponse>('/subscription/checkout', {
      plan_id: planId,
    });
  }

  /**
   * Create a Stripe billing portal session for managing subscription
   */
  async createPortal(): Promise<PortalResponse> {
    return this.http.post<PortalResponse>('/subscription/portal', {});
  }

  /**
   * Health check for the subscription service
   */
  async health(): Promise<{ status: string }> {
    return this.http.get<{ status: string }>('/subscription/_health');
  }
}
