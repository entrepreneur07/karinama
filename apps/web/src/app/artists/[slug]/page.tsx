import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AtelierPhoto } from '@/components/AtelierPhoto';
import { ProductCard } from '@/components/ProductCard';
import { OrnamentRule } from '@/components/OrnamentRule';
import { ScriptAccent } from '@/components/ScriptAccent';
import { SectionIntro } from '@/components/SectionIntro';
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
    <div className="texture-grain bg-kora">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="text-center lg:text-left">
          <ScriptAccent>कारीगर</ScriptAccent>
          <OrnamentRule className="mx-auto mt-4 max-w-[8rem] lg:mx-0" />
        </div>
        <div className="mt-10 grid gap-14 lg:grid-cols-[300px_1fr] lg:gap-20">
          <div className="text-center lg:text-left">
            <AtelierPhoto
              variant="portrait"
              className="relative mx-auto h-44 w-44 rounded-full bg-kora-dark ring-1 ring-brass/20 lg:mx-0"
            >
              {artist.portraitUrl ? (
                <Image
                  src={artist.portraitUrl}
                  alt={artist.name}
                  fill
                  quality={CONTENT_IMAGE_QUALITY}
                  className="object-cover"
                  sizes="176px"
                />
              ) : (
                <div className="flex h-full items-center justify-center font-display text-3xl text-ink/20">
                  {artist.name.slice(0, 1)}
                </div>
              )}
            </AtelierPhoto>
            {artist.honorific && (
              <p className="mt-8 text-[10px] uppercase tracking-[0.35em] text-brass">{artist.honorific}</p>
            )}
            <h1 className="mt-2 font-display text-3xl font-normal tracking-[0.03em] md:text-4xl">
              {artist.name}
            </h1>
            {artist.title && <p className="mt-2 text-sm text-ink-muted">{artist.title}</p>}
            <p className="mt-4 text-[10px] uppercase tracking-[0.25em] text-ink/45">{artist.cluster}</p>
            {artist.yearsActive && <p className="mt-2 text-xs text-ink/50">{artist.yearsActive}</p>}
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.38em] text-brass">Craft line</p>
            <p className="mt-3 font-display text-2xl font-normal leading-snug text-ink">{artist.craftLine}</p>
            <p className="mt-10 max-w-2xl text-base leading-[1.75] text-ink/88">{artist.bio}</p>
          </div>
        </div>
      </div>

      <section id="objects" className="scroll-mt-24 border-t border-brass/10 bg-kora-dark/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionIntro
            align="left"
            script="हस्तकला"
            eyebrow="By this hand"
            title="Objects in the catalog"
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {artist.products?.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <Link
            href="/objects"
            className="nav-chip mt-12 inline-flex"
          >
            ← All objects
          </Link>
        </div>
      </section>
    </div>
  );
}