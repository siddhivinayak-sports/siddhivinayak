import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
  const { username, login } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (username) return <Navigate to="/" replace />;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await login(name, password);
      navigate('/', { replace: true });
    } catch {
      setError('Invalid credentials.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-teal-deep flex items-center justify-center px-4">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm rounded-3xl bg-cream-card border border-cream/15 p-8 space-y-5"
      >
        <div>
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-teal-deep/60">
            Siddhivinayak Sports · Owner Console
          </p>
          <h1 className="font-display text-3xl font-bold uppercase text-teal-deep mt-1">Sign In</h1>
        </div>
        <div className="space-y-3">
          <input
            type="text"
            autoComplete="username"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Username"
            aria-label="Username"
            className="w-full rounded-2xl border border-teal-deep/15 bg-cream px-4 py-3 text-sm text-teal-deep focus:outline-none focus:border-teal-deep"
          />
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            aria-label="Password"
            className="w-full rounded-2xl border border-teal-deep/15 bg-cream px-4 py-3 text-sm text-teal-deep focus:outline-none focus:border-teal-deep"
          />
        </div>
        {error && (
          <p role="alert" className="text-sm text-red-800 bg-red-50 border border-red-200 rounded-2xl px-4 py-3">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={busy}
          className="w-full py-3.5 rounded-full bg-teal-deep hover:bg-eyellow text-cream hover:text-teal-deep text-xs font-bold uppercase tracking-[0.15em] transition-colors disabled:opacity-60"
        >
          {busy ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
    </div>
  );
}
