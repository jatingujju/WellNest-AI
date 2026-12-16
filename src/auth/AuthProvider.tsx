import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (displayName: string, email: string, password: string) => Promise<{ error: string | null; needsConfirmation: boolean }>;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<{ error: string | null }>;
  resetPassword: (email: string) => Promise<{ error: string | null }>;
  updatePassword: (password: string) => Promise<{ error: string | null }>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function genericAuthError(error: unknown): string {
  void error;
  return 'We could not complete that request. Please check your details and try again.';
}

async function ensureProfile(displayName = ''): Promise<void> {
  if (!supabase) throw new Error('Supabase is not configured.');
  const { data, error } = await supabase.from('profiles').select('id').maybeSingle();
  if (error) throw error;
  if (data) return;

  const { error: insertError } = await supabase.from('profiles').insert({
    display_name: displayName.trim(),
  });
  if (insertError) throw insertError;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    if (!supabase) {
      setLoading(false);
      return () => {
        mounted = false;
      };
    }

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if(event==='PASSWORD_RECOVERY') window.location.hash='/reset-password';
      if (!mounted) return;
      setSession(nextSession);
      setLoading(false);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      session,
      loading,
      async signUp(displayName, email, password) {
        if (!supabase) return { error: 'Account connection is unavailable right now. Please try again later.', needsConfirmation: false };
        try {
          const { data, error } = await supabase.auth.signUp({
            email: email.trim().toLowerCase(),
            password,
            options: { data: { display_name: displayName.trim() } },
          });
          if (error) return { error: genericAuthError(error), needsConfirmation: false };
          if (data.session) await ensureProfile(displayName);
          return { error: null, needsConfirmation: !data.session };
        } catch (error) {
          return { error: genericAuthError(error), needsConfirmation: false };
        }
      },
      async signIn(email, password) {
        if (!supabase) return { error: 'Account connection is unavailable right now. Please try again later.' };
        try {
          const { data, error } = await supabase.auth.signInWithPassword({
            email: email.trim().toLowerCase(),
            password,
          });
          if (error) return { error: genericAuthError(error) };
          await ensureProfile(data.user.user_metadata?.display_name ?? '');
          return { error: null };
        } catch (error) {
          return { error: genericAuthError(error) };
        }
      },
      async signOut() {
        if (!supabase) return { error: null };
        const { error } = await supabase.auth.signOut();
        return { error: error ? genericAuthError(error) : null };
      },
      async resetPassword(email) {
        if (!supabase) return { error: 'Account connection is unavailable right now. Please try again later.' };
        try {
          const { error } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
            redirectTo: `${window.location.origin}/`,
          });
          return { error: error ? genericAuthError(error) : null };
        } catch (error) {
          return { error: genericAuthError(error) };
        }
      },
      async updatePassword(password) {
        if (!supabase) return { error: 'Account connection is unavailable right now. Please try again later.' };
        try {
          const { error } = await supabase.auth.updateUser({ password });
          return { error: error ? genericAuthError(error) : null };
        } catch (error) {
          return { error: genericAuthError(error) };
        }
      },
    }),
    [loading, session]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
