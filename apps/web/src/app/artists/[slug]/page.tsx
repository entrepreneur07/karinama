import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProductCard } from '@/components/ProductCard';
import { AppError } from '@karinama/api/errors/AppError';
import { DatabaseUnavailable } from '@/components/DatabaseUnavailable';
import { isDatabaseUnavailable } from '@/lib/dbUnavailable';
import { getArtist, getCatalogSlugs } from '@/lib/serverData';
import { CONTENT_IMAGE_QUALITY } from '@/lib/imageDefaults';
import { buildPageMetadata, truncateMetaDescription } from '@/lib/seo';

export const revalidate = 300;

export async function generateStaticParams() {
  try {
    const { artists } = await getCatalogSlugs();
    return artists.map((a) => ({ slug: a.slug }));
  } catch {
    return [];
  }
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  try {
    const a = await getArtist(slug);
    return buildPageMetadata({
      title: a.name,
      description: truncateMetaDescription(a.bio),
      path: `/artists/${slug}`,
    });
  } catch {
    return { title: 'Artist' };
  }
}

export default async function ArtistPage({ params }: Props) {
  const { slug } = await params;
  let artist;
  try {
    artist = await getArtist(slug);
  } catch (err) {
    if (err instanceof AppError && err.statusCode === 404) notFound();
    if (isDatabaseUnavailable(err)) {
      return <DatabaseUnavailable />;
    }
    throw err;
  }

  return (
  <div>
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24 grid gap-16 lg:grid-cols-[280px_1fr]">
        <div className="text-center lg:text-left">
          <div className="relative mx-auto h-40 w-40 overflow-hidden rounded-full bg-kora-dark lg:mx-0">
            {artist.portraitUrl ? (
              <Image
                src={artist.portraitUrl}
                alt={artist.name}
                fill
                quality={CONTENT_IMAGE_QUALITY}
                className="object-cover"
                sizes="160px"
              />
            ) : (
              <div className="flex h-full items-center justify-center font-display text-3xl text-obsidian/20">
                {artist.name.slice(0, 1)}
              </div>
            )}
          </div>
          {artist.honorific && (
            <p className="mt-6 text-[10px] uppercase tracking-[0.35em] text-brass-dark">{artist.honorific}</p>
          )}
          <h1 className="mt-2 font-display text-3xl md:text-4xl">{artist.name}</h1>
          {artist.title && <p className="mt-2 text-sm text-obsidian/55">{artist.title}</p>}
          <p className="mt-4 text-[10px] uppercase tracking-[0.25em] text-obsidian/40">{artist.cluster}</p>
          {artist.yearsActive && (
            <p className="mt-2 text-xs text-obsidian/50">{artist.yearsActive}</p>
          )}
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.38em] text-obsidian/40">Craft line</p>
          <p className="mt-2 text-lg font-display text-obsidian/90">{artist.craftLine}</p>
          <p className="mt-10 text-obsidian/75 leading-relaxed max-w-2xl">{artist.bio}</p>
        </div>
      </div>

      <section id="objects" className="border-t border-obsidian/10 bg-kora-dark/40 scroll-mt-24">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-[10px] uppercase tracking-[0.38em] text-obsidian/45 mb-10">Crafts by this hand</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {artist.products?.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <Link
            href="/objects"
            className="mt-12 inline-block text-[10px] uppercase tracking-[0.32em] text-obsidian/50 hover:text-brass-dark"
          >
            ← All objects
          </Link>
        </div>
      </section>
    </div>
  );
}