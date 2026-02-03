import type { Status, Activity } from './enums.js';

/**
 * Band represents a monitor tube band
 */
export interface Band {
  name: string;
  value: number;
}

/**
 * SensorData represents sensor payload for a building
 */
export interface SensorData {
  /** Building/sensor UUID */
  id: string;
  /** Operational status */
  status?: Status | string;
  /** Activity level */
  activity?: Activity | string;

  // Bank building fields
  /** Bank quantity: none, low, medium, full */
  quantity?: string;
  /** Bank displayed amount */
  amount?: number;

  // DisplayA/Tower text fields
  text1?: string;
  text2?: string;
  text3?: string;
  towerText?: string;
  towerBText?: string;
  ringCount?: number;

  // Arcade fields
  dancerEnabled?: boolean;
  musicEnabled?: boolean;
  signText?: string;

  // Supervisor field
  faceRotationEnabled?: boolean;

  // DataCenter fields
  cpuUsage?: number;
  ramUsage?: number;
  networkTraffic?: number;
  activeConnections?: number;
  temperature?: number;
  alertLevel?: 'normal' | 'warning' | 'critical';

  // MonitorTube fields
  bandCount?: number;
  bands?: Band[];

  /** Extra fields for custom data */
  [key: string]: unknown;
}

/**
 * SensorState represents a sensor's latest state from GET /sensors
 */
export interface SensorState {
  /** Sensor UUID */
  id: string;
  /** Timestamp when data was received */
  received_at: string;
  /** The sensor data payload */
  data: Record<string, unknown>;
}
