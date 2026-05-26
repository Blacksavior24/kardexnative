import { useCallback, useEffect, useState } from 'react';
import type { Supplier, SupplierFilters, CreateSupplierDto } from '../types/supplier';
import { listSuppliers, createSupplier } from '../api/suppliers.api';
import { unwrap } from '../api/client';

export function useSuppliers(filters?: SupplierFilters) {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await listSuppliers(filters);
      setSuppliers(unwrap(result));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error al cargar proveedores');
    } finally {
      setLoading(false);
    }
  }, [filters?.search]);

  useEffect(() => {
    reload();
  }, [reload]);

  const addSupplier = useCallback(
    async (dto: CreateSupplierDto) => {
      const result = await createSupplier(dto);
      const created = unwrap(result);
      await reload();
      return created;
    },
    [reload],
  );

  return { suppliers, loading, error, reload, addSupplier };
}
