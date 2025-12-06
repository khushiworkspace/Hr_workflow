import React, { useRef } from 'react';
import { 
  Play, 
  Download, 
  Upload, 
  Trash2, 
  ZoomIn, 
  ZoomOut,
  Maximize2
} from 'lucide-react';
import { useReactFlow } from 'reactflow';
import { useWorkflowStore } from '@/store';

interface ToolbarProps {
  onOpenSimulation: () => void;
}

export function Toolbar({ onOpenSimulation }: ToolbarProps) {
  const { zoomIn, zoomOut, fitView } = useReactFlow();
  const { exportWorkflow, importWorkflow, clearWorkflow, nodes } = useWorkflowStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const json = exportWorkflow();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `workflow-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const json = event.target?.result as string;
        const success = importWorkflow(json);
        if (success) {
          setTimeout(() => fitView({ padding: 0.2 }), 100);
        } else {
          alert('Failed to import workflow. Please check the file format.');
        }
      };
      reader.readAsText(file);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClear = () => {
    if (nodes.length === 0 || confirm('Are you sure you want to clear the workflow?')) {
      clearWorkflow();
    }
  };

  return (
    <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-white rounded-lg shadow-lg border border-gray-200 p-2">
      {/* Zoom Controls */}
      <div className="flex items-center gap-1 border-r border-gray-200 pr-2">
        <button
          onClick={() => zoomOut()}
          className="p-2 text-gray-600 hover:bg-gray-100 rounded"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={() => zoomIn()}
          className="p-2 text-gray-600 hover:bg-gray-100 rounded"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={() => fitView({ padding: 0.2 })}
          className="p-2 text-gray-600 hover:bg-gray-100 rounded"
          title="Fit View"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>

      {/* File Operations */}
      <div className="flex items-center gap-1 border-r border-gray-200 pr-2">
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={handleImport}
          className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="p-2 text-gray-600 hover:bg-gray-100 rounded"
          title="Import Workflow"
        >
          <Upload className="w-4 h-4" />
        </button>
        <button
          onClick={handleExport}
          className="p-2 text-gray-600 hover:bg-gray-100 rounded"
          title="Export Workflow"
        >
          <Download className="w-4 h-4" />
        </button>
        <button
          onClick={handleClear}
          className="p-2 text-gray-600 hover:bg-gray-100 rounded"
          title="Clear Workflow"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Simulation */}
      <button
        onClick={onOpenSimulation}
        className="flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
      >
        <Play className="w-4 h-4" />
        <span className="text-sm font-medium">Test Workflow</span>
      </button>
    </div>
  );
}

