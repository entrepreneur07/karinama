export const dynamic = 'force-dynamic';

import { notFound } from 'next/navigation';
import { ProductDetailView } from '@/components/product/ProductDetailView';
import { getProduct } from '@/lib/serverData';
import { AppError } from '@karinama/api/errors/AppError';
import { databaseUnavailableMessage, isDatabaseUnavailable } from '@/lib/dbUnavailable';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  try {
    const p = await getProduct(slug);
    return { title: p.name, description: p.storyExcerpt ?? p.description.slice(0, 160) };
  } catch {
    return { title: 'Object' };
  }
}

export default async function ObjectDetailPage({ params }: Props) {
  const { slug } = await params;
  try {
    const product = await getProduct(slug);
    return <ProductDetailView product={product} />;
  } catch (err) {
    if (err instanceof AppError && err.statusCode === 404) notFound();
    if (isDatabaseUnavailable(err)) {
      throw new Error(databaseUnavailableMessage());
    }
    throw err;
  }
}