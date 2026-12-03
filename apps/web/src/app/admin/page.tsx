import { AdminProductForm } from '@/components/AdminProductForm';

export const metadata = { title: 'Admin', robots: { index: false, follow: false } };

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-xs uppercase tracking-widest2 text-brass-dark">Studio</p>
      <h1 className="font-display text-4xl text-obsidian mt-2">Add object</h1>
      <p className="mt-2 text-obsidian/60 text-sm max-w-lg">
        Product CMS stub — only creation is implemented. Wire edit/delete and image upload when you
        have catalog photography from Khojwa.
      </p>
      <div className="mt-10">
        <AdminProductForm />
      </div>
    </div>
  );
}