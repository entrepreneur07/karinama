'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { SHOP_NAV_ITEMS } from '@/lib/navGroups';

type Tone = 'light' | 'dark' | 'cream';

const HOVER_CLOSE_MS = 160;

const triggerClass: Record<Tone, string> = {
  light: 'text-brass-light/85 hover:text-brass-light data-[open=true]:text-brass-light',
  dark: 'text-brass-dark/90 hover:text-brass data-[open=true]:text-brass',
  cream: 'text-ink/85 hover:text-brass data-[open=true]:text-brass',
};

const panelClass: Record<Tone, string> = {
  light: 'border-white/15 bg-void/95 text-brass-light',
  dark: 'border-brass/15 bg-kora text-ink shadow-md',
  cream: 'border-brass/12 bg-kora text-ink shadow-md',
};

const itemTitle: Record<Tone, string> = {
  light: 'text-brass-light',
  dark: 'text-brass',
  cream: 'text-brass',
};

export function ShopNavDropdown({ tone }: { tone: Tone }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function clearCloseTimer() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  function scheduleClose() {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => setOpen(false), HOVER_CLOSE_MS);
  }

  useEffect(() => () => clearCloseTimer(), []);

  return (
    <div
      ref={wrapRef}
      className="relative shrink-0"
      onMouseEnter={() => {
        clearCloseTimer();
        setOpen(true);
      }}
      onMouseLeave={scheduleClose}
      onFocus={() => {
        clearCloseTimer();
        setOpen(true);
      }}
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
        Shop
        <span className="text-[9px] opacity-70" aria-hidden>
          ▾
        </span>
      </button>
      {open ? (
        <div
          id={id}
          role="menu"
          className="absolute left-0 top-full z-50 min-w-[16rem] pt-2 lg:left-1/2 lg:min-w-[17.5rem] lg:-translate-x-1/2"
          onMouseEnter={clearCloseTimer}
          onMouseLeave={scheduleClose}
        >
          <div className={`border py-2 ${panelClass[tone]}`}>
            {SHOP_NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                role="menuitem"
                className="block px-4 py-2.5 transition-colors hover:bg-black/10 lg:hover:bg-kora-dark"
                onClick={() => setOpen(false)}
              >
                <span
                  className={`block text-[11px] font-semibold uppercase tracking-[0.14em] ${itemTitle[tone]}`}
                >
                  {item.label}
                </span>
                <span className="mt-1 block text-xs font-medium opacity-65">{item.description}</span>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}