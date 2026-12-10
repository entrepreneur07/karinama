import Link from 'next/link';
import { InnerPageHero } from '@/components/InnerPageHero';
import { DatabaseUnavailable } from '@/components/DatabaseUnavailable';
import { isDatabaseUnavailable } from '@/lib/dbUnavailable';
import { getCategories } from '@/lib/serverData';
import { PAGE_BACKGROUNDS } from '@/lib/pageBackgrounds';
import { buildPageMetadata } from '@/lib/seo';

export const revalidate = 300;

export const metadata = buildPageMetadata({
  title: 'Field notes',
  description:
    'Karinama field notes — cluster visits, craft documentation, and stories behind traditional Indian kitchen, dining, and home collections.',
  path: '/blogs',
});

export default async function BlogsPage() {
  let categories;
  try {
    categories = await getCategories();
  } catch (err) {
    if (isDatabaseUnavailable(err)) {
      return <DatabaseUnavailable />;
    }
    throw err;
  }

  return (
    <>
      <InnerPageHero
        image={PAGE_BACKGROUNDS.journal}
        script="यात्रा"
        eyebrow="Journal"
        title="Field notes"
        description="Cluster stories, artisan lanes, and export documentation — organised by collection."
      />
      <div className="texture-grain bg-kora">
        <ul className="mx-auto max-w-6xl border-t border-brass/10 px-4 sm:px-6">
          {categories.map((c) => (
            <li key={c.id} className="border-b border-brass/10">
              <Link
                href={`/${c.slug}`}
                className="-mx-2 flex flex-col gap-2 px-2 py-10 transition-colors hover:bg-kora-dark/60 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-brass">{c.name}</p>
                  <p className="mt-2 font-display text-2xl font-normal text-ink">{c.tagline}</p>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-muted">{c.description}</p>
                </div>
                <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.3em] text-ink/45">
                  Explore →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}