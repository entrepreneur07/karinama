import Link from 'next/link';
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
      <span className="text-obsidian/15">{'★'.repeat(5 - count)}</span>
    </span>
  );
}

export default function CustomersLovePage() {
  return (
    <article className="mx-auto max-w-3xl bg-kora px-4 py-14 sm:px-6 sm:py-20 md:py-28">
      <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-brass-dark">About us</p>
      <h1 className="mt-4 font-display text-4xl text-obsidian md:text-5xl">Customers Love</h1>
      <p className="mt-6 text-lg leading-relaxed text-obsidian/70">
        Real voices from homes that chose Karinama — sample reviews while our catalog grows. More
        testimonials will appear here as new pieces ship.
      </p>
      <ul className="mt-14 space-y-0 divide-y divide-obsidian/10 border-y border-obsidian/10">
        {SAMPLE_REVIEWS.map((review) => (
          <li key={review.id} className="py-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-display text-xl text-obsidian">{review.name}</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-obsidian/45">
                  {review.city}
                </p>
              </div>
              <Stars count={review.rating} />
            </div>
            <p className="mt-6 leading-relaxed text-obsidian/80">&ldquo;{review.quote}&rdquo;</p>
            <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-obsidian/40">
              On{' '}
              <Link
                href={`/objects/${review.productSlug}`}
                className="text-brass-dark hover:underline"
              >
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
      <p className="mt-10 text-sm text-obsidian/55">
        Shopped with us?{' '}
        <Link href="/connect" className="text-brass-dark underline-offset-2 hover:underline">
          Share your experience
        </Link>{' '}
        — we will add verified reviews to this page.
      </p>
    </article>
  );
}