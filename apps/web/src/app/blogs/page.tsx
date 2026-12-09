import Link from 'next/link';
import { DatabaseUnavailable } from '@/components/DatabaseUnavailable';
import { isDatabaseUnavailable } from '@/lib/dbUnavailable';
import { getCategories } from '@/lib/serverData';
import { buildPageMetadata } from '@/lib/seo';

export const revalidate = 300;

export const metadata = buildPageMetadata({
  title: 'Blogs',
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
    <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <p className="text-[10px] uppercase tracking-[0.35em] text-brass-dark">Journal</p>
      <h1 className="mt-4 font-display text-4xl md:text-5xl text-obsidian">Field notes</h1>
      <p className="mt-4 max-w-xl text-obsidian/70 leading-relaxed">
        Cluster stories, artisan lanes, and export documentation — organised by collection.
      </p>
      <ul className="mt-16 space-y-0 border-t border-obsidian/10">
        {categories.map((c) => (
          <li key={c.id} className="border-b border-obsidian/10">
            <Link
              href={`/${c.slug}`}
              className="-mx-2 flex flex-col gap-2 px-2 py-10 transition-colors hover:bg-kora-dark sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.32em] text-brass-dark">{c.name}</p>
                <p className="mt-2 font-display text-2xl text-obsidian">{c.tagline}</p>
                <p className="mt-2 text-sm text-obsidian/55 max-w-lg">{c.description}</p>
              </div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-obsidian/40 shrink-0">
                Explore →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}