export type KardexMovementType = 'INICIAL' | 'COMPRA' | 'VENTA';

export type KardexReferenciaTipo = 'initial' | 'purchase' | 'sale';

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
  referenciaTipo: KardexReferenciaTipo;
  createdAt: string;
}

export interface KardexFilters {
  productId?: string;
  tipo?: KardexMovementType;
  fechaDesde?: string;
  fechaHasta?: string;
  search?: string;
}
