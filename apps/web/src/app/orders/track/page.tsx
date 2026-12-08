import type { Metadata } from 'next';
import { OrderTrackClient } from '@/components/orders/OrderTrackClient';

export const metadata: Metadata = {
  title: 'Track order',
  robots: { index: false, follow: false },
};

type Props = { searchParams: Promise<{ order?: string; t?: string }> };

export default async function TrackOrderPage({ searchParams }: Props) {
  const { order, t } = await searchParams;

  return (
    <div className="mx-auto max-w-3xl bg-kora px-6 py-16 md:py-24">
      <p className="text-center text-[10px] font-semibold uppercase tracking-[0.38em] text-brass-dark">
        Orders
      </p>
      <h1 className="mt-4 text-center font-display text-4xl font-medium text-obsidian">Track your order</h1>
      <p className="mx-auto mt-4 max-w-lg text-center text-sm leading-relaxed text-obsidian/70">
        Enter your order reference and mobile number. COD orders use the phone you gave at checkout.
      </p>
      <div className="mt-12">
        <OrderTrackClient initialOrderId={order ?? ''} initialToken={t ?? ''} />
      </div>
    </div>
  );
}