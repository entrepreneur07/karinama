'use client';

import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { useSearchParams } from 'next/navigation';

type Props = {
  showGoogle: boolean;
};

export function CustomerLoginForm({ showGoogle }: Props) {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');
  const callbackUrl = searchParams.get('callbackUrl') ?? '/account';

  return (
    <div className="mx-auto w-full max-w-md space-y-8">
      <div className="text-center">
        <p className="text-[10px] uppercase tracking-[0.35em] text-brass-dark">Karinama</p>
        <h1 className="mt-3 font-display text-3xl text-obsidian">Sign in</h1>
        <p className="mt-3 text-sm leading-relaxed text-obsidian/60">
          View your orders and save your mobile for faster COD checkout. Guest checkout stays available
          without an account.
        </p>
      </div>

      {error === 'admin_only' && (
        <p className="border border-brass/30 bg-kora-dark px-4 py-3 text-center text-sm text-obsidian/80">
          Studio admin? Use{' '}
          <Link href="/admin/login" className="text-brass-dark underline-offset-2 hover:underline">
            admin sign in
          </Link>
          .
        </p>
      )}

      {error && error !== 'admin_only' && (
        <p className="border border-brass/30 bg-kora-dark px-4 py-3 text-center text-sm text-red-900">
          {error === 'Configuration'
            ? 'Sign-in is misconfigured on the server (check AUTH_SECRET on Vercel).'
            : error === 'AccessDenied'
              ? 'This Google account is not allowed to sign in yet. Add it as a test user in Google Cloud if the app is in Testing mode.'
              : 'Sign in failed. Please try again.'}
        </p>
      )}

      {showGoogle ? (
        <button
          type="button"
          onClick={() => signIn('google', { callbackUrl })}
          className="w-full border border-obsidian/15 bg-kora-dark py-3.5 text-xs font-semibold uppercase tracking-[0.28em] text-obsidian transition-colors hover:border-brass-dark"
        >
          Continue with Google
        </button>
      ) : (
        <p className="text-center text-sm text-obsidian/60">
          Configure <code className="text-obsidian">GOOGLE_CLIENT_ID</code> and{' '}
          <code className="text-obsidian">GOOGLE_CLIENT_SECRET</code> in{' '}
          <code className="text-obsidian">apps/web/.env.local</code>.
        </p>
      )}

      <p className="text-center text-xs text-obsidian/45">
        Studio team:{' '}
        <Link href="/admin/login" className="text-brass-dark hover:underline">
          Admin sign in
        </Link>
      </p>
    </div>
  );
}