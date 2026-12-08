'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';

const links = [
  { href: '/account', label: 'Profile' },
  { href: '/account/orders', label: 'Orders' },
];

export function AccountNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-wrap items-center gap-4 border-b border-obsidian/10 pb-6 text-[10px] font-semibold uppercase tracking-[0.22em]">
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className={
            pathname === l.href ? 'text-brass-dark' : 'text-obsidian/55 hover:text-obsidian'
          }
        >
          {l.label}
        </Link>
      ))}
      <button
        type="button"
        onClick={() => signOut({ callbackUrl: '/' })}
        className="ml-auto text-obsidian/45 hover:text-obsidian"
      >
        Sign out
      </button>
    </nav>
  );
}