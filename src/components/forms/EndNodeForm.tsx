
import { EndNodeData } from '@/types';
import { FormField, Input, Toggle } from './FormField';

interface EndNodeFormProps {
  data: EndNodeData;
  onChange: (data: Partial<EndNodeData>) => void;
}

export function EndNodeForm({ data, onChange }: EndNodeFormProps) {
  return (
    <div className="space-y-4">
      <FormField label="Node Label" required>
        <Input
          value={data.label}
          onChange={(e) => onChange({ label: e.target.value })}
          placeholder="Enter node label"
        />
      </FormField>

      <FormField label="End Message">
        <Input
          value={data.message}
          onChange={(e) => onChange({ message: e.target.value })}
          placeholder="e.g., Workflow completed successfully"
        />
      </FormField>

      <div className="pt-2">
        <Toggle
          checked={data.showSummary}
          onChange={(showSummary) => onChange({ showSummary })}
          label="Show workflow summary"
        />
        <p className="text-xs text-gray-500 mt-1 ml-12">
          Display a summary of all completed steps at the end
        </p>
      </div>
    </div>
  );
}

