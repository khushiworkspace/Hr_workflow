import {
  SimulationResult,
  ValidationError,
  WorkflowNode,
  WorkflowEdge,
  WorkflowNodeType
} from '@/types';
import { v4 as uuidv4 } from 'uuid';

// Validate workflow structure
export function validateWorkflow(
  nodes: WorkflowNode[], 
  edges: WorkflowEdge[]
): ValidationError[] {
  const errors: ValidationError[] = [];

  // Check for start node
  const startNodes = nodes.filter(n => n.type === 'startNode');
  if (startNodes.length === 0) {
    errors.push({
      type: 'error',
      message: 'Workflow must have a Start node',
      code: 'MISSING_START_NODE'
    });
  } else if (startNodes.length > 1) {
    errors.push({
      type: 'error',
      message: 'Workflow can only have one Start node',
      code: 'MULTIPLE_START_NODES'
    });
  }

  // Check for end node
  const endNodes = nodes.filter(n => n.type === 'endNode');
  if (endNodes.length === 0) {
    errors.push({
      type: 'error',
      message: 'Workflow must have an End node',
      code: 'MISSING_END_NODE'
    });
  }

  // Check for disconnected nodes
  const connectedNodeIds = new Set<string>();
  edges.forEach(edge => {
    connectedNodeIds.add(edge.source);
    connectedNodeIds.add(edge.target);
  });

  nodes.forEach(node => {
    if (!connectedNodeIds.has(node.id) && nodes.length > 1) {
      errors.push({
        nodeId: node.id,
        type: 'warning',
        message: `Node "${node.data.label}" is not connected`,
        code: 'DISCONNECTED_NODE'
      });
    }
  });

  // Check for cycles using DFS
  const hasCycle = detectCycle(nodes, edges);
  if (hasCycle) {
    errors.push({
      type: 'error',
      message: 'Workflow contains a cycle',
      code: 'CYCLE_DETECTED'
    });
  }

  // Check start node has outgoing edges
  startNodes.forEach(startNode => {
    const hasOutgoing = edges.some(e => e.source === startNode.id);
    if (!hasOutgoing) {
      errors.push({
        nodeId: startNode.id,
        type: 'error',
        message: 'Start node must have an outgoing connection',
        code: 'START_NO_OUTGOING'
      });
    }
  });

  // Check end node has incoming edges
  endNodes.forEach(endNode => {
    const hasIncoming = edges.some(e => e.target === endNode.id);
    if (!hasIncoming) {
      errors.push({
        nodeId: endNode.id,
        type: 'error',
        message: 'End node must have an incoming connection',
        code: 'END_NO_INCOMING'
      });
    }
  });

  return errors;
}

function detectCycle(nodes: WorkflowNode[], edges: WorkflowEdge[]): boolean {
  const adjacencyList = new Map<string, string[]>();
  nodes.forEach(node => adjacencyList.set(node.id, []));
  edges.forEach(edge => {
    const neighbors = adjacencyList.get(edge.source) || [];
    neighbors.push(edge.target);
    adjacencyList.set(edge.source, neighbors);
  });

  const visited = new Set<string>();
  const recursionStack = new Set<string>();

  function dfs(nodeId: string): boolean {
    visited.add(nodeId);
    recursionStack.add(nodeId);

    const neighbors = adjacencyList.get(nodeId) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        if (dfs(neighbor)) return true;
      } else if (recursionStack.has(neighbor)) {
        return true;
      }
    }

    recursionStack.delete(nodeId);
    return false;
  }

  for (const node of nodes) {
    if (!visited.has(node.id)) {
      if (dfs(node.id)) return true;
    }
  }

  return false;
}

// Simulate workflow execution
export async function simulateWorkflow(
  nodes: WorkflowNode[], 
  edges: WorkflowEdge[]
): Promise<SimulationResult> {
  const simulationId = uuidv4();
  const startTime = new Date().toISOString();
  const errors = validateWorkflow(nodes, edges);
  
  if (errors.some(e => e.type === 'error')) {
    return {
      id: simulationId,
      workflowId: 'current',
      status: 'failed',
      steps: [],
      startTime,
      endTime: new Date().toISOString(),
      errors
    };
  }

  // Get execution order using topological sort
  const executionOrder = getExecutionOrder(nodes, edges);
  const steps: SimulationStep[] = [];

  for (const node of executionOrder) {
    const step = await simulateNode(node);
    steps.push(step);
    
    if (step.status === 'failed') {
      return {
        id: simulationId,
        workflowId: 'current',
        status: 'failed',
        steps,
        startTime,
        endTime: new Date().toISOString(),
        errors
      };
    }
  }

  return {
    id: simulationId,
    workflowId: 'current',
    status: 'completed',
    steps,
    startTime,
    endTime: new Date().toISOString(),
    errors
  };
}

function getExecutionOrder(nodes: WorkflowNode[], edges: WorkflowEdge[]): WorkflowNode[] {
  const adjacencyList = new Map<string, string[]>();
  const inDegree = new Map<string, number>();

  nodes.forEach(node => {
    adjacencyList.set(node.id, []);
    inDegree.set(node.id, 0);
  });

  edges.forEach(edge => {
    const neighbors = adjacencyList.get(edge.source) || [];
    neighbors.push(edge.target);
    adjacencyList.set(edge.source, neighbors);
    inDegree.set(edge.target, (inDegree.get(edge.target) || 0) + 1);
  });

  const queue: string[] = [];
  inDegree.forEach((degree, nodeId) => {
    if (degree === 0) queue.push(nodeId);
  });

  const result: WorkflowNode[] = [];
  const nodeMap = new Map(nodes.map(n => [n.id, n]));

  while (queue.length > 0) {
    const nodeId = queue.shift()!;
    const node = nodeMap.get(nodeId);
    if (node) result.push(node);

    const neighbors = adjacencyList.get(nodeId) || [];
    for (const neighbor of neighbors) {
      const newDegree = (inDegree.get(neighbor) || 0) - 1;
      inDegree.set(neighbor, newDegree);
      if (newDegree === 0) queue.push(neighbor);
    }
  }

  return result;
}

interface SimulationStep {
  nodeId: string;
  nodeType: WorkflowNodeType;
  nodeLabel: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'skipped';
  message: string;
  timestamp: string;
  duration?: number;
}

async function simulateNode(node: WorkflowNode): Promise<SimulationStep> {
  // Simulate async delay
  await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 500));

  const messages: Record<string, string> = {
    startNode: 'Workflow initiated successfully',
    taskNode: `Task "${node.data.label}" assigned and pending completion`,
    approvalNode: `Approval request sent for "${node.data.label}"`,
    automatedNode: `Automated action "${node.data.label}" executed`,
    endNode: 'Workflow completed successfully'
  };

  return {
    nodeId: node.id,
    nodeType: node.type as any,
    nodeLabel: node.data.label,
    status: 'completed',
    message: messages[node.type || 'taskNode'] || 'Step completed',
    timestamp: new Date().toISOString(),
    duration: Math.floor(Math.random() * 1000) + 100
  };
}

