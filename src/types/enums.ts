/**
 * Status represents the operational status of a sensor/building
 */
export const Status = {
  Online: 'online',
  Offline: 'offline',
  Warning: 'warning',
  Critical: 'critical',
} as const;

export type Status = (typeof Status)[keyof typeof Status];

/**
 * Activity represents the activity level of a building
 */
export const Activity = {
  Slow: 'slow',
  Normal: 'normal',
  Fast: 'fast',
} as const;

export type Activity = (typeof Activity)[keyof typeof Activity];

/**
 * Speed represents traffic speed levels
 */
export const Speed = {
  Slow: 'slow',
  Normal: 'normal',
  Fast: 'fast',
} as const;

export type Speed = (typeof Speed)[keyof typeof Speed];

/**
 * CameraMode represents the camera view mode
 */
export const CameraMode = {
  Orbit: 'orbit',
  FPS: 'fps',
  Flyover: 'flyover',
} as const;

export type CameraMode = (typeof CameraMode)[keyof typeof CameraMode];

/**
 * Orientation represents compass directions
 */
export const Orientation = {
  N: 'N',
  NE: 'NE',
  E: 'E',
  SE: 'SE',
  S: 'S',
  SW: 'SW',
  W: 'W',
  NW: 'NW',
} as const;

export type Orientation = (typeof Orientation)[keyof typeof Orientation];

/**
 * Mood represents audio mood categories
 */
export const Mood = {
  Calm: 'calm',
  Active: 'active',
  Tension: 'tension',
  Critical: 'critical',
  Epic: 'epic',
} as const;

export type Mood = (typeof Mood)[keyof typeof Mood];

/**
 * TokenType represents authentication token types
 */
export const TokenType = {
  Admin: 'admin',
  User: 'user',
  Viewer: 'viewer',
  Sensor: 'sensor',
} as const;

export type TokenType = (typeof TokenType)[keyof typeof TokenType];

/**
 * BuildingType constants for all supported building types
 */
export const BuildingType = {
  Windmill: 'windmill',
  DataCenter: 'data_center',
  Arcade: 'arcade',
  Pyramid: 'pyramid',
  TowerA: 'tower_a',
  TowerB: 'tower_b',
  Supervisor: 'supervisor',
  Bank: 'bank',
  MonitorTube: 'monitor_tube',
  Bakery: 'bakery',
  HouseA: 'house_a',
  HouseB: 'house_b',
  HouseC: 'house_c',
  Tree: 'tree',
  DisplayA: 'display_a',
  TrafficLight: 'traffic_light',
  FarmBuildingA: 'farm_building_a',
  FarmBuildingB: 'farm_building_b',
  FarmSilo: 'farm_silo',
  FarmFieldA: 'farm_field_a',
  FarmFieldB: 'farm_field_b',
  FarmCattleA: 'farm_cattle_a',
  Grass: 'grass',
  Spire: 'spire',
  LedFacade: 'led_facade',
  TwinTowers: 'twin_towers',
  DiamondTower: 'diamond_tower',
} as const;

export type BuildingType = (typeof BuildingType)[keyof typeof BuildingType];
