import Link from 'next/link';
import { InnerPageHero } from '@/components/InnerPageHero';
import { ProductCard } from '@/components/ProductCard';
import { PAGE_BACKGROUNDS } from '@/lib/pageBackgrounds';
import { typeLabel } from '@/lib/typography';
import { DatabaseUnavailable } from '@/components/DatabaseUnavailable';
import { isDatabaseUnavailable } from '@/lib/dbUnavailable';
import { getCategories, getProducts } from '@/lib/serverData';
import { buildPageMetadata } from '@/lib/seo';

export const revalidate = 300;

export const metadata = buildPageMetadata({
  title: 'Objects',
  description:
    'Browse the full Karinama catalog — handcrafted kitchen, dining, and decor objects, each with artisan profile, materials, specifications, and pan-India shipping.',
  path: '/objects',
});

export default async function ObjectsPage() {
  let products;
  let categories;
  try {
    [products, categories] = await Promise.all([getProducts(), getCategories()]);
  } catch (err) {
    if (isDatabaseUnavailable(err)) {
      return <DatabaseUnavailable />;
    }
    throw err;
  }

  return (
    <>
      <InnerPageHero
        image={PAGE_BACKGROUNDS.catalog}
        eyebrow="Catalog"
        title="Objects"
        description="Documented handicraft for kitchen, dining, and home — each object linked to an artisan profile."
      />

      <section className="mx-auto max-w-6xl bg-kora px-4 sm:px-6 pb-8 pt-12">
        <nav className="flex flex-wrap gap-6">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/${c.slug}`}
              className={`${typeLabel} text-obsidian/70 transition-colors hover:text-brass-dark`}
            >
              {c.name}
            </Link>
          ))}
        </nav>
      </section>
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-24">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}