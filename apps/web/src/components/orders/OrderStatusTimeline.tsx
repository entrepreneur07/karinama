import type { OrderStatus, PaymentMethod } from '@prisma/client';
import { customerOrderStatusLabel, paymentMethodLabel } from '@/lib/orderStatus';
import { formatInr } from '@/lib/format';

export type TrackedOrder = {
  id: string;
  productName: string;
  productSlug: string;
  amountInrPaise: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  courierName: string | null;
  trackingId: string | null;
  trackingUrl: string | null;
  city: string | null;
  state: string | null;
  pincode: string | null;
  createdAt: string;
  updatedAt: string;
};

const STEPS: { key: OrderStatus; label: string }[] = [
  { key: 'COD_PLACED', label: 'Placed' },
  { key: 'PAID', label: 'Paid' },
  { key: 'CONFIRMED', label: 'Confirmed' },
  { key: 'SHIPPED', label: 'Shipped' },
  { key: 'DELIVERED', label: 'Delivered' },
];

const STATUS_RANK: Record<OrderStatus, number> = {
  PENDING: 0,
  FAILED: 0,
  CANCELLED: -1,
  REFUNDED: -1,
  COD_PLACED: 1,
  PAID: 1,
  CONFIRMED: 2,
  SHIPPED: 3,
  DELIVERED: 4,
};

export function OrderStatusTimeline({ order }: { order: TrackedOrder }) {
  const rank = STATUS_RANK[order.status] ?? 0;
  const isTerminal = order.status === 'CANCELLED' || order.status === 'REFUNDED' || order.status === 'FAILED';

  const steps = STEPS.filter((s) =>
    order.paymentMethod === 'COD' ? s.key !== 'PAID' : s.key !== 'COD_PLACED',
  );

  return (
    <div className="text-left">
      <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-brass-dark">Order status</p>
      <h2 className="mt-2 font-display text-2xl text-obsidian">{order.productName}</h2>
      <p className="mt-2 text-sm text-obsidian/70">
        {formatInr(order.amountInrPaise)} · {paymentMethodLabel(order.paymentMethod)}
      </p>
      <p className="mt-1 text-sm font-medium text-obsidian">{customerOrderStatusLabel(order.status)}</p>
      <p className="mt-1 text-xs text-obsidian/45">
        Reference <span className="font-mono text-obsidian/60">{order.id}</span>
      </p>

      {!isTerminal ? (
        <ol className="mt-10 space-y-0">
          {steps.map((step) => {
            const stepRank = STATUS_RANK[step.key];
            const done = rank >= stepRank;
            const current = order.status === step.key;
            return (
              <li key={step.key} className="flex gap-4 pb-8 last:pb-0">
                <span
                  className={`mt-0.5 flex h-3 w-3 shrink-0 rounded-full border ${
                    done ? 'border-brass bg-brass' : 'border-obsidian/25 bg-transparent'
                  } ${current ? 'ring-2 ring-brass/35' : ''}`}
                />
                <div>
                  <p className={`text-sm font-medium ${done ? 'text-obsidian' : 'text-obsidian/40'}`}>
                    {step.label}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="mt-8 text-sm text-obsidian/70">{customerOrderStatusLabel(order.status)}</p>
      )}

      {order.status === 'SHIPPED' || order.status === 'DELIVERED' ? (
        <div className="mt-8 rounded-sm border border-obsidian/10 bg-kora-dark/50 p-4 text-sm">
          {order.courierName ? <p className="font-medium text-obsidian">Courier: {order.courierName}</p> : null}
          {order.trackingId ? (
            <p className="mt-1 text-obsidian/70">
              AWB / tracking: <span className="font-mono text-obsidian">{order.trackingId}</span>
            </p>
          ) : null}
          {order.trackingUrl ? (
            <a
              href={order.trackingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-brass-dark underline-offset-2 hover:underline"
            >
              Track shipment →
            </a>
          ) : null}
        </div>
      ) : null}

      {order.city && order.pincode ? (
        <p className="mt-6 text-xs text-obsidian/50">
          Delivery: {order.city}, {order.state} — {order.pincode}
        </p>
      ) : null}
    </div>
  );
}