import { useEffect, useState } from 'react';
import { fetchCatalog } from '@/services/api-client';
import type { Catalog } from '@/services/catalog';

const useData = <Key extends keyof Catalog>(endpoint: Key, query = '') => {
  const [data, setData] = useState<Catalog[Key][]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');

    fetchCatalog(endpoint, query, controller.signal)
      .then(result => {
        if (!controller.signal.aborted) setData(result);
      })
      .catch(error => {
        if (!controller.signal.aborted) {
          setError(error instanceof Error ? error.message : 'Could not load the catalog.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [endpoint, query, attempt]);

  return { data, error, loading, retry: () => setAttempt(value => value + 1) };
};

export default useData;
