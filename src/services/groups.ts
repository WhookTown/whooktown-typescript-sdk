import type { HttpClient } from '../http.js';
import type { AssetGroup } from '../types/layout.js';

/**
 * CreateGroupRequest represents a request to create an asset group
 */
export interface CreateGroupRequest {
  layout_id: string;
  name: string;
}

/**
 * UpdateGroupRequest represents a request to update an asset group
 */
export interface UpdateGroupRequest {
  name?: string;
}

/**
 * GroupsService provides asset group management functionality
 */
export class GroupsService {
  constructor(private readonly http: HttpClient) {}

  /**
   * List asset groups for a layout
   */
  async listGroups(layoutId: string): Promise<AssetGroup[]> {
    return this.http.get<AssetGroup[]>(`/ui/groups/${layoutId}`);
  }

  /**
   * Create a new asset group
   */
  async createGroup(request: CreateGroupRequest): Promise<AssetGroup> {
    return this.http.post<AssetGroup>('/ui/groups', request);
  }

  /**
   * Update an asset group
   */
  async updateGroup(
    groupId: string,
    request: UpdateGroupRequest
  ): Promise<AssetGroup> {
    return this.http.put<AssetGroup>(`/ui/groups/${groupId}`, request);
  }

  /**
   * Delete an asset group
   */
  async deleteGroup(groupId: string): Promise<void> {
    await this.http.delete(`/ui/groups/${groupId}`);
  }

  /**
   * Add a building to an asset group
   */
  async addMember(groupId: string, buildingId: string): Promise<AssetGroup> {
    return this.http.post<AssetGroup>(`/ui/groups/${groupId}/members`, {
      building_id: buildingId,
    });
  }

  /**
   * Remove a building from an asset group
   */
  async removeMember(groupId: string, buildingId: string): Promise<void> {
    await this.http.delete(`/ui/groups/${groupId}/members/${buildingId}`);
  }
}
