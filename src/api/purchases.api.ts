import type { Purchase, CreatePurchaseDto, PurchaseFilters } from '../types/purchase';
import type { Product } from '../types/product';
import type { ApiResult } from '../types/common';
import { apiClient } from './client';
import { getCollection, setCollection, STORAGE_KEYS } from './storage';
import { generateId } from '../utils/format';
import { matchesSearch, isInDateRange } from '../utils/filters';
import {
  calcWeightedAverageCost,
  calcLineSubtotal,
  roundMoney,
} from '../utils/stock';
import { appendKardexMovement } from './kardex.api';
import { seedIfNeeded } from './seed';

export async function listPurchases(
  filters?: PurchaseFilters,
): Promise<ApiResult<Purchase[]>> {
  await apiClient.delay();
  await seedIfNeeded();
  let items = await getCollection<Purchase>(STORAGE_KEYS.purchases);

  if (filters?.search) {
    items = items.filter(
      p =>
        matchesSearch(p.proveedor, filters.search) ||
        matchesSearch(p.numero, filters.search),
    );
  }
  if (filters?.fechaDesde || filters?.fechaHasta) {
    items = items.filter(p =>
      isInDateRange(p.fecha, filters.fechaDesde, filters.fechaHasta),
    );
  }
  if (filters?.productId) {
    items = items.filter(p =>
      p.lineas.some(l => l.productId === filters.productId),
    );
  }

  items.sort(
    (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime(),
  );
  return apiClient.success(items);
}

export async function createPurchase(
  dto: CreatePurchaseDto,
): Promise<ApiResult<Purchase>> {
  await apiClient.delay(350);
  await seedIfNeeded();

  if (!dto.fecha) {
    return apiClient.error('VALIDATION_ERROR', 'La fecha es obligatoria');
  }
  if (!dto.lineas?.length) {
    return apiClient.error('VALIDATION_ERROR', 'Agrega al menos una línea');
  }

  const products = await getCollection<Product>(STORAGE_KEYS.products);
  const lineas = [];

  for (const line of dto.lineas) {
    const product = products.find(p => p.id === line.productId);
    if (!product) {
      return apiClient.error(
        'PRODUCT_NOT_FOUND',
        `Producto no encontrado: ${line.productId}`,
      );
    }
    if (line.cantidad <= 0) {
      return apiClient.error('VALIDATION_ERROR', 'Cantidad inválida');
    }
    lineas.push({
      productId: product.id,
      productNombre: product.nombre,
      unidadCodigo: product.unidadCodigo,
      unidadNombre: product.unidadNombre,
      cantidad: line.cantidad,
      precioUnitario: line.precioUnitario,
      subtotal: calcLineSubtotal(line.cantidad, line.precioUnitario),
    });
  }

  const subtotal = roundMoney(lineas.reduce((s, l) => s + l.subtotal, 0));
  const purchaseId = generateId();
  const now = new Date().toISOString();

  const purchase: Purchase = {
    id: purchaseId,
    numero: dto.numero,
    fecha: dto.fecha,
    proveedor: dto.proveedor,
    lineas,
    subtotal,
    total: subtotal,
    notas: dto.notas,
    createdAt: now,
  };

  for (const line of lineas) {
    const idx = products.findIndex(p => p.id === line.productId);
    const product = products[idx];
    const newStock = product.stockActual + line.cantidad;
    const newCost = calcWeightedAverageCost(
      product.stockActual,
      product.costoPromedio,
      line.cantidad,
      line.precioUnitario,
    );
    products[idx] = {
      ...product,
      stockActual: newStock,
      costoPromedio: roundMoney(newCost),
      updatedAt: now,
    };

    await appendKardexMovement({
      productId: product.id,
      productNombre: product.nombre,
      tipo: 'COMPRA',
      fecha: dto.fecha,
      cantidadEntrada: line.cantidad,
      cantidadSalida: 0,
      costoUnitario: line.precioUnitario,
      totalCosto: line.subtotal,
      saldoCantidad: products[idx].stockActual,
      saldoValor: roundMoney(
        products[idx].stockActual * products[idx].costoPromedio,
      ),
      referenciaId: purchaseId,
      referenciaTipo: 'purchase',
    });
  }

  await setCollection(STORAGE_KEYS.products, products);
  const purchases = await getCollection<Purchase>(STORAGE_KEYS.purchases);
  purchases.push(purchase);
  await setCollection(STORAGE_KEYS.purchases, purchases);

  return apiClient.success(purchase);
}
