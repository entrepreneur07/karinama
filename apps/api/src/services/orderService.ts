import { OrderStatus } from '@prisma/client';
import { AppError } from '../errors/AppError';
import { prisma } from '../lib/prisma';

export type CreatePendingOrderInput = {
  productSlug: string;
  productName: string;
  amountInrPaise: number;
  currency?: string;
  razorpayOrderId: string;
};

export async function getOrderByRazorpayOrderId(razorpayOrderId: string) {
  return prisma.order.findUnique({ where: { razorpayOrderId } });
}

export async function createPendingOrder(input: CreatePendingOrderInput) {
  return prisma.order.upsert({
    where: { razorpayOrderId: input.razorpayOrderId },
    create: {
      productSlug: input.productSlug,
      productName: input.productName,
      amountInrPaise: input.amountInrPaise,
      currency: input.currency ?? 'INR',
      razorpayOrderId: input.razorpayOrderId,
      status: OrderStatus.PENDING,
    },
    update: {
      productSlug: input.productSlug,
      productName: input.productName,
      amountInrPaise: input.amountInrPaise,
      currency: input.currency ?? 'INR',
    },
  });
}

export async function confirmOrderPayment(input: {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  productSlug: string;
}) {
  const order = await prisma.order.findUnique({
    where: { razorpayOrderId: input.razorpayOrderId },
  });

  if (!order) {
    throw new AppError('Order not found for this payment', {
      statusCode: 404,
      code: 'ORDER_NOT_FOUND',
      expose: true,
    });
  }

  if (order.productSlug !== input.productSlug) {
    throw new AppError('Order does not match this product', {
      statusCode: 400,
      code: 'ORDER_PRODUCT_MISMATCH',
      expose: true,
    });
  }

  if (
    order.status === OrderStatus.PAID &&
    order.razorpayPaymentId === input.razorpayPaymentId
  ) {
    return order;
  }

  if (order.razorpayPaymentId && order.razorpayPaymentId !== input.razorpayPaymentId) {
    throw new AppError('Order already paid with a different payment', {
      statusCode: 409,
      code: 'ORDER_ALREADY_PAID',
      expose: true,
    });
  }

  return prisma.order.update({
    where: { id: order.id },
    data: {
      status: OrderStatus.PAID,
      razorpayPaymentId: input.razorpayPaymentId,
      paidAt: new Date(),
    },
  });
}

/** Webhook / retry path when client verify already ran or failed silently. */
export async function syncCapturedPayment(razorpayOrderId: string, razorpayPaymentId: string) {
  const order = await prisma.order.findUnique({ where: { razorpayOrderId } });
  if (!order) return null;

  return confirmOrderPayment({
    razorpayOrderId,
    razorpayPaymentId,
    productSlug: order.productSlug,
  });
}

export async function markOrderFailedByRazorpayOrderId(razorpayOrderId: string) {
  const order = await prisma.order.findUnique({ where: { razorpayOrderId } });
  if (!order || order.status === OrderStatus.PAID) return order;

  return prisma.order.update({
    where: { id: order.id },
    data: { status: OrderStatus.FAILED },
  });
}

export async function listOrders(limit = 50) {
  return prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
    take: Math.min(Math.max(limit, 1), 100),
  });
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  const existing = await prisma.order.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError('Order not found', { statusCode: 404, code: 'NOT_FOUND', expose: true });
  }

  const fulfillmentStatuses: OrderStatus[] = [
    OrderStatus.CONFIRMED,
    OrderStatus.SHIPPED,
    OrderStatus.DELIVERED,
    OrderStatus.REFUNDED,
  ];
  if (fulfillmentStatuses.includes(status) && existing.status === OrderStatus.PENDING) {
    throw new AppError('Cannot update fulfillment status before payment is recorded', {
      statusCode: 400,
      code: 'INVALID_STATUS',
      expose: true,
    });
  }

  return prisma.order.update({
    where: { id },
    data: { status },
  });
}