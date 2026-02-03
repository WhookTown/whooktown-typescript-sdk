import type { Speed } from './enums.js';

/**
 * TrafficState represents traffic control state
 */
export interface TrafficState {
  layout_id: string;
  density: number;
  speed: Speed | string;
  enabled: boolean;
  labels_visible: boolean;
}

/**
 * TrafficCommand represents a traffic control command
 */
export interface TrafficCommand {
  layout_id: string;
  density?: number;
  speed?: Speed | string;
  enabled?: boolean;
}

/**
 * CameraState represents a camera state from GET /camera
 */
export interface CameraState {
  /** Layout UUID */
  layout_id: string;
  /** Camera mode: orbit, fps, flyover */
  mode: string;
  /** Flyover speed multiplier */
  flyover_speed: number;
}
