import { prisma } from '../lib/prisma';
import { AppError } from '../errors/AppError';
import { serializeProduct } from './productService';

export async function listArtists() {
  return prisma.artist.findMany({
    orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    include: {
      _count: { select: { products: true } },
      products: {
        orderBy: { sortOrder: 'asc' },
        select: { slug: true },
      },
    },
  });
}

export async function getArtistBySlug(slug: string) {
  const artist = await prisma.artist.findUnique({
    where: { slug },
    include: {
      products: {
        orderBy: { sortOrder: 'asc' },
        include: {
          category: { select: { slug: true, name: true } },
          artist: { select: { slug: true, name: true } },
        },
      },
    },
  });
  if (!artist) {
    throw new AppError('Artist not found', { statusCode: 404, code: 'NOT_FOUND' });
  }
  return {
    ...artist,
    products: artist.products.map(serializeProduct),
  };
}