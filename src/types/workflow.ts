import { Node, Edge } from 'reactflow';

// Node Types
export type WorkflowNodeType = 
  | 'startNode' 
  | 'taskNode' 
  | 'approvalNode' 
  | 'automatedNode' 
  | 'endNode';

// Base Node Data
export interface BaseNodeData {
  label: string;
}

// Start Node
export interface StartNodeData extends BaseNodeData {
  title: string;
  metadata: Record<string, string>;
}

// Task Node
export interface TaskNodeData extends BaseNodeData {
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: Record<string, string>;
}

// Approval Node
export interface ApprovalNodeData extends BaseNodeData {
  title: string;
  approverRole: 'Manager' | 'HRBP' | 'Director' | 'VP' | 'Custom';
  customApprover?: string;
  autoApproveThreshold: number;
  escalationDays?: number;
}

// Automated Step Node
export interface AutomatedNodeData extends BaseNodeData {
  title: string;
  actionId: string;
  actionLabel: string;
  parameters: Record<string, string>;
}

// End Node
export interface EndNodeData extends BaseNodeData {
  message: string;
  showSummary: boolean;
}

// Union type for all node data
export type WorkflowNodeData = 
  | StartNodeData 
  | TaskNodeData 
  | ApprovalNodeData 
  | AutomatedNodeData 
  | EndNodeData;

// Custom Node type
export type WorkflowNode = Node<WorkflowNodeData, WorkflowNodeType>;

// Workflow Edge
export type WorkflowEdge = Edge;

// Complete Workflow
export interface Workflow {
  id: string;
  name: string;
  description: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  createdAt: string;
  updatedAt: string;
}

// Automation Action from API
export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

// Simulation Result
export interface SimulationStep {
  nodeId: string;
  nodeType: WorkflowNodeType;
  nodeLabel: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'skipped';
  message: string;
  timestamp: string;
  duration?: number;
}

export interface SimulationResult {
  id: string;
  workflowId: string;
  status: 'running' | 'completed' | 'failed';
  steps: SimulationStep[];
  startTime: string;
  endTime?: string;
  errors: ValidationError[];
}

// Validation
export interface ValidationError {
  nodeId?: string;
  type: 'error' | 'warning';
  message: string;
  code: string;
}

// Sidebar Node Template
export interface NodeTemplate {
  type: WorkflowNodeType;
  label: string;
  icon: string;
  description: string;
  color: string;
}

