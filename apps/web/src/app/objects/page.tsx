export const dynamic = 'force-dynamic';

import Link from 'next/link';
import { InnerPageHero } from '@/components/InnerPageHero';
import { ProductCard } from '@/components/ProductCard';
import { PAGE_BACKGROUNDS } from '@/lib/pageBackgrounds';
import { getCategories, getProducts } from '@/lib/serverData';

export const metadata = { title: 'Objects' };

export default async function ObjectsPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);

  return (
    <>
      <InnerPageHero
        image={PAGE_BACKGROUNDS.catalog}
        eyebrow="Catalog"
        title="Objects"
        description="Documented handicraft for kitchen, dining, and home — each object linked to an artisan profile."
      />

      <section className="mx-auto max-w-6xl px-6 pb-8 pt-12">
        <nav className="flex flex-wrap gap-6">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/${c.slug}`}
              className="text-[10px] font-semibold uppercase tracking-[0.28em] text-obsidian/75 transition-colors hover:text-brass-dark"
            >
              {c.name}
            </Link>
          ))}
        </nav>
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}