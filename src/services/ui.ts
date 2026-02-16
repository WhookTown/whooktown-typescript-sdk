import type { HttpClient } from '../http.js';
import type { Layout, LayoutDB, ConnectedScene } from '../types/layout.js';
import type { QuotaInfo } from '../types/subscription.js';

/**
 * SceneStateRequest represents a request to update scene state
 */
export interface SceneStateRequest {
  layout_id: string;
  flyover_enabled?: boolean;
  flyover_speed?: number;
  active_path_id?: string;
}

/**
 * UIService provides access to the UI endpoint for layout management
 */
export class UIService {
  constructor(private readonly http: HttpClient) {}

  /**
   * Create or update a layout
   */
  async createLayout(layout: Layout): Promise<LayoutDB> {
    return this.http.post<LayoutDB>('/ui/layout', layout);
  }

  /**
   * Update a layout (alias for createLayout - upsert operation)
   */
  async updateLayout(layout: Layout): Promise<LayoutDB> {
    return this.createLayout(layout);
  }

  /**
   * Delete a layout by ID
   */
  async deleteLayout(layoutId: string): Promise<void> {
    await this.http.delete(`/ui/layout/${layoutId}`);
  }

  /**
   * Get the current quota usage for the account
   */
  async getQuota(): Promise<QuotaInfo> {
    return this.http.get<QuotaInfo>('/ui/quota');
  }

  /**
   * Get active layouts for the account
   */
  async getLayouts(): Promise<LayoutDB[]> {
    return this.http.get<LayoutDB[]>('/ui/layouts');
  }

  /**
   * Get archived layouts
   */
  async getArchivedLayouts(): Promise<LayoutDB[]> {
    return this.http.get<LayoutDB[]>('/ui/layout/archived');
  }

  /**
   * Restore an archived layout
   */
  async restoreLayout(layoutId: string): Promise<void> {
    await this.http.post<void>(`/ui/layout/${layoutId}/restore`, null);
  }

  /**
   * List connected threejs-scene instances
   */
  async listScenes(): Promise<ConnectedScene[]> {
    return this.http.get<ConnectedScene[]>('/ui/scenes');
  }

  /**
   * Update the state of a connected scene
   */
  async updateSceneState(
    sceneId: string,
    request: SceneStateRequest
  ): Promise<void> {
    await this.http.post<void>(`/ui/scene/${sceneId}/state`, request);
  }

  /**
   * Trigger a visual identification effect (fireworks) on a specific scene
   */
  async identifyScene(sceneId: string): Promise<void> {
    await this.http.post<void>(`/ui/scene/${sceneId}/identify`, null);
  }

  /**
   * Health check for the UI endpoint
   */
  async health(): Promise<{ status: string }> {
    return this.http.get<{ status: string }>('/ui/_health');
  }
}
