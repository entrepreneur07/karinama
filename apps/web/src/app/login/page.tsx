import { Suspense } from 'react';
import { CustomerLoginForm } from '@/components/account/CustomerLoginForm';

export const dynamic = 'force-dynamic';

export const metadata = { title: 'Sign in', robots: { index: false, follow: false } };

function LoginInner() {
  const showGoogle = Boolean(
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET,
  );
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-6xl items-center justify-center px-6 py-20">
      <CustomerLoginForm showGoogle={showGoogle} />
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto h-64 w-full max-w-md animate-pulse border border-obsidian/10 bg-kora-dark/20" />
      }
    >
      <LoginInner />
    </Suspense>
  );
}