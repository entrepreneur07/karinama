import Image from 'next/image';
import Link from 'next/link';
import { AtelierPhoto } from '@/components/AtelierPhoto';
import type { Product } from '@/lib/api';
import { ProductPurchasePanel } from '@/components/product/ProductPurchasePanel';
import type { DeliveryPrefill } from '@/components/checkout/DeliveryDetailsFields';
import { formatInr, formatLeadTime, formatWeight, statusLabel } from '@/lib/format';
import { CONTENT_IMAGE_QUALITY, HERO_IMAGE_QUALITY } from '@/lib/imageDefaults';
import {
  typeBody,
  typeBodySm,
  typeDisplayPrice,
  typeDisplayHero,
  typeLabel,
  typeLead,
} from '@/lib/typography';

export function ProductDetailView({
  product,
  razorpayEnabled = false,
  deliveryPrefill,
}: {
  product: Product;
  razorpayEnabled?: boolean;
  deliveryPrefill?: DeliveryPrefill;
}) {
  const inr = formatInr(product.priceInrPaise);
  const lead = formatLeadTime(product.leadTimeDays, product.leadTimeNote);
  const weight = formatWeight(product.weightGrams);
  const artistFull = product.artist && 'bio' in product.artist ? product.artist : null;
  const category = product.category;

  const specRows: { label: string; value: string }[] = [
    { label: 'Materials', value: product.materials },
    { label: 'Artform', value: product.artform },
    product.dimensionsIn ? { label: 'Dimensions (in)', value: product.dimensionsIn } : null,
    product.dimensionsCm ? { label: 'Dimensions (cm)', value: product.dimensionsCm } : null,
    weight ? { label: 'Weight', value: weight } : null,
    product.clusterLocation ? { label: 'Cluster', value: product.clusterLocation } : null,
    product.giTag ? { label: 'Heritage / GI', value: product.giTag } : null,
    lead ? { label: 'Delivery', value: lead } : null,
    ...Object.entries(product.specifications).map(([label, value]) => ({ label, value })),
  ].filter((r): r is { label: string; value: string } => r != null);

  return (
    <article className="texture-grain bg-kora py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-4 pb-4 sm:px-6">
        <nav className={`${typeLabel} tracking-[0.28em] text-brass-dark/90`}>
          {category && (
            <>
              <Link href={`/${category.slug}`} className="hover:text-brass transition-colors">
                {category.name}
              </Link>
              <span className="mx-3 text-brass-dark/40">/</span>
            </>
          )}
          <span className="font-normal text-ink/85">{product.name}</span>
        </nav>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
          <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            {product.images.length > 0 ? (
              product.images.map((src, i) => (
                <AtelierPhoto
                  key={`${src}-${i}`}
                  className="surface-atelier relative aspect-[4/5] shadow-md"
                >
                  <Image
                    src={src}
                    alt={i === 0 ? product.name : `${product.name} detail ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    quality={i === 0 ? HERO_IMAGE_QUALITY : CONTENT_IMAGE_QUALITY}
                    loading={i === 0 ? undefined : 'lazy'}
                    priority={i === 0}
                  />
                </AtelierPhoto>
              ))
            ) : (
              <div className="relative flex aspect-[4/5] items-center justify-center border border-brass/10 bg-kora-muted p-8 text-center">
                <p className={`font-display text-2xl font-medium ${typeBodySm}`}>{product.name}</p>
              </div>
            )}
          </div>

          <div className="min-w-0">
            {category && (
              <p className={`${typeLabel} text-brass`}>Karinama · {category.name}</p>
            )}
            <h1 className={`mt-4 ${typeDisplayHero}`}>{product.name}</h1>
            {product.storyExcerpt && (
              <p className={`mt-5 ${typeLead}`}>{product.storyExcerpt}</p>
            )}

            <div className="mt-6 flex flex-wrap items-baseline gap-4">
              {inr && <p className={typeDisplayPrice}>{inr}</p>}
              <p className={typeBodySm}>{statusLabel(product.status)}</p>
            </div>

            <ProductPurchasePanel
              product={product}
              razorpayEnabled={razorpayEnabled}
              deliveryPrefill={deliveryPrefill}
            />

            <p className={`mt-10 ${typeBody}`}>{product.description}</p>

            <DensePanel title="Authenticity" className="mt-14">
              <p className={typeBodySm}>{product.authenticityNotes}</p>
              <SpecTable
                className="mt-8"
                rows={[
                  { label: 'Provenance chain', value: product.provenance },
                  product.complianceNotes
                    ? { label: 'Compliance', value: product.complianceNotes }
                    : null,
                ].filter((r): r is { label: string; value: string } => r != null)}
              />
            </DensePanel>

            <DensePanel title="Specifications" className="mt-10">
              <SpecTable rows={specRows} />
            </DensePanel>

            {product.careInstructions && (
              <DensePanel title="Care" className="mt-10">
                <p className={typeBodySm}>{product.careInstructions}</p>
              </DensePanel>
            )}

            {product.artist && (
              <DensePanel title="The hand" className="mt-10">
                <div className="flex gap-6">
                  {product.artist.portraitUrl && (
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border border-brass/10 bg-kora-dark">
                      <Image
                        src={product.artist.portraitUrl}
                        alt={product.artist.name}
                        fill
                        loading="lazy"
                        quality={CONTENT_IMAGE_QUALITY}
                        className="object-cover"
                        sizes="96px"
                      />
                    </div>
                  )}
                  <div>
                    <p className="font-display text-2xl font-semibold text-brass-dark">{product.artist.name}</p>
                    {'craftLine' in product.artist && product.artist.craftLine && (
                      <p className={`mt-1 ${typeLabel}`}>{product.artist.craftLine}</p>
                    )}
                    {artistFull && (
                      <p className={`mt-4 line-clamp-4 ${typeBodySm}`}>{artistFull.bio}</p>
                    )}
                    <Link
                      href={`/artists/${product.artist.slug}`}
                      className={`mt-5 inline-block ${typeLabel} hover:text-brass transition-colors`}
                    >
                      View artisan profile →
                    </Link>
                  </div>
                </div>
              </DensePanel>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function DensePanel({
  title,
  children,
  className = '',
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={className}>
      <h2 className={`border-b border-brass/12 pb-3 ${typeLabel} tracking-[0.32em]`}>{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function SpecTable({
  rows,
  className = '',
}: {
  rows: { label: string; value: string }[];
  className?: string;
}) {
  return (
    <dl className={`space-y-4 ${className}`}>
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-1 gap-1 sm:grid-cols-3 sm:gap-6">
          <dt className={`${typeLabel} text-brass-dark/80`}>{row.label}</dt>
          <dd className={`sm:col-span-2 ${typeBodySm}`}>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}