import type { KardexMovement, KardexFilters } from '../types/kardex';
import type { ApiResult } from '../types/common';
import { apiClient } from './client';
import { getCollection, setCollection, STORAGE_KEYS } from './storage';
import { generateId } from '../utils/format';
import { matchesSearch, isInDateRange } from '../utils/filters';
import { seedIfNeeded } from './seed';

export async function listKardexMovements(
  filters?: KardexFilters,
): Promise<ApiResult<KardexMovement[]>> {
  await apiClient.delay();
  await seedIfNeeded();
  let items = await getCollection<KardexMovement>(STORAGE_KEYS.kardexMovements);

  if (filters?.productId) {
    items = items.filter(m => m.productId === filters.productId);
  }
  if (filters?.tipo) {
    items = items.filter(m => m.tipo === filters.tipo);
  }
  if (filters?.search) {
    items = items.filter(m => matchesSearch(m.productNombre, filters.search));
  }
  if (filters?.fechaDesde || filters?.fechaHasta) {
    items = items.filter(m =>
      isInDateRange(m.fecha, filters.fechaDesde, filters.fechaHasta),
    );
  }

  items.sort(
    (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime(),
  );
  return apiClient.success(items);
}

export async function appendKardexMovement(
  movement: Omit<KardexMovement, 'id' | 'createdAt'>,
): Promise<KardexMovement> {
  const items = await getCollection<KardexMovement>(STORAGE_KEYS.kardexMovements);
  const record: KardexMovement = {
    ...movement,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };
  items.push(record);
  await setCollection(STORAGE_KEYS.kardexMovements, items);
  return record;
}
