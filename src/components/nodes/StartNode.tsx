import { memo } from 'react';
import { NodeProps } from 'reactflow';
import { StartNodeData } from '@/types';
import { BaseNode } from './BaseNode';
import { Play } from 'lucide-react';

function StartNodeComponent(props: NodeProps<StartNodeData>) {
  const { data } = props;
  const metadataCount = Object.keys(data.metadata || {}).length;

  return (
    <BaseNode 
      {...props} 
      color="bg-gradient-to-br from-green-400 to-green-600 text-white"
      icon={<Play className="w-4 h-4" />}
      hasTarget={false}
    >
      <div className="text-xs opacity-80">
        {data.title || 'Start'}
        {metadataCount > 0 && (
          <span className="ml-1 bg-white/20 px-1 rounded">
            +{metadataCount} fields
          </span>
        )}
      </div>
    </BaseNode>
  );
}

export const StartNode = memo(StartNodeComponent);

