export type SunatUnitCode =
  | 'NIU'
  | 'ZZ'
  | 'KGM'
  | 'GRM'
  | 'LTR'
  | 'MTR'
  | 'TNE'
  | 'BX'
  | 'PK'
  | 'DZN'
  | 'GLL'
  | 'MLT';

export interface SunatUnit {
  codigo: SunatUnitCode;
  nombre: string;
}

export const SUNAT_UNITS: SunatUnit[] = [
  { codigo: 'NIU', nombre: 'Unidad (bienes)' },
  { codigo: 'ZZ', nombre: 'Servicio' },
  { codigo: 'KGM', nombre: 'Kilogramo' },
  { codigo: 'GRM', nombre: 'Gramo' },
  { codigo: 'LTR', nombre: 'Litro' },
  { codigo: 'MLT', nombre: 'Mililitro' },
  { codigo: 'MTR', nombre: 'Metro' },
  { codigo: 'TNE', nombre: 'Tonelada' },
  { codigo: 'BX', nombre: 'Caja' },
  { codigo: 'PK', nombre: 'Paquete' },
  { codigo: 'DZN', nombre: 'Docena' },
  { codigo: 'GLL', nombre: 'Galón' },
];

export function getSunatUnit(codigo: SunatUnitCode): SunatUnit {
  return SUNAT_UNITS.find(u => u.codigo === codigo) ?? SUNAT_UNITS[0];
}
