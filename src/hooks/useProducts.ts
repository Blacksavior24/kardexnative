import { useCallback, useEffect, useState } from 'react';
import type { Product, CreateProductDto, ProductFilters } from '../types/product';
import { listProducts, createProduct } from '../api/products.api';
import { unwrap } from '../api/client';

export function useProducts(filters?: ProductFilters) {
  const search = filters?.search;
  const lowStockOnly = filters?.lowStockOnly;
  const categoryId = filters?.categoryId;
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const hasFilters =
        search !== undefined ||
        lowStockOnly !== undefined ||
        categoryId !== undefined;
      const result = await listProducts(
        hasFilters ? { search, lowStockOnly, categoryId } : undefined,
      );
      setProducts(unwrap(result));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error al cargar productos');
    } finally {
      setLoading(false);
    }
  }, [search, lowStockOnly, categoryId]);

  useEffect(() => {
    load();
  }, [load]);

  const addProduct = async (dto: CreateProductDto) => {
    const result = await createProduct(dto);
    if (!result.ok) {
      throw new Error(result.message);
    }
    await load();
    return result.data;
  };

  return { products, loading, error, reload: load, addProduct };
}
