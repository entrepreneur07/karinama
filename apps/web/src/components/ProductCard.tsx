import Image from 'next/image';
import Link from 'next/link';
import { AtelierPhoto } from '@/components/AtelierPhoto';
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
      className="group block surface-atelier transition-[border-color,box-shadow] duration-700 hover:border-brass/45 hover:shadow-[0_16px_48px_rgba(0,0,0,0.42)]"
    >
      <AtelierPhoto className="relative aspect-[4/5] border-b border-brass/10 bg-kora-muted">
        {image ? (
          <Image
            src={image}
            alt={product.name}
            fill
            loading="lazy"
            quality={CONTENT_IMAGE_QUALITY}
            className="object-cover group-hover:scale-[1.02] motion-reduce:transform-none"
            sizes="(max-width: 768px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-display text-2xl font-medium text-ink/25">
            {product.name}
          </div>
        )}
      </AtelierPhoto>
      <div className="space-y-2 px-5 py-6">
        {product.category && (
          <p className={`${typeLabel} ${brass ? 'text-brass' : ''}`}>{product.category.name}</p>
        )}
        <h3
          className={`font-display text-[1.65rem] font-semibold leading-snug tracking-[0.01em] ${
            brass ? 'text-brass' : 'text-ink'
          }`}
        >
          {product.name}
        </h3>
        {product.artist && (
          <p className={`${typeBodySm} ${brass ? 'text-brass/80' : ''}`}>
            By {product.artist.name}
          </p>
        )}
        <div className="flex items-baseline justify-between gap-2 pt-1">
          <p
            className={`font-sans text-[11px] font-medium uppercase tracking-[0.14em] ${
              brass ? 'text-brass/70' : 'text-ink-muted'
            }`}
          >
            {statusLabel(product.status)}
          </p>
          {price && (
            <p
              className={`${typeDisplayPrice} text-lg ${
                brass ? 'text-brass' : ''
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