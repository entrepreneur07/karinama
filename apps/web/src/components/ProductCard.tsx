import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/api';
import { formatUsd, statusLabel } from '@/lib/format';

export function ProductCard({ product }: { product: Product }) {
  const image = product.images[0];
  const price = formatUsd(product.priceUsdCents);

  return (
    <Link href={`/objects/${product.slug}`} className="group block bg-kora-dark/50 border border-kora-dark">
      <div className="relative aspect-square overflow-hidden bg-kora">
        {image ? (
          <Image
            src={image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-obsidian/30 font-display text-2xl">
            {product.name}
          </div>
        )}
      </div>
      <div className="p-4 space-y-1">
        {product.chronicle && (
          <p className="text-[10px] uppercase tracking-widest text-brass-dark">
            Chronicle {product.chronicle.code}
          </p>
        )}
        <h3 className="font-display text-xl text-obsidian">{product.name}</h3>
        <p className="text-xs text-obsidian/50">{statusLabel(product.status)}</p>
        {price && <p className="text-sm text-obsidian/80">{price}</p>}
      </div>
    </Link>
  );
}