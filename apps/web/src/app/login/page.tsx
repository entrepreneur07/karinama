import { Suspense } from 'react';
import { CustomerLoginForm } from '@/components/account/CustomerLoginForm';
import { noIndexMetadata } from '@/lib/noIndexMetadata';

export const dynamic = 'force-dynamic';

export const metadata = noIndexMetadata(
  'Sign in',
  'Sign in to view your Karinama orders and saved delivery details.',
);

function LoginInner() {
  const showGoogle = Boolean(
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET,
  );
  return (
    <div className="texture-grain mx-auto flex min-h-[75vh] max-w-6xl items-center justify-center px-4 py-16 sm:px-6 sm:py-20">
      <CustomerLoginForm showGoogle={showGoogle} />
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="skeleton-atelier mx-auto h-64 w-full max-w-md" />
      }
    >
      <LoginInner />
    </Suspense>
  );
}