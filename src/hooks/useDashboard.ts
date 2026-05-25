import { useCallback, useEffect, useState } from 'react';
import type { DashboardData, DashboardQuery } from '../types/dashboard';
import { getDashboard } from '../api/dashboard.api';
import { unwrap } from '../api/client';

export function useDashboard(query: DashboardQuery) {
  const { period, fechaDesde, fechaHasta } = query;
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getDashboard({ period, fechaDesde, fechaHasta });
      setData(unwrap(result));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error al cargar dashboard');
    } finally {
      setLoading(false);
    }
  }, [period, fechaDesde, fechaHasta]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, reload: load };
}
