'use client';

import { signOut } from 'next-auth/react';

export function AdminSignOutButton() {
  return (
    <button
      type="button"
      onClick={() => signOut({ callbackUrl: '/admin/login' })}
      className="text-[10px] uppercase tracking-[0.28em] text-obsidian/50 hover:text-brass-dark transition-colors"
    >
      Sign out
    </button>
  );
}