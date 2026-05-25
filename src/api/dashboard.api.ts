import dayjs from 'dayjs';
import type { DashboardData, DashboardQuery } from '../types/dashboard';
import type { ApiResult } from '../types/common';
import type { Product } from '../types/product';
import type { Sale } from '../types/sale';
import type { Purchase } from '../types/purchase';
import type { KardexMovement } from '../types/kardex';
import { apiClient } from './client';
import { getCollection, STORAGE_KEYS } from './storage';
import { getPeriodRange, isInDateRange } from '../utils/filters';
import { isLowStock, roundMoney } from '../utils/stock';
import { seedIfNeeded } from './seed';

function filterByPeriod<T extends { fecha: string }>(
  items: T[],
  query: DashboardQuery,
): T[] {
  const range =
    query.period === 'all'
      ? { desde: query.fechaDesde, hasta: query.fechaHasta }
      : getPeriodRange(query.period);

  return items.filter(item =>
    isInDateRange(item.fecha, range.desde, range.hasta),
  );
}

export async function getDashboard(
  query: DashboardQuery,
): Promise<ApiResult<DashboardData>> {
  await apiClient.delay();
  await seedIfNeeded();

  const [products, purchases, sales, movements] = await Promise.all([
    getCollection<Product>(STORAGE_KEYS.products),
    getCollection<Purchase>(STORAGE_KEYS.purchases),
    getCollection<Sale>(STORAGE_KEYS.sales),
    getCollection<KardexMovement>(STORAGE_KEYS.kardexMovements),
  ]);

  const filteredPurchases = filterByPeriod(purchases, query);
  const filteredSales = filterByPeriod(sales, query);
  const filteredMovements = filterByPeriod(movements, query);

  const totalVentas = roundMoney(
    filteredSales.reduce((s, x) => s + x.total, 0),
  );
  const totalCompras = roundMoney(
    filteredPurchases.reduce((s, x) => s + x.total, 0),
  );

  let costoVentas = 0;
  for (const m of filteredMovements) {
    if (m.tipo === 'VENTA') {
      costoVentas += m.totalCosto;
    }
  }
  costoVentas = roundMoney(costoVentas);

  const margenBruto = roundMoney(totalVentas - costoVentas);
  const productosStockBajo = products.filter(p =>
    isLowStock(p.stockActual, p.stockMinimo),
  ).length;
  const valorInventario = roundMoney(
    products.reduce((s, p) => s + p.stockActual * p.costoPromedio, 0),
  );

  const monthlyChart = [];
  for (let i = 5; i >= 0; i--) {
    const month = dayjs().subtract(i, 'month');
    const label = month.format('MMM');
    const desde = month.startOf('month').toISOString();
    const hasta = month.endOf('month').toISOString();

    const ventasMes = sales
      .filter(s => isInDateRange(s.fecha, desde, hasta))
      .reduce((sum, s) => sum + s.total, 0);
    const comprasMes = purchases
      .filter(p => isInDateRange(p.fecha, desde, hasta))
      .reduce((sum, p) => sum + p.total, 0);

    monthlyChart.push({
      label,
      ventas: roundMoney(ventasMes),
      compras: roundMoney(comprasMes),
    });
  }

  const productTotals = new Map<string, { label: string; value: number }>();
  for (const sale of filteredSales) {
    for (const line of sale.lineas) {
      const existing = productTotals.get(line.productId);
      if (existing) {
        existing.value += line.subtotal;
      } else {
        productTotals.set(line.productId, {
          label: line.productNombre,
          value: line.subtotal,
        });
      }
    }
  }

  const topProducts = Array.from(productTotals.values())
    .sort((a, b) => b.value - a.value)
    .slice(0, 5)
    .map(p => ({ label: p.label, value: roundMoney(p.value) }));

  return apiClient.success({
    kpis: {
      totalVentas,
      totalCompras,
      margenBruto,
      productosStockBajo,
      valorInventario,
    },
    monthlyChart,
    topProducts,
  });
}
