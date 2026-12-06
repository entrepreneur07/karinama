import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/api';
import { formatUsd, statusLabel } from '@/lib/format';

export function ProductCard({ product, tone = 'default' }: { product: Product; tone?: 'default' | 'brass' }) {
  const brass = tone === 'brass';
  const image = product.images[0];
  const price = formatUsd(product.priceUsdCents);

  return (
    <Link
      href={`/objects/${product.slug}`}
      className="group block border border-obsidian/12 bg-kora shadow-sm transition-colors hover:border-brass/45"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-kora-dark">
        {image ? (
          <Image
            src={image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-display text-2xl text-obsidian/20">
            {product.name}
          </div>
        )}
      </div>
      <div className="space-y-2 px-5 py-6">
        {product.category && (
          <p className="text-[10px] uppercase tracking-[0.32em] text-brass-dark">{product.category.name}</p>
        )}
        <h3
          className={`font-display text-2xl leading-snug ${brass ? 'text-brass-dark' : 'text-obsidian'}`}
        >
          {product.name}
        </h3>
        {product.artist && (
          <p className={`text-xs ${brass ? 'text-brass-dark/70' : 'text-obsidian/50'}`}>
            By {product.artist.name}
          </p>
        )}
        <div className="flex items-baseline justify-between gap-2 pt-1">
          <p
            className={`text-[10px] uppercase tracking-widest ${brass ? 'text-brass-dark/65' : 'text-obsidian/40'}`}
          >
            {statusLabel(product.status)}
          </p>
          {price && (
            <p className={`text-sm ${brass ? 'text-brass' : 'text-obsidian/80'}`}>{price}</p>
          )}
        </div>
      </div>
    </Link>
  );
}