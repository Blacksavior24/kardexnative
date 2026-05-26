import type { Client, CreateClientDto, ClientFilters } from '../types/client';
import type { ApiResult } from '../types/common';
import { apiClient } from './client';
import { generateId } from '../utils/format';
import { matchesSearch } from '../utils/filters';
import { getUserCollection, setUserCollection } from './tenant';

export async function listClients(
  filters?: ClientFilters,
): Promise<ApiResult<Client[]>> {
  await apiClient.delay();
  let items = await getUserCollection<Client>('clients');
  items = items.filter(c => c.activo !== false);
  if (filters?.search) {
    items = items.filter(
      c =>
        matchesSearch(c.nombre, filters.search) ||
        matchesSearch(c.documento, filters.search) ||
        matchesSearch(c.telefono, filters.search),
    );
  }
  items.sort((a, b) => a.nombre.localeCompare(b.nombre));
  return apiClient.success(items);
}

export async function createClient(
  dto: CreateClientDto,
): Promise<ApiResult<Client>> {
  await apiClient.delay();
  if (!dto.nombre?.trim()) {
    return apiClient.error('VALIDATION_ERROR', 'El nombre es obligatorio');
  }
  const client: Client = {
    id: generateId(),
    nombre: dto.nombre.trim(),
    documento: dto.documento?.trim(),
    telefono: dto.telefono?.trim(),
    email: dto.email?.trim(),
    notas: dto.notas?.trim(),
    activo: true,
    createdAt: new Date().toISOString(),
  };
  const items = await getUserCollection<Client>('clients');
  items.push(client);
  await setUserCollection('clients', items);
  return apiClient.success(client);
}
