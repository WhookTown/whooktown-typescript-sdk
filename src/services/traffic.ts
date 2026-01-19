import type { HttpClient } from '../http.js';
import type { Speed } from '../types/enums.js';
import type { TrafficState, TrafficCommand } from '../types/traffic.js';

/**
 * TrafficService provides traffic control functionality
 */
export class TrafficService {
  constructor(private readonly http: HttpClient) {}

  /**
   * Send a traffic command
   */
  async sendCommand(command: TrafficCommand): Promise<void> {
    await this.http.post<void>('/ui/traffic/command', command);
  }

  /**
   * Set the traffic state for a layout
   */
  async setTraffic(
    layoutId: string,
    density: number,
    speed: Speed | string,
    enabled: boolean
  ): Promise<void> {
    await this.sendCommand({
      layout_id: layoutId,
      density,
      speed,
      enabled,
    });
  }

  /**
   * Set only the traffic density
   */
  async setDensity(layoutId: string, density: number): Promise<void> {
    await this.sendCommand({
      layout_id: layoutId,
      density,
    });
  }

  /**
   * Set only the traffic speed
   */
  async setSpeed(layoutId: string, speed: Speed | string): Promise<void> {
    await this.sendCommand({
      layout_id: layoutId,
      speed,
    });
  }

  /**
   * Enable traffic for a layout
   */
  async enable(layoutId: string): Promise<void> {
    await this.sendCommand({
      layout_id: layoutId,
      enabled: true,
    });
  }

  /**
   * Disable traffic for a layout
   */
  async disable(layoutId: string): Promise<void> {
    await this.sendCommand({
      layout_id: layoutId,
      enabled: false,
    });
  }

  /**
   * Get traffic states for all layouts
   */
  async getStates(): Promise<TrafficState[]> {
    return this.http.get<TrafficState[]>('/ui/traffic');
  }
}
