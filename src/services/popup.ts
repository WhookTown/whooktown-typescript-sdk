import type { HttpClient } from '../http.js';

/**
 * PopupCommand represents a popup control command
 */
export interface PopupCommand {
  layout_id: string;
  command: 'labels' | 'detail' | 'close' | 'close_all';
  building_ids?: string[];
  enabled?: boolean;
}

/**
 * PopupService provides popup/labels control functionality
 */
export class PopupService {
  constructor(private readonly http: HttpClient) {}

  /**
   * Send a popup command
   */
  async sendCommand(command: PopupCommand): Promise<void> {
    await this.http.post<void>('/ui/popup/command', command);
  }

  /**
   * Show labels for all buildings
   */
  async showLabels(layoutId: string): Promise<void> {
    await this.sendCommand({
      command: 'labels',
      layout_id: layoutId,
      enabled: true,
    });
  }

  /**
   * Hide labels for all buildings
   */
  async hideLabels(layoutId: string): Promise<void> {
    await this.sendCommand({
      command: 'labels',
      layout_id: layoutId,
      enabled: false,
    });
  }

  /**
   * Toggle labels visibility
   */
  async toggleLabels(layoutId: string, enabled: boolean): Promise<void> {
    await this.sendCommand({
      command: 'labels',
      layout_id: layoutId,
      enabled,
    });
  }

  /**
   * Show detail popup for specific buildings
   */
  async showDetail(layoutId: string, buildingIds: string[]): Promise<void> {
    await this.sendCommand({
      command: 'detail',
      layout_id: layoutId,
      building_ids: buildingIds,
    });
  }

  /**
   * Close detail popup for specific buildings
   */
  async closeDetail(layoutId: string, buildingIds: string[]): Promise<void> {
    await this.sendCommand({
      command: 'close',
      layout_id: layoutId,
      building_ids: buildingIds,
    });
  }

  /**
   * Close all detail popups
   */
  async closeAllDetails(layoutId: string): Promise<void> {
    await this.sendCommand({
      command: 'close_all',
      layout_id: layoutId,
    });
  }
}
