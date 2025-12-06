import { useState } from 'react';
import { 
  Play, 
  X, 
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertTriangle,
  Loader2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useWorkflowStore } from '@/store';
import { clsx } from 'clsx';

interface SimulationPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SimulationPanel({ isOpen, onClose }: SimulationPanelProps) {
  const { 
    simulationResult, 
    isSimulating, 
    simulate, 
    clearSimulation,
    validationErrors,
    validate 
  } = useWorkflowStore();
  
  const [showDetails, setShowDetails] = useState(true);

  const handleSimulate = async () => {
    await simulate();
  };

  const handleValidate = () => {
    validate();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            Workflow Sandbox
          </h2>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {/* Actions */}
          <div className="flex gap-3 mb-6">
            <button
              onClick={handleValidate}
              disabled={isSimulating}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700 transition-colors disabled:opacity-50"
            >
              <AlertTriangle className="w-4 h-4" />
              Validate
            </button>
            <button
              onClick={handleSimulate}
              disabled={isSimulating}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50"
            >
              {isSimulating ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Play className="w-4 h-4" />
              )}
              {isSimulating ? 'Simulating...' : 'Run Simulation'}
            </button>
            {simulationResult && (
              <button
                onClick={clearSimulation}
                className="px-4 py-2 text-gray-500 hover:text-gray-700"
              >
                Clear
              </button>
            )}
          </div>

          {/* Validation Errors */}
          {validationErrors.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">
                Validation Results
              </h3>
              <div className="space-y-2">
                {validationErrors.map((error, i) => (
                  <div
                    key={i}
                    className={clsx(
                      'flex items-start gap-2 p-3 rounded-lg text-sm',
                      error.type === 'error' 
                        ? 'bg-red-50 text-red-700' 
                        : 'bg-yellow-50 text-yellow-700'
                    )}
                  >
                    {error.type === 'error' ? (
                      <XCircle className="w-4 h-4 mt-0.5 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                    )}
                    <span>{error.message}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Simulation Results */}
          {simulationResult && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-gray-700">
                  Execution Log
                </h3>
                <button
                  onClick={() => setShowDetails(!showDetails)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  {showDetails ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Status Badge */}
              <div className={clsx(
                'inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm mb-4',
                simulationResult.status === 'completed' 
                  ? 'bg-green-100 text-green-700'
                  : simulationResult.status === 'failed'
                  ? 'bg-red-100 text-red-700'
                  : 'bg-blue-100 text-blue-700'
              )}>
                {simulationResult.status === 'completed' && <CheckCircle className="w-4 h-4" />}
                {simulationResult.status === 'failed' && <XCircle className="w-4 h-4" />}
                {simulationResult.status === 'running' && <Loader2 className="w-4 h-4 animate-spin" />}
                <span className="capitalize">{simulationResult.status}</span>
              </div>

              {showDetails && simulationResult.steps.length > 0 && (
                <div className="relative pl-6 border-l-2 border-gray-200 space-y-4">
                  {simulationResult.steps.map((step, i) => (
                    <SimulationStep key={i} step={step} index={i} />
                  ))}
                </div>
              )}
            </div>
          )}

          {!simulationResult && validationErrors.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <Play className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Click "Run Simulation" to test your workflow</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface SimulationStepProps {
  step: {
    nodeId: string;
    nodeType: string;
    nodeLabel: string;
    status: string;
    message: string;
    timestamp: string;
    duration?: number;
  };
  index: number;
}

function SimulationStep({ step, index }: SimulationStepProps) {
  const getStatusIcon = () => {
    switch (step.status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-500" />;
      case 'running':
        return <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div className="relative">
      <div className="absolute -left-[25px] w-4 h-4 bg-white rounded-full border-2 border-gray-200 flex items-center justify-center">
        <div className={clsx(
          'w-2 h-2 rounded-full',
          step.status === 'completed' && 'bg-green-500',
          step.status === 'failed' && 'bg-red-500',
          step.status === 'running' && 'bg-blue-500',
          step.status === 'pending' && 'bg-gray-300'
        )} />
      </div>

      <div className="bg-gray-50 rounded-lg p-3">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            {getStatusIcon()}
            <span className="font-medium text-sm text-gray-900">
              {index + 1}. {step.nodeLabel}
            </span>
          </div>
          {step.duration && (
            <span className="text-xs text-gray-400">
              {step.duration}ms
            </span>
          )}
        </div>
        <p className="text-sm text-gray-600 ml-6">{step.message}</p>
      </div>
    </div>
  );
}

