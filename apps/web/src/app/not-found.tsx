import type { Metadata } from 'next';
import Link from 'next/link';
import { OrnamentRule } from '@/components/OrnamentRule';
import { ScriptAccent } from '@/components/ScriptAccent';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'This page is not in the Karinama chronicle.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="texture-grain flex min-h-[60vh] items-center justify-center bg-kora px-4 py-24">
      <div className="max-w-md text-center">
        <ScriptAccent />
        <OrnamentRule className="mx-auto mt-4 max-w-[6rem]" />
        <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.38em] text-brass">404</p>
        <h1 className="mt-4 font-display text-4xl font-normal tracking-[0.04em] text-ink">
          Not in the chronicle
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-muted">
          This path is not documented in the atelier ledger yet.
        </p>
        <Link href="/" className="nav-chip mt-10 inline-flex">
          Return home
        </Link>
        <Link href="/objects" className="mt-4 block text-[10px] uppercase tracking-[0.28em] text-ink/50 hover:text-brass">
          Browse objects →
        </Link>
      </div>
    </div>
  );
}