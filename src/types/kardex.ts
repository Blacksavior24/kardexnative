export type KardexMovementType = 'COMPRA' | 'VENTA';

export interface KardexMovement {
  id: string;
  productId: string;
  productNombre: string;
  tipo: KardexMovementType;
  fecha: string;
  cantidadEntrada: number;
  cantidadSalida: number;
  costoUnitario: number;
  totalCosto: number;
  saldoCantidad: number;
  saldoValor: number;
  referenciaId: string;
  referenciaTipo: 'purchase' | 'sale';
  createdAt: string;
}

export interface KardexFilters {
  productId?: string;
  tipo?: KardexMovementType;
  fechaDesde?: string;
  fechaHasta?: string;
  search?: string;
}
