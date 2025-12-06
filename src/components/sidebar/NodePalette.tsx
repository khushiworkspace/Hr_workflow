import React from 'react';
import { Play, ClipboardList, CheckCircle, Zap, Flag } from 'lucide-react';
import { clsx } from 'clsx';

interface NodeTemplate {
  type: string;
  label: string;
  icon: React.ReactNode;
  description: string;
  color: string;
}

const NODE_TEMPLATES: NodeTemplate[] = [
  {
    type: 'startNode',
    label: 'Start',
    icon: <Play className="w-5 h-5" />,
    description: 'Workflow entry point',
    color: 'from-green-400 to-green-600',
  },
  {
    type: 'taskNode',
    label: 'Task',
    icon: <ClipboardList className="w-5 h-5" />,
    description: 'Human task step',
    color: 'from-blue-400 to-blue-600',
  },
  {
    type: 'approvalNode',
    label: 'Approval',
    icon: <CheckCircle className="w-5 h-5" />,
    description: 'Manager/HR approval',
    color: 'from-purple-400 to-purple-600',
  },
  {
    type: 'automatedNode',
    label: 'Automated',
    icon: <Zap className="w-5 h-5" />,
    description: 'System action',
    color: 'from-orange-400 to-orange-600',
  },
  {
    type: 'endNode',
    label: 'End',
    icon: <Flag className="w-5 h-5" />,
    description: 'Workflow completion',
    color: 'from-red-400 to-red-600',
  },
];

interface NodePaletteProps {
  onDragStart: (event: React.DragEvent, nodeType: string) => void;
}

export function NodePalette({ onDragStart }: NodePaletteProps) {
  return (
    <div className="p-4">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
        Node Types
      </h3>
      <div className="space-y-2">
        {NODE_TEMPLATES.map((template) => (
          <div
            key={template.type}
            draggable
            onDragStart={(e) => onDragStart(e, template.type)}
            className={clsx(
              'flex items-center gap-3 p-3 rounded-lg cursor-grab active:cursor-grabbing',
              'bg-gradient-to-r text-white',
              'transition-transform hover:scale-105 hover:shadow-lg',
              template.color
            )}
          >
            {template.icon}
            <div>
              <div className="font-medium text-sm">{template.label}</div>
              <div className="text-xs opacity-80">{template.description}</div>
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-400 mt-4 text-center">
        Drag nodes to the canvas
      </p>
    </div>
  );
}

