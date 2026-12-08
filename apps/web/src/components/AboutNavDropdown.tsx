'use client';

import Link from 'next/link';
import { useId, useRef, useState } from 'react';
import { ABOUT_NAV_ITEMS } from '@/lib/aboutNav';

type Tone = 'light' | 'dark' | 'cream';

const triggerClass: Record<Tone, string> = {
  light:
    'text-brass-light/85 hover:text-brass-light data-[open=true]:text-brass-light',
  dark: 'text-brass-dark/90 hover:text-brass data-[open=true]:text-brass',
  cream: 'text-obsidian/80 hover:text-brass-dark data-[open=true]:text-brass-dark',
};

const panelClass: Record<Tone, string> = {
  light: 'border-white/15 bg-obsidian/95 text-kora',
  dark: 'border-obsidian/15 bg-kora text-obsidian shadow-md',
  cream: 'border-obsidian/12 bg-kora text-obsidian shadow-md',
};

const itemTitle: Record<Tone, string> = {
  light: 'text-brass-light',
  dark: 'text-brass-dark',
  cream: 'text-brass-dark',
};

export function AboutNavDropdown({ tone }: { tone: Tone }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const wrapRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={wrapRef}
      className="relative shrink-0"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        data-open={open}
        className={`inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors lg:text-xs lg:tracking-[0.2em] ${triggerClass[tone]}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        About us
        <span className="text-[9px] opacity-70" aria-hidden>
          ▾
        </span>
      </button>
      {open ? (
        <div
          id={id}
          role="menu"
          className={`absolute left-0 top-full z-50 mt-2 min-w-[14.5rem] border py-2 lg:left-1/2 lg:min-w-[16rem] lg:-translate-x-1/2 ${panelClass[tone]}`}
        >
          {ABOUT_NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              role="menuitem"
              className="block px-4 py-2.5 transition-colors hover:bg-black/10 lg:hover:bg-kora-dark"
              onClick={() => setOpen(false)}
            >
              <span className={`block text-[11px] font-semibold uppercase tracking-[0.14em] ${itemTitle[tone]}`}>
                {item.label}
              </span>
              <span className="mt-1 block text-xs font-medium opacity-65">{item.description}</span>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** Flat links for mobile scroll nav */
export function AboutNavMobileLinks({
  tone,
  className = '',
}: {
  tone: Tone;
  className?: string;
}) {
  const link =
    tone === 'light'
      ? 'text-brass-light/75 hover:text-brass-light'
      : tone === 'dark'
        ? 'text-brass-dark/80 hover:text-brass'
        : 'text-obsidian/65 hover:text-brass-dark';

  return (
    <>
      {ABOUT_NAV_ITEMS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`shrink-0 text-[10px] font-medium uppercase tracking-[0.16em] ${link} ${className}`}
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}