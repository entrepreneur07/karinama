import { Suspense } from 'react';
import { AdminLoginForm } from '@/components/admin/AdminLoginForm';

export const dynamic = 'force-dynamic';

export const metadata = { title: 'Admin sign in', robots: { index: false, follow: false } };

function LoginContent() {
  const showGoogle = Boolean(
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET,
  );
  const showDevLogin =
    process.env.NODE_ENV === 'development' &&
    Boolean(process.env.ADMIN_DEV_EMAIL && process.env.ADMIN_DEV_PASSWORD);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-6xl items-center justify-center px-6 py-20">
      <AdminLoginForm showGoogle={showGoogle} showDevLogin={showDevLogin} />
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<form className="w-full max-w-md h-64 border border-obsidian/10 bg-kora-dark/20 animate-pulse" />}>
      <LoginContent />
    </Suspense>
  );
}