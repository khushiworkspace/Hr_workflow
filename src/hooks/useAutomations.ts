import { useState, useEffect } from 'react';
import { AutomationAction } from '@/types';
import { fetchAutomations } from '@/api/automations';

export function useAutomations() {
  const [automations, setAutomations] = useState<AutomationAction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const loadAutomations = async () => {
      try {
        setIsLoading(true);
        const data = await fetchAutomations();
        if (mounted) {
          setAutomations(data);
          setError(null);
        }
      } catch (err) {
        if (mounted) {
          setError(err instanceof Error ? err.message : 'Failed to load automations');
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    };

    loadAutomations();

    return () => {
      mounted = false;
    };
  }, []);

  const getAutomationById = (id: string) => automations.find(a => a.id === id);

  return { automations, isLoading, error, getAutomationById };
}

