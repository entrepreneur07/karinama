'use client';

import { useEffect, useState } from 'react';
import type { Chronicle } from '@/lib/api';

export function AdminProductForm() {
  const [chronicles, setChronicles] = useState<Chronicle[]>([]);
  const [adminKey, setAdminKey] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const envKey = process.env.NEXT_PUBLIC_ADMIN_API_KEY;
    if (envKey) setAdminKey(envKey);
    fetch('/api/v1/chronicles')
      .then((r) => r.json())
      .then((j) => setChronicles(j.data ?? []))
      .catch(() => setChronicles([]));
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!adminKey) {
      setError('Enter admin API key');
      setStatus('error');
      return;
    }
    setStatus('loading');
    setError(null);
    const fd = new FormData(e.currentTarget);
    const imagesRaw = String(fd.get('images') || '');
    const images = imagesRaw
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const body = {
      slug: String(fd.get('slug')),
      name: String(fd.get('name')),
      chronicleId: String(fd.get('chronicleId')),
      description: String(fd.get('description')),
      materials: String(fd.get('materials')),
      status: String(fd.get('status')),
      images,
      priceUsdCents: fd.get('priceUsdCents') ? Number(fd.get('priceUsdCents')) : undefined,
    };
    try {
      const res = await fetch('/api/v1/admin/objects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminKey,
        },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error((j as { error?: { message?: string } })?.error?.message ?? 'Create failed');
      }
      setStatus('ok');
      e.currentTarget.reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Failed');
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 max-w-xl border border-obsidian/10 p-8 bg-kora-dark/30">
      <p className="text-xs text-obsidian/50">
        Dev admin — protect production with a server-only proxy and rotate <code>ADMIN_API_KEY</code>.
      </p>
      <input
        type="password"
        value={adminKey}
        onChange={(e) => setAdminKey(e.target.value)}
        placeholder="Admin API key"
        className="w-full border border-obsidian/20 px-4 py-2 text-sm"
      />
      <Input name="slug" label="Slug (kebab-case)" required />
      <Input name="name" label="Name" required />
      <label className="block text-xs uppercase tracking-widest text-obsidian/60">
        Chronicle
        <select name="chronicleId" required className="mt-2 w-full border border-obsidian/20 px-4 py-3">
          {chronicles.map((c) => (
            <option key={c.id} value={c.id}>
              {c.code} — {c.title}
            </option>
          ))}
        </select>
      </label>
      <Textarea name="description" label="Description" required />
      <Input name="materials" label="Materials" required />
      <label className="block text-xs uppercase tracking-widest text-obsidian/60">
        Status
        <select name="status" className="mt-2 w-full border border-obsidian/20 px-4 py-3">
          <option value="IN_DEVELOPMENT">In development</option>
          <option value="AVAILABLE">Available</option>
          <option value="SOLD_OUT">Sold out</option>
        </select>
      </label>
      <Input name="priceUsdCents" label="Price (USD cents, optional)" type="number" />
      <Textarea name="images" label="Image URLs (one per line)" rows={3} />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="bg-obsidian text-kora px-6 py-3 text-xs uppercase tracking-widest hover:bg-obsidian-soft disabled:opacity-60"
      >
        {status === 'loading' ? 'Saving…' : 'Add object'}
      </button>
      {status === 'ok' && <p className="text-sm text-obsidian/70">Object created.</p>}
      {status === 'error' && error && <p className="text-sm text-red-800">{error}</p>}
    </form>
  );
}

function Input({
  name,
  label,
  required,
  type,
}: {
  name: string;
  label: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="block text-xs uppercase tracking-widest text-obsidian/60">
      {label}
      <input
        name={name}
        type={type ?? 'text'}
        required={required}
        className="mt-2 w-full border border-obsidian/20 px-4 py-3"
      />
    </label>
  );
}

function Textarea({
  name,
  label,
  required,
  rows,
}: {
  name: string;
  label: string;
  required?: boolean;
  rows?: number;
}) {
  return (
    <label className="block text-xs uppercase tracking-widest text-obsidian/60">
      {label}
      <textarea
        name={name}
        required={required}
        rows={rows ?? 4}
        className="mt-2 w-full border border-obsidian/20 px-4 py-3"
      />
    </label>
  );
}