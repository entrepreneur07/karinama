'use client';

export function AdminProductForm() {
  return (
    <div className="max-w-xl border border-obsidian/10 p-8 bg-kora-dark/30 text-sm text-obsidian/70 leading-relaxed">
      <p className="text-xs uppercase tracking-widest text-brass-dark mb-4">Admin</p>
      <p>
        Sample catalog is loaded via <code className="text-obsidian">npm run db:seed</code>. Full
        product CRUD in the UI is next — use Prisma Studio or API{' '}
        <code className="text-obsidian">POST /api/v1/admin/objects</code> with category, artist, and
        authenticity fields until the form is extended.
      </p>
    </div>
  );
}