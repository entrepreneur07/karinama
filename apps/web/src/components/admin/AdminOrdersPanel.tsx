'use client';

import { OrderStatus, PaymentMethod } from '@prisma/client';
import { useCallback, useEffect, useState } from 'react';
import { formatInr } from '@/lib/format';

type OrderRow = {
  id: string;
  productSlug: string;
  productName: string;
  amountInrPaise: number;
  paymentMethod: PaymentMethod;
  razorpayOrderId: string | null;
  razorpayPaymentId: string | null;
  status: OrderStatus;
  customerName: string | null;
  customerPhone: string | null;
  addressLine1: string | null;
  city: string | null;
  state: string | null;
  pincode: string | null;
  courierName: string | null;
  trackingId: string | null;
  trackingUrl: string | null;
  internalNotes: string | null;
  paidAt: string | null;
  createdAt: string;
};

const STATUSES: OrderStatus[] = [
  OrderStatus.PENDING,
  OrderStatus.PAID,
  OrderStatus.COD_PLACED,
  OrderStatus.CONFIRMED,
  OrderStatus.SHIPPED,
  OrderStatus.DELIVERED,
  OrderStatus.CANCELLED,
  OrderStatus.FAILED,
  OrderStatus.REFUNDED,
];

export function AdminOrdersPanel() {
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/v1/admin/orders?limit=80');
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error?.message ?? 'Could not load orders');
      setOrders(json.data as OrderRow[]);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function saveOrder(
    id: string,
    patch: {
      status?: OrderStatus;
      courierName?: string;
      trackingId?: string;
      trackingUrl?: string;
      internalNotes?: string;
    },
  ) {
    setSavingId(id);
    setError(null);
    try {
      const res = await fetch(`/api/v1/admin/orders/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error?.message ?? 'Update failed');
      setOrders((prev) => prev.map((o) => (o.id === id ? (json.data as OrderRow) : o)));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Update failed');
    } finally {
      setSavingId(null);
    }
  }

  return (
    <section className="mt-16 border-t border-obsidian/10 pt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest2 text-brass-dark">Fulfillment</p>
          <h2 className="mt-2 font-display text-3xl text-obsidian">Orders</h2>
          <p className="mt-2 max-w-xl text-sm text-obsidian/60">
            Prepaid and COD — update status and add courier tracking when you ship.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          className="border border-obsidian/15 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-obsidian hover:border-brass"
        >
          Refresh
        </button>
      </div>

      {error ? <p className="mt-6 text-sm text-red-900">{error}</p> : null}
      {loading ? <p className="mt-8 text-sm text-obsidian/55">Loading orders…</p> : null}

      {!loading && orders.length === 0 ? (
        <p className="mt-8 text-sm text-obsidian/55">No orders yet.</p>
      ) : null}

      <ul className="mt-8 space-y-6">
        {orders.map((order) => (
          <AdminOrderCard
            key={order.id}
            order={order}
            saving={savingId === order.id}
            onSave={(patch) => void saveOrder(order.id, patch)}
          />
        ))}
      </ul>
    </section>
  );
}

function AdminOrderCard({
  order,
  saving,
  onSave,
}: {
  order: OrderRow;
  saving: boolean;
  onSave: (patch: {
    status?: OrderStatus;
    courierName?: string;
    trackingId?: string;
    trackingUrl?: string;
    internalNotes?: string;
  }) => void;
}) {
  const [status, setStatus] = useState(order.status);
  const [courierName, setCourierName] = useState(order.courierName ?? '');
  const [trackingId, setTrackingId] = useState(order.trackingId ?? '');
  const [trackingUrl, setTrackingUrl] = useState(order.trackingUrl ?? '');
  const [internalNotes, setInternalNotes] = useState(order.internalNotes ?? '');

  useEffect(() => {
    setStatus(order.status);
    setCourierName(order.courierName ?? '');
    setTrackingId(order.trackingId ?? '');
    setTrackingUrl(order.trackingUrl ?? '');
    setInternalNotes(order.internalNotes ?? '');
  }, [order]);

  const address =
    order.addressLine1 && order.pincode
      ? `${order.customerName ?? '—'} · ${order.customerPhone ?? ''} · ${order.addressLine1}, ${order.city}, ${order.state} ${order.pincode}`
      : null;

  return (
    <li className="border border-obsidian/12 bg-kora-dark/40 p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-medium text-obsidian">{order.productName}</p>
          <p className="mt-1 text-xs text-obsidian/50">
            {formatInr(order.amountInrPaise)} · {order.paymentMethod} ·{' '}
            <span className="font-mono">{order.id}</span>
          </p>
          <p className="mt-1 text-xs text-obsidian/45">
            {new Date(order.createdAt).toLocaleString('en-IN')}
          </p>
        </div>
        <select
          value={status}
          disabled={saving}
          onChange={(e) => setStatus(e.target.value as OrderStatus)}
          className="border border-obsidian/15 bg-kora px-2 py-1.5 text-xs font-medium uppercase text-obsidian"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s.replace(/_/g, ' ')}
            </option>
          ))}
        </select>
      </div>

      {address ? (
        <p className="mt-4 text-xs leading-relaxed text-obsidian/70">{address}</p>
      ) : (
        <p className="mt-4 text-xs text-obsidian/45">Prepaid — capture address via WhatsApp if needed.</p>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <label className="text-xs text-obsidian/65">
          Courier
          <input
            value={courierName}
            onChange={(e) => setCourierName(e.target.value)}
            className="mt-1 w-full border border-obsidian/15 bg-kora px-2 py-1.5 text-sm"
          />
        </label>
        <label className="text-xs text-obsidian/65">
          AWB / tracking ID
          <input
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            className="mt-1 w-full border border-obsidian/15 bg-kora px-2 py-1.5 text-sm"
          />
        </label>
        <label className="text-xs text-obsidian/65 sm:col-span-1">
          Tracking URL
          <input
            value={trackingUrl}
            onChange={(e) => setTrackingUrl(e.target.value)}
            className="mt-1 w-full border border-obsidian/15 bg-kora px-2 py-1.5 text-sm"
            placeholder="https://…"
          />
        </label>
      </div>

      <label className="mt-3 block text-xs text-obsidian/65">
        Internal notes
        <textarea
          value={internalNotes}
          onChange={(e) => setInternalNotes(e.target.value)}
          rows={2}
          className="mt-1 w-full border border-obsidian/15 bg-kora px-2 py-1.5 text-sm"
        />
      </label>

      <button
        type="button"
        disabled={saving}
        onClick={() =>
          onSave({
            status,
            courierName,
            trackingId,
            trackingUrl,
            internalNotes,
          })
        }
        className="mt-4 border border-obsidian/20 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-obsidian hover:border-brass disabled:opacity-50"
      >
        {saving ? 'Saving…' : 'Save fulfillment'}
      </button>
    </li>
  );
}