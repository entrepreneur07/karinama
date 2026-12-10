import Link from 'next/link';
import { OrnamentRule } from '@/components/OrnamentRule';
import { ScriptAccent } from '@/components/ScriptAccent';

export function PolicyLayout({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <article className="texture-grain bg-kora">
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 md:py-20">
        <ScriptAccent />
        <OrnamentRule className="mx-auto mt-4 max-w-[8rem] sm:mx-0" />
        <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.38em] text-brass">{eyebrow}</p>
        <h1 className="mt-4 font-display text-4xl font-normal tracking-[0.03em] text-ink md:text-5xl">
          {title}
        </h1>
        <a href="#policy-body" className="sr-only focus:not-sr-only">
          Skip to policy text
        </a>
        <div
          id="policy-body"
          className="prose-policy mt-10 space-y-6 text-base font-normal leading-[1.75] text-ink/88"
        >
          {children}
        </div>
        <Link href="/objects" className="nav-chip mt-12 inline-flex">
          ← Shop objects
        </Link>
      </div>
    </article>
  );
}