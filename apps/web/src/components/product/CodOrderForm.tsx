'use client';

import { useState } from 'react';
import { track } from '@vercel/analytics';
import type { Product } from '@/lib/api';
import {
  DeliveryDetailsFields,
  readDeliveryDetailsFromFormData,
  type DeliveryPrefill,
} from '@/components/checkout/DeliveryDetailsFields';

type Props = {
  product: Pick<Product, 'slug' | 'name' | 'priceInrPaise' | 'status'>;
  deliveryPrefill?: DeliveryPrefill;
};

export function CodOrderForm({ product, deliveryPrefill }: Props) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canBuy = product.status === 'AVAILABLE';

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    track('cod_order_submit', { product_slug: product.slug });

    const payload = {
      slug: product.slug,
      ...readDeliveryDetailsFromFormData(new FormData(e.currentTarget)),
    };

    try {
      const res = await fetch('/api/v1/orders/cod', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error?.message ?? 'Could not place order');

      const { orderId, trackingToken } = json.data as { orderId: string; trackingToken: string };
      const qs = new URLSearchParams({ order: orderId, t: trackingToken, cod: '1' });
      window.location.href = `/order/success?${qs.toString()}`;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Order failed');
      setLoading(false);
    }
  }

  if (!canBuy) return null;

  return (
    <div className="mt-3">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex w-full items-center justify-center border border-obsidian/20 px-6 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-colors hover:border-brass hover:text-brass-dark sm:w-auto sm:px-8 sm:tracking-[0.28em]"
        >
          Buy on COD
        </button>
      ) : (
        <form
          onSubmit={submit}
          className="mt-2 space-y-4 border border-obsidian/12 bg-kora p-4 text-left sm:p-6"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-brass-dark">
            Cash on delivery — pan-India
          </p>
          <p className="text-xs leading-relaxed text-obsidian/65">
            Pay when the courier delivers. Karinama will confirm your slot by phone or WhatsApp within one
            business day.
          </p>
          <DeliveryDetailsFields
            idPrefix="cod-"
            defaultValues={deliveryPrefill}
            emailOptional
          />
          {error ? <p className="text-sm text-red-900">{error}</p> : null}
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center border border-obsidian bg-obsidian px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-kora disabled:opacity-60"
            >
              {loading ? 'Placing order…' : 'Place COD order'}
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-[10px] font-semibold uppercase tracking-[0.2em] text-obsidian/50 hover:text-obsidian"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}