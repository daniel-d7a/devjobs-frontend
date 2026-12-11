'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Toaster } from 'sonner';
import type { AuthUser } from '@/types';

interface SessionContextValue {
  user: AuthUser | null;
  savedIds: string[];
  setSavedIds: (ids: string[]) => void;
  setUser: (user: AuthUser | null) => void;
}

const SessionContext = createContext<SessionContextValue>({
  user: null,
  savedIds: [],
  setSavedIds: () => {},
  setUser: () => {},
});

export function useSession() {
  return useContext(SessionContext);
}

export function SessionHydrator({
  user,
  savedIds,
}: {
  user: AuthUser | null;
  savedIds: string[];
}) {
  const { setUser, setSavedIds } = useSession();

  useEffect(() => {
    setUser(user);
    setSavedIds(savedIds);
  }, [user, savedIds, setUser, setSavedIds]);

  return null;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  return (
    <SessionContext.Provider value={{ user, savedIds, setSavedIds, setUser }}>
      {children}
      <Toaster position="bottom-right" richColors />
    </SessionContext.Provider>
  );
}
