import React, { useCallback, useState } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap,
  BackgroundVariant,
  SelectionMode
} from 'reactflow';
import 'reactflow/dist/style.css';

import { useWorkflowStore } from '@/store';
import { useDragAndDrop, useKeyboardShortcuts } from '@/hooks';
import { nodeTypes } from '../nodes';
import { Toolbar } from '../toolbar';
import { SimulationPanel } from '../simulation';

export function WorkflowCanvas() {
  const [isSimulationOpen, setIsSimulationOpen] = useState(false);
  
  const { 
    nodes, 
    edges, 
    onNodesChange, 
    onEdgesChange, 
    onConnect,
    selectNode
  } = useWorkflowStore();
  
  const { onDragOver, onDrop } = useDragAndDrop();
  useKeyboardShortcuts();

  const handleNodeClick = useCallback((_: React.MouseEvent, node: { id: string }) => {
    selectNode(node.id);
  }, [selectNode]);

  const handlePaneClick = useCallback(() => {
    selectNode(null);
  }, [selectNode]);

  return (
    <div className="flex-1 relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={handleNodeClick}
        onPaneClick={handlePaneClick}
        onDragOver={onDragOver}
        onDrop={onDrop}
        nodeTypes={nodeTypes}
        fitView
        snapToGrid
        snapGrid={[15, 15]}
        selectionMode={SelectionMode.Partial}
        deleteKeyCode={['Backspace', 'Delete']}
        defaultEdgeOptions={{
          type: 'smoothstep',
          animated: true,
          style: { strokeWidth: 2 }
        }}
      >
        <Background 
          variant={BackgroundVariant.Dots} 
          gap={20} 
          size={1}
          color="#ddd"
        />
        <Controls 
          position="bottom-right"
          showZoom={false}
          showFitView={false}
        />
        <MiniMap 
          position="bottom-left"
          nodeStrokeWidth={3}
          pannable
          zoomable
          nodeColor={(node) => {
            switch (node.type) {
              case 'startNode': return '#22c55e';
              case 'taskNode': return '#3b82f6';
              case 'approvalNode': return '#a855f7';
              case 'automatedNode': return '#f97316';
              case 'endNode': return '#ef4444';
              default: return '#64748b';
            }
          }}
        />
      </ReactFlow>

      <Toolbar onOpenSimulation={() => setIsSimulationOpen(true)} />
      
      <SimulationPanel 
        isOpen={isSimulationOpen} 
        onClose={() => setIsSimulationOpen(false)} 
      />
    </div>
  );
}

