
import { TaskNodeData } from '@/types';
import { FormField, Input, Textarea } from './FormField';
import { KeyValueEditor } from './KeyValueEditor';

interface TaskNodeFormProps {
  data: TaskNodeData;
  onChange: (data: Partial<TaskNodeData>) => void;
}

export function TaskNodeForm({ data, onChange }: TaskNodeFormProps) {
  return (
    <div className="space-y-4">
      <FormField label="Node Label" required>
        <Input
          value={data.label}
          onChange={(e) => onChange({ label: e.target.value })}
          placeholder="Enter node label"
        />
      </FormField>

      <FormField label="Task Title" required>
        <Input
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g., Collect Documents"
        />
      </FormField>

      <FormField label="Description">
        <Textarea
          value={data.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="Describe the task..."
        />
      </FormField>

      <FormField label="Assignee">
        <Input
          value={data.assignee}
          onChange={(e) => onChange({ assignee: e.target.value })}
          placeholder="e.g., john.doe@company.com"
        />
      </FormField>

      <FormField label="Due Date">
        <Input
          type="date"
          value={data.dueDate}
          onChange={(e) => onChange({ dueDate: e.target.value })}
        />
      </FormField>

      <FormField label="Custom Fields">
        <KeyValueEditor
          value={data.customFields || {}}
          onChange={(customFields) => onChange({ customFields })}
          keyPlaceholder="Field name"
          valuePlaceholder="Field value"
        />
      </FormField>
    </div>
  );
}

