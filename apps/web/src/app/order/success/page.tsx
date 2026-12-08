import type { Metadata } from 'next';
import Link from 'next/link';
import { supportEmail } from '@/lib/siteContact';

export const metadata: Metadata = {
  title: 'Order received',
  robots: { index: false, follow: false },
};

type Props = {
  searchParams: Promise<{ object?: string; order?: string; t?: string; cod?: string }>;
};

export default async function OrderSuccessPage({ searchParams }: Props) {
  const { object, order, t, cod } = await searchParams;
  const isCod = cod === '1';

  return (
    <div className="mx-auto max-w-xl bg-kora px-6 py-20 text-center md:py-28">
      <p className="text-[10px] font-semibold uppercase tracking-[0.38em] text-brass-dark">Thank you</p>
      <h1 className="mt-4 font-display text-4xl font-medium text-obsidian">
        {isCod ? 'Order placed' : 'Payment received'}
      </h1>
      <p className="mt-6 text-base font-medium leading-relaxed text-obsidian/80">
        {isCod
          ? `Your cash-on-delivery order${object ? ' for this product' : ''} is recorded. Pay the courier when your chronicle pack arrives. Our studio will confirm dispatch by phone or WhatsApp within one business day.`
          : `We have your order${object ? ' for this product' : ''}. Our studio will confirm dispatch timelines and courier tracking by email or WhatsApp within one business day.`}
      </p>
      {order ? (
        <p className="mt-6 text-xs font-medium uppercase tracking-[0.22em] text-obsidian/45">
          Order reference <span className="text-obsidian/70">{order}</span>
        </p>
      ) : null}
      <OrderActions object={object} order={order} trackingToken={t} />
      <p className="mt-10 text-xs text-obsidian/55">
        Questions?{' '}
        <a href={`mailto:${supportEmail()}`} className="text-brass-dark hover:underline">
          {supportEmail()}
        </a>
      </p>
    </div>
  );
}

function OrderActions({
  object,
  order,
  trackingToken,
}: {
  object?: string;
  order?: string;
  trackingToken?: string;
}) {
  const trackHref =
    order && trackingToken
      ? `/orders/track?order=${encodeURIComponent(order)}&t=${encodeURIComponent(trackingToken)}`
      : order
        ? `/orders/track?order=${encodeURIComponent(order)}`
        : '/orders/track';

  return (
    <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center">
      <Link
        href={trackHref}
        className="border border-obsidian bg-obsidian px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-kora hover:bg-obsidian-soft"
      >
        Track order
      </Link>
      {object ? (
        <Link
          href={`/objects/${object}`}
          className="border border-obsidian/15 px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-obsidian hover:border-brass"
        >
          Back to product
        </Link>
      ) : null}
      <Link
        href="/objects"
        className="border border-obsidian/15 px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-obsidian hover:border-brass"
      >
        Continue shopping
      </Link>
    </div>
  );
}