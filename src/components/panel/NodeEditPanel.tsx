import React from 'react';
import { X, Trash2, Play, ClipboardList, CheckCircle, Zap, Flag } from 'lucide-react';
import { useWorkflowStore } from '@/store';
import { 
  StartNodeForm, 
  TaskNodeForm, 
  ApprovalNodeForm, 
  AutomatedNodeForm, 
  EndNodeForm 
} from '../forms';
import { 
  StartNodeData, 
  TaskNodeData, 
  ApprovalNodeData, 
  AutomatedNodeData, 
  EndNodeData,
  WorkflowNodeData 
} from '@/types';

const NODE_INFO: Record<string, { icon: React.ReactNode; title: string; color: string }> = {
  startNode: { icon: <Play className="w-5 h-5" />, title: 'Start Node', color: 'text-green-600' },
  taskNode: { icon: <ClipboardList className="w-5 h-5" />, title: 'Task Node', color: 'text-blue-600' },
  approvalNode: { icon: <CheckCircle className="w-5 h-5" />, title: 'Approval Node', color: 'text-purple-600' },
  automatedNode: { icon: <Zap className="w-5 h-5" />, title: 'Automated Node', color: 'text-orange-600' },
  endNode: { icon: <Flag className="w-5 h-5" />, title: 'End Node', color: 'text-red-600' },
};

export function NodeEditPanel() {
  const { nodes, selectedNodeId, selectNode, updateNodeData, deleteNode, validationErrors } = useWorkflowStore();
  
  const selectedNode = nodes.find(n => n.id === selectedNodeId);
  
  if (!selectedNode) {
    return (
      <aside className="w-80 bg-white border-l border-gray-200 flex items-center justify-center">
        <div className="text-center text-gray-400 p-8">
          <ClipboardList className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p className="text-sm">Select a node to edit its properties</p>
        </div>
      </aside>
    );
  }

  const nodeInfo = NODE_INFO[selectedNode.type || 'taskNode'];
  const nodeErrors = validationErrors.filter(e => e.nodeId === selectedNode.id);

  const handleChange = (data: Partial<WorkflowNodeData>) => {
    updateNodeData(selectedNode.id, data);
  };

  const handleDelete = () => {
    deleteNode(selectedNode.id);
  };

  const renderForm = () => {
    switch (selectedNode.type) {
      case 'startNode':
        return <StartNodeForm data={selectedNode.data as StartNodeData} onChange={handleChange} />;
      case 'taskNode':
        return <TaskNodeForm data={selectedNode.data as TaskNodeData} onChange={handleChange} />;
      case 'approvalNode':
        return <ApprovalNodeForm data={selectedNode.data as ApprovalNodeData} onChange={handleChange} />;
      case 'automatedNode':
        return <AutomatedNodeForm data={selectedNode.data as AutomatedNodeData} onChange={handleChange} />;
      case 'endNode':
        return <EndNodeForm data={selectedNode.data as EndNodeData} onChange={handleChange} />;
      default:
        return <div>Unknown node type</div>;
    }
  };

  return (
    <aside className="w-80 bg-white border-l border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={nodeInfo.color}>{nodeInfo.icon}</span>
          <h2 className="font-semibold text-gray-900">{nodeInfo.title}</h2>
        </div>
        <button
          onClick={() => selectNode(null)}
          className="p-1 text-gray-400 hover:text-gray-600 rounded"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Validation Errors */}
      {nodeErrors.length > 0 && (
        <div className="p-3 bg-red-50 border-b border-red-100">
          {nodeErrors.map((error, i) => (
            <p key={i} className="text-sm text-red-600">
              ⚠ {error.message}
            </p>
          ))}
        </div>
      )}

      {/* Form */}
      <div className="flex-1 overflow-y-auto p-4">
        {renderForm()}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={handleDelete}
          className="flex items-center justify-center gap-2 w-full px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          <span>Delete Node</span>
        </button>
      </div>
    </aside>
  );
}

