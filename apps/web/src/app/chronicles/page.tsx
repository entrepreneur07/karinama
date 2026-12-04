export const dynamic = 'force-dynamic';

import { ChronicleCard } from '@/components/ChronicleCard';
import { getChronicles } from '@/lib/serverData';

export const metadata = { title: 'Chronicles' };

export default async function ChroniclesPage() {
  const chronicles = await getChronicles();

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-xs uppercase tracking-widest2 text-brass-dark">Index</p>
      <h1 className="font-display text-5xl text-obsidian mt-2">Chronicles</h1>
      <p className="mt-4 max-w-2xl text-obsidian/70 leading-relaxed">
        Three material arcs — each a living document of clusters, artisans, and export-ready objects.
      </p>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {chronicles.map((c) => (
          <ChronicleCard key={c.id} chronicle={c} />
        ))}
      </div>
    </div>
  );
}