import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { getSupabase, isSupabaseConfigured } from '../lib/supabase';
import { CLIENT_CONFIG } from '../config/CLIENT_CONFIG';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  configured: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

function emailAllowed(email: string | null | undefined): boolean {
  if (!email) return false;
  const e = email.toLowerCase();
  return CLIENT_CONFIG.authAllowlist.some((entry) => {
    const v = entry.toLowerCase();
    if (v.startsWith('@')) return e.endsWith(v);
    return e === v;
  });
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const configured = isSupabaseConfigured();

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) {
      setLoading(false);
      return;
    }

    const { data: { subscription } } = sb.auth.onAuthStateChange((event, newSession) => {
      // Reject sessions whose email is not on the allowlist.
      if (newSession?.user && !emailAllowed(newSession.user.email)) {
        sb.auth.signOut();
        setSession(null);
        setUser(null);
      } else {
        setSession(newSession);
        setUser(newSession?.user ?? null);
      }
      if (event === 'INITIAL_SESSION') setLoading(false);
    });

    return () => { subscription.unsubscribe(); };
  }, []);

  const signIn = async (email: string, password: string) => {
    const sb = getSupabase();
    if (!sb) return { error: 'Supabase is not configured' };
    if (!emailAllowed(email)) {
      return { error: 'This email is not on the allowlist for this dashboard.' };
    }
    const { error } = await sb.auth.signInWithPassword({ email, password });
    return { error: error?.message ?? null };
  };

  const signOut = async () => {
    const sb = getSupabase();
    if (sb) await sb.auth.signOut();
  };

  return (
    <AuthContext.Provider value={{ user, session, loading, configured, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
