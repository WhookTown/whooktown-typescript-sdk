/**
 * FlowNode represents a node in the workflow graph
 */
export interface FlowNode {
  id: string;
  name?: string;
  type?: string;
  operator: string;
  inputs?: string[];
  values?: string[];
  condition?: string[];
  latch?: boolean;
  latchValue?: string;

  // Control node fields
  layout_id?: string;
  density?: number;
  speed?: string;
  enabled?: boolean;
  command?: string;
  mood?: string;
  music_volume?: number;
  path_id?: string;
  action?: string;
  group_id?: string;
  output_field?: string;
  output_value?: string;
}

/**
 * Workflow represents a workflow definition
 */
export interface Workflow {
  account_id: string;
  id: string;
  name: string;
  worker: string;
  version: string;
  graph: unknown;
  enabled: boolean;
  created_at: string;
}

/**
 * Operation describes a workflow operation
 */
export interface Operation {
  name: string;
  description?: string;
  max_len_input?: number;
  output_type?: string;
  inputs_type?: string;
}

/**
 * CreateWorkflowRequest represents a request to create a workflow
 */
export interface CreateWorkflowRequest {
  id?: string;
  name: string;
  worker?: string;
  version?: string;
  graph: Record<string, FlowNode>;
  enabled?: boolean;
}
