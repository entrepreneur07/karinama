import type { ProductStatus } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { AppError } from '../errors/AppError';

function parseJsonArray(images: string): string[] {
  try {
    const parsed = JSON.parse(images) as unknown;
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function parseSpecifications(raw: string): Record<string, string> {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return Object.fromEntries(
        Object.entries(parsed).filter(([, v]) => typeof v === 'string') as [string, string][],
      );
    }
    return {};
  } catch {
    return {};
  }
}

export function serializeProduct<
  T extends { images: string; specifications?: string },
>(product: T) {
  return {
    ...product,
    images: parseJsonArray(product.images),
    specifications:
      'specifications' in product && typeof product.specifications === 'string'
        ? parseSpecifications(product.specifications)
        : {},
  };
}

/** Fields needed for ProductCard grids — avoids loading long PDP copy on list pages. */
export const productCardInclude = {
  category: { select: { slug: true, name: true } },
  artist: { select: { slug: true, name: true, portraitUrl: true } },
} as const;

export async function listProducts(filters?: {
  categorySlug?: string;
  status?: ProductStatus;
}) {
  const categoryId = filters?.categorySlug
    ? (
        await prisma.category.findUnique({
          where: { slug: filters.categorySlug },
          select: { id: true },
        })
      )?.id
    : undefined;

  const products = await prisma.product.findMany({
    where: {
      ...(categoryId ? { categoryId } : {}),
      ...(filters?.status ? { status: filters.status } : {}),
    },
    orderBy: [{ category: { sortOrder: 'asc' } }, { sortOrder: 'asc' }],
    select: {
      id: true,
      slug: true,
      name: true,
      categoryId: true,
      artistId: true,
      images: true,
      status: true,
      priceInrPaise: true,
      sortOrder: true,
      category: productCardInclude.category,
      artist: productCardInclude.artist,
    },
  });
  return products.map(serializeProduct);
}

export async function getProductBySlug(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
      artist: true,
    },
  });
  if (!product) {
    throw new AppError('Object not found', { statusCode: 404, code: 'NOT_FOUND' });
  }
  return serializeProduct(product);
}

export type CreateProductInput = {
  slug: string;
  name: string;
  categoryId: string;
  artistId: string;
  description: string;
  storyExcerpt?: string;
  materials: string;
  artform: string;
  giTag?: string;
  provenance: string;
  authenticityNotes: string;
  careInstructions?: string;
  complianceNotes?: string;
  dimensionsIn?: string;
  dimensionsCm?: string;
  weightGrams?: number;
  clusterLocation?: string;
  priceUsdCents?: number;
  priceInrPaise?: number;
  status?: ProductStatus;
  leadTimeDays?: number;
  leadTimeNote?: string;
  specifications?: Record<string, string>;
  images?: string[];
  sortOrder?: number;
};

export async function createProduct(input: CreateProductInput) {
  const [category, artist] = await Promise.all([
    prisma.category.findUnique({ where: { id: input.categoryId } }),
    prisma.artist.findUnique({ where: { id: input.artistId } }),
  ]);
  if (!category || !artist) {
    throw new AppError('Category or artist not found', { statusCode: 400, code: 'BAD_REQUEST' });
  }
  const { specifications, images, ...rest } = input;
  const product = await prisma.product.create({
    data: {
      ...rest,
      images: JSON.stringify(images ?? []),
      specifications: JSON.stringify(specifications ?? {}),
    },
    include: { category: true, artist: true },
  });
  return serializeProduct(product);
}

export async function updateProduct(id: string, input: Partial<CreateProductInput>) {
  const existing = await prisma.product.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError('Object not found', { statusCode: 404, code: 'NOT_FOUND' });
  }
  const { specifications, images, ...rest } = input;
  const product = await prisma.product.update({
    where: { id },
    data: {
      ...rest,
      ...(images !== undefined ? { images: JSON.stringify(images) } : {}),
      ...(specifications !== undefined ? { specifications: JSON.stringify(specifications) } : {}),
    },
    include: { category: true, artist: true },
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