import { memo } from 'react';
import { NodeProps } from 'reactflow';
import { AutomatedNodeData } from '@/types';
import { BaseNode } from './BaseNode';
import { Zap, Settings } from 'lucide-react';

function AutomatedNodeComponent(props: NodeProps<AutomatedNodeData>) {
  const { data } = props;
  const paramCount = Object.keys(data.parameters || {}).length;

  return (
    <BaseNode 
      {...props} 
      color="bg-gradient-to-br from-orange-400 to-orange-600 text-white"
      icon={<Zap className="w-4 h-4" />}
    >
      <div className="text-xs space-y-1">
        {data.actionLabel && (
          <div className="flex items-center gap-1 opacity-80">
            <Settings className="w-3 h-3" />
            <span>{data.actionLabel}</span>
          </div>
        )}
        {paramCount > 0 && (
          <div className="opacity-70">
            {paramCount} parameter{paramCount !== 1 ? 's' : ''} configured
          </div>
        )}
        {!data.actionId && (
          <div className="text-yellow-200 opacity-80">
            No action selected
          </div>
        )}
      </div>
    </BaseNode>
  );
}

export const AutomatedNode = memo(AutomatedNodeComponent);

