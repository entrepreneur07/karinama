import Image from 'next/image';
import Link from 'next/link';
import { InnerPageHero } from '@/components/InnerPageHero';
import { SectionIntro } from '@/components/SectionIntro';
import { AtelierPhoto } from '@/components/AtelierPhoto';
import { PAGE_BACKGROUNDS } from '@/lib/pageBackgrounds';
import { DatabaseUnavailable } from '@/components/DatabaseUnavailable';
import { isDatabaseUnavailable } from '@/lib/dbUnavailable';
import { getArtists } from '@/lib/serverData';
import { CONTENT_IMAGE_QUALITY } from '@/lib/imageDefaults';
import { ArtistsIndexJsonLd } from '@/components/seo/ArtistsIndexJsonLd';
import { buildPageMetadata } from '@/lib/seo';

export const revalidate = 300;
export const metadata = buildPageMetadata({
  title: 'Artists',
  description:
    'Meet the master artisans behind Karinama — brass Thathera, Bhadoi weave, Varanasi lacquer, and partner clusters with photographed profiles and documented provenance.',
  path: '/artists',
});

function objectsLink(artist: Awaited<ReturnType<typeof getArtists>>[number]) {
  const count = artist._count.products;
  if (count === 1 && artist.products[0]?.slug) {
    return `/objects/${artist.products[0].slug}`;
  }
  if (count > 0) {
    return `/artists/${artist.slug}#objects`;
  }
  return `/artists/${artist.slug}`;
}

export default async function ArtistsPage() {
  let artists;
  try {
    artists = await getArtists();
  } catch (err) {
    if (isDatabaseUnavailable(err)) {
      return <DatabaseUnavailable />;
    }
    throw err;
  }

  return (
    <>
      <ArtistsIndexJsonLd artists={artists} />
      <InnerPageHero
        imageAlt="Indian master artisans and craft clusters partnered with Karinama"
        image={PAGE_BACKGROUNDS.artists}
        script="कारीगर"
        eyebrow="The hands"
        title="Artists"
        description="Master artisans behind Karinama — clustered craft lines, documented provenance, co-created objects."
      />

      <section className="texture-grain border-t border-brass/10 bg-kora">
        <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 sm:pt-16">
          <SectionIntro
            script="हस्तकला"
            eyebrow="Provenance"
            title="Masters we can name"
          />
        </div>
      <ul className="mx-auto grid max-w-6xl gap-12 px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:grid-cols-2 md:pb-24 lg:grid-cols-3">
        {artists.map((artist) => (
          <li key={artist.id} className="flex flex-col items-center text-center sm:items-start sm:text-left">
            <Link
              href={`/artists/${artist.slug}`}
              className="group flex flex-col items-center sm:items-start"
            >
              <AtelierPhoto
                variant="portrait"
                className="relative h-36 w-36 rounded-full bg-kora-dark ring-1 ring-brass/15 transition-[box-shadow] duration-700 group-hover:ring-brass/45"
              >
                {artist.portraitUrl ? (
                  <Image
                    src={artist.portraitUrl}
                    alt={artist.name}
                    fill
                    loading="lazy"
                    quality={CONTENT_IMAGE_QUALITY}
                    className="object-cover group-hover:scale-[1.02] motion-reduce:transform-none"
                    sizes="144px"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center font-display text-3xl text-ink/25">
                    {artist.name.slice(0, 1)}
                  </div>
                )}
              </AtelierPhoto>
              {artist.honorific && (
                <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.32em] text-brass-dark">
                  {artist.honorific}
                </p>
              )}
              <h2 className="mt-2 font-display text-2xl font-medium text-ink transition-colors group-hover:text-brass-dark">
                {artist.name}
              </h2>
              {artist.title && (
                <p className="mt-1 text-sm font-medium text-ink/60">{artist.title}</p>
              )}
            </Link>
            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink/50">
              {artist.cluster}
            </p>
            <p className="mt-4 text-sm font-medium text-ink/80 leading-relaxed line-clamp-3">
              {artist.craftLine}
            </p>
            {artist._count.products > 0 && (
              <Link
                href={objectsLink(artist)}
                className="mt-6 text-[10px] font-semibold uppercase tracking-[0.28em] text-ink/55 transition-colors hover:text-brass-dark"
              >
                {artist._count.products} object{artist._count.products === 1 ? '' : 's'} →
              </Link>
            )}
          </li>
        ))}
      </ul>
      </section>
    </>
  );
}