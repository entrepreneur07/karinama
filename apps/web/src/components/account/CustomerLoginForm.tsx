'use client';

import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { useSearchParams } from 'next/navigation';
import { AuthAtelierPanel } from '@/components/account/AuthAtelierPanel';

type Props = {
  showGoogle: boolean;
};

export function CustomerLoginForm({ showGoogle }: Props) {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');
  const callbackUrl = searchParams.get('callbackUrl') ?? '/account';

  return (
    <AuthAtelierPanel
      title="Sign in"
      subtitle="View your orders and save your mobile for faster COD checkout. Guest checkout stays available without an account."
      eyebrow="Karinama"
    >
      {error === 'admin_only' && (
        <p className="border border-brass/30 bg-kora-dark px-4 py-3 text-center text-sm text-ink/80">
          Studio admin? Use{' '}
          <Link href="/admin/login" className="text-brass-dark underline-offset-2 hover:underline">
            admin sign in
          </Link>
          .
        </p>
      )}

      {error && error !== 'admin_only' && (
        <p className="border border-brass/30 bg-kora-dark px-4 py-3 text-center text-sm form-error">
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
          className="nav-chip w-full justify-center py-3.5 tracking-[0.26em]"
        >
          Continue with Google
        </button>
      ) : (
        <p className="text-center text-sm text-ink/60">
          Configure <code className="text-ink">GOOGLE_CLIENT_ID</code> and{' '}
          <code className="text-ink">GOOGLE_CLIENT_SECRET</code> in{' '}
          <code className="text-ink">apps/web/.env.local</code>.
        </p>
      )}

      <p className="pt-4 text-center text-xs text-ink/45">
        Studio team:{' '}
        <Link href="/admin/login" className="text-brass hover:underline">
          Admin sign in
        </Link>
      </p>
    </AuthAtelierPanel>
  );
}