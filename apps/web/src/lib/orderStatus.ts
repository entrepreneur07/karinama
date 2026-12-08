import type { OrderStatus, PaymentMethod } from '@prisma/client';

const CUSTOMER_STATUS: Record<OrderStatus, string> = {
  PENDING: 'Awaiting payment',
  PAID: 'Payment received',
  COD_PLACED: 'Order placed — pay on delivery',
  FAILED: 'Payment failed',
  CONFIRMED: 'Confirmed by Karinama studio',
  SHIPPED: 'Shipped',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
  REFUNDED: 'Refunded',
};

export function customerOrderStatusLabel(status: OrderStatus): string {
  return CUSTOMER_STATUS[status] ?? status;
}

export function paymentMethodLabel(method: PaymentMethod): string {
  return method === 'COD' ? 'Cash on delivery' : 'Paid online';
}

export const FULFILLMENT_TIMELINE: OrderStatus[] = [
  'COD_PLACED',
  'PAID',
  'CONFIRMED',
  'SHIPPED',
  'DELIVERED',
];