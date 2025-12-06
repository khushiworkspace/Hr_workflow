import { memo } from 'react';
import { NodeProps } from 'reactflow';
import { EndNodeData } from '@/types';
import { BaseNode } from './BaseNode';
import { Flag, FileText } from 'lucide-react';

function EndNodeComponent(props: NodeProps<EndNodeData>) {
  const { data } = props;

  return (
    <BaseNode 
      {...props} 
      color="bg-gradient-to-br from-red-400 to-red-600 text-white"
      icon={<Flag className="w-4 h-4" />}
      hasSource={false}
    >
      <div className="text-xs space-y-1">
        {data.message && (
          <p className="opacity-80 truncate max-w-[150px]">{data.message}</p>
        )}
        {data.showSummary && (
          <div className="flex items-center gap-1 opacity-70">
            <FileText className="w-3 h-3" />
            <span>Show summary</span>
          </div>
        )}
      </div>
    </BaseNode>
  );
}

export const EndNode = memo(EndNodeComponent);

