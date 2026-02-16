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
 * BuildingType constants for all supported building types.
 * Each type maps to a unique 3D prefab in the WhookTown scene.
 */
export const BuildingType = {
  /** Animated propeller whose speed reflects activity level. Use for: App servers, motors, pumps */
  Windmill: 'windmill',
  /** Server facility with CPU, RAM, network gauges and cooling towers. Use for: Database clusters, server farms */
  DataCenter: 'data_center',
  /** Neon arcade with equalizer, holographic dancer and plasma. Use for: Engagement metrics, entertainment */
  Arcade: 'arcade',
  /** Mystical stepped pyramid with energy beam from apex. Use for: Central controllers, orchestrators */
  Pyramid: 'pyramid',
  /** Communication tower with scrolling LED text display. Use for: API gateways, load balancers */
  TowerA: 'tower_a',
  /** Communication tower variant with LED text. Use for: Messaging systems, event buses */
  TowerB: 'tower_b',
  /** Giant floating face with tracking eyes and energy field. Use for: Monitoring hubs, alert aggregators */
  Supervisor: 'supervisor',
  /** Vault doors and gold piles showing quantity and amount. Use for: Revenue, inventory, budgets */
  Bank: 'bank',
  /** Holographic cylinder with 3-7 customizable metric bands. Use for: Multi-metric dashboards, sensor arrays */
  MonitorTube: 'monitor_tube',
  /** Warm-aesthetic small building with cozy details. Use for: Microservices, small tools */
  Bakery: 'bakery',
  /** Compact hexagonal habitation pod. Use for: Lightweight services, endpoints */
  HouseA: 'house_a',
  /** Medium skyscraper (8-12 stories) with animated windows. Use for: Core services, infrastructure */
  HouseB: 'house_b',
  /** Tall cyberpunk tower (12-16 stories) with dense neon. Use for: High-traffic services, gateways */
  HouseC: 'house_c',
  /** Holographic tree with floating particles. Use for: Decorative, environment indicators */
  Tree: 'tree',
  /** LED ring tower with 1-8 rotating rings and 3 text lines. Use for: KPI dashboards, regional totals */
  DisplayA: 'display_a',
  /** Simple status indicator that changes color with status. Use for: Health checks, threshold alerts */
  TrafficLight: 'traffic_light',
  /** Rustic farm structure with warm aesthetics. Use for: Legacy systems, batch jobs */
  FarmBuildingA: 'farm_building_a',
  /** Small rural shelter. Use for: Auxiliary services, cron jobs */
  FarmBuildingB: 'farm_building_b',
  /** Tall cylindrical storage silo. Use for: Data stores, message queues */
  FarmSilo: 'farm_silo',
  /** Crop field visualization. Use for: Test environments, staging */
  FarmFieldA: 'farm_field_a',
  /** Green field with vegetation. Use for: Dev environments, sandboxes */
  FarmFieldB: 'farm_field_b',
  /** Livestock area visualization. Use for: IoT device groups, sensor clusters */
  FarmCattleA: 'farm_cattle_a',
  /** Terrain grass element. Use for: Terrain decoration */
  Grass: 'grass',
  /** Sleek ovoidal tower with illuminated window grid. Use for: CDN nodes, edge servers */
  Spire: 'spire',
  /** Building with animated LED display panels. Use for: Status boards, notifications */
  LedFacade: 'led_facade',
  /** Connected dual towers with electric arcs between them. Use for: Redundant systems, HA pairs */
  TwinTowers: 'twin_towers',
  /** Crystalline faceted tower with inner illumination. Use for: Premium services, financial systems */
  DiamondTower: 'diamond_tower',
} as const;

export type BuildingType = (typeof BuildingType)[keyof typeof BuildingType];
