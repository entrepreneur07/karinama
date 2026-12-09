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
    <div className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-xs uppercase tracking-widest2 text-brass-dark">Studio method</p>
      <h1 className="font-display text-5xl text-obsidian mt-2">Craft process</h1>
      <p className="mt-4 max-w-2xl text-obsidian/70 leading-relaxed">
        Asset-light does not mean asset-less documentation. Karinama is the chronicle layer between
        karkhana and buyer.
      </p>
      <ol className="mt-16 space-y-12 border-l border-brass/30 pl-8">
        {steps.map((step, i) => (
          <li key={step.title} className="relative">
            <span className="absolute -left-[2.35rem] top-0 flex h-8 w-8 items-center justify-center rounded-full bg-brass text-obsidian text-xs font-semibold">
              {i + 1}
            </span>
            <h2 className="font-display text-3xl text-obsidian">{step.title}</h2>
            <p className="mt-3 text-obsidian/75 leading-relaxed max-w-xl">{step.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}