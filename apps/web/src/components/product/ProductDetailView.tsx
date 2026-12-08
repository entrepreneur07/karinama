import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/api';
import { ProductPurchasePanel } from '@/components/product/ProductPurchasePanel';
import { formatInr, formatLeadTime, formatWeight, statusLabel } from '@/lib/format';

const labelClass = 'text-[10px] font-semibold uppercase tracking-[0.3em] text-brass-dark';
const bodyClass = 'text-base font-medium text-obsidian/90 leading-relaxed';
const mutedClass = 'text-sm font-medium text-obsidian/80';

export function ProductDetailView({
  product,
  razorpayEnabled = false,
}: {
  product: Product;
  razorpayEnabled?: boolean;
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
    <article className="bg-kora py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-4 pb-4 sm:px-6">
        <nav className={`${labelClass} tracking-[0.32em]`}>
          {category && (
            <>
              <Link href={`/${category.slug}`} className="hover:text-brass transition-colors">
                {category.name}
              </Link>
              <span className="mx-3 text-brass-dark/40">/</span>
            </>
          )}
          <span className="font-semibold text-obsidian">{product.name}</span>
        </nav>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
          <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            {product.images.length > 0 ? (
              product.images.map((src, i) => (
                <div
                  key={`${src}-${i}`}
                  className="relative aspect-[4/5] overflow-hidden border border-obsidian/10 bg-kora-dark shadow-md"
                >
                  <Image
                    src={src}
                    alt={i === 0 ? product.name : `${product.name} detail ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    priority={i === 0}
                  />
                </div>
              ))
            ) : (
              <div className="relative flex aspect-[4/5] items-center justify-center border border-obsidian/10 bg-kora-muted p-8 text-center">
                <p className={`font-display text-2xl ${mutedClass}`}>{product.name}</p>
              </div>
            )}
          </div>

          <div className="min-w-0">
            {category && (
              <p className="text-[10px] uppercase tracking-[0.38em] text-brass">Karinama · {category.name}</p>
            )}
            <h1 className="mt-4 font-display text-[clamp(1.6rem,5.5vw,3rem)] font-medium leading-tight tracking-wide text-obsidian">
              {product.name}
            </h1>
            {product.storyExcerpt && (
              <p className={`mt-5 text-lg ${bodyClass}`}>{product.storyExcerpt}</p>
            )}

            <div className="mt-6 flex flex-wrap items-baseline gap-4">
              {inr && (
                <p className="font-display text-2xl font-medium text-obsidian">{inr}</p>
              )}
              <p className={`text-sm ${mutedClass}`}>{statusLabel(product.status)}</p>
            </div>

            <ProductPurchasePanel product={product} razorpayEnabled={razorpayEnabled} />

            <p className={`mt-10 ${bodyClass}`}>{product.description}</p>

            <DensePanel title="Authenticity" className="mt-14">
              <p className={`text-sm ${bodyClass}`}>{product.authenticityNotes}</p>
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
                <p className={`text-sm ${bodyClass}`}>{product.careInstructions}</p>
              </DensePanel>
            )}

            {product.artist && (
              <DensePanel title="The hand" className="mt-10">
                <div className="flex gap-6">
                  {product.artist.portraitUrl && (
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border border-obsidian/10 bg-kora-dark">
                      <Image
                        src={product.artist.portraitUrl}
                        alt={product.artist.name}
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    </div>
                  )}
                  <div>
                    <p className="font-display text-2xl text-brass-dark">{product.artist.name}</p>
                    {'craftLine' in product.artist && product.artist.craftLine && (
                      <p className={`mt-1 text-xs uppercase tracking-[0.2em] ${labelClass}`}>
                        {product.artist.craftLine}
                      </p>
                    )}
                    {artistFull && (
                      <p className={`mt-4 text-sm line-clamp-4 ${bodyClass}`}>{artistFull.bio}</p>
                    )}
                    <Link
                      href={`/artists/${product.artist.slug}`}
                      className="mt-5 inline-block text-[10px] uppercase tracking-[0.35em] text-brass hover:text-brass-dark transition-colors"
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
      <h2 className="border-b border-obsidian/12 pb-3 text-[10px] font-semibold uppercase tracking-[0.38em] text-brass-dark">
        {title}
      </h2>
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
    <dl className={`space-y-4 text-sm ${className}`}>
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-1 gap-1 sm:grid-cols-3 sm:gap-6">
          <dt className="text-[10px] uppercase tracking-[0.28em] text-brass-dark/70">{row.label}</dt>
          <dd className={`sm:col-span-2 ${bodyClass}`}>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}