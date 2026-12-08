import { UserRole } from '@prisma/client';
import { AppError } from '../errors/AppError';
import { normalizeIndianPhone, phonesMatch } from '../lib/phone';
import { prisma } from '../lib/prisma';

function isAdminEmail(email: string): boolean {
  const allowed = (process.env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return allowed.includes(email.toLowerCase());
}

export async function upsertFromOAuth(input: {
  email: string;
  name?: string | null;
  image?: string | null;
}) {
  const email = input.email.trim().toLowerCase();
  const role = isAdminEmail(email) ? UserRole.ADMIN : UserRole.CUSTOMER;

  return prisma.user.upsert({
    where: { email },
    create: {
      email,
      name: input.name?.trim() || null,
      image: input.image ?? null,
      role,
    },
    update: {
      name: input.name?.trim() || undefined,
      image: input.image ?? undefined,
      role,
    },
  });
}

export async function getUserById(id: string) {
  return prisma.user.findUnique({ where: { id } });
}

export async function claimOrdersByPhone(userId: string, phone: string) {
  const normalized = normalizeIndianPhone(phone);
  if (normalized.length !== 10) {
    throw new AppError('Enter a valid 10-digit mobile number', {
      statusCode: 400,
      code: 'INVALID_PHONE',
      expose: true,
    });
  }

  const orders = await prisma.order.findMany({
    where: { userId: null },
    select: { id: true, customerPhone: true },
  });

  const ids = orders
    .filter((o) => o.customerPhone && phonesMatch(o.customerPhone, normalized))
    .map((o) => o.id);

  if (ids.length > 0) {
    await prisma.order.updateMany({
      where: { id: { in: ids } },
      data: { userId },
    });
  }

  return ids.length;
}

export async function updateCustomerProfile(
  userId: string,
  input: { name?: string; phone?: string },
) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user || user.role !== UserRole.CUSTOMER) {
    throw new AppError('Profile not found', { statusCode: 404, code: 'NOT_FOUND', expose: true });
  }

  let phone: string | undefined;
  if (input.phone !== undefined) {
    phone = normalizeIndianPhone(input.phone);
    if (phone.length !== 10) {
      throw new AppError('Enter a valid 10-digit mobile number', {
        statusCode: 400,
        code: 'INVALID_PHONE',
        expose: true,
      });
    }
    const taken = await prisma.user.findFirst({
      where: { phone, NOT: { id: userId } },
    });
    if (taken) {
      throw new AppError('This mobile number is linked to another account', {
        statusCode: 409,
        code: 'PHONE_IN_USE',
        expose: true,
      });
    }
    await claimOrdersByPhone(userId, phone);
  }

  return prisma.user.update({
    where: { id: userId },
    data: {
      name: input.name?.trim() || undefined,
      phone: phone ?? undefined,
    },
  });
}

export async function listOrdersForUser(userId: string, limit = 50) {
  return prisma.order.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    take: Math.min(Math.max(limit, 1), 100),
  });
}

export async function attachUserToOrder(orderId: string, userId: string) {
  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order || order.userId) return order;

  return prisma.order.update({
    where: { id: orderId },
    data: { userId },
  });
}