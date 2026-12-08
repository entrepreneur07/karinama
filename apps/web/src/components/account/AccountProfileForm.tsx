'use client';

import { useState } from 'react';

type Profile = {
  email: string;
  name: string | null;
  phone: string | null;
};

export function AccountProfileForm({ initial }: { initial: Profile }) {
  const [name, setName] = useState(initial.name ?? '');
  const [phone, setPhone] = useState(initial.phone ?? '');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      const res = await fetch('/api/v1/account/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error?.message ?? 'Could not save');
      setMessage(
        'Profile saved. Past guest orders with this mobile are now linked to your account.',
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-md space-y-6">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-obsidian/45">Email</p>
        <p className="mt-2 text-sm text-obsidian">{initial.email}</p>
        <p className="mt-1 text-xs text-obsidian/50">From Google — cannot be changed here.</p>
      </div>
      <label className="block text-xs font-medium text-obsidian/75">
        Name
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full border border-obsidian/15 bg-kora px-3 py-2 text-sm"
        />
      </label>
      <label className="block text-xs font-medium text-obsidian/75">
        Mobile (India)
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          type="tel"
          placeholder="10-digit — links past COD orders"
          className="mt-1 w-full border border-obsidian/15 bg-kora px-3 py-2 text-sm"
        />
      </label>
      {message ? <p className="text-sm text-obsidian/75">{message}</p> : null}
      {error ? <p className="text-sm text-red-900">{error}</p> : null}
      <button
        type="submit"
        disabled={loading}
        className="border border-obsidian bg-obsidian px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-kora disabled:opacity-60"
      >
        {loading ? 'Saving…' : 'Save profile'}
      </button>
    </form>
  );
}