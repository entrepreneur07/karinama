import Link from 'next/link';
import { InnerPageHero } from '@/components/InnerPageHero';
import { ProductCard } from '@/components/ProductCard';
import { PAGE_BACKGROUNDS } from '@/lib/pageBackgrounds';
import { typeLabel } from '@/lib/typography';
import { DatabaseUnavailable } from '@/components/DatabaseUnavailable';
import { isDatabaseUnavailable } from '@/lib/dbUnavailable';
import { getCategories, getProducts } from '@/lib/serverData';
import { CatalogJsonLd } from '@/components/seo/CatalogJsonLd';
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
      <CatalogJsonLd products={products} />
      <InnerPageHero
        imageAlt="Karinama catalog of traditional Indian kitchen, dining, and home objects"
        image={PAGE_BACKGROUNDS.catalog}
        eyebrow="Catalog"
        title="Objects"
        description="Documented handicraft for kitchen, dining, and home — each object linked to an artisan profile."
      />

      <section className="texture-grain border-b border-brass/10 bg-kora">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6 md:pb-14 md:pt-16">
          <p className={typeLabel}>Curated atelier</p>
          <p className="mt-3 max-w-xl font-display text-xl font-normal leading-relaxed text-ink/90">
            Each object is photographed in situ, priced in INR, and tied to a named maker profile.
          </p>
          <nav className="mt-8 flex flex-wrap gap-3" aria-label="Filter by category">
            {categories.map((c) => (
              <Link key={c.id} href={`/${c.slug}`} className="nav-chip">
                {c.name}
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-24 pt-12 md:pt-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}