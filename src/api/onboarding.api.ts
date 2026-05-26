import type { CompleteOnboardingDto } from '../types/onboarding';
import type { Category } from '../types/category';
import type { Product } from '../types/product';
import type { Client } from '../types/client';
import type { Supplier } from '../types/supplier';
import type { ApiResult } from '../types/common';
import { apiClient } from './client';
import { generateId } from '../utils/format';
import { getSunatUnit } from '../constants/sunatUnits';
import { roundMoney } from '../utils/stock';
import { setUserCollection } from './tenant';
import { appendInitialMovement } from './kardex.api';
import { setOnboardingComplete } from './auth.api';
import { getActiveUserId } from './tenant';

export async function completeOnboarding(
  dto: CompleteOnboardingDto,
): Promise<ApiResult<void>> {
  await apiClient.delay(400);

  if (!dto.products.length) {
    return apiClient.error(
      'VALIDATION_ERROR',
      'Agrega al menos un producto con stock inicial',
    );
  }

  for (const p of dto.products) {
    if (!p.nombre?.trim()) {
      return apiClient.error('VALIDATION_ERROR', 'Todos los productos necesitan nombre');
    }
    if (p.stockInicial < 0 || p.costoInicial < 0) {
      return apiClient.error('VALIDATION_ERROR', 'Stock y costo deben ser válidos');
    }
  }

  const now = new Date().toISOString();
  const categoryIdMap = new Map<string, string>();

  const categories: Category[] = dto.categories
    .filter(c => c.nombre?.trim())
    .map(c => {
      const id = generateId();
      categoryIdMap.set(c.tempId, id);
      return {
        id,
        nombre: c.nombre.trim(),
        activo: true,
        createdAt: now,
      };
    });

  const products: Product[] = dto.products.map(p => {
    const unit = getSunatUnit(p.unidadCodigo);
    const categoryId = p.categoryTempId
      ? categoryIdMap.get(p.categoryTempId)
      : undefined;
    return {
      id: generateId(),
      codigo: p.codigo?.trim(),
      nombre: p.nombre.trim(),
      categoryId,
      unidadCodigo: unit.codigo,
      unidadNombre: unit.nombre,
      stockActual: p.stockInicial,
      costoPromedio: roundMoney(p.costoInicial),
      precioVenta: p.precioVenta,
      stockMinimo: p.stockMinimo,
      activo: true,
      createdAt: now,
      updatedAt: now,
    };
  });

  const clients: Client[] = dto.clients
    .filter(c => c.nombre?.trim())
    .map(c => ({
      id: generateId(),
      nombre: c.nombre.trim(),
      telefono: c.telefono?.trim(),
      notas: c.notas?.trim(),
      activo: true,
      createdAt: now,
    }));

  const suppliers: Supplier[] = dto.suppliers
    .filter(s => s.nombre?.trim())
    .map(s => ({
      id: generateId(),
      nombre: s.nombre.trim(),
      telefono: s.telefono?.trim(),
      notas: s.notas?.trim(),
      activo: true,
      createdAt: now,
    }));

  await setUserCollection('categories', categories);
  await setUserCollection('products', products);
  await setUserCollection('clients', clients);
  await setUserCollection('suppliers', suppliers);
  await setUserCollection('purchases', []);
  await setUserCollection('sales', []);
  await setUserCollection('kardexMovements', []);

  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    const draft = dto.products[i];
    const qty = draft.stockInicial;
    const cost = draft.costoInicial;
    if (qty > 0) {
      await appendInitialMovement(product, qty, cost, now);
    }
  }

  const userId = await getActiveUserId();
  const result = await setOnboardingComplete(userId);
  if (!result.ok) {
    return result;
  }

  return apiClient.success(undefined);
}
