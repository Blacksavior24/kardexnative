import { useCallback, useEffect, useState } from 'react';
import type { Category } from '../types/category';
import { listCategories, createCategory } from '../api/categories.api';
import { unwrap } from '../api/client';

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await listCategories();
      setCategories(unwrap(result));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error al cargar categorías');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const addCategory = useCallback(
    async (nombre: string) => {
      const result = await createCategory({ nombre });
      const created = unwrap(result);
      await reload();
      return created;
    },
    [reload],
  );

  return { categories, loading, error, reload, addCategory };
}
