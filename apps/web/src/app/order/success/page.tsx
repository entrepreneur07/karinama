import type { Metadata } from 'next';
import Link from 'next/link';
import { supportEmail } from '@/lib/siteContact';

export const metadata: Metadata = {
  title: 'Order received',
  robots: { index: false, follow: false },
};

type Props = { searchParams: Promise<{ object?: string; order?: string }> };

export default async function OrderSuccessPage({ searchParams }: Props) {
  const { object, order } = await searchParams;

  return (
    <div className="mx-auto max-w-xl bg-kora px-6 py-20 text-center md:py-28">
      <p className="text-[10px] font-semibold uppercase tracking-[0.38em] text-brass-dark">Thank you</p>
      <h1 className="mt-4 font-display text-4xl font-medium text-obsidian">Payment received</h1>
      <p className="mt-6 text-base font-medium leading-relaxed text-obsidian/80">
        We have your order{object ? ` for this product` : ''}. Our studio will confirm dispatch
        timelines and courier tracking by email or WhatsApp within one business day.
      </p>
      {order ? (
        <p className="mt-6 text-xs font-medium uppercase tracking-[0.22em] text-obsidian/45">
          Order reference <span className="text-obsidian/70">{order}</span>
        </p>
      ) : null}
      <OrderActions object={object} />
      <p className="mt-10 text-xs text-obsidian/55">
        Questions?{' '}
        <a href={`mailto:${supportEmail()}`} className="text-brass-dark hover:underline">
          {supportEmail()}
        </a>
      </p>
    </div>
  );
}

function OrderActions({ object }: { object?: string }) {
  return (
    <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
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
        className="border border-obsidian bg-obsidian px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-kora hover:bg-obsidian-soft"
      >
        Continue shopping
      </Link>
    </div>
  );
}