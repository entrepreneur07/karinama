import { prisma } from '../lib/prisma';
import { AppError } from '../errors/AppError';
import { serializeProduct } from './productService';

export async function listCategories() {
  return prisma.category.findMany({
    orderBy: { sortOrder: 'asc' },
    include: { _count: { select: { products: true } } },
  });
}

export async function getCategoryBySlug(slug: string) {
  const category = await prisma.category.findUnique({
    where: { slug },
    include: {
      products: {
        orderBy: { sortOrder: 'asc' },
        include: {
          artist: { select: { slug: true, name: true, portraitUrl: true } },
          category: { select: { slug: true, name: true } },
        },
      },
    },
  });
  if (!category) {
    throw new AppError('Category not found', { statusCode: 404, code: 'NOT_FOUND' });
  }
  return {
    ...category,
    products: category.products.map(serializeProduct),
  };
}