import { HttpClient } from './http.js';
import {
  resolveConfig,
  type WhooktownConfig,
  type ResolvedConfig,
} from './config.js';
import { AuthService } from './services/auth.js';
import { SensorsService } from './services/sensors.js';
import { UIService } from './services/ui.js';
import { CameraService } from './services/camera.js';
import { TrafficService } from './services/traffic.js';
import { PopupService } from './services/popup.js';
import { GroupsService } from './services/groups.js';
import { WorkflowService } from './services/workflow.js';
import { BackofficeService } from './services/backoffice.js';
import { SubscriptionService } from './services/subscription.js';

/**
 * WhooktownClient is the main SDK client for interacting with Whooktown services
 *
 * @example
 * ```typescript
 * import { WhooktownClient } from '@whooktown/sdk';
 *
 * const client = new WhooktownClient({ token: 'your-token' });
 *
 * // Send sensor data
 * await client.sensors.send({ id: 'sensor-uuid', status: 'online' });
 *
 * // Control traffic
 * await client.traffic.setTraffic('layout-uuid', 50, 'normal', true);
 * ```
 */
export class WhooktownClient {
  private readonly config: ResolvedConfig;
  private readonly httpClients: {
    auth: HttpClient;
    sensor: HttpClient;
    ui: HttpClient;
    workflow: HttpClient;
    backoffice: HttpClient;
    subscription: HttpClient;
  };

  /** Authentication service */
  readonly auth: AuthService;
  /** Sensor data service */
  readonly sensors: SensorsService;
  /** UI/Layout management service */
  readonly ui: UIService;
  /** Camera control service */
  readonly camera: CameraService;
  /** Traffic control service */
  readonly traffic: TrafficService;
  /** Popup/labels control service */
  readonly popup: PopupService;
  /** Asset groups management service */
  readonly groups: GroupsService;
  /** Workflow management service */
  readonly workflow: WorkflowService;
  /** Backoffice admin service */
  readonly backoffice: BackofficeService;
  /** Subscription management service */
  readonly subscription: SubscriptionService;

  /**
   * Create a new WhooktownClient
   *
   * @param options - Configuration options
   */
  constructor(options: WhooktownConfig = {}) {
    this.config = resolveConfig(options);

    // Create HTTP clients for each service
    this.httpClients = {
      auth: new HttpClient(this.config.urls.auth, this.config),
      sensor: new HttpClient(this.config.urls.sensor, this.config),
      ui: new HttpClient(this.config.urls.ui, this.config),
      workflow: new HttpClient(this.config.urls.workflow, this.config),
      backoffice: new HttpClient(this.config.urls.backoffice, this.config),
      subscription: new HttpClient(this.config.urls.subscription, this.config),
    };

    // Set authentication tokens
    if (this.config.token) {
      this.httpClients.auth.setToken(this.config.token);
      this.httpClients.sensor.setToken(this.config.token);
      this.httpClients.ui.setToken(this.config.token);
      this.httpClients.workflow.setToken(this.config.token);
      this.httpClients.subscription.setToken(this.config.token);
    }

    if (this.config.adminSecret) {
      this.httpClients.backoffice.setAdminToken(this.config.adminSecret);
    }

    // Initialize service clients
    this.auth = new AuthService(this.httpClients.auth);
    this.sensors = new SensorsService(this.httpClients.sensor);
    this.ui = new UIService(this.httpClients.ui);
    this.camera = new CameraService(this.httpClients.ui);
    this.traffic = new TrafficService(this.httpClients.ui);
    this.popup = new PopupService(this.httpClients.ui);
    this.groups = new GroupsService(this.httpClients.ui);
    this.workflow = new WorkflowService(this.httpClients.workflow);
    this.backoffice = new BackofficeService(this.httpClients.backoffice);
    this.subscription = new SubscriptionService(this.httpClients.subscription);
  }

  /**
   * Update the authentication token for all service clients
   */
  setToken(token: string): void {
    this.httpClients.auth.setToken(token);
    this.httpClients.sensor.setToken(token);
    this.httpClients.ui.setToken(token);
    this.httpClients.workflow.setToken(token);
    this.httpClients.subscription.setToken(token);
  }

  /**
   * Update the admin secret for the backoffice client
   */
  setAdminSecret(secret: string): void {
    this.httpClients.backoffice.setAdminToken(secret);
  }

  /**
   * Get the current configuration
   */
  getConfig(): ResolvedConfig {
    return { ...this.config };
  }
}
