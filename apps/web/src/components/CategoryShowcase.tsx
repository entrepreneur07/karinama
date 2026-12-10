import Link from 'next/link';
import { InnerPageHero } from '@/components/InnerPageHero';
import { ProductCard } from '@/components/ProductCard';
import { CategoryJsonLd } from '@/components/seo/CategoryJsonLd';
import { SectionIntro } from '@/components/SectionIntro';
import { PAGE_BACKGROUNDS } from '@/lib/pageBackgrounds';
import type { Category } from '@/lib/api';

const CATEGORY_FALLBACK: Record<string, string> = {
  kitchen: PAGE_BACKGROUNDS.kitchen,
  dining: PAGE_BACKGROUNDS.dining,
  'home-decors': PAGE_BACKGROUNDS.decor,
};

export function CategoryShowcase({ category }: { category: Category }) {
  const hero =
    category.heroImageUrl ?? CATEGORY_FALLBACK[category.slug] ?? PAGE_BACKGROUNDS.catalog;

  return (
    <>
      <CategoryJsonLd category={category} />
      <InnerPageHero
        image={hero}
        imageAlt={`${category.name} — traditional Indian handcrafted objects by Karinama`}
        eyebrow="Karinama"
        title={category.name}
        tagline={category.tagline ?? undefined}
        description={category.description}
      />

      <section className="texture-grain border-t border-brass/10 bg-kora">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="mb-12 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionIntro
            align="left"
            eyebrow={`${category.products?.length ?? 0} piece${(category.products?.length ?? 0) === 1 ? '' : 's'}`}
            title={`Objects for ${category.name.toLowerCase()}`}
          />
          <Link href="/objects" className="nav-chip shrink-0 self-start sm:self-auto">
            Full catalog →
          </Link>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {category.products?.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}