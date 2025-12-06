import { memo } from 'react';
import { NodeProps } from 'reactflow';
import { ApprovalNodeData } from '@/types';
import { BaseNode } from './BaseNode';
import { CheckCircle, UserCheck } from 'lucide-react';

function ApprovalNodeComponent(props: NodeProps<ApprovalNodeData>) {
  const { data } = props;

  return (
    <BaseNode 
      {...props} 
      color="bg-gradient-to-br from-purple-400 to-purple-600 text-white"
      icon={<CheckCircle className="w-4 h-4" />}
    >
      <div className="text-xs space-y-1">
        <div className="flex items-center gap-1 opacity-80">
          <UserCheck className="w-3 h-3" />
          <span>{data.approverRole}</span>
        </div>
        {data.autoApproveThreshold > 0 && (
          <div className="opacity-70">
            Auto-approve if ≤ ${data.autoApproveThreshold}
          </div>
        )}
      </div>
    </BaseNode>
  );
}

export const ApprovalNode = memo(ApprovalNodeComponent);

