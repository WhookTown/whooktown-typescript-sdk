/**
 * Environment type for the SDK
 */
export const Environment = {
  Production: 'PROD',
  Development: 'DEV',
} as const;

export type Environment = (typeof Environment)[keyof typeof Environment];

/** Production URLs */
const PROD_URLS = {
  auth: 'https://auth.whook.town',
  sensor: 'https://sensors.whook.town',
  ui: 'https://api.whook.town',
  workflow: 'https://api.whook.town',
  backoffice: 'https://admin.whook.town',
  sse: 'https://ws.whook.town',
  subscription: 'https://subscription.whook.town',
  audioStream: 'https://stream.whook.town',
} as const;

/** Development URLs */
const DEV_URLS = {
  auth: 'https://auth.dev.whook.town',
  sensor: 'https://sensors.dev.whook.town',
  ui: 'https://api.dev.whook.town',
  workflow: 'https://api.dev.whook.town',
  backoffice: 'https://admin.dev.whook.town',
  sse: 'https://ws.dev.whook.town',
  subscription: 'https://subscription.dev.whook.town',
  audioStream: 'https://stream.dev.whook.town',
} as const;

/**
 * SDK configuration options
 */
export interface WhooktownConfig {
  /** Bearer token for user authentication */
  token?: string;
  /** Admin secret for backoffice API (X-Admin-Token header) */
  adminSecret?: string;
  /** Environment (PROD or DEV) */
  environment?: Environment;
  /** Request timeout in milliseconds (default: 30000) */
  timeout?: number;
  /** Maximum retry attempts for failed requests (default: 3) */
  maxRetries?: number;
  /** Wait time between retries in milliseconds (default: 1000) */
  retryWait?: number;
  /** Enable debug logging (default: false) */
  debug?: boolean;
  /** Custom base URLs (overrides environment URLs) */
  urls?: Partial<{
    auth: string;
    sensor: string;
    ui: string;
    workflow: string;
    backoffice: string;
    sse: string;
    subscription: string;
    audioStream: string;
  }>;
}

/**
 * Internal resolved configuration
 */
export interface ResolvedConfig {
  token: string;
  adminSecret: string;
  environment: Environment;
  timeout: number;
  maxRetries: number;
  retryWait: number;
  debug: boolean;
  urls: {
    auth: string;
    sensor: string;
    ui: string;
    workflow: string;
    backoffice: string;
    sse: string;
    subscription: string;
    audioStream: string;
  };
}

/**
 * Get environment from WHOOKTOWN_ENV variable
 */
function getEnvironmentFromEnv(): Environment {
  if (typeof process !== 'undefined' && process.env?.WHOOKTOWN_ENV === 'DEV') {
    return Environment.Development;
  }
  return Environment.Production;
}

/**
 * Resolve configuration with defaults
 */
export function resolveConfig(config: WhooktownConfig = {}): ResolvedConfig {
  const env = config.environment ?? getEnvironmentFromEnv();
  const baseUrls = env === Environment.Development ? DEV_URLS : PROD_URLS;

  return {
    token: config.token ?? '',
    adminSecret: config.adminSecret ?? '',
    environment: env,
    timeout: config.timeout ?? 30000,
    maxRetries: config.maxRetries ?? 3,
    retryWait: config.retryWait ?? 1000,
    debug: config.debug ?? false,
    urls: {
      auth: config.urls?.auth ?? baseUrls.auth,
      sensor: config.urls?.sensor ?? baseUrls.sensor,
      ui: config.urls?.ui ?? baseUrls.ui,
      workflow: config.urls?.workflow ?? baseUrls.workflow,
      backoffice: config.urls?.backoffice ?? baseUrls.backoffice,
      sse: config.urls?.sse ?? baseUrls.sse,
      subscription: config.urls?.subscription ?? baseUrls.subscription,
      audioStream: config.urls?.audioStream ?? baseUrls.audioStream,
    },
  };
}
