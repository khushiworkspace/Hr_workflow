
import { StartNodeData } from '@/types';
import { FormField, Input } from './FormField';
import { KeyValueEditor } from './KeyValueEditor';

interface StartNodeFormProps {
  data: StartNodeData;
  onChange: (data: Partial<StartNodeData>) => void;
}

export function StartNodeForm({ data, onChange }: StartNodeFormProps) {
  return (
    <div className="space-y-4">
      <FormField label="Node Label" required>
        <Input
          value={data.label}
          onChange={(e) => onChange({ label: e.target.value })}
          placeholder="Enter node label"
        />
      </FormField>

      <FormField label="Start Title">
        <Input
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g., Employee Onboarding"
        />
      </FormField>

      <FormField label="Metadata (Key-Value Pairs)">
        <KeyValueEditor
          value={data.metadata || {}}
          onChange={(metadata) => onChange({ metadata })}
          keyPlaceholder="Field name"
          valuePlaceholder="Default value"
        />
      </FormField>
    </div>
  );
}

