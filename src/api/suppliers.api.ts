import type {
  Supplier,
  CreateSupplierDto,
  SupplierFilters,
} from '../types/supplier';
import type { ApiResult } from '../types/common';
import { apiClient } from './client';
import { generateId } from '../utils/format';
import { matchesSearch } from '../utils/filters';
import { getUserCollection, setUserCollection } from './tenant';

export async function listSuppliers(
  filters?: SupplierFilters,
): Promise<ApiResult<Supplier[]>> {
  await apiClient.delay();
  let items = await getUserCollection<Supplier>('suppliers');
  items = items.filter(s => s.activo !== false);
  if (filters?.search) {
    items = items.filter(
      s =>
        matchesSearch(s.nombre, filters.search) ||
        matchesSearch(s.documento, filters.search) ||
        matchesSearch(s.telefono, filters.search),
    );
  }
  items.sort((a, b) => a.nombre.localeCompare(b.nombre));
  return apiClient.success(items);
}

export async function createSupplier(
  dto: CreateSupplierDto,
): Promise<ApiResult<Supplier>> {
  await apiClient.delay();
  if (!dto.nombre?.trim()) {
    return apiClient.error('VALIDATION_ERROR', 'El nombre es obligatorio');
  }
  const supplier: Supplier = {
    id: generateId(),
    nombre: dto.nombre.trim(),
    documento: dto.documento?.trim(),
    telefono: dto.telefono?.trim(),
    email: dto.email?.trim(),
    notas: dto.notas?.trim(),
    activo: true,
    createdAt: new Date().toISOString(),
  };
  const items = await getUserCollection<Supplier>('suppliers');
  items.push(supplier);
  await setUserCollection('suppliers', items);
  return apiClient.success(supplier);
}
