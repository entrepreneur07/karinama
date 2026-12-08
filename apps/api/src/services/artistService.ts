import { prisma } from '../lib/prisma';
import { AppError } from '../errors/AppError';
import { productCardInclude, serializeProduct } from './productService';

export async function listArtists() {
  return prisma.artist.findMany({
    orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    include: {
      _count: { select: { products: true } },
      products: {
        orderBy: { sortOrder: 'asc' },
        take: 1,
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
  if (!artist) {
    throw new AppError('Artist not found', { statusCode: 404, code: 'NOT_FOUND' });
  }
  return {
    ...artist,
    products: artist.products.map(serializeProduct),
  };
}