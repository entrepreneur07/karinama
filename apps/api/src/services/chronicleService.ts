import { prisma } from '../lib/prisma';
import { AppError } from '../errors/AppError';
import { serializeProduct } from './productService';

export async function listChronicles() {
  return prisma.chronicle.findMany({
    orderBy: { sortOrder: 'asc' },
    include: { _count: { select: { products: true } } },
  });
}

export async function getChronicleBySlug(slug: string) {
  const chronicle = await prisma.chronicle.findUnique({
    where: { slug },
    include: {
      products: { orderBy: { sortOrder: 'asc' } },
    },
  });
  if (!chronicle) {
    throw new AppError('Chronicle not found', { statusCode: 404, code: 'NOT_FOUND' });
  }
  return {
    ...chronicle,
    products: chronicle.products.map(serializeProduct),
  };
}