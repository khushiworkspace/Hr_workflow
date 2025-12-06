
import { AutomatedNodeData } from '@/types';
import { FormField, Input, Select } from './FormField';
import { useAutomations } from '@/hooks';
import { Loader2 } from 'lucide-react';

interface AutomatedNodeFormProps {
  data: AutomatedNodeData;
  onChange: (data: Partial<AutomatedNodeData>) => void;
}

export function AutomatedNodeForm({ data, onChange }: AutomatedNodeFormProps) {
  const { automations, isLoading, getAutomationById } = useAutomations();

  const selectedAutomation = data.actionId ? getAutomationById(data.actionId) : null;

  const handleActionChange = (actionId: string) => {
    const action = getAutomationById(actionId);
    if (action) {
      // Reset parameters when action changes
      const newParams: Record<string, string> = {};
      action.params.forEach(param => {
        newParams[param] = data.parameters?.[param] || '';
      });
      onChange({
        actionId,
        actionLabel: action.label,
        parameters: newParams
      });
    } else {
      onChange({ actionId: '', actionLabel: '', parameters: {} });
    }
  };

  const handleParamChange = (param: string, value: string) => {
    onChange({
      parameters: { ...data.parameters, [param]: value }
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="w-6 h-6 animate-spin text-blue-500" />
        <span className="ml-2 text-gray-500">Loading automations...</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <FormField label="Node Label" required>
        <Input
          value={data.label}
          onChange={(e) => onChange({ label: e.target.value })}
          placeholder="Enter node label"
        />
      </FormField>

      <FormField label="Action Title">
        <Input
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g., Send Welcome Email"
        />
      </FormField>

      <FormField label="Automation Action" required>
        <Select
          value={data.actionId}
          onChange={(e) => handleActionChange(e.target.value)}
          options={[
            { value: '', label: 'Select an action...' },
            ...automations.map(a => ({ value: a.id, label: a.label }))
          ]}
        />
      </FormField>

      {selectedAutomation && selectedAutomation.params.length > 0 && (
        <div className="border-t pt-4 mt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-3">
            Action Parameters
          </h4>
          <div className="space-y-3">
            {selectedAutomation.params.map(param => (
              <FormField key={param} label={formatParamLabel(param)}>
                <Input
                  value={data.parameters?.[param] || ''}
                  onChange={(e) => handleParamChange(param, e.target.value)}
                  placeholder={`Enter ${formatParamLabel(param).toLowerCase()}`}
                />
              </FormField>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function formatParamLabel(param: string): string {
  return param
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, str => str.toUpperCase())
    .trim();
}

