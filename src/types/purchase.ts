import type { DocumentLine } from './common';

export interface Purchase {
  id: string;
  numero?: string;
  fecha: string;
  proveedor?: string;
  proveedorId?: string;
  lineas: DocumentLine[];
  subtotal: number;
  total: number;
  notas?: string;
  createdAt: string;
}

export interface CreatePurchaseDto {
  numero?: string;
  fecha: string;
  proveedor?: string;
  proveedorId?: string;
  lineas: Array<{
    productId: string;
    cantidad: number;
    precioUnitario: number;
  }>;
  notas?: string;
}

export interface PurchaseFilters {
  search?: string;
  fechaDesde?: string;
  fechaHasta?: string;
  productId?: string;
}
