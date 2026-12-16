import { useEffect, type ReactNode } from 'react';
import { navigate } from '@/router';
import { useAuth } from '@/auth/AuthProvider';
import { AuthLoading } from './AuthLoading';

export function RequireAuth({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) navigate('/login');
  }, [loading, user]);

  if (loading || !user) return <AuthLoading />;
  return <>{children}</>;
}
