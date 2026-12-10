import Link from 'next/link';
import { InnerPageHero } from '@/components/InnerPageHero';
import { PAGE_BACKGROUNDS } from '@/lib/pageBackgrounds';
import { SAMPLE_REVIEWS } from '@/lib/sampleReviews';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Customers Love',
  description:
    'What Karinama buyers say — verified-style reviews on kitchen, dining, and decor objects, craftsmanship, packaging, and pan-India delivery experience.',
  path: '/about/customers-love',
});

function Stars({ count }: { count: number }) {
  return (
    <span className="text-brass" aria-label={`${count} out of 5 stars`}>
      {'★'.repeat(count)}
      <span className="text-ink/15">{'★'.repeat(5 - count)}</span>
    </span>
  );
}

export default function CustomersLovePage() {
  return (
    <>
      <InnerPageHero
        image={PAGE_BACKGROUNDS.journal}
        script="प्रेम"
        eyebrow="About us"
        title="Customers Love"
        description="Real voices from homes that chose Karinama — sample reviews while our catalog grows."
      />
      <article className="texture-grain bg-kora">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
          <ul className="space-y-0 divide-y divide-brass/15 border-y border-brass/10">
            {SAMPLE_REVIEWS.map((review) => (
              <li key={review.id} className="py-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-xl font-normal text-ink">{review.name}</p>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-ink/45">
                      {review.city}
                    </p>
                  </div>
                  <Stars count={review.rating} />
                </div>
                <p className="mt-6 leading-[1.75] text-ink/85">&ldquo;{review.quote}&rdquo;</p>
                <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink/40">
                  On{' '}
                  <Link href={`/objects/${review.productSlug}`} className="text-brass hover:underline">
                    {review.productName}
                  </Link>
                  <span className="mx-2">·</span>
                  {new Date(review.date).toLocaleDateString('en-IN', {
                    month: 'short',
                    year: 'numeric',
                  })}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-sm text-ink-muted">
            Shopped with us?{' '}
            <Link href="/connect" className="text-brass underline-offset-2 hover:underline">
              Share your experience
            </Link>{' '}
            — we will add verified reviews to this page.
          </p>
        </div>
      </article>
    </>
  );
}