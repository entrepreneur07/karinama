export const dynamic = 'force-dynamic';

import { ProductCard } from '@/components/ProductCard';
import { getProducts, getChronicles } from '@/lib/serverData';
import Link from 'next/link';

export const metadata = { title: 'Objects' };

type Props = { searchParams: Promise<{ chronicle?: string }> };

export default async function ObjectsPage({ searchParams }: Props) {
  const { chronicle } = await searchParams;
  const [products, chronicles] = await Promise.all([
    getProducts(chronicle ? { chronicle } : undefined),
    getChronicles(),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-xs uppercase tracking-widest2 text-brass-dark">Catalog</p>
      <h1 className="font-display text-5xl text-obsidian mt-2">Objects</h1>
      <p className="mt-4 max-w-2xl text-obsidian/70">
        Export samples and production-ready SKUs. Status reflects studio and karkhana readiness.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        <FilterPill href="/objects" active={!chronicle}>
          All
        </FilterPill>
        {chronicles.map((c) => (
          <FilterPill key={c.slug} href={`/objects?chronicle=${c.slug}`} active={chronicle === c.slug}>
            {c.code} {c.title}
          </FilterPill>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-12">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

function FilterPill({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`text-xs uppercase tracking-widest px-4 py-2 border transition-colors ${
        active
          ? 'bg-obsidian text-kora border-obsidian'
          : 'border-obsidian/20 text-obsidian/70 hover:border-brass'
      }`}
    >
      {children}
    </Link>
  );
}