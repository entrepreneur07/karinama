import type { Metadata } from 'next';
import { AuthAtelierPanel } from '@/components/account/AuthAtelierPanel';
import { OrderTrackClient } from '@/components/orders/OrderTrackClient';

export const metadata: Metadata = {
  title: 'Track order',
  robots: { index: false, follow: false },
};

type Props = { searchParams: Promise<{ order?: string; t?: string }> };

export default async function TrackOrderPage({ searchParams }: Props) {
  const { order, t } = await searchParams;

  return (
    <div className="texture-grain mx-auto flex min-h-[70vh] max-w-6xl items-start justify-center px-4 py-14 sm:px-6 md:py-20">
      <AuthAtelierPanel
        title="Track your order"
        subtitle="Enter your order reference and the mobile number you used at checkout (prepaid or COD)."
        eyebrow="Orders"
        script="कारी-नामा"
      >
        <OrderTrackClient initialOrderId={order ?? ''} initialToken={t ?? ''} />
      </AuthAtelierPanel>
    </div>
  );
}