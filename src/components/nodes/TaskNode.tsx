import { memo } from 'react';
import { NodeProps } from 'reactflow';
import { TaskNodeData } from '@/types';
import { BaseNode } from './BaseNode';
import { ClipboardList, User, Calendar } from 'lucide-react';

function TaskNodeComponent(props: NodeProps<TaskNodeData>) {
  const { data } = props;

  return (
    <BaseNode 
      {...props} 
      color="bg-gradient-to-br from-blue-400 to-blue-600 text-white"
      icon={<ClipboardList className="w-4 h-4" />}
    >
      <div className="text-xs space-y-1">
        {data.description && (
          <p className="opacity-80 truncate max-w-[150px]">{data.description}</p>
        )}
        <div className="flex items-center gap-2 opacity-70">
          {data.assignee && (
            <span className="flex items-center gap-1">
              <User className="w-3 h-3" />
              {data.assignee}
            </span>
          )}
          {data.dueDate && (
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {data.dueDate}
            </span>
          )}
        </div>
      </div>
    </BaseNode>
  );
}

export const TaskNode = memo(TaskNodeComponent);

