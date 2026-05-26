import type { SunatUnitCode } from '../constants/sunatUnits';

export interface Product {
  id: string;
  codigo?: string;
  nombre: string;
  categoryId?: string;
  unidadCodigo: SunatUnitCode;
  unidadNombre: string;
  stockActual: number;
  costoPromedio: number;
  precioVenta?: number;
  stockMinimo?: number;
  activo: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductDto {
  codigo?: string;
  nombre: string;
  categoryId?: string;
  unidadCodigo: SunatUnitCode;
  precioVenta?: number;
  stockMinimo?: number;
  stockInicial?: number;
  costoInicial?: number;
  skipInitialMovement?: boolean;
}

export interface UpdateProductDto {
  codigo?: string;
  nombre?: string;
  categoryId?: string;
  unidadCodigo?: SunatUnitCode;
  precioVenta?: number;
  stockMinimo?: number;
  activo?: boolean;
}

export interface ProductFilters {
  search?: string;
  lowStockOnly?: boolean;
  categoryId?: string;
}
