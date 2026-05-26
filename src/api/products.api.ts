import { getSunatUnit } from '../constants/sunatUnits';
import type {
  Product,
  CreateProductDto,
  UpdateProductDto,
  ProductFilters,
} from '../types/product';
import type { ApiResult } from '../types/common';
import { apiClient } from './client';
import { generateId } from '../utils/format';
import { matchesSearch } from '../utils/filters';
import { isLowStock, roundMoney } from '../utils/stock';
import { getUserCollection, setUserCollection } from './tenant';
import { appendInitialMovement } from './kardex.api';

export async function listProducts(
  filters?: ProductFilters,
): Promise<ApiResult<Product[]>> {
  await apiClient.delay();
  let items = await getUserCollection<Product>('products');
  items = items.filter(p => p.activo !== false);

  if (filters?.search) {
    items = items.filter(
      p =>
        matchesSearch(p.nombre, filters.search) ||
        matchesSearch(p.codigo, filters.search),
    );
  }
  if (filters?.lowStockOnly) {
    items = items.filter(p => isLowStock(p.stockActual, p.stockMinimo));
  }
  if (filters?.categoryId) {
    items = items.filter(p => p.categoryId === filters.categoryId);
  }

  items.sort((a, b) => a.nombre.localeCompare(b.nombre));
  return apiClient.success(items);
}

export async function getProduct(id: string): Promise<ApiResult<Product>> {
  await apiClient.delay();
  const items = await getUserCollection<Product>('products');
  const product = items.find(p => p.id === id);
  if (!product) {
    return apiClient.error('PRODUCT_NOT_FOUND', 'Producto no encontrado');
  }
  return apiClient.success(product);
}

export async function createProduct(
  dto: CreateProductDto,
): Promise<ApiResult<Product>> {
  await apiClient.delay();

  if (!dto.nombre?.trim()) {
    return apiClient.error('VALIDATION_ERROR', 'El nombre es obligatorio');
  }

  const unit = getSunatUnit(dto.unidadCodigo);
  const now = new Date().toISOString();
  const stockInicial = dto.stockInicial ?? 0;
  const costoInicial = dto.costoInicial ?? 0;

  const product: Product = {
    id: generateId(),
    codigo: dto.codigo?.trim(),
    nombre: dto.nombre.trim(),
    categoryId: dto.categoryId,
    unidadCodigo: unit.codigo,
    unidadNombre: unit.nombre,
    stockActual: stockInicial,
    costoPromedio: roundMoney(costoInicial),
    precioVenta: dto.precioVenta,
    stockMinimo: dto.stockMinimo,
    activo: true,
    createdAt: now,
    updatedAt: now,
  };

  const items = await getUserCollection<Product>('products');
  items.push(product);
  await setUserCollection('products', items);

  if (stockInicial > 0 && !dto.skipInitialMovement) {
    await appendInitialMovement(product, stockInicial, costoInicial, now);
  }

  return apiClient.success(product);
}

export async function updateProduct(
  id: string,
  dto: UpdateProductDto,
): Promise<ApiResult<Product>> {
  await apiClient.delay();
  const items = await getUserCollection<Product>('products');
  const index = items.findIndex(p => p.id === id);
  if (index < 0) {
    return apiClient.error('PRODUCT_NOT_FOUND', 'Producto no encontrado');
  }

  const current = items[index];
  const unit = dto.unidadCodigo ? getSunatUnit(dto.unidadCodigo) : null;

  const updated: Product = {
    ...current,
    codigo: dto.codigo !== undefined ? dto.codigo : current.codigo,
    nombre: dto.nombre?.trim() ?? current.nombre,
    categoryId: dto.categoryId !== undefined ? dto.categoryId : current.categoryId,
    unidadCodigo: unit?.codigo ?? current.unidadCodigo,
    unidadNombre: unit?.nombre ?? current.unidadNombre,
    precioVenta: dto.precioVenta ?? current.precioVenta,
    stockMinimo: dto.stockMinimo ?? current.stockMinimo,
    activo: dto.activo ?? current.activo,
    updatedAt: new Date().toISOString(),
  };

  items[index] = updated;
  await setUserCollection('products', items);
  return apiClient.success(updated);
}
