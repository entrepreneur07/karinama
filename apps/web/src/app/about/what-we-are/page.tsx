import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'What are we?',
  description:
    'Karinama curates 100% authentic, traditional Indian handicrafts for modern homes — documented provenance from artisan clusters across India.',
};

export default function WhatWeArePage() {
  return (
    <article className="mx-auto max-w-3xl bg-kora px-4 py-14 sm:px-6 sm:py-20 md:py-28">
      <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-brass-dark">About us</p>
      <h1 className="mt-4 font-display text-4xl text-obsidian md:text-5xl">What are we?</h1>
      <p className="mt-8 text-xl font-medium leading-relaxed text-obsidian/90">
        Curating 100% authentic, traditional Indian handicrafts for modern homes.
      </p>
      <div className="mt-10 space-y-6 text-base leading-relaxed text-obsidian/75">
        <p>
          Karinama is a handcraft atelier rooted in Varanasi. We work directly with artisan clusters —
          from Thathera brass in Punjab to Bhadoi handloom and Varanasi lacquer — and bring each object
          to your home with documented provenance, not middlemen mystery.
        </p>
        <p>
          Every piece is co-created with makers we can name, photograph, and visit. You receive the
          object, the story, and the care guidance — whether you are furnishing a family kitchen in
          India or sourcing for a boutique or hospitality program.
        </p>
        <p>
          We believe traditional craft belongs in daily life: cooking, dining, and the rooms you live
          in — not only in export cartons. That is why we publish maker profiles, cluster notes, and
          honest lead times on every product page.
        </p>
      </div>
      <div className="mt-14 flex flex-wrap gap-4 text-[10px] font-semibold uppercase tracking-[0.28em]">
        <Link
          href="/about/customers-love"
          className="border border-obsidian/20 px-5 py-3 text-obsidian hover:border-brass hover:text-brass-dark"
        >
          Customers Love →
        </Link>
        <Link href="/objects" className="text-obsidian/50 hover:text-obsidian">
          Browse objects
        </Link>
      </div>
    </article>
  );
}