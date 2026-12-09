import { notFound } from 'next/navigation';
import { ProductDetailView } from '@/components/product/ProductDetailView';
import { ProductJsonLd } from '@/components/product/ProductJsonLd';
import { getCatalogSlugs, getProduct } from '@/lib/serverData';
import { buildProductMetadata } from '@/lib/seo';
import { isRazorpayConfigured } from '@/lib/razorpay';
import { getDeliveryPrefillForSession } from '@/lib/deliveryPrefill';
import { AppError } from '@karinama/api/errors/AppError';
import { DatabaseUnavailable } from '@/components/DatabaseUnavailable';
import { isDatabaseUnavailable } from '@/lib/dbUnavailable';

export const revalidate = 300;

export async function generateStaticParams() {
  try {
    const { products } = await getCatalogSlugs();
    return products.map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  try {
    const p = await getProduct(slug);
    return buildProductMetadata(p);
  } catch {
    return { title: 'Object' };
  }
}

export default async function ObjectDetailPage({ params }: Props) {
  const { slug } = await params;
  try {
    const product = await getProduct(slug);
    const razorpayEnabled = isRazorpayConfigured();
    const deliveryPrefill = await getDeliveryPrefillForSession();
    return (
      <>
        <ProductJsonLd product={product} />
        <ProductDetailView
          product={product}
          razorpayEnabled={razorpayEnabled}
          deliveryPrefill={deliveryPrefill}
        />
      </>
    );
  } catch (err) {
    if (err instanceof AppError && err.statusCode === 404) notFound();
    if (isDatabaseUnavailable(err)) {
      return <DatabaseUnavailable />;
    }
    throw err;
  }
}