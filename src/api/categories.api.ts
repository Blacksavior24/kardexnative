import type { Category, CreateCategoryDto } from '../types/category';
import type { ApiResult } from '../types/common';
import { apiClient } from './client';
import { generateId } from '../utils/format';
import { matchesSearch } from '../utils/filters';
import { getUserCollection, setUserCollection } from './tenant';

export async function listCategories(): Promise<ApiResult<Category[]>> {
  await apiClient.delay();
  let items = await getUserCollection<Category>('categories');
  items = items.filter(c => c.activo !== false);
  items.sort((a, b) => a.nombre.localeCompare(b.nombre));
  return apiClient.success(items);
}

export async function createCategory(
  dto: CreateCategoryDto,
): Promise<ApiResult<Category>> {
  await apiClient.delay();
  if (!dto.nombre?.trim()) {
    return apiClient.error('VALIDATION_ERROR', 'El nombre es obligatorio');
  }
  const category: Category = {
    id: generateId(),
    nombre: dto.nombre.trim(),
    activo: true,
    createdAt: new Date().toISOString(),
  };
  const items = await getUserCollection<Category>('categories');
  items.push(category);
  await setUserCollection('categories', items);
  return apiClient.success(category);
}
