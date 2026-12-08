import Link from 'next/link';
import { InnerPageHero } from '@/components/InnerPageHero';
import { ProductCard } from '@/components/ProductCard';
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
      <InnerPageHero
        image={hero}
        eyebrow="Karinama"
        title={category.name}
        tagline={category.tagline ?? undefined}
        description={category.description}
      />

      <section className="mx-auto max-w-6xl bg-kora px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-obsidian/65 sm:tracking-[0.35em]">
            {category.products?.length ?? 0} object
            {(category.products?.length ?? 0) === 1 ? '' : 's'}
          </p>
          <Link
            href="/objects"
            className="text-[10px] font-semibold uppercase tracking-[0.3em] text-obsidian/70 hover:text-brass-dark"
          >
            Full catalog →
          </Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {category.products?.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}