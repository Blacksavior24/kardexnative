import type { SunatUnitCode } from '../constants/sunatUnits';

export type ApiErrorCode =
  | 'PRODUCT_NOT_FOUND'
  | 'INSUFFICIENT_STOCK'
  | 'VALIDATION_ERROR'
  | 'NOT_FOUND';

export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; code: ApiErrorCode; message: string };

export interface DocumentLine {
  productId: string;
  productNombre: string;
  unidadCodigo: SunatUnitCode;
  unidadNombre: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export type DatePeriod = 'today' | 'month' | 'all';
