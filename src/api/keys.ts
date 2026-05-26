export const STORAGE_KEYS = {
  products: 'products',
  purchases: 'purchases',
  sales: 'sales',
  kardexMovements: 'kardex-movements',
  categories: 'categories',
  clients: 'clients',
  suppliers: 'suppliers',
  seeded: 'seeded',
  usersRegistry: '@kardex/users-registry',
  session: '@kardex/session',
  legacySeeded: '@kardex/seeded',
} as const;

export type UserCollectionName = Exclude<
  keyof typeof STORAGE_KEYS,
  'usersRegistry' | 'session' | 'legacySeeded' | 'seeded'
>;

export function userCollectionKey(
  userId: string,
  collection: UserCollectionName,
): string {
  return `@kardex/u/${userId}/${STORAGE_KEYS[collection]}`;
}
