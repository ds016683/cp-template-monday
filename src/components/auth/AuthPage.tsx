import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { CLIENT_CONFIG } from '../../config/CLIENT_CONFIG';

export function AuthPage() {
  const { signIn, configured } = useAuth();
  const [email, setEmail] = useState<string>(CLIENT_CONFIG.demoCredentialHint?.email ?? '');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await signIn(email, password);
    if (error) setError(error);
    setLoading(false);
  }

  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center px-4"
      style={{ background: 'linear-gradient(180deg,#0d1a26 0%,#001A41 100%)' }}
    >
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#16232f] p-8 shadow-2xl">
        <div className="mb-6 text-center">
          <div
            className="mx-auto mb-3 h-10 w-10 rounded-full"
            style={{ background: CLIENT_CONFIG.accentColor }}
          />
          <h1 className="text-base font-bold text-white">{CLIENT_CONFIG.clientName}</h1>
          <p className="mt-0.5 text-xs text-white/50">{CLIENT_CONFIG.appTitle}</p>
        </div>

        {!configured && (
          <p className="mb-4 rounded-lg bg-amber-500/10 px-3 py-2 text-xs text-amber-300">
            Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-white/50">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="w-full rounded-lg border border-white/10 bg-[#0d1a26] px-3 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none"
              style={{ borderColor: 'rgba(255,255,255,0.1)' }}
              onFocus={(e) => (e.currentTarget.style.borderColor = CLIENT_CONFIG.accentColor)}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-white/50">Passcode</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              placeholder="••••••••"
              className="w-full rounded-lg border border-white/10 bg-[#0d1a26] px-3 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none"
              onFocus={(e) => (e.currentTarget.style.borderColor = CLIENT_CONFIG.accentColor)}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-500/10 px-3 py-2 text-xs text-red-400">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading || !configured}
            className="w-full rounded-lg py-2.5 text-sm font-semibold text-white transition-opacity disabled:opacity-50"
            style={{ background: CLIENT_CONFIG.accentColor, color: '#1a1a1a' }}
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        {CLIENT_CONFIG.demoMode && CLIENT_CONFIG.demoCredentialHint && (
          <p className="mt-4 rounded-lg bg-white/5 px-3 py-2 text-center text-[10px] text-white/40">
            Demo: {CLIENT_CONFIG.demoCredentialHint.email} / {CLIENT_CONFIG.demoCredentialHint.passcode}
          </p>
        )}

        <p className="mt-6 text-center text-[10px] text-white/30">
          {CLIENT_CONFIG.partnerName}
        </p>
      </div>
    </div>
  );
}
