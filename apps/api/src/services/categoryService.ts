import { prisma } from '../lib/prisma';
import { AppError } from '../errors/AppError';
import { productCardInclude, serializeProduct } from './productService';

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