
import { useDragAndDrop } from '@/hooks';
import { NodePalette } from './NodePalette';
import { Workflow, Settings } from 'lucide-react';

export function Sidebar() {
  const { onDragStart } = useDragAndDrop();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <Workflow className="w-6 h-6 text-blue-600" />
          <div>
            <h1 className="font-bold text-gray-900">HR Workflow</h1>
            <p className="text-xs text-gray-500">Designer</p>
          </div>
        </div>
      </div>

      {/* Node Palette */}
      <div className="flex-1 overflow-y-auto">
        <NodePalette onDragStart={onDragStart} />
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 w-full px-3 py-2 rounded-lg hover:bg-gray-100">
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
}

