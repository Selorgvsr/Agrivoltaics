import { createContext, useCallback, useMemo, type ReactNode } from 'react';
import type { LoginPayload, RegisterPayload, User } from '@/types';
import { authService } from '@/services/authService';
import { sessionStore, useStore } from '@/store';

export interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => Promise<User>;
  register: (payload: RegisterPayload) => Promise<User>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const session = useStore(sessionStore, (s) => s);

  const login = useCallback(async (payload: LoginPayload) => {
    const { token, user } = await authService.login(payload);
    sessionStore.setState({ token, user });
    return user;
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    const { token, user } = await authService.register(payload);
    sessionStore.setState({ token, user });
    return user;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    sessionStore.setState(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      isAuthenticated: Boolean(session?.token),
      login,
      register,
      logout,
    }),
    [session, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
