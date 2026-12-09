'use client';

import { signIn } from 'next-auth/react';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';

type Props = {
  showGoogle: boolean;
  showDevLogin: boolean;
};

export function AdminLoginForm({ showGoogle, showDevLogin }: Props) {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');
  const callbackUrl = searchParams.get('callbackUrl') ?? '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  async function onDevSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setFormError(null);
    const result = await signIn('dev-credentials', {
      email,
      password,
      redirect: false,
      callbackUrl,
    });
    setLoading(false);
    if (result?.error) {
      setFormError('Invalid email or password, or this address is not allowlisted.');
      return;
    }
    if (result?.url) {
      window.location.href = result.url;
    }
  }

  return (
    <div className="w-full max-w-md space-y-8">
      <div className="text-center">
        <p className="text-[10px] uppercase tracking-[0.35em] text-brass-dark">Studio</p>
        <h1 className="mt-3 font-display text-3xl text-obsidian">Admin sign in</h1>
        <p className="mt-3 text-sm text-obsidian/60 leading-relaxed">
          Catalog and inquiry tools are restricted to allowlisted Karinama operators.
        </p>
      </div>

      {error === 'Configuration' && (
        <p className="border border-brass/30 bg-kora-dark px-4 py-3 text-center text-sm text-red-900">
          Set <code className="text-obsidian">AUTH_SECRET</code> on Vercel (Production + Preview).
        </p>
      )}

      {(error === 'AccessDenied' || formError) && error !== 'Configuration' && (
        <p className="border border-brass/30 bg-kora-dark px-4 py-3 text-center text-sm text-red-900">
          {formError ?? 'Access denied — your Google account is not on the admin allowlist.'}
        </p>
      )}

      {showGoogle && (
        <button
          type="button"
          onClick={() => signIn('google', { callbackUrl })}
          className="w-full border border-obsidian/15 bg-kora-dark py-3.5 text-xs font-semibold uppercase tracking-[0.28em] text-obsidian hover:border-brass-dark transition-colors"
        >
          Continue with Google
        </button>
      )}

      {showDevLogin && (
        <>
          {showGoogle && (
            <p className="text-center text-[10px] uppercase tracking-[0.3em] text-obsidian/35">
              or local dev
            </p>
          )}
          <form onSubmit={onDevSubmit} className="space-y-4">
            <label className="block text-xs uppercase tracking-widest text-obsidian/50">
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="username"
                className="mt-2 w-full border border-obsidian/20 bg-kora-dark px-4 py-3 text-obsidian text-sm normal-case tracking-normal focus:border-brass focus:outline-none"
              />
            </label>
            <label className="block text-xs uppercase tracking-widest text-obsidian/50">
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className="mt-2 w-full border border-obsidian/20 bg-kora-dark px-4 py-3 text-obsidian text-sm normal-case tracking-normal focus:border-brass focus:outline-none"
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-obsidian py-3.5 text-xs font-semibold uppercase tracking-[0.28em] text-kora hover:bg-obsidian-soft disabled:opacity-60 transition-colors"
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </>
      )}

      {!showGoogle && !showDevLogin && (
        <p className="text-sm text-obsidian/60 text-center">
          Set <code className="text-obsidian">GOOGLE_CLIENT_ID</code> /{' '}
          <code className="text-obsidian">GOOGLE_CLIENT_SECRET</code>, or for local dev{' '}
          <code className="text-obsidian">ADMIN_DEV_EMAIL</code> +{' '}
          <code className="text-obsidian">ADMIN_DEV_PASSWORD</code> in{' '}
          <code className="text-obsidian">.env.local</code>.
        </p>
      )}
    </div>
  );
}