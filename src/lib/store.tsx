/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, useCallback, useRef, type ReactNode } from 'react';
import { api, ApiError, localDay, type State } from './api';

type Store = {
  data: State | null;
  loading: boolean;
  error: string;
  refresh: () => Promise<void>;
  logout: () => Promise<void>;
  mutate: (path: string, method: string, body?: unknown) => Promise<void>;
};
const Context = createContext<Store | null>(null);

export function WellNestProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<State | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const sequence = useRef(0);

  const refresh = useCallback(async () => {
    const request = ++sequence.current;
    try {
      const account = await api<State>('/state?today=' + localDay());
      if (request !== sequence.current) return;
      setData(account);
      setError('');
    } catch (err) {
      if (request !== sequence.current) return;
      setData(null);
      if (err instanceof ApiError && err.status === 401) {
        setError('');
      } else {
        setError('Cannot connect to WellNest. Check your Bolt database connection and migrations.');
      }
    } finally {
      if (request === sequence.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
    const onFocus = () => { void refresh(); };
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [refresh]);

  const logout = async () => {
    await api('/logout', 'POST');
    ++sequence.current;
    setData(null);
    setLoading(false);
  };
  const mutate = async (path: string, method: string, body?: unknown) => {
    await api(path, method, body);
    await refresh();
  };
  return <Context.Provider value={{ data, loading, error, refresh, logout, mutate }}>{children}</Context.Provider>;
}

export function useWellNest() {
  const context = useContext(Context);
  if (!context) throw new Error('WellNestProvider is missing.');
  return context;
}

export function useAccountData() {
  const { data } = useWellNest();
  if (!data) throw new Error('Dashboard requires an authenticated account.');
  return data;
}

export function useAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const pending = useRef(false);
  const run = async (action: () => Promise<void>) => {
    if (pending.current) return false;
    pending.current = true;
    setBusy(true);
    setError('');
    try {
      await action();
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not complete the action.');
      return false;
    } finally {
      pending.current = false;
      setBusy(false);
    }
  };
  return { busy, error, run };
}
