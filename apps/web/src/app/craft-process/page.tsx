import { InnerPageHero } from '@/components/InnerPageHero';
import { SectionIntro } from '@/components/SectionIntro';
import { PAGE_BACKGROUNDS } from '@/lib/pageBackgrounds';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Craft process',
  description:
    'How Karinama chronicles craft — cluster mapping, material verification, co-creation with artisans, and insured delivery from workshop to your doorstep across India.',
  path: '/craft-process',
});

const steps = [
  {
    title: 'Cluster map',
    body: 'We start in Varanasi lanes — Khojwa for wood, Kashmiriganj corridors for brass supply, Bhadoi/Mirzapur for textile — scoring karkhanas on export readiness.',
  },
  {
    title: 'Material truth',
    body: 'Solid brass is magnet-tested and weighed. Wood species and lacquer systems are declared. Textiles note loom count, fiber content, and dye method.',
  },
  {
    title: 'Co-creation',
    body: 'SKUs are developed with artisan partners — tolerances, finishes, and packaging agreed before sampling. Karinama holds the chronicle; the hand holds the skill.',
  },
  {
    title: 'Export packet',
    body: 'Each object links to a chronicle page: photography, care, HS-oriented notes, and trade terms for US/UK/EU boutiques and hospitality buyers.',
  },
];

export default function CraftProcessPage() {
  return (
    <>
      <InnerPageHero
        image={PAGE_BACKGROUNDS.craft}
        script="विधि"
        eyebrow="Studio method"
        title="How we chronicle"
        description="Asset-light does not mean asset-less documentation. Karinama is the chronicle layer between karkhana and buyer."
      />
      <div className="texture-grain bg-kora">
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
          <SectionIntro
            align="left"
            script="कारी-नामा"
            eyebrow="Four gates"
            title="From cluster to chronicle pack"
          />
          <ol className="mt-12 space-y-10 border-l border-brass/25 pl-8 md:mt-16 md:pl-10">
            {steps.map((step, i) => (
              <li key={step.title} className="relative">
                <span className="absolute -left-[2.15rem] top-0.5 flex h-8 w-8 items-center justify-center border border-brass/40 bg-kora-dark font-display text-sm text-brass md:-left-[2.45rem]">
                  {i + 1}
                </span>
                <div className="surface-atelier p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-normal tracking-[0.03em] text-ink md:text-3xl">
                    {step.title}
                  </h2>
                  <p className="mt-3 max-w-xl text-base leading-[1.75] text-ink/85">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </>
  );
}