import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { AuthSession, User } from '@ananta/types';
import { useRepositories } from '../data/container';
import { secureStorage, StorageKeys } from '../lib/storage';

type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated';

interface AuthContextValue {
  status: AuthStatus;
  user: User | null;
  setSession: (session: AuthSession) => void;
  setUser: (user: User) => void;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const repos = useRepositories();
  const [status, setStatus] = useState<AuthStatus>('loading');
  const [user, setUser] = useState<User | null>(null);

  // On boot, try to restore a session via the stored refresh token.
  useEffect(() => {
    let active = true;
    (async () => {
      const token = await secureStorage.get(StorageKeys.accessToken);
      if (!token) {
        if (active) setStatus('unauthenticated');
        return;
      }
      try {
        const me = await repos.user.me();
        if (active) {
          setUser(me);
          setStatus('authenticated');
        }
      } catch {
        const session = await repos.auth.refresh().catch(() => null);
        if (active) {
          if (session) {
            setUser(session.user);
            setStatus('authenticated');
          } else {
            setStatus('unauthenticated');
          }
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [repos]);

  const setSession = useCallback((session: AuthSession) => {
    setUser(session.user);
    setStatus('authenticated');
  }, []);

  const signOut = useCallback(async () => {
    await repos.auth.logout();
    setUser(null);
    setStatus('unauthenticated');
  }, [repos]);

  const value = useMemo<AuthContextValue>(
    () => ({ status, user, setSession, setUser, signOut }),
    [status, user, setSession, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
  return ctx;
}
