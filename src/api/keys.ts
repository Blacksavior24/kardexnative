export const STORAGE_KEYS = {
  products: '@kardex/products',
  purchases: '@kardex/purchases',
  sales: '@kardex/sales',
  kardexMovements: '@kardex/kardex-movements',
  seeded: '@kardex/seeded',
} as const;

export type CollectionKey = keyof typeof STORAGE_KEYS;
