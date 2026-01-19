import type { HttpClient } from '../http.js';
import type {
  Workflow,
  FlowNode,
  Operation,
  CreateWorkflowRequest,
} from '../types/workflow.js';

/**
 * WorkflowService provides workflow management functionality
 */
export class WorkflowService {
  constructor(private readonly http: HttpClient) {}

  /**
   * List all workflows for the account
   */
  async list(): Promise<Workflow[]> {
    return this.http.get<Workflow[]>('/workflow');
  }

  /**
   * Create a new workflow
   */
  async create(request: CreateWorkflowRequest): Promise<Workflow> {
    return this.http.post<Workflow>('/workflow', request);
  }

  /**
   * Create a new workflow from a JSON graph
   */
  async createFromJSON(name: string, graph: unknown): Promise<Workflow> {
    return this.http.post<Workflow>('/workflow', { name, graph });
  }

  /**
   * Delete a workflow
   */
  async delete(workflowId: string): Promise<void> {
    await this.http.delete(`/workflow/${workflowId}`);
  }

  /**
   * Enable or disable a workflow
   */
  async setEnabled(workflowId: string, enabled: boolean): Promise<void> {
    await this.http.patch<void>(`/workflow/${workflowId}/enabled`, { enabled });
  }

  /**
   * Enable a workflow
   */
  async enable(workflowId: string): Promise<void> {
    await this.setEnabled(workflowId, true);
  }

  /**
   * Disable a workflow
   */
  async disable(workflowId: string): Promise<void> {
    await this.setEnabled(workflowId, false);
  }

  /**
   * Get available workflow operations
   */
  async getOperations(): Promise<Record<string, Operation>> {
    return this.http.get<Record<string, Operation>>('/workflow/operation');
  }

  /**
   * Get currently running workflows
   */
  async getRunning(): Promise<Record<string, unknown>> {
    return this.http.get<Record<string, unknown>>('/workflow/running');
  }

  /**
   * Check the workflow engine health
   */
  async health(): Promise<Record<string, unknown>> {
    return this.http.get<Record<string, unknown>>('/workflow/health');
  }
}

// === Workflow Builder Helpers ===

/**
 * Create an input node for the workflow
 */
export function createInputNode(id: string, sensorId: string): FlowNode {
  return { id, operator: 'input', name: sensorId };
}

/**
 * Create an output node for the workflow
 */
export function createOutputNode(
  id: string,
  sensorId: string,
  inputs: string[]
): FlowNode {
  return { id, operator: 'output', name: sensorId, inputs };
}

/**
 * Create a constant value node
 */
export function createConstNode(id: string, value: string): FlowNode {
  return { id, operator: 'const', name: value };
}

/**
 * Create a select node with conditions
 */
export function createSelectNode(
  id: string,
  inputs: string[],
  values: string[],
  conditions: string[]
): FlowNode {
  return { id, operator: 'select', inputs, values, condition: conditions };
}

/**
 * Create an AND logic node
 */
export function createAndNode(id: string, inputs: string[]): FlowNode {
  return { id, operator: 'and', inputs };
}

/**
 * Create an OR logic node
 */
export function createOrNode(id: string, inputs: string[]): FlowNode {
  return { id, operator: 'or', inputs };
}

/**
 * Create a NOT logic node
 */
export function createNotNode(id: string, input: string): FlowNode {
  return { id, operator: 'not', inputs: [input] };
}

/**
 * Create a comparison node (lt, le, gt, ge, eq, ne)
 */
export function createCompareNode(
  id: string,
  operator: string,
  inputs: string[]
): FlowNode {
  return { id, operator, inputs };
}

/**
 * Create a traffic control node
 */
export function createTrafficControlNode(
  id: string,
  layoutId: string,
  density: number,
  speed: string,
  enabled: boolean,
  inputs: string[]
): FlowNode {
  return {
    id,
    operator: 'traffic_control',
    inputs,
    layout_id: layoutId,
    density,
    speed,
    enabled,
  };
}

/**
 * Create an audio control node
 */
export function createAudioControlNode(
  id: string,
  layoutId: string,
  command: string,
  mood: string,
  musicVolume: number,
  inputs: string[]
): FlowNode {
  return {
    id,
    operator: 'audio_control',
    inputs,
    layout_id: layoutId,
    command,
    mood,
    music_volume: musicVolume,
  };
}

/**
 * Create a camera control node
 */
export function createCameraControlNode(
  id: string,
  layoutId: string,
  pathId: string,
  action: string,
  inputs: string[]
): FlowNode {
  return {
    id,
    operator: 'camera_control',
    inputs,
    layout_id: layoutId,
    path_id: pathId,
    action,
  };
}

/**
 * Create a group control node
 */
export function createGroupControlNode(
  id: string,
  groupId: string,
  outputField: string,
  outputValue: string,
  inputs: string[]
): FlowNode {
  return {
    id,
    operator: 'group_control',
    inputs,
    group_id: groupId,
    output_field: outputField,
    output_value: outputValue,
  };
}

/**
 * Add latch configuration to a node
 */
export function withLatch(node: FlowNode, latchValue: string): FlowNode {
  return { ...node, latch: true, latchValue };
}
