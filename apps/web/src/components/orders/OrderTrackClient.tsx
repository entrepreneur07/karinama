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
  /** When a magic link fails, let the customer retry with mobile instead. */
  const [useTrackingToken, setUseTrackingToken] = useState(
    Boolean(initialOrderId && initialToken),
  );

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
        const message = err instanceof Error ? err.message : 'Lookup failed';
        setError(message);
        if (payload.trackingToken) {
          setUseTrackingToken(false);
        }
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    if (initialOrderId && initialToken && useTrackingToken) {
      void runLookup({ orderId: initialOrderId, trackingToken: initialToken });
    }
  }, [initialOrderId, initialToken, useTrackingToken, runLookup]);

  const showPhoneFields = !useTrackingToken;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    await runLookup({
      orderId: orderId.trim(),
      phone: showPhoneFields ? phone.trim() : undefined,
      trackingToken: useTrackingToken && initialToken ? initialToken : undefined,
    });
  }

  return (
    <div>
      <form onSubmit={onSubmit} className="w-full space-y-4 text-left">
        <div>
          <label className="block text-xs font-medium text-ink/75">
            Order reference
            <input
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              required
              readOnly={useTrackingToken && Boolean(initialToken)}
              className="atelier-field"
              placeholder="From confirmation page or email"
            />
          </label>
        </div>
        {showPhoneFields ? (
          <div>
            <label className="block text-xs font-medium text-ink/75">
              Mobile number
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                type="tel"
                className="atelier-field"
                placeholder="10-digit number used on order"
              />
            </label>
            <p className="mt-2 text-xs text-ink/50">
              Use the mobile you gave at checkout. If you only have an email link, open the full
              tracking URL from your confirmation page.
            </p>
          </div>
        ) : null}
        {showPhoneFields ? (
          <button
            type="submit"
            disabled={loading}
            className="btn-atelier w-full justify-center py-3.5 disabled:opacity-60"
          >
            {loading ? 'Looking up…' : 'Track order'}
          </button>
        ) : loading ? (
          <p className="text-center text-sm text-ink/55">Loading order…</p>
        ) : null}
      </form>

      {error ? (
        <div className="mx-auto mt-8 max-w-md space-y-3 text-center">
          <p className="text-sm form-error">{error}</p>
          {!showPhoneFields ? null : initialToken ? (
            <button
              type="button"
              className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brass hover:underline"
              onClick={() => {
                setUseTrackingToken(true);
                setError(null);
                void runLookup({ orderId: orderId.trim(), trackingToken: initialToken });
              }}
            >
              Retry tracking link
            </button>
          ) : null}
        </div>
      ) : null}
      {order ? (
        <div className="mx-auto mt-12 max-w-lg border-t border-brass/10 pt-12">
          <OrderStatusTimeline order={order} />
        </div>
      ) : null}
    </div>
  );
}