# Whooktown TypeScript SDK

TypeScript SDK for Whooktown - 3D IT Infrastructure Visualization platform.

## Installation

```bash
npm install @whooktown/sdk
```

## Quick Start

```typescript
import { WhooktownClient, Status } from '@whooktown/sdk';

// Create client (uses PROD by default, set WHOOKTOWN_ENV=DEV for development)
const client = new WhooktownClient({
  token: process.env.WHOOKTOWN_TOKEN,
});

// Send sensor data
await client.sensors.send({
  id: 'building-uuid',
  status: Status.Online,
  activity: 'normal',
});
```

## Configuration

### Environments (PROD / DEV)

By default, the SDK connects to **production** servers (`whook.town`). To use development servers, set the `WHOOKTOWN_ENV` environment variable:

```bash
# Production (default)
export WHOOKTOWN_TOKEN="your-token"
npx tsx main.ts

# Development
export WHOOKTOWN_ENV=DEV
export WHOOKTOWN_TOKEN="your-token"
npx tsx main.ts
```

**Production URLs** (default):
| Service | URL |
|---------|-----|
| Auth | https://auth.whook.town |
| Sensors | https://sensors.whook.town |
| API (UI/Workflow) | https://api.whook.town |
| SSE/WebSocket | https://ws.whook.town |
| Backoffice | https://admin.whook.town |
| Subscription | https://subscription.whook.town |
| Audio Stream | https://stream.whook.town |

**Development URLs** (`WHOOKTOWN_ENV=DEV`):
| Service | URL |
|---------|-----|
| Auth | https://auth.dev.whook.town |
| Sensors | https://sensors.dev.whook.town |
| API (UI/Workflow) | https://api.dev.whook.town |
| SSE/WebSocket | https://ws.dev.whook.town |
| Backoffice | https://admin.dev.whook.town |
| Subscription | https://subscription.dev.whook.town |
| Audio Stream | https://stream.dev.whook.town |

You can also set the environment programmatically:

```typescript
import { WhooktownClient, Environment } from '@whooktown/sdk';

const client = new WhooktownClient({
  token: 'your-token',
  environment: Environment.Development, // Override WHOOKTOWN_ENV
});
```

### Configuration Options

```typescript
const client = new WhooktownClient({
  // Authentication token
  token: 'your-token',

  // Admin secret for backoffice API (X-Admin-Token header)
  adminSecret: 'your-admin-secret',

  // Environment (PROD or DEV) - overrides WHOOKTOWN_ENV
  environment: Environment.Production,

  // Request timeout in milliseconds (default: 30000)
  timeout: 30000,

  // Maximum retry attempts for failed requests (default: 3)
  maxRetries: 3,

  // Wait time between retries in milliseconds (default: 1000)
  retryWait: 1000,

  // Enable debug logging (default: false)
  debug: true,

  // Custom URLs (overrides environment URLs)
  urls: {
    auth: 'https://custom-auth.example.com',
    sensor: 'https://custom-sensors.example.com',
    ui: 'https://custom-api.example.com',
    workflow: 'https://custom-api.example.com',
    backoffice: 'https://custom-admin.example.com',
  },
});
```

## Available Services

### Auth Service

```typescript
// Signup
const token = await client.auth.signup({
  email: 'user@example.com',
  type: 'user',
});

// Login
const token = await client.auth.login({
  email: 'user@example.com',
  type: 'user',
});

// Check token
const tokenInfo = await client.auth.checkToken('token-string');

// List tokens
const tokens = await client.auth.listTokens();

// Revoke token
await client.auth.revokeToken('token-string');
```

### Sensors Service

```typescript
import { Status, Activity } from '@whooktown/sdk';

// Send sensor data
await client.sensors.send({
  id: 'building-uuid',
  status: Status.Online,
  activity: Activity.Normal,
  cpuUsage: 75,
  ramUsage: 60,
});

// Send raw data
await client.sensors.sendRaw({
  id: 'building-uuid',
  status: 'online',
  customField: 'value',
});
```

### UI Service (Layout Management)

```typescript
// Create layout
const layout = await client.ui.createLayout({
  name: 'My City',
  grid: { width: 10, height: 10 },
  buildings: [
    {
      id: 'building-1',
      type: 'data_center',
      location: { x: 5, y: 5 },
    },
  ],
});

// Get quota
const quota = await client.ui.getQuota();
console.log(`Layouts: ${quota.layouts.used}/${quota.layouts.max}`);

// List connected scenes
const scenes = await client.ui.listScenes();
```

### Camera Service

```typescript
import { CameraMode } from '@whooktown/sdk';

// Set camera mode
await client.camera.setMode('layout-id', CameraMode.Flyover, 2.0);

// Go to preset
await client.camera.goToPreset('layout-id', 'preset-id', true, 1000);

// Play camera path
await client.camera.playPath('layout-id', 'path-id');

// Create preset
const preset = await client.camera.createPreset({
  layout_id: 'layout-id',
  name: 'Overview',
  position_x: 0,
  position_y: 50,
  position_z: 0,
  rotation_x: -45,
  rotation_y: 0,
  rotation_z: 0,
});
```

### Traffic Service

```typescript
import { Speed } from '@whooktown/sdk';

// Set traffic
await client.traffic.setTraffic('layout-id', 50, Speed.Normal, true);

// Set density only
await client.traffic.setDensity('layout-id', 75);

// Enable/disable
await client.traffic.enable('layout-id');
await client.traffic.disable('layout-id');
```

### Audio Service

```typescript
import { Mood } from '@whooktown/sdk';

// Play audio
await client.audio.play('layout-id');

// Set mood
await client.audio.setMood('layout-id', Mood.Epic);

// Set volume
await client.audio.setVolume('layout-id', 80, 60);

// Enable auto-mood
await client.audio.enableAutoMood('layout-id');
```

### Popup Service

```typescript
// Show/hide labels
await client.popup.showLabels('layout-id');
await client.popup.hideLabels('layout-id');

// Show detail for buildings
await client.popup.showDetail('layout-id', ['building-1', 'building-2']);

// Close all details
await client.popup.closeAllDetails('layout-id');
```

### Groups Service

```typescript
// Create group
const group = await client.groups.createGroup({
  layout_id: 'layout-id',
  name: 'Web Servers',
});

// Add member
await client.groups.addMember(group.id, 'building-id');

// List groups
const groups = await client.groups.listGroups('layout-id');
```

### Workflow Service

```typescript
import {
  createInputNode,
  createOutputNode,
  createSelectNode,
  withLatch,
} from '@whooktown/sdk';

// Create workflow with helper functions
const workflow = await client.workflow.create({
  name: 'Status Aggregator',
  graph: {
    input1: createInputNode('input1', 'sensor-1'),
    input2: createInputNode('input2', 'sensor-2'),
    select: createSelectNode(
      'select',
      ['input1', 'input2'],
      ['critical', 'online'],
      ['critical', 'critical']
    ),
    output: withLatch(
      createOutputNode('output', 'pyramid', ['select']),
      'critical'
    ),
  },
  enabled: true,
});

// List workflows
const workflows = await client.workflow.list();

// Enable/disable
await client.workflow.enable('workflow-id');
```

### Backoffice Service (Admin)

```typescript
const adminClient = new WhooktownClient({
  adminSecret: process.env.WHOOKTOWN_ADMIN_SECRET,
});

// Get stats
const stats = await adminClient.backoffice.getStats();

// List accounts
const accounts = await adminClient.backoffice.listAccounts();

// Lock account
await adminClient.backoffice.lockAccount('account-id', 'Violation of ToS');

// List subscriptions
const subscriptions = await adminClient.backoffice.listSubscriptions();
```

## Error Handling

```typescript
import {
  isUnauthorized,
  isQuotaExceededError,
  isNotFound,
  WhooktownError,
} from '@whooktown/sdk';

try {
  await client.ui.createLayout(layout);
} catch (error) {
  if (isUnauthorized(error)) {
    console.error('Invalid or expired token');
  } else if (isQuotaExceededError(error)) {
    console.error(`Quota exceeded: ${error.current}/${error.limit} ${error.quotaType}`);
  } else if (isNotFound(error)) {
    console.error('Resource not found');
  } else if (error instanceof WhooktownError) {
    console.error(`API error: ${error.code} - ${error.message}`);
  } else {
    throw error;
  }
}
```

## Type Exports

All types are exported for TypeScript users:

```typescript
import type {
  // Core types
  Account,
  Token,
  Layout,
  Building,
  SensorData,

  // Camera types
  CameraPreset,
  CameraPath,
  CameraCommand,

  // Control types
  TrafficState,
  AudioState,

  // Workflow types
  Workflow,
  FlowNode,

  // Subscription types
  Subscription,
  Plan,
  QuotaInfo,
} from '@whooktown/sdk';
```

## License

BSD-3-Clause
