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
