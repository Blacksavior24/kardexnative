import type { DatePeriod } from './common';

export interface DashboardKpis {
  totalVentas: number;
  totalCompras: number;
  margenBruto: number;
  productosStockBajo: number;
  valorInventario: number;
}

export interface MonthlyChartPoint {
  label: string;
  ventas: number;
  compras: number;
}

export interface ProductSalesSlice {
  label: string;
  value: number;
}

export interface DashboardData {
  kpis: DashboardKpis;
  monthlyChart: MonthlyChartPoint[];
  topProducts: ProductSalesSlice[];
}

export interface DashboardQuery {
  period: DatePeriod;
  fechaDesde?: string;
  fechaHasta?: string;
}
