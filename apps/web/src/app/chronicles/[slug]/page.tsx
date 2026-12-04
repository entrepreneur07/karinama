export const dynamic = 'force-dynamic';

import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProductCard } from '@/components/ProductCard';
import { getChronicle } from '@/lib/serverData';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  try {
    const c = await getChronicle(slug);
    return { title: c.title };
  } catch {
    return { title: 'Chronicle' };
  }
}

export default async function ChronicleDetailPage({ params }: Props) {
  const { slug } = await params;
  let chronicle;
  try {
    chronicle = await getChronicle(slug);
  } catch {
    notFound();
  }

  const products = chronicle.products ?? [];

  return (
    <>
      <section className="relative bg-obsidian text-kora">
        {chronicle.heroImageUrl && (
          <div className="absolute inset-0">
            <Image
              src={chronicle.heroImageUrl}
              alt={chronicle.title}
              fill
              className="object-cover opacity-30"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 to-obsidian" />
          </div>
        )}
        <div className="relative mx-auto max-w-6xl px-6 py-20">
          <Link
            href="/chronicles"
            className="text-xs uppercase tracking-widest text-kora/50 hover:text-brass"
          >
            ← All chronicles
          </Link>
          <p className="text-brass text-xs tracking-widest2 mt-8">Chronicle {chronicle.code}</p>
          <h1 className="font-display text-5xl md:text-6xl mt-2">{chronicle.title}</h1>
          {chronicle.subtitle && <p className="text-xl text-kora/70 mt-2">{chronicle.subtitle}</p>}
          <div className="mt-10 grid gap-8 md:grid-cols-2 max-w-4xl">
            <div>
              <p className="text-xs uppercase tracking-widest text-brass">Cluster</p>
              <p className="mt-2 text-kora/80">{chronicle.cluster}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-brass">Materials</p>
              <p className="mt-2 text-kora/80">{chronicle.materials}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <h2 className="font-display text-3xl text-obsidian">Story</h2>
          <p className="mt-4 text-obsidian/80 leading-relaxed text-lg">{chronicle.storyHook}</p>
          <p className="mt-8 text-sm text-obsidian/50">
            Field visits and partner karkhanas are documented in the studio ledger before any object
            is listed for wholesale.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-obsidian mb-6">Objects</h2>
          {products.length === 0 ? (
            <p className="text-sm text-obsidian/60">Prototypes in progress for {chronicle.title}.</p>
          ) : (
            <div className="space-y-6">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}