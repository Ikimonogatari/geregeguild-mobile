import { useEffect, useState, useCallback } from 'react';
import { storage } from '../lib/storage';
import { auth } from '../api/auth';

export function useAuth() {
  const [ready, setReady] = useState(false);
  const [authed, setAuthed] = useState(false);
  useEffect(() => { storage.getToken().then(t => { setAuthed(!!t); setReady(true); }); }, []);
  const login = useCallback(async (u: string, p: string) => {
    const r = await auth.login(u, p);
    await storage.setToken(r.access_token);
    setAuthed(true);
    return r;
  }, []);
  const register = useCallback(async (u: string, p: string) => {
    const r = await auth.register(u, p);
    await storage.setToken(r.access_token);
    setAuthed(true);
    return r;
  }, []);
  const logout = useCallback(async () => { await storage.clear(); setAuthed(false); }, []);
  return { ready, authed, login, register, logout };
}
