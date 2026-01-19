// Main client
export { WhooktownClient } from './client.js';

// Configuration
export { Environment, type WhooktownConfig, type ResolvedConfig } from './config.js';

// Errors
export {
  ErrorCode,
  WhooktownError,
  QuotaExceededError,
  isWhooktownError,
  isQuotaExceededError,
  isUnauthorized,
  isForbidden,
  isNotFound,
  isBadRequest,
  isNetworkError,
  isTimeout,
} from './errors.js';

// Types - Enums
export {
  Status,
  Activity,
  Speed,
  CameraMode,
  Orientation,
  Mood,
  TokenType,
  BuildingType,
} from './types/enums.js';

// Types - Auth
export type {
  Account,
  Token,
  SignupRequest,
  LoginRequest,
  CreateTokenRequest,
} from './types/auth.js';

// Types - Sensor
export type { SensorData, Band } from './types/sensor.js';

// Types - Layout
export type {
  Grid,
  Location,
  Vector3,
  Building,
  Layout,
  LayoutDB,
  ConnectedScene,
  AssetGroup,
} from './types/layout.js';

// Types - Camera
export type {
  CameraPreset,
  CameraPathCheckpoint,
  CameraPath,
  CameraCommand,
  CreatePresetRequest,
  UpdatePresetRequest,
  CreatePathRequest,
  UpdatePathRequest,
  AddCheckpointRequest,
} from './types/camera.js';

// Types - Traffic
export type { TrafficState, TrafficCommand } from './types/traffic.js';

// Types - Audio
export type { AudioState, AudioCommand } from './types/audio.js';

// Types - Workflow
export type {
  FlowNode,
  Workflow,
  Operation,
  CreateWorkflowRequest,
} from './types/workflow.js';

// Types - Subscription
export type { Subscription, Plan, QuotaInfo } from './types/subscription.js';

// Workflow helpers
export {
  createInputNode,
  createOutputNode,
  createConstNode,
  createSelectNode,
  createAndNode,
  createOrNode,
  createNotNode,
  createCompareNode,
  createTrafficControlNode,
  createAudioControlNode,
  createCameraControlNode,
  createGroupControlNode,
  withLatch,
} from './services/workflow.js';

// Service types (for advanced use)
export type { SceneStateRequest } from './services/ui.js';
export type { PopupCommand } from './services/popup.js';
export type { CreateGroupRequest, UpdateGroupRequest } from './services/groups.js';
export type {
  Stats,
  SubscriptionStats,
  AssetTypeConfig,
  CreateAccountRequest,
  UpdateAccountRequest,
  CreateAccountTokenRequest,
} from './services/backoffice.js';
