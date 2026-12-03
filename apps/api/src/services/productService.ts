import type { ProductStatus } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { AppError } from '../errors/AppError';

function parseImages(images: string): string[] {
  try {
    const parsed = JSON.parse(images) as unknown;
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function serializeProduct<T extends { images: string }>(product: T) {
  return { ...product, images: parseImages(product.images) };
}

export async function listProducts(filters?: { chronicleSlug?: string; status?: ProductStatus }) {
  const chronicleId = filters?.chronicleSlug
    ? (
        await prisma.chronicle.findUnique({
          where: { slug: filters.chronicleSlug },
          select: { id: true },
        })
      )?.id
    : undefined;

  const products = await prisma.product.findMany({
    where: {
      ...(chronicleId ? { chronicleId } : {}),
      ...(filters?.status ? { status: filters.status } : {}),
    },
    orderBy: [{ chronicle: { sortOrder: 'asc' } }, { sortOrder: 'asc' }],
    include: { chronicle: { select: { code: true, slug: true, title: true } } },
  });
  return products.map(serializeProduct);
}

export async function getProductBySlug(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { chronicle: true },
  });
  if (!product) {
    throw new AppError('Object not found', { statusCode: 404, code: 'NOT_FOUND' });
  }
  return serializeProduct(product);
}

export type CreateProductInput = {
  slug: string;
  name: string;
  chronicleId: string;
  description: string;
  materials: string;
  dimensionsIn?: string;
  dimensionsCm?: string;
  artisanName?: string;
  clusterLocation?: string;
  priceUsdCents?: number;
  status?: ProductStatus;
  images?: string[];
  sortOrder?: number;
};

export async function createProduct(input: CreateProductInput) {
  const chronicle = await prisma.chronicle.findUnique({ where: { id: input.chronicleId } });
  if (!chronicle) {
    throw new AppError('Chronicle not found', { statusCode: 400, code: 'BAD_REQUEST' });
  }
  const product = await prisma.product.create({
    data: {
      ...input,
      images: JSON.stringify(input.images ?? []),
    },
    include: { chronicle: true },
  });
  return serializeProduct(product);
}

export async function updateProduct(id: string, input: Partial<CreateProductInput>) {
  const existing = await prisma.product.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError('Object not found', { statusCode: 404, code: 'NOT_FOUND' });
  }
  const { images, ...rest } = input;
  const product = await prisma.product.update({
    where: { id },
    data: {
      ...rest,
      ...(images !== undefined ? { images: JSON.stringify(images) } : {}),
    },
    include: { chronicle: true },
  });
  return serializeProduct(product);
}

export async function deleteProduct(id: string) {
  const existing = await prisma.product.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError('Object not found', { statusCode: 404, code: 'NOT_FOUND' });
  }
  await prisma.product.delete({ where: { id } });
}