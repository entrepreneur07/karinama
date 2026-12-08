'use client';

import { OrderStatus } from '@prisma/client';
import { useCallback, useEffect, useState } from 'react';
import { formatInr } from '@/lib/format';

type OrderRow = {
  id: string;
  productSlug: string;
  productName: string;
  amountInrPaise: number;
  razorpayOrderId: string;
  razorpayPaymentId: string | null;
  status: OrderStatus;
  paidAt: string | null;
  createdAt: string;
};

const FULFILLMENT_STATUSES: OrderStatus[] = [
  OrderStatus.PAID,
  OrderStatus.CONFIRMED,
  OrderStatus.SHIPPED,
  OrderStatus.DELIVERED,
  OrderStatus.REFUNDED,
  OrderStatus.FAILED,
  OrderStatus.PENDING,
];

function statusLabel(status: OrderStatus) {
  return status.replace(/_/g, ' ');
}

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

  async function updateStatus(id: string, status: OrderStatus) {
    setSavingId(id);
    setError(null);
    try {
      const res = await fetch(`/api/v1/admin/orders/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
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
            Paid checkouts from Razorpay. Update status when you confirm, ship, or deliver.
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
        <p className="mt-8 text-sm text-obsidian/55">No orders yet. They appear after Buy now checkout.</p>
      ) : null}

      {!loading && orders.length > 0 ? (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[48rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-obsidian/15 text-[10px] font-semibold uppercase tracking-[0.2em] text-obsidian/50">
                <th className="py-3 pr-4">When</th>
                <th className="py-3 pr-4">Product</th>
                <th className="py-3 pr-4">Amount</th>
                <th className="py-3 pr-4">Payment</th>
                <th className="py-3 pr-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-obsidian/8 align-top">
                  <td className="py-4 pr-4 text-obsidian/70">
                    {new Date(order.createdAt).toLocaleString('en-IN', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </td>
                  <td className="py-4 pr-4">
                    <p className="font-medium text-obsidian">{order.productName}</p>
                    <p className="mt-1 text-xs text-obsidian/45">{order.productSlug}</p>
                  </td>
                  <td className="py-4 pr-4 font-medium text-obsidian">
                    {formatInr(order.amountInrPaise) ?? '—'}
                  </td>
                  <td className="py-4 pr-4 text-xs text-obsidian/55">
                    <p className="break-all">{order.razorpayPaymentId ?? '—'}</p>
                    <p className="mt-1 break-all text-obsidian/40">{order.razorpayOrderId}</p>
                  </td>
                  <td className="py-4 pr-4">
                    <select
                      value={order.status}
                      disabled={savingId === order.id}
                      onChange={(e) => void updateStatus(order.id, e.target.value as OrderStatus)}
                      className="max-w-[10rem] border border-obsidian/15 bg-kora px-2 py-1.5 text-xs font-medium uppercase tracking-wide text-obsidian"
                    >
                      {FULFILLMENT_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {statusLabel(s)}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}