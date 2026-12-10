'use client';

import Link from 'next/link';
import { useEffect, useId } from 'react';
import { OrnamentRule } from '@/components/OrnamentRule';
import { ScriptAccent } from '@/components/ScriptAccent';
import { MOBILE_NAV_SECTIONS } from '@/lib/navGroups';

type Tone = 'light' | 'dark' | 'cream';

const panelBg: Record<Tone, string> = {
  light: 'bg-void border-white/12 text-brass-light',
  dark: 'bg-kora border-brass/15 text-ink',
  cream: 'bg-kora border-brass/15 text-ink',
};

const sectionLabel: Record<Tone, string> = {
  light: 'text-brass-light/70',
  dark: 'text-brass',
  cream: 'text-brass',
};

const linkClass: Record<Tone, string> = {
  light: 'text-brass-light hover:text-brass-light',
  dark: 'text-ink hover:text-brass',
  cream: 'text-ink hover:text-brass',
};

const descClass: Record<Tone, string> = {
  light: 'text-brass-light/55',
  dark: 'text-ink-muted',
  cream: 'text-ink-muted',
};

type Props = {
  open: boolean;
  onClose: () => void;
  tone: Tone;
};

export function MobileNavDrawer({ open, onClose, tone }: Props) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] lg:hidden" role="presentation">
      <button
        type="button"
        className="absolute inset-0 bg-void/75 backdrop-blur-[2px]"
        aria-label="Close menu"
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`absolute inset-y-0 right-0 flex w-[min(100%,19.5rem)] flex-col border-l shadow-[-12px_0_40px_rgba(0,0,0,0.45)] ${panelBg[tone]}`}
      >
        <div className="flex items-center justify-between border-b border-inherit px-5 py-4">
          <p id={titleId} className="text-[10px] font-semibold uppercase tracking-[0.32em] opacity-80">
            Menu
          </p>
          <button
            type="button"
            onClick={onClose}
            className="text-[10px] font-semibold uppercase tracking-[0.24em] opacity-70 transition-opacity hover:opacity-100"
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6">
          <div className="text-center">
            <ScriptAccent />
            <OrnamentRule className="mx-auto mt-3 max-w-[6rem]" variant={tone === 'light' ? 'cream' : 'gold'} />
          </div>

          <nav className="mt-8 space-y-8" aria-label="Site">
            {MOBILE_NAV_SECTIONS.map((section) => (
              <div key={section.title}>
                <p
                  className={`text-[10px] font-semibold uppercase tracking-[0.32em] ${sectionLabel[tone]}`}
                >
                  {section.title}
                </p>
                <ul className="mt-3 space-y-1">
                  {section.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={`block rounded-sm py-2 transition-colors ${linkClass[tone]}`}
                      >
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                          {item.label}
                        </span>
                        {'description' in item && item.description ? (
                          <span className={`mt-0.5 block text-xs font-medium ${descClass[tone]}`}>
                            {item.description}
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="mt-10 border-t border-brass/15 pt-6">
            <Link
              href="/account"
              onClick={onClose}
              className={`nav-chip w-full justify-center ${tone === 'light' ? '!text-brass-light' : ''}`}
            >
              Account
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}