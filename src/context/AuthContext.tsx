import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { Session, UserAccount, RegisterDto, LoginDto } from '../types/auth';
import * as authApi from '../api/auth.api';
import { clearActiveUserCache } from '../api/tenant';

interface AuthContextValue {
  session: Session | null;
  user: UserAccount | null;
  loading: boolean;
  onboardingComplete: boolean;
  login: (dto: LoginDto) => Promise<string | null>;
  register: (dto: RegisterDto) => Promise<string | null>;
  loadDemo: () => Promise<string | null>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<UserAccount | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    const currentSession = await authApi.getSession();
    setSession(currentSession);
    if (currentSession) {
      const currentUser = await authApi.getCurrentUser();
      setUser(currentUser);
    } else {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    refreshUser().finally(() => setLoading(false));
  }, [refreshUser]);

  const login = useCallback(async (dto: LoginDto) => {
    const result = await authApi.login(dto);
    if (!result.ok) {
      return result.message;
    }
    setSession(result.data.session);
    setUser(result.data.user);
    return null;
  }, []);

  const register = useCallback(async (dto: RegisterDto) => {
    const result = await authApi.register(dto);
    if (!result.ok) {
      return result.message;
    }
    setSession(result.data.session);
    setUser(result.data.user);
    return null;
  }, []);

  const loadDemo = useCallback(async () => {
    const result = await authApi.loadDemoUser();
    if (!result.ok) {
      return result.message;
    }
    setSession(result.data.session);
    setUser(result.data.user);
    return null;
  }, []);

  const logout = useCallback(async () => {
    await authApi.logout();
    clearActiveUserCache();
    setSession(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      session,
      user,
      loading,
      onboardingComplete: user?.onboardingComplete ?? false,
      login,
      register,
      loadDemo,
      logout,
      refreshUser,
    }),
    [session, user, loading, login, register, loadDemo, logout, refreshUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return ctx;
}
