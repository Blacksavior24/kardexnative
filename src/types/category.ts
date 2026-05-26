export interface Category {
  id: string;
  nombre: string;
  activo: boolean;
  createdAt: string;
}

export interface CreateCategoryDto {
  nombre: string;
}
