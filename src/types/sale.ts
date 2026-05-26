import type { DocumentLine } from './common';

export interface Sale {
  id: string;
  numero?: string;
  fecha: string;
  cliente?: string;
  clienteId?: string;
  lineas: DocumentLine[];
  subtotal: number;
  total: number;
  notas?: string;
  createdAt: string;
}

export interface CreateSaleDto {
  numero?: string;
  fecha: string;
  cliente?: string;
  clienteId?: string;
  lineas: Array<{
    productId: string;
    cantidad: number;
    precioUnitario: number;
  }>;
  notas?: string;
}

export interface SaleFilters {
  search?: string;
  fechaDesde?: string;
  fechaHasta?: string;
  productId?: string;
}
