import { AutomationAction } from '@/types';

const API_BASE = 'http://localhost:3001';

// Mock data fallback if API is not available
const mockAutomations: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject', 'body'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'send_slack', label: 'Send Slack Message', params: ['channel', 'message'] },
  { id: 'create_ticket', label: 'Create Ticket', params: ['title', 'priority', 'assignee'] },
  { id: 'update_hris', label: 'Update HRIS', params: ['employeeId', 'field', 'value'] },
  { id: 'schedule_meeting', label: 'Schedule Meeting', params: ['participants', 'duration', 'title'] },
  { id: 'send_sms', label: 'Send SMS', params: ['phoneNumber', 'message'] },
  { id: 'assign_equipment', label: 'Assign Equipment', params: ['employeeId', 'equipmentType'] },
];

export async function fetchAutomations(): Promise<AutomationAction[]> {
  try {
    const response = await fetch(`${API_BASE}/automations`);
    if (!response.ok) throw new Error('Failed to fetch automations');
    return await response.json();
  } catch (error) {
    console.warn('Using mock automations data:', error);
    return mockAutomations;
  }
}

export async function getAutomationById(id: string): Promise<AutomationAction | undefined> {
  const automations = await fetchAutomations();
  return automations.find(a => a.id === id);
}

