import { useCallback, useEffect, useState } from 'react';
import type { Purchase, CreatePurchaseDto, PurchaseFilters } from '../types/purchase';
import { listPurchases, createPurchase } from '../api/purchases.api';
import { unwrap } from '../api/client';

export function usePurchases(filters?: PurchaseFilters) {
  const search = filters?.search;
  const fechaDesde = filters?.fechaDesde;
  const fechaHasta = filters?.fechaHasta;
  const productId = filters?.productId;
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await listPurchases({
        search,
        fechaDesde,
        fechaHasta,
        productId,
      });
      setPurchases(unwrap(result));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error al cargar compras');
    } finally {
      setLoading(false);
    }
  }, [search, fechaDesde, fechaHasta, productId]);

  useEffect(() => {
    load();
  }, [load]);

  const addPurchase = async (dto: CreatePurchaseDto) => {
    const result = await createPurchase(dto);
    if (!result.ok) {
      throw new Error(result.message);
    }
    await load();
    return result.data;
  };

  return { purchases, loading, error, reload: load, addPurchase };
}
