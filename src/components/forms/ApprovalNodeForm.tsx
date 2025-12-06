
import { ApprovalNodeData } from '@/types';
import { FormField, Input, Select } from './FormField';

interface ApprovalNodeFormProps {
  data: ApprovalNodeData;
  onChange: (data: Partial<ApprovalNodeData>) => void;
}

const APPROVER_ROLES = [
  { value: 'Manager', label: 'Manager' },
  { value: 'HRBP', label: 'HRBP' },
  { value: 'Director', label: 'Director' },
  { value: 'VP', label: 'VP' },
  { value: 'Custom', label: 'Custom Role' },
];

export function ApprovalNodeForm({ data, onChange }: ApprovalNodeFormProps) {
  return (
    <div className="space-y-4">
      <FormField label="Node Label" required>
        <Input
          value={data.label}
          onChange={(e) => onChange({ label: e.target.value })}
          placeholder="Enter node label"
        />
      </FormField>

      <FormField label="Approval Title" required>
        <Input
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g., Manager Approval"
        />
      </FormField>

      <FormField label="Approver Role" required>
        <Select
          value={data.approverRole}
          onChange={(e) => onChange({ 
            approverRole: e.target.value as ApprovalNodeData['approverRole']
          })}
          options={APPROVER_ROLES}
        />
      </FormField>

      {data.approverRole === 'Custom' && (
        <FormField label="Custom Approver">
          <Input
            value={data.customApprover || ''}
            onChange={(e) => onChange({ customApprover: e.target.value })}
            placeholder="Enter custom approver role or email"
          />
        </FormField>
      )}

      <FormField label="Auto-Approve Threshold ($)">
        <Input
          type="number"
          min={0}
          value={data.autoApproveThreshold}
          onChange={(e) => onChange({ 
            autoApproveThreshold: parseInt(e.target.value) || 0 
          })}
          placeholder="0 = no auto-approve"
        />
        <p className="text-xs text-gray-500 mt-1">
          Requests below this amount will be auto-approved (0 = disabled)
        </p>
      </FormField>

      <FormField label="Escalation Days">
        <Input
          type="number"
          min={0}
          value={data.escalationDays || ''}
          onChange={(e) => onChange({ 
            escalationDays: parseInt(e.target.value) || undefined 
          })}
          placeholder="Days before escalation"
        />
        <p className="text-xs text-gray-500 mt-1">
          Days to wait before escalating to next level (optional)
        </p>
      </FormField>
    </div>
  );
}

