import { auth } from '@/auth';
import { AdminOrdersPanel } from '@/components/admin/AdminOrdersPanel';
import { AdminProductForm } from '@/components/AdminProductForm';
import { AdminSignOutButton } from '@/components/admin/AdminSignOutButton';
import { redirect } from 'next/navigation';

export const metadata = { title: 'Admin', robots: { index: false, follow: false } };

export default async function AdminPage() {
  const session = await auth();
  if (!session?.user?.email) {
    redirect('/admin/login');
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-obsidian/10 pb-8">
        <div>
          <p className="text-xs uppercase tracking-widest2 text-brass-dark">Studio</p>
          <h1 className="font-display text-4xl text-obsidian mt-2">Add object</h1>
          <p className="mt-2 text-obsidian/60 text-sm max-w-lg">
            Signed in as <span className="text-obsidian">{session.user.email}</span>
          </p>
        </div>
        <AdminSignOutButton />
      </div>
      <p className="mt-6 text-obsidian/60 text-sm max-w-lg">
        Product CMS stub — only creation is implemented. Wire edit/delete and image upload when you
        have catalog photography from Khojwa.
      </p>
      <div className="mt-10">
        <AdminProductForm />
      </div>
      <AdminOrdersPanel />
    </div>
  );
}