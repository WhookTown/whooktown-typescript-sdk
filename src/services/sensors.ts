import type { HttpClient } from '../http.js';
import type { SensorData, SensorState } from '../types/sensor.js';
import type { TrafficState, CameraState } from '../types/traffic.js';
import type { CameraMode, Speed } from '../types/enums.js';

/**
 * SensorsService provides access to the sensor endpoint
 */
export class SensorsService {
  constructor(private readonly http: HttpClient) {}

  /**
   * Send sensor data to whooktown
   */
  async send(data: SensorData): Promise<void> {
    await this.http.post<void>('/sensors', data);
  }

  /**
   * Send raw sensor data (as a plain object) to whooktown
   */
  async sendRaw(data: Record<string, unknown>): Promise<void> {
    await this.http.post<void>('/sensors', data);
  }

  /**
   * Send multiple sensor data points
   */
  async sendMultiple(data: SensorData[]): Promise<void> {
    for (const d of data) {
      await this.send(d);
    }
  }

  /**
   * Check the sensor endpoint health
   */
  async health(): Promise<void> {
    await this.http.get<void>('/sensors/_health');
  }

  /**
   * Get the latest sensor states for all buildings
   */
  async getSensors(): Promise<SensorState[]> {
    return this.http.get<SensorState[]>('/sensors');
  }

  /**
   * Set the camera mode for a layout via sensor endpoint
   */
  async setCameraMode(
    layoutId: string,
    mode: CameraMode | string,
    flyoverSpeed?: number
  ): Promise<void> {
    const body: Record<string, unknown> = {
      layout_id: layoutId,
      mode,
    };
    if (flyoverSpeed !== undefined && flyoverSpeed > 0) {
      body.flyover_speed = flyoverSpeed;
    }
    await this.http.post<void>('/camera', body);
  }

  /**
   * Get camera states for all layouts
   */
  async getCameraStates(): Promise<CameraState[]> {
    return this.http.get<CameraState[]>('/camera');
  }

  /**
   * Set the traffic state for a layout via sensor endpoint
   */
  async setTrafficState(
    layoutId: string,
    density: number,
    speed: Speed | string,
    enabled: boolean
  ): Promise<void> {
    await this.http.post<void>('/traffic', {
      layout_id: layoutId,
      density,
      speed,
      enabled,
    });
  }

  /**
   * Get traffic states for all layouts
   */
  async getTrafficStates(): Promise<TrafficState[]> {
    return this.http.get<TrafficState[]>('/traffic');
  }
}
