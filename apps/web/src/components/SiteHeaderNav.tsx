'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AboutNavDropdown } from '@/components/AboutNavDropdown';
import { MobileNavDrawer } from '@/components/MobileNavDrawer';
import { ShopNavDropdown } from '@/components/ShopNavDropdown';
import { CHRONICLE_NAV_ITEMS } from '@/lib/navGroups';

type NavTone = 'light' | 'dark' | 'cream';

const toneClass: Record<NavTone, string> = {
  light: 'text-brass-light/85 hover:text-brass-light',
  dark: 'text-brass-dark/90 hover:text-brass',
  cream: 'text-ink/85 hover:text-brass',
};

const menuBtnClass: Record<NavTone, string> = {
  light: 'border-brass-light/35 text-brass-light hover:border-brass-light/60',
  dark: 'border-brass/30 text-brass hover:border-brass/55',
  cream: 'border-brass/28 text-ink hover:border-brass/50 hover:text-brass',
};

export function SiteHeaderNav({
  tone,
  className = '',
}: {
  tone: NavTone;
  className?: string;
}) {
  const link = toneClass[tone];
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <nav
        className={`hidden items-center justify-center gap-5 text-[11px] font-medium uppercase tracking-[0.2em] lg:flex lg:gap-7 lg:text-xs lg:tracking-widest ${className}`}
        aria-label="Main"
      >
        <ShopNavDropdown tone={tone} />
        {CHRONICLE_NAV_ITEMS.map((l) => (
          <Link key={l.href} href={l.href} className={`shrink-0 transition-colors ${link}`}>
            {l.label}
          </Link>
        ))}
        <AboutNavDropdown tone={tone} />
        <Link href="/account" className={`shrink-0 transition-colors ${link}`}>
          Account
        </Link>
      </nav>

      <div className={`flex w-full items-center justify-end gap-3 lg:hidden ${className}`}>
        <Link
          href="/objects"
          className={`text-[10px] font-medium uppercase tracking-[0.2em] transition-colors ${link}`}
        >
          Shop
        </Link>
        <button
          type="button"
          className={`border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors ${menuBtnClass[tone]}`}
          aria-expanded={drawerOpen}
          aria-controls="karinama-mobile-nav"
          onClick={() => setDrawerOpen(true)}
        >
          Menu
        </button>
      </div>

      <MobileNavDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        tone={tone}
      />
    </>
  );
}