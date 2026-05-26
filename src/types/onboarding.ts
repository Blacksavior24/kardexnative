import type { SunatUnitCode } from '../constants/sunatUnits';

export interface OnboardingCategoryDraft {
  tempId: string;
  nombre: string;
}

export interface OnboardingProductDraft {
  tempId: string;
  nombre: string;
  codigo?: string;
  unidadCodigo: SunatUnitCode;
  categoryTempId?: string;
  stockInicial: number;
  costoInicial: number;
  precioVenta?: number;
  stockMinimo?: number;
}

export interface OnboardingClientDraft {
  tempId: string;
  nombre: string;
  telefono?: string;
  notas?: string;
}

export interface OnboardingSupplierDraft {
  tempId: string;
  nombre: string;
  telefono?: string;
  notas?: string;
}

export interface CompleteOnboardingDto {
  categories: OnboardingCategoryDraft[];
  products: OnboardingProductDraft[];
  clients: OnboardingClientDraft[];
  suppliers: OnboardingSupplierDraft[];
}
