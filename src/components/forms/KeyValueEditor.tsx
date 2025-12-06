import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Input } from './FormField';

interface KeyValueEditorProps {
  value: Record<string, string>;
  onChange: (value: Record<string, string>) => void;
  keyPlaceholder?: string;
  valuePlaceholder?: string;
}

export function KeyValueEditor({ 
  value, 
  onChange, 
  keyPlaceholder = 'Key',
  valuePlaceholder = 'Value'
}: KeyValueEditorProps) {
  const [newKey, setNewKey] = useState('');
  const [newValue, setNewValue] = useState('');

  const entries = Object.entries(value);

  const handleAdd = () => {
    if (newKey.trim() && !value[newKey.trim()]) {
      onChange({ ...value, [newKey.trim()]: newValue });
      setNewKey('');
      setNewValue('');
    }
  };

  const handleRemove = (key: string) => {
    const { [key]: _, ...rest } = value;
    onChange(rest);
  };

  const handleUpdate = (oldKey: string, newVal: string) => {
    onChange({ ...value, [oldKey]: newVal });
  };

  return (
    <div className="space-y-2">
      {entries.map(([k, v]) => (
        <div key={k} className="flex gap-2">
          <Input 
            value={k} 
            disabled 
            className="w-1/3 bg-gray-50"
          />
          <Input
            value={v}
            onChange={(e) => handleUpdate(k, e.target.value)}
            placeholder={valuePlaceholder}
            className="flex-1"
          />
          <button
            onClick={() => handleRemove(k)}
            className="p-2 text-red-500 hover:bg-red-50 rounded"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ))}
      
      <div className="flex gap-2">
        <Input
          value={newKey}
          onChange={(e) => setNewKey(e.target.value)}
          placeholder={keyPlaceholder}
          className="w-1/3"
        />
        <Input
          value={newValue}
          onChange={(e) => setNewValue(e.target.value)}
          placeholder={valuePlaceholder}
          className="flex-1"
        />
        <button
          onClick={handleAdd}
          disabled={!newKey.trim()}
          className="p-2 text-blue-500 hover:bg-blue-50 rounded disabled:opacity-50"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

