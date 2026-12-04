export const dynamic = 'force-dynamic';

import Image from 'next/image';
import Link from 'next/link';
import { ChronicleCard } from '@/components/ChronicleCard';
import { ProductCard } from '@/components/ProductCard';
import { getChronicles, getProducts } from '@/lib/serverData';

export default async function HomePage() {
  const [chronicles, products] = await Promise.all([getChronicles(), getProducts()]);

  return (
    <>
      <section className="relative bg-obsidian text-kora overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28 grid gap-12 md:grid-cols-2 items-center">
          <div>
            <p className="text-brass text-xs uppercase tracking-widest2 mb-4">कारी-नामा</p>
            <h1 className="font-display text-5xl md:text-6xl leading-tight">
              Chronicles
              <br />
              of the Hand
            </h1>
            <p className="mt-6 text-kora/70 text-lg leading-relaxed max-w-md">
              Karinama is an asset-light export studio documenting objects co-created with Uttar
              Pradesh artisans — from Khojwa lathes to solid brass and Bhadoi looms.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/chronicles"
                className="bg-brass text-obsidian px-6 py-3 text-xs font-semibold uppercase tracking-widest hover:bg-brass-dark transition-colors"
              >
                Enter the chronicles
              </Link>
              <Link
                href="/trade"
                className="border border-kora/30 px-6 py-3 text-xs font-semibold uppercase tracking-widest hover:border-brass hover:text-brass transition-colors"
              >
                Trade inquiry
              </Link>
            </div>
          </div>
          <div className="relative aspect-square max-w-md mx-auto md:mx-0 md:justify-self-end">
            <Image
              src="/logo.jpg"
              alt="Karinama copper emblem"
              fill
              className="object-cover rounded-full border-2 border-brass/40 shadow-2xl"
              priority
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-widest2 text-brass-dark">Three arcs</p>
            <h2 className="font-display text-4xl text-obsidian mt-2">The Chronicles</h2>
          </div>
          <Link href="/chronicles" className="text-xs uppercase tracking-widest text-obsidian/60 hover:text-brass">
            View all
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {chronicles.map((c) => (
            <ChronicleCard key={c.id} chronicle={c} />
          ))}
        </div>
      </section>

      <section className="bg-kora-dark/40 border-y border-kora-dark">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-widest2 text-brass-dark">Catalog</p>
              <h2 className="font-display text-4xl text-obsidian mt-2">Objects in development</h2>
            </div>
            <Link href="/objects" className="text-xs uppercase tracking-widest text-obsidian/60 hover:text-brass">
              Full catalog
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-obsidian-soft text-kora">
        <div className="mx-auto max-w-6xl px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-4xl text-brass">Field notes before freight</h2>
            <p className="mt-4 text-kora/70 leading-relaxed">
              Every object ships with a chronicle: cluster map, materials declaration, artisan lane,
              and magnet-tested brass where applicable. Built for boutiques, hospitality, and
              design-led wholesale.
            </p>
            <Link
              href="/craft-process"
              className="inline-block mt-8 text-xs uppercase tracking-widest border-b border-brass text-brass pb-1"
            >
              How we work with karkhanas
            </Link>
          </div>
          <ul className="space-y-4 text-sm text-kora/80 border-l border-brass/30 pl-6">
            <li>Khojwa wood turning · lathe tolerances &amp; export lacquer</li>
            <li>Solid brass · weight, alloy trace, Moradabad/Kashmiriganj lines</li>
            <li>Kilim &amp; kora · Bhadoi/Mirzapur loom documentation</li>
          </ul>
        </div>
      </section>
    </>
  );
}