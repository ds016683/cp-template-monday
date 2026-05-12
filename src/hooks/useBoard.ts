import { useEffect, useState } from 'react';
import { loadBoard, type MondayLoadResult } from '../lib/monday';

interface UseBoardState {
  data: MondayLoadResult | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useBoard(): UseBoardState {
  const [data, setData] = useState<MondayLoadResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    loadBoard()
      .then(res => {
        if (!cancelled) {
          setData(res);
          setLoading(false);
        }
      })
      .catch(e => {
        if (!cancelled) {
          setError(e?.message ?? 'Failed to load board');
          setLoading(false);
        }
      });
    return () => { cancelled = true; };
  }, [tick]);

  return { data, loading, error, refetch: () => setTick(t => t + 1) };
}
