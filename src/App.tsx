import { ReactFlowProvider } from 'reactflow';
import { Sidebar } from './components/sidebar';
import { WorkflowCanvas } from './components/canvas';
import { NodeEditPanel } from './components/panel';

function App() {
  return (
    <ReactFlowProvider>
      <div className="h-screen flex bg-gray-50">
        {/* Left Sidebar - Node Palette */}
        <Sidebar />
        
        {/* Main Canvas */}
        <WorkflowCanvas />
        
        {/* Right Panel - Node Editor */}
        <NodeEditPanel />
      </div>
    </ReactFlowProvider>
  );
}

export default App;

