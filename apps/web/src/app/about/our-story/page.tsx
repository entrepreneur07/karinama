import Image from 'next/image';
import Link from 'next/link';
import { InnerPageHero } from '@/components/InnerPageHero';
import { PAGE_BACKGROUNDS } from '@/lib/pageBackgrounds';
import { CONTENT_IMAGE_QUALITY } from '@/lib/imageDefaults';
import { buildPageMetadata } from '@/lib/seo';
import { SectionIntro } from '@/components/SectionIntro';
import { typeBody, typeBodySm, typeDisplayTitle, typeLabel } from '@/lib/typography';

export const metadata = buildPageMetadata({
  title: 'Our story',
  description:
    'Why Karinama exists — a Varanasi atelier documenting Indian artisan clusters, fair trade partnerships, and provenance-rich craft for modern Indian homes.',
  path: '/about/our-story',
});

const pillars = [
  {
    title: 'Documented provenance',
    body: 'Every object carries maker identity, cluster context, materials, and care — the way export buyers expect, made visible to families at home.',
  },
  {
    title: 'Direct from clusters',
    body: 'We work with artisans and cooperatives we can name and visit — Thathera brass, Bhadoi handloom, Varanasi lacquer — not anonymous middlemen.',
  },
  {
    title: 'Craft in daily life',
    body: 'Traditional pieces belong in kitchens, dining tables, and living rooms you use every day — not only in museum cases or export cartons.',
  },
  {
    title: 'Fair, transparent commerce',
    body: 'Clear MRP, honest lead times, insured pan-India delivery, and trade programs for boutiques, hotels, and corporate gifting.',
  },
];

const milestones = [
  {
    year: 'Roots',
    title: 'Varanasi & the chronicle idea',
    body: 'Karinama begins as a handcraft atelier — कारी-नामा — a ledger of the hand: who made it, where, and how it should be cared for.',
  },
  {
    year: 'Today',
    title: 'Clusters on the map',
    body: 'Kitchen, dining, and home objects from Uttar Pradesh and partner clusters — each with artisan profiles and specification sheets.',
  },
  {
    year: 'Forward',
    title: 'A living archive',
    body: 'More makers, more GI-tagged traditions, and field notes that keep craft viable for the next generation.',
  },
];

export default function OurStoryPage() {
  return (
    <>
      <InnerPageHero
        image={PAGE_BACKGROUNDS.craft}
        script="कारी-नामा"
        eyebrow="About us"
        title="Our story"
        tagline="Chronicles of the hand"
        description="Reviving trust in Indian craft — one documented object, one artisan family, one home at a time."
      />

      <article className="texture-grain bg-kora">
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,1.1fr)] lg:gap-20 lg:items-start">
            <SectionIntro
              align="left"
              script="परंपरा"
              eyebrow="Origin"
              title="Where traditions reside"
            />
            <div className={`space-y-6 ${typeBody}`}>
              <p>
                India holds craft lineages older than many nations — yet the artisan who shapes your
                brass handi or weaves your runner is often invisible behind a generic “handmade” label.
                Karinama exists to close that gap.
              </p>
              <p>
                We are not a marketplace of thousands of anonymous SKUs. We are a{' '}
                <strong className="font-semibold text-ink">curated atelier</strong> rooted in
                Varanasi, partnering with clusters across the subcontinent to bring{' '}
                <strong className="font-semibold text-ink">100% authentic</strong> traditions into
                modern Indian homes — with the same rigour a global buyer would demand.
              </p>
              <p className="font-display text-xl font-normal leading-snug text-brass-dark">
                “Not only in export cartons — on your table, in your rituals, in the rooms you live in.”
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-brass/10 bg-kora-dark/40 py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className={`text-center ${typeLabel}`}>What we stand for</p>
            <h2 className={`mt-4 text-center ${typeDisplayTitle}`}>The Karinama promise</h2>
            <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((p) => (
                <li key={p.title} className="border border-brass/10 bg-kora p-6">
                  <h3 className="font-display text-xl font-semibold text-ink">{p.title}</h3>
                  <p className={`mt-3 ${typeBodySm}`}>{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <MilestoneSplitGrid />
        </section>

        <section className="border-t border-brass/10 bg-void py-16 text-brass-light md:py-24">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <p className={`${typeLabel} text-brass-light`}>Philosophy</p>
            <blockquote className="mt-6 font-display text-2xl font-medium leading-snug md:text-3xl">
              You are not only acquiring an object. You are inviting a lineage — hammer marks, loom
              count, lacquer coat — to live in your home.
            </blockquote>
            <p className={`mx-auto mt-8 max-w-xl ${typeBodySm} text-brass-light/85`}>
              Like the craft houses we admire — from cluster-led brands to social enterprises — we
              believe dignity for the maker and beauty for the buyer must rise together. That is the
              work Karinama is built for.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
          <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-center sm:gap-4">
            <Link
              href="/objects"
              className="border border-brass/25 bg-void px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-brass-light transition-colors hover:bg-void-soft"
            >
              Explore objects
            </Link>
            <Link
              href="/about/customers-love"
              className="border border-brass/20 px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-ink transition-colors hover:border-brass"
            >
              Customers Love
            </Link>
            <Link
              href="/craft-process"
              className="text-[11px] font-semibold uppercase tracking-[0.28em] text-ink/55 hover:text-brass-dark"
            >
              How we chronicle →
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}

function MilestoneSplitGrid() {
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="surface-atelier relative aspect-[4/3] overflow-hidden">
        <div className="atelier-photo atelier-photo--editorial absolute inset-0">
          <Image
            src={PAGE_BACKGROUNDS.kitchen}
            alt=""
            fill
            loading="lazy"
            quality={CONTENT_IMAGE_QUALITY}
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="atelier-photo__wash" aria-hidden />
          <div className="atelier-photo__vignette" aria-hidden />
        </div>
      </div>
      <div>
        <p className={typeLabel}>Journey</p>
        <h2 className={`mt-4 ${typeDisplayTitle}`}>Building the chronicle</h2>
        <ol className="mt-8 space-y-8 border-l border-brass/40 pl-6">
          {milestones.map((m) => (
            <li key={m.year} className="relative">
              <span className="absolute -left-[1.6rem] top-1 h-2 w-2 rounded-full bg-brass" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brass-dark">
                {m.year}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-ink">{m.title}</h3>
              <p className={`mt-2 ${typeBodySm}`}>{m.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}