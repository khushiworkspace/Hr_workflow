# HR Workflow Designer

A powerful, visual workflow designer for HR processes built with React, React Flow, and TypeScript. Design and test internal workflows such as onboarding, leave approval, or document verification.

![HR Workflow Designer](https://via.placeholder.com/800x400?text=HR+Workflow+Designer)

##  Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Optional: Start mock API server (for real API integration)
npm run mock-api
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## ✨ Features

### Workflow Canvas
- **Drag-and-drop** nodes from sidebar to canvas
- **Connect nodes** with animated edges
- **Select, edit, and delete** nodes/edges
- **Snap-to-grid** for precise positioning
- **Mini-map** for navigation
- **Zoom controls** and fit-to-view

### Node Types
| Node | Purpose | Configuration |
|------|---------|---------------|
| 🟢 **Start** | Workflow entry point | Title, metadata key-value pairs |
| 🔵 **Task** | Human tasks | Title, description, assignee, due date, custom fields |
| 🟣 **Approval** | Manager/HR approval | Approver role, auto-approve threshold, escalation |
| 🟠 **Automated** | System actions | Action type, dynamic parameters from API |
| 🔴 **End** | Workflow completion | Message, summary flag |

### Mock API Integration
- `GET /automations` - List available automated actions
- `POST /simulate` - Simulate workflow execution

### Workflow Testing
- **Validation** - Check for cycles, disconnected nodes, missing start/end
- **Simulation** - Step-by-step execution with timing
- **Error display** - Visual indicators on problematic nodes

### Import/Export
- Export workflow as JSON
- Import previously saved workflows

##  Project Architecture

```
src/
├── api/                    # API layer
│   ├── automations.ts      # Fetch automated actions
│   ├── simulation.ts       # Workflow validation & simulation
│   └── index.ts
├── components/
│   ├── canvas/             # Main React Flow canvas
│   │   └── WorkflowCanvas.tsx
│   ├── forms/              # Node configuration forms
│   │   ├── FormField.tsx   # Reusable form components
│   │   ├── KeyValueEditor.tsx
│   │   ├── StartNodeForm.tsx
│   │   ├── TaskNodeForm.tsx
│   │   ├── ApprovalNodeForm.tsx
│   │   ├── AutomatedNodeForm.tsx
│   │   └── EndNodeForm.tsx
│   ├── nodes/              # Custom React Flow nodes
│   │   ├── BaseNode.tsx    # Shared node wrapper
│   │   ├── StartNode.tsx
│   │   ├── TaskNode.tsx
│   │   ├── ApprovalNode.tsx
│   │   ├── AutomatedNode.tsx
│   │   └── EndNode.tsx
│   ├── panel/              # Right-side edit panel
│   │   └── NodeEditPanel.tsx
│   ├── sidebar/            # Left-side node palette
│   │   ├── Sidebar.tsx
│   │   └── NodePalette.tsx
│   ├── simulation/         # Workflow testing UI
│   │   └── SimulationPanel.tsx
│   └── toolbar/            # Canvas toolbar
│       └── Toolbar.tsx
├── hooks/                  # Custom React hooks
│   ├── useAutomations.ts   # Fetch automation actions
│   ├── useDragAndDrop.ts   # Drag-drop handling
│   └── useKeyboardShortcuts.ts
├── store/                  # State management
│   └── workflowStore.ts    # Zustand store
├── types/                  # TypeScript definitions
│   └── workflow.ts
├── App.tsx
├── main.tsx
└── index.css
```

##  Design Decisions

### State Management: Zustand
- **Why**: Lightweight, simple API, excellent TypeScript support
- **What**: Single store for nodes, edges, selection, simulation state
- **How**: Actions for CRUD operations, validation, simulation

### Custom Nodes Architecture
- **BaseNode wrapper**: Shared styling, handles, error indicators
- **Individual node types**: Specific rendering for each node type
- **Memoization**: React.memo for performance

### Form Architecture
- **Dynamic forms**: Each node type has its own form component
- **Controlled components**: State managed via Zustand
- **Reusable primitives**: FormField, Input, Select, Toggle, KeyValueEditor

### Validation Strategy
- **Graph algorithms**: Cycle detection via DFS
- **Structural validation**: Start/End nodes, connectivity
- **Visual feedback**: Error badges on nodes

### Mock API Design
- **Fallback pattern**: Local mocks when json-server unavailable
- **Async simulation**: Realistic delays for testing
- **Extensible actions**: Easy to add new automation types

##  Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI framework |
| TypeScript | Type safety |
| Vite | Build tool |
| React Flow | Canvas & graph management |
| Zustand | State management |
| Tailwind CSS | Styling |
| Lucide React | Icons |
| json-server | Mock API |

##  Completed Features

- [x] Drag-and-drop workflow canvas
- [x] 5 custom node types with unique styling
- [x] Node configuration forms with validation
- [x] Edge connections with animations
- [x] Mock API layer with fallback
- [x] Workflow validation (cycles, connectivity)
- [x] Simulation sandbox with step-by-step log
- [x] Export/Import as JSON
- [x] Mini-map and zoom controls
- [x] Visual error indicators
- [x] Keyboard shortcuts (Delete, Escape)

##  Future Enhancements

With more time, I would add:

- [ ] Undo/Redo functionality
- [ ] Conditional branching (decision nodes)
- [ ] Auto-layout algorithm
- [ ] Node version history
- [ ] Workflow templates
- [ ] Real-time collaboration
- [ ] Node copy/paste
- [ ] Workflow versioning
- [ ] Integration with real HR systems

##  License

MIT License - feel free to use this for your projects!

