import type { HttpClient } from '../http.js';
import type { Vector3 } from '../types/layout.js';
import type { CameraMode } from '../types/enums.js';
import type {
  CameraCommand,
  CameraPreset,
  CameraPath,
  CreatePresetRequest,
  UpdatePresetRequest,
  CreatePathRequest,
  UpdatePathRequest,
  AddCheckpointRequest,
} from '../types/camera.js';

/**
 * CameraService provides camera control functionality
 */
export class CameraService {
  constructor(private readonly http: HttpClient) {}

  /**
   * Send a camera command
   */
  async sendCommand(command: CameraCommand): Promise<void> {
    await this.http.post<void>('/ui/camera/command', command);
  }

  /**
   * Set the camera position
   */
  async setPosition(
    layoutId: string,
    position: Vector3,
    rotation: Vector3,
    fov: number,
    animate = false,
    duration = 0
  ): Promise<void> {
    await this.sendCommand({
      command: 'position',
      layout_id: layoutId,
      position,
      rotation,
      fov,
      animate,
      duration,
    });
  }

  /**
   * Set the camera mode
   */
  async setMode(
    layoutId: string,
    mode: CameraMode | string,
    flyoverSpeed?: number
  ): Promise<void> {
    await this.sendCommand({
      command: 'mode',
      layout_id: layoutId,
      mode,
      flyover_speed: flyoverSpeed,
    });
  }

  /**
   * Move camera to a preset position
   */
  async goToPreset(
    layoutId: string,
    presetId: string,
    animate = false,
    duration = 0
  ): Promise<void> {
    await this.sendCommand({
      command: 'preset',
      layout_id: layoutId,
      preset_id: presetId,
      animate,
      duration,
    });
  }

  /**
   * Start playing a camera path
   */
  async playPath(layoutId: string, pathId: string): Promise<void> {
    await this.sendCommand({
      command: 'path',
      layout_id: layoutId,
      path_id: pathId,
      action: 'play',
    });
  }

  /**
   * Pause the current camera path
   */
  async pausePath(layoutId: string): Promise<void> {
    await this.sendCommand({
      command: 'path',
      layout_id: layoutId,
      action: 'pause',
    });
  }

  /**
   * Stop the current camera path
   */
  async stopPath(layoutId: string): Promise<void> {
    await this.sendCommand({
      command: 'path',
      layout_id: layoutId,
      action: 'stop',
    });
  }

  // === Presets ===

  /**
   * List camera presets for a layout
   */
  async listPresets(layoutId: string): Promise<CameraPreset[]> {
    return this.http.get<CameraPreset[]>(`/ui/presets/${layoutId}`);
  }

  /**
   * Create a new camera preset
   */
  async createPreset(request: CreatePresetRequest): Promise<CameraPreset> {
    return this.http.post<CameraPreset>('/ui/presets', request);
  }

  /**
   * Update a camera preset
   */
  async updatePreset(
    presetId: string,
    request: UpdatePresetRequest
  ): Promise<CameraPreset> {
    return this.http.put<CameraPreset>(`/ui/presets/${presetId}`, request);
  }

  /**
   * Delete a camera preset
   */
  async deletePreset(presetId: string): Promise<void> {
    await this.http.delete(`/ui/presets/${presetId}`);
  }

  /**
   * Set a preset as the default for its layout
   */
  async setDefaultPreset(presetId: string): Promise<void> {
    await this.http.post<void>(`/ui/presets/${presetId}/default`, null);
  }

  // === Paths ===

  /**
   * List camera paths for a layout
   */
  async listPaths(layoutId: string): Promise<CameraPath[]> {
    return this.http.get<CameraPath[]>(`/ui/paths/${layoutId}`);
  }

  /**
   * Get a single camera path
   */
  async getPath(layoutId: string, pathId: string): Promise<CameraPath> {
    return this.http.get<CameraPath>(`/ui/paths/${layoutId}/${pathId}`);
  }

  /**
   * Create a new camera path
   */
  async createPath(request: CreatePathRequest): Promise<CameraPath> {
    return this.http.post<CameraPath>('/ui/paths', request);
  }

  /**
   * Update a camera path
   */
  async updatePath(
    pathId: string,
    request: UpdatePathRequest
  ): Promise<CameraPath> {
    return this.http.put<CameraPath>(`/ui/paths/${pathId}`, request);
  }

  /**
   * Delete a camera path
   */
  async deletePath(pathId: string): Promise<void> {
    await this.http.delete(`/ui/paths/${pathId}`);
  }

  /**
   * Add a checkpoint to a camera path
   */
  async addCheckpoint(
    pathId: string,
    request: AddCheckpointRequest
  ): Promise<CameraPath> {
    return this.http.post<CameraPath>(
      `/ui/paths/${pathId}/checkpoints`,
      request
    );
  }

  /**
   * Update a checkpoint on a camera path
   */
  async updateCheckpoint(
    pathId: string,
    checkpointId: string,
    request: AddCheckpointRequest
  ): Promise<CameraPath> {
    return this.http.put<CameraPath>(
      `/ui/paths/${pathId}/checkpoints/${checkpointId}`,
      request
    );
  }

  /**
   * Delete a checkpoint from a camera path
   */
  async deleteCheckpoint(pathId: string, checkpointId: string): Promise<void> {
    await this.http.delete(`/ui/paths/${pathId}/checkpoints/${checkpointId}`);
  }

  /**
   * Reorder checkpoints on a camera path
   */
  async reorderCheckpoints(
    pathId: string,
    checkpointIds: string[]
  ): Promise<CameraPath> {
    return this.http.put<CameraPath>(`/ui/paths/${pathId}/checkpoints/reorder`, {
      checkpoint_ids: checkpointIds,
    });
  }
}
