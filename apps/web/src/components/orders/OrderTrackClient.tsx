'use client';

import { useCallback, useEffect, useState } from 'react';
import { OrderStatusTimeline, type TrackedOrder } from '@/components/orders/OrderStatusTimeline';

export function OrderTrackClient({
  initialOrderId = '',
  initialToken = '',
}: {
  initialOrderId?: string;
  initialToken?: string;
}) {
  const [orderId, setOrderId] = useState(initialOrderId);
  const [phone, setPhone] = useState('');
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const runLookup = useCallback(
    async (payload: { orderId: string; phone?: string; trackingToken?: string }) => {
      setLoading(true);
      setError(null);
      setOrder(null);
      try {
        const res = await fetch('/api/v1/orders/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json?.error?.message ?? 'Could not find order');
        setOrder(json.data as TrackedOrder);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Lookup failed');
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    if (initialOrderId && initialToken) {
      void runLookup({ orderId: initialOrderId, trackingToken: initialToken });
    }
  }, [initialOrderId, initialToken, runLookup]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    await runLookup({
      orderId: orderId.trim(),
      phone: initialToken ? undefined : phone.trim(),
      trackingToken: initialToken || undefined,
    });
  }

  return (
    <div>
      <form onSubmit={onSubmit} className="mx-auto max-w-md space-y-4 text-left">
        <div>
          <label className="block text-xs font-medium text-obsidian/75">
            Order reference
            <input
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              required
              readOnly={!!initialToken}
              className="mt-1 w-full border border-obsidian/15 bg-kora px-3 py-2 text-sm"
              placeholder="From confirmation page or email"
            />
          </label>
        </div>
        {!initialToken ? (
          <div>
            <label className="block text-xs font-medium text-obsidian/75">
              Mobile number
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                type="tel"
                className="mt-1 w-full border border-obsidian/15 bg-kora px-3 py-2 text-sm"
                placeholder="10-digit number used on order"
              />
            </label>
            <p className="mt-2 text-xs text-obsidian/50">
              Prepaid without a saved phone? Use the tracking link from your confirmation page.
            </p>
          </div>
        ) : null}
        {!initialToken ? (
          <button
            type="submit"
            disabled={loading}
            className="w-full border border-obsidian bg-obsidian py-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-kora disabled:opacity-60"
          >
            {loading ? 'Looking up…' : 'Track order'}
          </button>
        ) : loading ? (
          <p className="text-center text-sm text-obsidian/55">Loading order…</p>
        ) : null}
      </form>

      {error ? <p className="mx-auto mt-8 max-w-md text-sm text-red-900">{error}</p> : null}
      {order ? (
        <div className="mx-auto mt-12 max-w-lg border-t border-obsidian/10 pt-12">
          <OrderStatusTimeline order={order} />
        </div>
      ) : null}
    </div>
  );
}