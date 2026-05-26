export interface Supplier {
  id: string;
  nombre: string;
  documento?: string;
  telefono?: string;
  email?: string;
  notas?: string;
  activo: boolean;
  createdAt: string;
}

export interface CreateSupplierDto {
  nombre: string;
  documento?: string;
  telefono?: string;
  email?: string;
  notas?: string;
}

export interface SupplierFilters {
  search?: string;
}
