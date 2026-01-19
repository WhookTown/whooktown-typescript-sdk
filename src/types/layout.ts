/**
 * Grid represents the city grid dimensions
 */
export interface Grid {
  width: number;
  height: number;
}

/**
 * Location represents building position on grid
 */
export interface Location {
  x: number;
  y: number;
}

/**
 * Vector3 represents a 3D position or rotation
 */
export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

/**
 * Building represents a building in the layout
 */
export interface Building {
  id: string;
  name?: string;
  type: string;
  roles?: string[];
  location: Location;
  orientation?: string;
  description?: string;
  tags?: string[];
  notes?: string;
}

/**
 * Layout represents a city layout
 */
export interface Layout {
  id?: string;
  name: string;
  grid: Grid;
  buildings: Building[];
  roads?: unknown;
}

/**
 * LayoutDB represents a persisted layout
 */
export interface LayoutDB {
  account_id: string;
  layout_id: string;
  received_at: string;
  data: unknown;
  archived: boolean;
  archived_at?: string;
  archive_reason?: string;
}

/**
 * ConnectedScene represents a connected threejs-scene instance
 */
export interface ConnectedScene {
  scene_id: string;
  layout_id: string;
  connected_at: string;
  last_heartbeat: string;
}

/**
 * AssetGroup represents a group of buildings
 */
export interface AssetGroup {
  id: string;
  account_id: string;
  layout_id: string;
  name: string;
  members: string[];
  created_at: string;
}
