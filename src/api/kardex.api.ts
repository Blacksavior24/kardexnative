import type { KardexMovement, KardexFilters } from '../types/kardex';
import type { Product } from '../types/product';
import type { ApiResult } from '../types/common';
import { apiClient } from './client';
import { generateId } from '../utils/format';
import { matchesSearch, isInDateRange } from '../utils/filters';
import { roundMoney } from '../utils/stock';
import { getUserCollection, setUserCollection } from './tenant';

export async function listKardexMovements(
  filters?: KardexFilters,
): Promise<ApiResult<KardexMovement[]>> {
  await apiClient.delay();
  let items = await getUserCollection<KardexMovement>('kardexMovements');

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
  const items = await getUserCollection<KardexMovement>('kardexMovements');
  const record: KardexMovement = {
    ...movement,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };
  items.push(record);
  await setUserCollection('kardexMovements', items);
  return record;
}

export async function appendInitialMovement(
  product: Product,
  cantidad: number,
  costoUnitario: number,
  fecha?: string,
): Promise<KardexMovement | null> {
  if (cantidad <= 0) {
    return null;
  }
  const movementDate = fecha ?? new Date().toISOString();
  const totalCosto = roundMoney(cantidad * costoUnitario);
  return appendKardexMovement({
    productId: product.id,
    productNombre: product.nombre,
    tipo: 'INICIAL',
    fecha: movementDate,
    cantidadEntrada: cantidad,
    cantidadSalida: 0,
    costoUnitario: roundMoney(costoUnitario),
    totalCosto,
    saldoCantidad: product.stockActual,
    saldoValor: roundMoney(product.stockActual * product.costoPromedio),
    referenciaId: product.id,
    referenciaTipo: 'initial',
  });
}
