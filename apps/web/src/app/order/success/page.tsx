import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthAtelierPanel } from '@/components/account/AuthAtelierPanel';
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
    <div className="texture-grain mx-auto flex max-w-6xl justify-center px-4 py-14 sm:px-6 md:py-20">
      <AuthAtelierPanel
        title={isCod ? 'Order placed' : 'Payment received'}
        eyebrow="Thank you"
        script="धन्यवाद"
      >
      <p className="text-center text-base font-normal leading-relaxed text-ink/85">
        {isCod
          ? `Your cash-on-delivery order${object ? ' for this product' : ''} is recorded. Pay the courier when your chronicle pack arrives. Our studio will confirm dispatch by phone or WhatsApp within one business day.`
          : `We have your order${object ? ' for this product' : ''}. Our studio will confirm dispatch timelines and courier tracking by email or WhatsApp within one business day.`}
      </p>
      {order ? (
        <p className="mt-6 text-center text-xs font-medium uppercase tracking-[0.22em] text-ink/45">
          Order reference <span className="text-ink/70">{order}</span>
        </p>
      ) : null}
      <OrderActions object={object} order={order} trackingToken={t} />
      <p className="mt-10 text-center text-xs text-ink/55">
        Questions?{' '}
        <a href={`mailto:${supportEmail()}`} className="text-brass hover:underline">
          {supportEmail()}
        </a>
      </p>
      </AuthAtelierPanel>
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
        className="btn-atelier"
      >
        Track order
      </Link>
      {object ? (
        <Link
          href={`/objects/${object}`}
          className="nav-chip"
        >
          Back to product
        </Link>
      ) : null}
      <Link
        href="/objects"
        className="nav-chip"
      >
        Continue shopping
      </Link>
    </div>
  );
}