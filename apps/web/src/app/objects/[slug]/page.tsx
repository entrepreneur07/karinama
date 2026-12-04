export const dynamic = 'force-dynamic';

import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProduct } from '@/lib/serverData';
import { formatUsd, statusLabel } from '@/lib/format';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  try {
    const p = await getProduct(slug);
    return { title: p.name };
  } catch {
    return { title: 'Object' };
  }
}

export default async function ObjectDetailPage({ params }: Props) {
  const { slug } = await params;
  let product;
  try {
    product = await getProduct(slug);
  } catch {
    notFound();
  }

  const price = formatUsd(product.priceUsdCents);
  const image = product.images[0];

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <Link href="/objects" className="text-xs uppercase tracking-widest text-obsidian/50 hover:text-brass">
        ← Catalog
      </Link>
      <div className="mt-10 grid gap-12 lg:grid-cols-2">
        <div className="relative aspect-square bg-kora-dark border border-kora-dark overflow-hidden">
          {image ? (
            <Image src={image} alt={product.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          ) : (
            <div className="flex h-full items-center justify-center font-display text-3xl text-obsidian/30">
              {product.name}
            </div>
          )}
        </div>
        <div>
          {product.chronicle && (
            <Link
              href={`/chronicles/${product.chronicle.slug}`}
              className="text-xs uppercase tracking-widest text-brass hover:underline"
            >
              Chronicle {product.chronicle.code} · {product.chronicle.title}
            </Link>
          )}
          <h1 className="font-display text-4xl md:text-5xl mt-3">{product.name}</h1>
          <p className="mt-2 text-sm text-obsidian/60">{statusLabel(product.status)}</p>
          {price && <p className="mt-4 text-xl">{price} USD</p>}
          <p className="mt-8 text-obsidian/80 leading-relaxed">{product.description}</p>
          <dl className="mt-10 space-y-4 text-sm border-t border-obsidian/10 pt-8">
            <SpecRow label="Materials" value={product.materials} />
            {product.dimensionsIn && <SpecRow label="Dimensions (in)" value={product.dimensionsIn} />}
            {product.dimensionsCm && <SpecRow label="Dimensions (cm)" value={product.dimensionsCm} />}
            {product.clusterLocation && <SpecRow label="Cluster" value={product.clusterLocation} />}
            {product.artisanName && <SpecRow label="Artisan" value={product.artisanName} />}
          </dl>
          <Link
            href="/trade"
            className="inline-block mt-10 bg-obsidian text-kora px-6 py-3 text-xs font-semibold uppercase tracking-widest hover:bg-obsidian-soft transition-colors"
          >
            Trade inquiry
          </Link>
        </div>
      </div>
    </div>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      <dt className="text-obsidian/50 uppercase tracking-widest text-xs">{label}</dt>
      <dd className="col-span-2 text-obsidian/80">{value}</dd>
    </div>
  );
}