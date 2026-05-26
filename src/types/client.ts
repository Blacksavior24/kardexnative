export interface Client {
  id: string;
  nombre: string;
  documento?: string;
  telefono?: string;
  email?: string;
  notas?: string;
  activo: boolean;
  createdAt: string;
}

export interface CreateClientDto {
  nombre: string;
  documento?: string;
  telefono?: string;
  email?: string;
  notas?: string;
}

export interface ClientFilters {
  search?: string;
}
