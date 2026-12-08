import Link from 'next/link';
import { redirect } from 'next/navigation';
import * as userService from '@karinama/api/services/userService';
import { auth } from '@/auth';
import { customerOrderStatusLabel, paymentMethodLabel } from '@/lib/orderStatus';
import { formatInr } from '@/lib/format';

export const metadata = { title: 'Your orders', robots: { index: false, follow: false } };

export default async function AccountOrdersPage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');

  const orders = await userService.listOrdersForUser(session.user.id);

  return (
    <section>
      <h2 className="font-display text-2xl text-obsidian">Your orders</h2>
      {orders.length === 0 ? (
        <p className="mt-6 text-sm text-obsidian/60">
          No orders linked yet. Place a COD order while signed in, save your mobile on{' '}
          <Link href="/account" className="text-brass-dark hover:underline">
            Profile
          </Link>
          , or use{' '}
          <Link href="/orders/track" className="text-brass-dark hover:underline">
            Track order
          </Link>
          .
        </p>
      ) : (
        <ul className="mt-8 divide-y divide-obsidian/10 border-y border-obsidian/10">
          {orders.map((order) => {
            const trackHref =
              order.trackingToken != null
                ? `/orders/track?order=${encodeURIComponent(order.id)}&t=${encodeURIComponent(order.trackingToken)}`
                : `/orders/track?order=${encodeURIComponent(order.id)}`;
            return (
              <li key={order.id} className="py-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-obsidian">{order.productName}</p>
                    <p className="mt-1 text-xs text-obsidian/50">
                      {formatInr(order.amountInrPaise)} · {paymentMethodLabel(order.paymentMethod)}
                    </p>
                    <p className="mt-2 text-sm text-obsidian/70">
                      {customerOrderStatusLabel(order.status)}
                    </p>
                  </div>
                  <p className="text-xs text-obsidian/40">
                    {new Date(order.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })}
                  </p>
                </div>
                <Link
                  href={trackHref}
                  className="mt-4 inline-block text-[10px] font-semibold uppercase tracking-[0.22em] text-brass-dark hover:underline"
                >
                  View status →
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}