import { create } from 'zustand';
import { 
  WorkflowNode, 
  WorkflowEdge, 
  WorkflowNodeData,
  SimulationResult,
  ValidationError 
} from '@/types';
import { 
  Connection, 
  EdgeChange, 
  NodeChange, 
  addEdge, 
  applyNodeChanges, 
  applyEdgeChanges 
} from 'reactflow';
import { v4 as uuidv4 } from 'uuid';
import { validateWorkflow, simulateWorkflow } from '@/api/simulation';

interface WorkflowState {
  // Workflow data
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  
  // Selection
  selectedNodeId: string | null;
  
  // Simulation
  simulationResult: SimulationResult | null;
  isSimulating: boolean;
  
  // Validation
  validationErrors: ValidationError[];
  
  // Actions
  setNodes: (nodes: WorkflowNode[]) => void;
  setEdges: (edges: WorkflowEdge[]) => void;
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  
  // Node operations
  addNode: (type: string, position: { x: number; y: number }) => void;
  updateNodeData: (nodeId: string, data: Partial<WorkflowNodeData>) => void;
  deleteNode: (nodeId: string) => void;
  selectNode: (nodeId: string | null) => void;
  
  // Edge operations
  deleteEdge: (edgeId: string) => void;
  
  // Workflow operations
  validate: () => ValidationError[];
  simulate: () => Promise<SimulationResult>;
  clearSimulation: () => void;
  exportWorkflow: () => string;
  importWorkflow: (json: string) => boolean;
  clearWorkflow: () => void;
}

const getDefaultNodeData = (type: string): WorkflowNodeData => {
  switch (type) {
    case 'startNode':
      return { label: 'Start', title: 'Workflow Start', metadata: {} };
    case 'taskNode':
      return { 
        label: 'New Task', 
        title: 'New Task', 
        description: '', 
        assignee: '', 
        dueDate: '',
        customFields: {} 
      };
    case 'approvalNode':
      return { 
        label: 'Approval', 
        title: 'Approval Step', 
        approverRole: 'Manager', 
        autoApproveThreshold: 0 
      };
    case 'automatedNode':
      return { 
        label: 'Automated Step', 
        title: 'Automated Action', 
        actionId: '', 
        actionLabel: '',
        parameters: {} 
      };
    case 'endNode':
      return { label: 'End', message: 'Workflow completed', showSummary: true };
    default:
      return { label: 'Task', title: 'Task', description: '', assignee: '', dueDate: '', customFields: {} };
  }
};

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,
  simulationResult: null,
  isSimulating: false,
  validationErrors: [],

  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),

  onNodesChange: (changes) => {
    set({ nodes: applyNodeChanges(changes, get().nodes) as WorkflowNode[] });
  },

  onEdgesChange: (changes) => {
    set({ edges: applyEdgeChanges(changes, get().edges) });
  },

  onConnect: (connection) => {
    const newEdge = {
      ...connection,
      id: uuidv4(),
      type: 'smoothstep',
      animated: true,
    };
    set({ edges: addEdge(newEdge, get().edges) });
  },

  addNode: (type, position) => {
    const newNode: WorkflowNode = {
      id: uuidv4(),
      type: type as WorkflowNode['type'],
      position,
      data: getDefaultNodeData(type),
    };
    set({ nodes: [...get().nodes, newNode] });
  },

  updateNodeData: (nodeId, data) => {
    set({
      nodes: get().nodes.map(node =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, ...data } }
          : node
      ),
    });
  },

  deleteNode: (nodeId) => {
    set({
      nodes: get().nodes.filter(node => node.id !== nodeId),
      edges: get().edges.filter(
        edge => edge.source !== nodeId && edge.target !== nodeId
      ),
      selectedNodeId: get().selectedNodeId === nodeId ? null : get().selectedNodeId,
    });
  },

  selectNode: (nodeId) => set({ selectedNodeId: nodeId }),

  deleteEdge: (edgeId) => {
    set({ edges: get().edges.filter(edge => edge.id !== edgeId) });
  },

  validate: () => {
    const errors = validateWorkflow(get().nodes, get().edges);
    set({ validationErrors: errors });
    return errors;
  },

  simulate: async () => {
    set({ isSimulating: true, simulationResult: null });
    const result = await simulateWorkflow(get().nodes, get().edges);
    set({ simulationResult: result, isSimulating: false, validationErrors: result.errors });
    return result;
  },

  clearSimulation: () => set({ simulationResult: null }),

  exportWorkflow: () => {
    const { nodes, edges } = get();
    return JSON.stringify({ nodes, edges }, null, 2);
  },

  importWorkflow: (json) => {
    try {
      const { nodes, edges } = JSON.parse(json);
      set({ nodes, edges, selectedNodeId: null, simulationResult: null });
      return true;
    } catch {
      return false;
    }
  },

  clearWorkflow: () => set({ 
    nodes: [], 
    edges: [], 
    selectedNodeId: null, 
    simulationResult: null,
    validationErrors: []
  }),
}));

