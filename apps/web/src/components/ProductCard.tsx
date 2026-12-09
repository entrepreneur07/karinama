import Image from 'next/image';
import Link from 'next/link';
import type { ProductSummary } from '@/lib/api';
import { CONTENT_IMAGE_QUALITY } from '@/lib/imageDefaults';
import { displayProductPrice, statusLabel } from '@/lib/format';
import { typeBodySm, typeDisplayPrice, typeLabel } from '@/lib/typography';

export function ProductCard({
  product,
  tone = 'default',
}: {
  product: ProductSummary;
  tone?: 'default' | 'brass';
}) {
  const brass = tone === 'brass';
  const image = product.images[0];
  const price = displayProductPrice(product.priceInrPaise);

  return (
    <Link
      href={`/objects/${product.slug}`}
      className="group block border border-obsidian/10 bg-kora-dark shadow-sm transition-colors hover:border-brass/45"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-kora-muted">
        {image ? (
          <Image
            src={image}
            alt={product.name}
            fill
            loading="lazy"
            quality={CONTENT_IMAGE_QUALITY}
            className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-display text-2xl font-medium text-obsidian/25">
            {product.name}
          </div>
        )}
      </div>
      <div className="space-y-2 px-5 py-6">
        {product.category && (
          <p className={`${typeLabel} ${brass ? 'text-brass' : ''}`}>{product.category.name}</p>
        )}
        <h3
          className={`font-display text-[1.65rem] font-semibold leading-snug tracking-[0.01em] ${
            brass ? 'text-brass-dark' : 'text-obsidian'
          }`}
        >
          {product.name}
        </h3>
        {product.artist && (
          <p className={`${typeBodySm} ${brass ? 'text-brass-dark/75' : ''}`}>
            By {product.artist.name}
          </p>
        )}
        <div className="flex items-baseline justify-between gap-2 pt-1">
          <p
            className={`font-sans text-[11px] font-medium uppercase tracking-[0.14em] ${
              brass ? 'text-brass-dark/70' : 'text-obsidian/45'
            }`}
          >
            {statusLabel(product.status)}
          </p>
          {price && (
            <p
              className={`${typeDisplayPrice} text-lg ${
                brass ? 'text-brass-dark' : ''
              }`}
            >
              {price}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}