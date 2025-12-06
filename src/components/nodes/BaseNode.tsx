import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { clsx } from 'clsx';
import { useWorkflowStore } from '@/store';

interface BaseNodeProps extends NodeProps {
  children: React.ReactNode;
  color: string;
  icon: React.ReactNode;
  hasSource?: boolean;
  hasTarget?: boolean;
}

export function BaseNode({ 
  id, 
  data, 
  selected, 
  children, 
  color, 
  icon,
  hasSource = true,
  hasTarget = true 
}: BaseNodeProps) {
  const { selectedNodeId, validationErrors } = useWorkflowStore();
  const isSelected = selected || selectedNodeId === id;
  
  const nodeErrors = validationErrors.filter(e => e.nodeId === id);
  const hasError = nodeErrors.some(e => e.type === 'error');
  const hasWarning = nodeErrors.some(e => e.type === 'warning');

  return (
    <div
      className={clsx(
        'rounded-lg shadow-lg border-2 min-w-[180px] transition-all duration-200',
        isSelected && 'ring-2 ring-offset-2',
        hasError && 'border-red-500 ring-red-500',
        hasWarning && !hasError && 'border-yellow-500 ring-yellow-500',
        !hasError && !hasWarning && 'border-transparent',
        color
      )}
    >
      {hasTarget && (
        <Handle
          type="target"
          position={Position.Top}
          className="w-3 h-3 bg-gray-400 border-2 border-white"
        />
      )}
      
      <div className="p-3">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-lg">{icon}</span>
          <span className="font-semibold text-sm truncate">{data.label}</span>
        </div>
        {children}
      </div>
      
      {hasSource && (
        <Handle
          type="source"
          position={Position.Bottom}
          className="w-3 h-3 bg-gray-400 border-2 border-white"
        />
      )}
      
      {nodeErrors.length > 0 && (
        <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
          !
        </div>
      )}
    </div>
  );
}

