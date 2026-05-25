import { useCallback, useEffect, useState } from 'react';
import type { KardexMovement, KardexFilters } from '../types/kardex';
import { listKardexMovements } from '../api/kardex.api';
import { unwrap } from '../api/client';

export function useKardex(filters?: KardexFilters) {
  const search = filters?.search;
  const fechaDesde = filters?.fechaDesde;
  const fechaHasta = filters?.fechaHasta;
  const productId = filters?.productId;
  const tipo = filters?.tipo;
  const [movements, setMovements] = useState<KardexMovement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await listKardexMovements({
        search,
        fechaDesde,
        fechaHasta,
        productId,
        tipo,
      });
      setMovements(unwrap(result));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error al cargar kardex');
    } finally {
      setLoading(false);
    }
  }, [search, fechaDesde, fechaHasta, productId, tipo]);

  useEffect(() => {
    load();
  }, [load]);

  return { movements, loading, error, reload: load };
}
