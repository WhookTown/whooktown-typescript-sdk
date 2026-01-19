import type { Vector3 } from './layout.js';

/**
 * CameraPreset represents a saved camera position
 */
export interface CameraPreset {
  id: string;
  account_id: string;
  layout_id: string;
  name: string;
  position_x: number;
  position_y: number;
  position_z: number;
  rotation_x: number;
  rotation_y: number;
  rotation_z: number;
  fov: number;
  mode: string;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

/**
 * CameraPathCheckpoint represents a waypoint on the camera path
 */
export interface CameraPathCheckpoint {
  id: string;
  path_id: string;
  grid_x: number;
  grid_y: number;
  order_index: number;
  orientation: string;
  altitude: number;
  tilt: number;
  zoom: number;
  transition_duration: number;
  hold_duration: number;
  created_at: string;
}

/**
 * CameraPath represents a camera path with checkpoints
 */
export interface CameraPath {
  id: string;
  account_id: string;
  layout_id: string;
  name: string;
  description?: string;
  loop: boolean;
  checkpoints: CameraPathCheckpoint[];
  created_at: string;
  updated_at: string;
}

/**
 * CameraCommand represents a camera control command
 */
export interface CameraCommand {
  command: 'position' | 'preset' | 'mode' | 'sequence' | 'path';
  layout_id: string;
  position?: Vector3;
  rotation?: Vector3;
  fov?: number;
  animate?: boolean;
  duration?: number;
  preset_id?: string;
  mode?: string;
  flyover_speed?: number;
  action?: 'play' | 'pause' | 'stop';
  path_id?: string;
  sequence_id?: string;
}

/**
 * CreatePresetRequest represents a request to create a camera preset
 */
export interface CreatePresetRequest {
  layout_id: string;
  name: string;
  position_x: number;
  position_y: number;
  position_z: number;
  rotation_x: number;
  rotation_y: number;
  rotation_z: number;
  fov?: number;
  mode?: string;
}

/**
 * UpdatePresetRequest represents a request to update a camera preset
 */
export interface UpdatePresetRequest {
  name?: string;
  position_x?: number;
  position_y?: number;
  position_z?: number;
  rotation_x?: number;
  rotation_y?: number;
  rotation_z?: number;
  fov?: number;
  mode?: string;
}

/**
 * CreatePathRequest represents a request to create a camera path
 */
export interface CreatePathRequest {
  layout_id: string;
  name: string;
  description?: string;
  loop?: boolean;
}

/**
 * UpdatePathRequest represents a request to update a camera path
 */
export interface UpdatePathRequest {
  name?: string;
  description?: string;
  loop?: boolean;
}

/**
 * AddCheckpointRequest represents a request to add a checkpoint to a path
 */
export interface AddCheckpointRequest {
  grid_x: number;
  grid_y: number;
  orientation?: string;
  altitude?: number;
  tilt?: number;
  zoom?: number;
  transition_duration?: number;
  hold_duration?: number;
}
