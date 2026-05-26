import type { Session } from '../types/auth';
import { getCollection, setCollection, getJson, STORAGE_KEYS } from './storage';
import { userCollectionKey, type UserCollectionName } from './keys';

let cachedUserId: string | null = null;

export function clearActiveUserCache(): void {
  cachedUserId = null;
}

export function setActiveUserCache(userId: string): void {
  cachedUserId = userId;
}

export async function getActiveUserId(): Promise<string> {
  if (cachedUserId) {
    return cachedUserId;
  }
  const session = await getJson<Session>(STORAGE_KEYS.session);
  if (!session?.userId) {
    throw new Error('No hay sesión activa');
  }
  cachedUserId = session.userId;
  return session.userId;
}

export async function getUserCollection<T>(
  collection: UserCollectionName,
): Promise<T[]> {
  const userId = await getActiveUserId();
  return getCollection<T>(userCollectionKey(userId, collection));
}

export async function setUserCollection<T>(
  collection: UserCollectionName,
  items: T[],
): Promise<void> {
  const userId = await getActiveUserId();
  await setCollection(userCollectionKey(userId, collection), items);
}

export async function getUserCollectionById<T>(
  userId: string,
  collection: UserCollectionName,
): Promise<T[]> {
  return getCollection<T>(userCollectionKey(userId, collection));
}

export async function setUserCollectionById<T>(
  userId: string,
  collection: UserCollectionName,
  items: T[],
): Promise<void> {
  await setCollection(userCollectionKey(userId, collection), items);
}
