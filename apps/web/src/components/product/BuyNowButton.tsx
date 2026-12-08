'use client';

import Link from 'next/link';
import { useState } from 'react';
import { track } from '@vercel/analytics';
import type { Product } from '@/lib/api';
import { DeliveryDetailsModal } from '@/components/checkout/DeliveryDetailsModal';
import type { DeliveryPrefill } from '@/components/checkout/DeliveryDetailsFields';
import type { DeliveryDetails } from '@/lib/deliveryDetailsSchema';
import { deliveryDetailsSchema } from '@/lib/deliveryDetailsSchema';

type Props = {
  product: Pick<Product, 'slug' | 'name' | 'priceInrPaise' | 'status'>;
  razorpayEnabled: boolean;
  whatsAppFallbackUrl: string | null;
  deliveryPrefill?: DeliveryPrefill;
};

function loadRazorpayScript() {
  return new Promise<void>((resolve, reject) => {
    if (typeof window !== 'undefined' && window.Razorpay) {
      resolve();
      return;
    }
    const existing = document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]');
    if (existing) {
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', () => reject(new Error('Razorpay script failed')));
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Razorpay script failed'));
    document.body.appendChild(script);
  });
}

export function BuyNowButton({
  product,
  razorpayEnabled,
  whatsAppFallbackUrl,
  deliveryPrefill,
}: Props) {
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canBuy = product.status === 'AVAILABLE';
  const preorder = product.status === 'IN_DEVELOPMENT';
  const soldOut = product.status === 'SOLD_OUT';

  async function openRazorpayWithDelivery(details: DeliveryDetails) {
    const parsed = deliveryDetailsSchema.safeParse(details);
    if (!parsed.success) {
      setError(parsed.error.issues.map((e) => e.message).join(' ') || 'Check your delivery details');
      return;
    }

    track('buy_now_click', { product_slug: product.slug, channel: 'razorpay' });
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/v1/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug: product.slug, ...parsed.data }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json?.error?.message ?? 'Could not start checkout');
      }

      const {
        orderId,
        keyId,
        amount,
        currency,
        productName,
        prefill,
      } = json.data as {
        orderId: string;
        keyId: string;
        amount: number;
        currency: string;
        productName: string;
        prefill?: { name?: string; email?: string; contact?: string };
      };

      const key = keyId || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
      if (!key) throw new Error('Payment key missing');

      await loadRazorpayScript();
      if (!window.Razorpay) throw new Error('Payment could not load');

      setModalOpen(false);

      const rzp = new window.Razorpay({
        key,
        amount,
        currency,
        name: 'Karinama',
        description: productName,
        order_id: orderId,
        notes: { product_slug: product.slug },
        prefill,
        theme: { color: '#C89D66' },
        handler: async (response) => {
          try {
            const verify = await fetch('/api/v1/checkout/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                ...response,
                productSlug: product.slug,
              }),
            });
            const verifyJson = await verify.json();
            if (!verify.ok) {
              throw new Error(verifyJson?.error?.message ?? 'Verification failed');
            }
            track('buy_now_success', {
              product_slug: product.slug,
              payment_id: response.razorpay_payment_id,
            });
            const internalOrderId =
              typeof verifyJson.data?.orderId === 'string' ? verifyJson.data.orderId : '';
            const trackingToken =
              typeof verifyJson.data?.trackingToken === 'string' ? verifyJson.data.trackingToken : '';
            const qs = new URLSearchParams({ object: product.slug });
            if (internalOrderId) qs.set('order', internalOrderId);
            if (trackingToken) qs.set('t', trackingToken);
            window.location.href = `/order/success?${qs.toString()}`;
          } catch (e) {
            track('buy_now_failed', {
              product_slug: product.slug,
              stage: 'verify',
            });
            setError(e instanceof Error ? e.message : 'Verification failed');
            setLoading(false);
            setModalOpen(true);
          }
        },
        modal: {
          ondismiss: () => {
            track('buy_now_dismissed', { product_slug: product.slug });
            setLoading(false);
            setModalOpen(true);
          },
        },
      });
      rzp.on('payment.failed', (response: unknown) => {
        track('buy_now_failed', { product_slug: product.slug, stage: 'payment_failed' });
        const description =
          response &&
          typeof response === 'object' &&
          'error' in response &&
          response.error &&
          typeof response.error === 'object' &&
          'description' in response.error &&
          typeof response.error.description === 'string'
            ? response.error.description
            : null;
        setError(description ?? 'Payment failed. Please try again.');
        setLoading(false);
        setModalOpen(true);
      });
      rzp.open();
    } catch (e) {
      track('buy_now_failed', { product_slug: product.slug, stage: 'checkout' });
      setError(e instanceof Error ? e.message : 'Checkout failed');
      setLoading(false);
    }
  }

  function openWhatsApp() {
    track('buy_now_click', { product_slug: product.slug, channel: 'whatsapp' });
    if (whatsAppFallbackUrl) {
      window.open(whatsAppFallbackUrl, '_blank', 'noopener,noreferrer');
    }
  }

  if (!canBuy && !preorder && !soldOut) {
    return null;
  }

  return (
    <div className="flex flex-col gap-3">
      <DeliveryDetailsModal
        open={modalOpen && razorpayEnabled && canBuy}
        title="Where should we ship?"
        subtitle="Pan-India insured courier. You will pay securely in the next step via Razorpay (UPI, cards, netbanking)."
        submitLabel="Continue to payment"
        loading={loading}
        error={error}
        defaultValues={deliveryPrefill}
        onClose={() => {
          if (!loading) {
            setModalOpen(false);
            setError(null);
          }
        }}
        onSubmit={openRazorpayWithDelivery}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {canBuy && razorpayEnabled ? (
          <button
            type="button"
            onClick={() => {
              setError(null);
              setModalOpen(true);
            }}
            disabled={loading}
            className="inline-flex w-full items-center justify-center border border-obsidian bg-obsidian px-6 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.24em] text-kora transition-colors hover:bg-obsidian-soft disabled:opacity-60 sm:w-auto sm:px-8 sm:tracking-[0.32em]"
          >
            {loading ? 'Opening checkout…' : 'Buy now'}
          </button>
        ) : canBuy && whatsAppFallbackUrl ? (
          <button
            type="button"
            onClick={openWhatsApp}
            className="inline-flex w-full items-center justify-center border border-obsidian bg-obsidian px-6 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.24em] text-kora transition-colors hover:bg-obsidian-soft sm:w-auto sm:px-8 sm:tracking-[0.32em]"
          >
            Buy now
          </button>
        ) : canBuy ? (
          <Link
            href={`/connect?object=${product.slug}&intent=buy`}
            onClick={() => track('buy_now_click', { product_slug: product.slug, channel: 'connect' })}
            className="inline-flex w-full items-center justify-center border border-obsidian bg-obsidian px-6 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.24em] text-kora transition-colors hover:bg-obsidian-soft sm:w-auto sm:px-8 sm:tracking-[0.32em]"
          >
            Buy now
          </Link>
        ) : preorder ? (
          <Link
            href={`/connect?object=${product.slug}&intent=preorder`}
            className="inline-flex w-full items-center justify-center border border-brass bg-brass px-6 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.24em] text-kora transition-colors hover:bg-brass-dark sm:w-auto sm:px-8 sm:tracking-[0.32em]"
          >
            Reserve — notify me
          </Link>
        ) : (
          <span className="inline-flex w-full cursor-not-allowed items-center justify-center border border-obsidian/20 bg-obsidian/10 px-6 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.24em] text-obsidian/45 sm:w-auto sm:px-8 sm:tracking-[0.32em]">
            Sold out
          </span>
        )}

        {canBuy && razorpayEnabled && whatsAppFallbackUrl ? (
          <button
            type="button"
            onClick={openWhatsApp}
            className="inline-flex w-full items-center justify-center border border-obsidian/20 px-6 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-colors hover:border-brass hover:text-brass-dark sm:w-auto sm:px-8 sm:tracking-[0.28em]"
          >
            Order on WhatsApp
          </button>
        ) : null}

        <Link
          href={`/connect?object=${product.slug}&intent=question`}
          className="inline-flex w-full items-center justify-center border border-obsidian/20 px-6 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-colors hover:border-brass hover:text-brass-dark sm:w-auto sm:px-8 sm:tracking-[0.32em]"
        >
          Ask a question
        </Link>
      </div>
      {error && !modalOpen ? <p className="text-sm text-red-900">{error}</p> : null}
    </div>
  );
}