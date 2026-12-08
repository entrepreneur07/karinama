import { OrderStatus, PaymentMethod } from '@prisma/client';
import { AppError } from '../errors/AppError';
import { normalizeIndianPhone, phonesMatch } from '../lib/phone';
import { prisma } from '../lib/prisma';

export type OrderShippingInput = {
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
};

export type CreatePendingOrderInput = {
  productSlug: string;
  productName: string;
  amountInrPaise: number;
  currency?: string;
  razorpayOrderId: string;
  userId?: string;
  shipping: OrderShippingInput;
};

export type CreateCodOrderInput = {
  productSlug: string;
  productName: string;
  amountInrPaise: number;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  userId?: string;
};

export type UpdateFulfillmentInput = {
  status?: OrderStatus;
  courierName?: string | null;
  trackingId?: string | null;
  trackingUrl?: string | null;
  internalNotes?: string | null;
  markCodCollected?: boolean;
};

export async function getOrderById(id: string) {
  return prisma.order.findUnique({ where: { id } });
}

export async function getOrderByRazorpayOrderId(razorpayOrderId: string) {
  return prisma.order.findUnique({ where: { razorpayOrderId } });
}

function shippingToOrderData(shipping: OrderShippingInput) {
  const phone = normalizeIndianPhone(shipping.customerPhone);
  if (phone.length !== 10) {
    throw new AppError('Enter a valid 10-digit Indian mobile number', {
      statusCode: 400,
      code: 'INVALID_PHONE',
      expose: true,
    });
  }
  return {
    customerName: shipping.customerName.trim(),
    customerPhone: phone,
    customerEmail: shipping.customerEmail?.trim() || null,
    addressLine1: shipping.addressLine1.trim(),
    addressLine2: shipping.addressLine2?.trim() || null,
    city: shipping.city.trim(),
    state: shipping.state.trim(),
    pincode: shipping.pincode.trim(),
  };
}

export async function createPendingOrder(input: CreatePendingOrderInput) {
  const ship = shippingToOrderData(input.shipping);
  return prisma.order.upsert({
    where: { razorpayOrderId: input.razorpayOrderId },
    create: {
      productSlug: input.productSlug,
      productName: input.productName,
      amountInrPaise: input.amountInrPaise,
      currency: input.currency ?? 'INR',
      paymentMethod: PaymentMethod.PREPAID,
      razorpayOrderId: input.razorpayOrderId,
      status: OrderStatus.PENDING,
      userId: input.userId ?? null,
      ...ship,
    },
    update: {
      productSlug: input.productSlug,
      productName: input.productName,
      amountInrPaise: input.amountInrPaise,
      currency: input.currency ?? 'INR',
      ...ship,
    },
  });
}

export async function createCodOrder(input: CreateCodOrderInput) {
  const phone = normalizeIndianPhone(input.customerPhone);
  if (phone.length !== 10) {
    throw new AppError('Enter a valid 10-digit Indian mobile number', {
      statusCode: 400,
      code: 'INVALID_PHONE',
      expose: true,
    });
  }

  return prisma.order.create({
    data: {
      productSlug: input.productSlug,
      productName: input.productName,
      amountInrPaise: input.amountInrPaise,
      currency: 'INR',
      paymentMethod: PaymentMethod.COD,
      status: OrderStatus.COD_PLACED,
      userId: input.userId ?? null,
      customerName: input.customerName.trim(),
      customerPhone: phone,
      customerEmail: input.customerEmail?.trim() || null,
      addressLine1: input.addressLine1.trim(),
      addressLine2: input.addressLine2?.trim() || null,
      city: input.city.trim(),
      state: input.state.trim(),
      pincode: input.pincode.trim(),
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

  if (order.status === OrderStatus.PAID && order.razorpayPaymentId === input.razorpayPaymentId) {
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

function assertCanSetFulfillmentStatus(
  existing: { status: OrderStatus; paymentMethod: PaymentMethod },
  next: OrderStatus,
) {
  const canShipFrom: OrderStatus[] = [
    OrderStatus.PAID,
    OrderStatus.COD_PLACED,
    OrderStatus.CONFIRMED,
    OrderStatus.SHIPPED,
    OrderStatus.DELIVERED,
  ];

  const fulfillmentOnly: OrderStatus[] = [
    OrderStatus.CONFIRMED,
    OrderStatus.SHIPPED,
    OrderStatus.DELIVERED,
    OrderStatus.CANCELLED,
    OrderStatus.REFUNDED,
  ];

  if (!fulfillmentOnly.includes(next)) return;

  if (existing.status === OrderStatus.PENDING || existing.status === OrderStatus.FAILED) {
    throw new AppError('Complete or place payment before updating fulfillment', {
      statusCode: 400,
      code: 'INVALID_STATUS',
      expose: true,
    });
  }

  if (next === OrderStatus.REFUNDED && existing.paymentMethod !== PaymentMethod.PREPAID) {
    throw new AppError('Refunds apply to prepaid orders only', {
      statusCode: 400,
      code: 'INVALID_STATUS',
      expose: true,
    });
  }

  if (next === OrderStatus.SHIPPED && !canShipFrom.includes(existing.status)) {
    throw new AppError('Order must be paid or confirmed before shipping', {
      statusCode: 400,
      code: 'INVALID_STATUS',
      expose: true,
    });
  }
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  const existing = await prisma.order.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError('Order not found', { statusCode: 404, code: 'NOT_FOUND', expose: true });
  }

  assertCanSetFulfillmentStatus(existing, status);

  const data: { status: OrderStatus; codCollectedAt?: Date } = { status };
  if (
    status === OrderStatus.DELIVERED &&
    existing.paymentMethod === PaymentMethod.COD &&
    !existing.codCollectedAt
  ) {
    data.codCollectedAt = new Date();
  }

  return prisma.order.update({ where: { id }, data });
}

export async function updateOrderFulfillment(id: string, input: UpdateFulfillmentInput) {
  const existing = await prisma.order.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError('Order not found', { statusCode: 404, code: 'NOT_FOUND', expose: true });
  }

  if (input.status) {
    assertCanSetFulfillmentStatus(existing, input.status);
  }

  const data: Parameters<typeof prisma.order.update>[0]['data'] = {};

  if (input.status) data.status = input.status;
  if (input.courierName !== undefined) data.courierName = input.courierName;
  if (input.trackingId !== undefined) data.trackingId = input.trackingId;
  if (input.trackingUrl !== undefined) data.trackingUrl = input.trackingUrl;
  if (input.internalNotes !== undefined) data.internalNotes = input.internalNotes;

  const markingDelivered =
    input.status === OrderStatus.DELIVERED ||
    (input.markCodCollected && existing.paymentMethod === PaymentMethod.COD);

  if (input.markCodCollected && existing.paymentMethod === PaymentMethod.COD) {
    data.codCollectedAt = new Date();
    if (!input.status) data.status = OrderStatus.DELIVERED;
  }

  if (
    (input.status === OrderStatus.DELIVERED || markingDelivered) &&
    existing.paymentMethod === PaymentMethod.COD &&
    !existing.codCollectedAt &&
    !input.markCodCollected
  ) {
    data.codCollectedAt = new Date();
  }

  if (Object.keys(data).length === 0) {
    throw new AppError('No updates provided', { statusCode: 400, code: 'VALIDATION_ERROR', expose: true });
  }

  return prisma.order.update({ where: { id }, data });
}

export async function lookupOrderForCustomer(params: {
  orderId: string;
  phone?: string;
  trackingToken?: string;
}) {
  const order = await prisma.order.findUnique({ where: { id: params.orderId.trim() } });
  if (!order) {
    throw new AppError('Order not found', { statusCode: 404, code: 'NOT_FOUND', expose: true });
  }

  if (params.trackingToken) {
    if (!order.trackingToken || order.trackingToken !== params.trackingToken) {
      throw new AppError('Invalid tracking link', { statusCode: 403, code: 'FORBIDDEN', expose: true });
    }
  } else if (params.phone) {
    if (!order.customerPhone) {
      throw new AppError(
        'This order has no phone on file. Open the tracking link from your order confirmation.',
        { statusCode: 400, code: 'PHONE_NOT_ON_ORDER', expose: true },
      );
    }
    if (!phonesMatch(order.customerPhone, params.phone)) {
      throw new AppError('Phone number does not match this order', {
        statusCode: 403,
        code: 'FORBIDDEN',
        expose: true,
      });
    }
  } else {
    throw new AppError('Phone or tracking link required', {
      statusCode: 400,
      code: 'VALIDATION_ERROR',
      expose: true,
    });
  }

  return toPublicOrder(order);
}

function toPublicOrder(order: Awaited<ReturnType<typeof getOrderById>> & object) {
  return {
    id: order.id,
    productSlug: order.productSlug,
    productName: order.productName,
    amountInrPaise: order.amountInrPaise,
    currency: order.currency,
    paymentMethod: order.paymentMethod,
    status: order.status,
    paidAt: order.paidAt,
    codCollectedAt: order.codCollectedAt,
    courierName: order.courierName,
    trackingId: order.trackingId,
    trackingUrl: order.trackingUrl,
    city: order.city,
    state: order.state,
    pincode: order.pincode,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
  };
}