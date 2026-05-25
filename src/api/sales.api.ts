import type { Sale, CreateSaleDto, SaleFilters } from '../types/sale';
import type { Product } from '../types/product';
import type { ApiResult } from '../types/common';
import { apiClient } from './client';
import { getCollection, setCollection, STORAGE_KEYS } from './storage';
import { generateId } from '../utils/format';
import { matchesSearch, isInDateRange } from '../utils/filters';
import { calcLineSubtotal, roundMoney } from '../utils/stock';
import { appendKardexMovement } from './kardex.api';
import { seedIfNeeded } from './seed';

export async function listSales(
  filters?: SaleFilters,
): Promise<ApiResult<Sale[]>> {
  await apiClient.delay();
  await seedIfNeeded();
  let items = await getCollection<Sale>(STORAGE_KEYS.sales);

  if (filters?.search) {
    items = items.filter(
      s =>
        matchesSearch(s.cliente, filters.search) ||
        matchesSearch(s.numero, filters.search),
    );
  }
  if (filters?.fechaDesde || filters?.fechaHasta) {
    items = items.filter(s =>
      isInDateRange(s.fecha, filters.fechaDesde, filters.fechaHasta),
    );
  }
  if (filters?.productId) {
    items = items.filter(s =>
      s.lineas.some(l => l.productId === filters.productId),
    );
  }

  items.sort(
    (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime(),
  );
  return apiClient.success(items);
}

export async function createSale(dto: CreateSaleDto): Promise<ApiResult<Sale>> {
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
    if (product.stockActual < line.cantidad) {
      return apiClient.error(
        'INSUFFICIENT_STOCK',
        `Stock insuficiente para ${product.nombre}. Disponible: ${product.stockActual}`,
      );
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
  const saleId = generateId();
  const now = new Date().toISOString();

  const sale: Sale = {
    id: saleId,
    numero: dto.numero,
    fecha: dto.fecha,
    cliente: dto.cliente,
    lineas,
    subtotal,
    total: subtotal,
    notas: dto.notas,
    createdAt: now,
  };

  for (const line of lineas) {
    const idx = products.findIndex(p => p.id === line.productId);
    const product = products[idx];
    const costoSalida = product.costoPromedio;
    const newStock = product.stockActual - line.cantidad;

    products[idx] = {
      ...product,
      stockActual: newStock,
      updatedAt: now,
    };

    await appendKardexMovement({
      productId: product.id,
      productNombre: product.nombre,
      tipo: 'VENTA',
      fecha: dto.fecha,
      cantidadEntrada: 0,
      cantidadSalida: line.cantidad,
      costoUnitario: costoSalida,
      totalCosto: roundMoney(line.cantidad * costoSalida),
      saldoCantidad: newStock,
      saldoValor: roundMoney(newStock * product.costoPromedio),
      referenciaId: saleId,
      referenciaTipo: 'sale',
    });
  }

  await setCollection(STORAGE_KEYS.products, products);
  const sales = await getCollection<Sale>(STORAGE_KEYS.sales);
  sales.push(sale);
  await setCollection(STORAGE_KEYS.sales, sales);

  return apiClient.success(sale);
}
