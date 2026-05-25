import { useCallback, useEffect, useState } from 'react';
import type { Sale, CreateSaleDto, SaleFilters } from '../types/sale';
import { listSales, createSale } from '../api/sales.api';
import { unwrap } from '../api/client';

export function useSales(filters?: SaleFilters) {
  const search = filters?.search;
  const fechaDesde = filters?.fechaDesde;
  const fechaHasta = filters?.fechaHasta;
  const productId = filters?.productId;
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await listSales({
        search,
        fechaDesde,
        fechaHasta,
        productId,
      });
      setSales(unwrap(result));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error al cargar ventas');
    } finally {
      setLoading(false);
    }
  }, [search, fechaDesde, fechaHasta, productId]);

  useEffect(() => {
    load();
  }, [load]);

  const addSale = async (dto: CreateSaleDto) => {
    const result = await createSale(dto);
    if (!result.ok) {
      throw new Error(result.message);
    }
    await load();
    return result.data;
  };

  return { sales, loading, error, reload: load, addSale };
}
