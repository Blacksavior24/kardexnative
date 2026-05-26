import type { UserAccount, Session, RegisterDto, LoginDto } from '../types/auth';
import type { ApiResult } from '../types/common';
import { apiClient } from './client';
import {
  getJson,
  setJson,
  removeKey,
  STORAGE_KEYS,
} from './storage';
import {
  hashPassword,
  verifyPassword,
  validatePassword,
  validateEmail,
} from '../utils/password';
import { generateId } from '../utils/format';
import {
  clearActiveUserCache,
  setActiveUserCache,
  getUserCollectionById,
} from './tenant';
import { seedUserData } from './seed';

const DEMO_EMAIL = 'demo@kardex.app';
const DEMO_PASSWORD = 'demo123';

async function getUsers(): Promise<UserAccount[]> {
  return (await getJson<UserAccount[]>(STORAGE_KEYS.usersRegistry)) ?? [];
}

async function saveUsers(users: UserAccount[]): Promise<void> {
  await setJson(STORAGE_KEYS.usersRegistry, users);
}

async function persistSession(user: UserAccount): Promise<Session> {
  const session: Session = {
    userId: user.id,
    email: user.email,
    displayName: user.displayName,
  };
  await setJson(STORAGE_KEYS.session, session);
  setActiveUserCache(user.id);
  return session;
}

export async function getSession(): Promise<Session | null> {
  return getJson<Session>(STORAGE_KEYS.session);
}

export async function getCurrentUser(): Promise<UserAccount | null> {
  const session = await getSession();
  if (!session) {
    return null;
  }
  const users = await getUsers();
  return users.find(u => u.id === session.userId) ?? null;
}

export async function register(
  dto: RegisterDto,
): Promise<ApiResult<{ session: Session; user: UserAccount }>> {
  await apiClient.delay();

  const emailErr = validateEmail(dto.email);
  if (emailErr) {
    return apiClient.error('VALIDATION_ERROR', emailErr);
  }
  const passErr = validatePassword(dto.password);
  if (passErr) {
    return apiClient.error('VALIDATION_ERROR', passErr);
  }
  if (!dto.displayName?.trim()) {
    return apiClient.error('VALIDATION_ERROR', 'El nombre del negocio es obligatorio');
  }

  const email = dto.email.trim().toLowerCase();
  const users = await getUsers();
  if (users.some(u => u.email === email)) {
    return apiClient.error('EMAIL_EXISTS', 'Este correo ya está registrado');
  }

  const user: UserAccount = {
    id: generateId(),
    email,
    passwordHash: hashPassword(dto.password),
    displayName: dto.displayName.trim(),
    createdAt: new Date().toISOString(),
    onboardingComplete: false,
  };

  users.push(user);
  await saveUsers(users);
  const session = await persistSession(user);
  return apiClient.success({ session, user });
}

export async function login(
  dto: LoginDto,
): Promise<ApiResult<{ session: Session; user: UserAccount }>> {
  await apiClient.delay();

  const emailErr = validateEmail(dto.email);
  if (emailErr) {
    return apiClient.error('VALIDATION_ERROR', emailErr);
  }

  const email = dto.email.trim().toLowerCase();
  const users = await getUsers();
  const user = users.find(u => u.email === email);
  if (!user || !verifyPassword(dto.password, user.passwordHash)) {
    return apiClient.error('AUTH_ERROR', 'Correo o contraseña incorrectos');
  }

  const session = await persistSession(user);
  return apiClient.success({ session, user });
}

export async function logout(): Promise<void> {
  await removeKey(STORAGE_KEYS.session);
  clearActiveUserCache();
}

export async function setOnboardingComplete(
  userId: string,
): Promise<ApiResult<UserAccount>> {
  const users = await getUsers();
  const index = users.findIndex(u => u.id === userId);
  if (index < 0) {
    return apiClient.error('NOT_FOUND', 'Usuario no encontrado');
  }
  users[index] = { ...users[index], onboardingComplete: true };
  await saveUsers(users);
  return apiClient.success(users[index]);
}

export async function loadDemoUser(): Promise<
  ApiResult<{ session: Session; user: UserAccount }>
> {
  await apiClient.delay(400);

  let users = await getUsers();
  let user = users.find(u => u.email === DEMO_EMAIL);

  if (!user) {
    user = {
      id: generateId(),
      email: DEMO_EMAIL,
      passwordHash: hashPassword(DEMO_PASSWORD),
      displayName: 'Negocio Demo',
      createdAt: new Date().toISOString(),
      onboardingComplete: true,
    };
    users.push(user);
    await saveUsers(users);
    await seedUserData(user.id);
  } else if (!user.onboardingComplete) {
    const idx = users.findIndex(u => u.id === user!.id);
    users[idx] = { ...user, onboardingComplete: true };
    await saveUsers(users);
    user = users[idx];
    await seedUserData(user.id);
  } else {
    const products = await getUserCollectionById(user!.id, 'products');
    if (!products.length) {
      await seedUserData(user.id);
    }
  }

  const session = await persistSession(user);
  return apiClient.success({ session, user });
}

export function getDemoCredentials(): { email: string; password: string } {
  return { email: DEMO_EMAIL, password: DEMO_PASSWORD };
}
