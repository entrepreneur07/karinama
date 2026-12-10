import type { Product } from '@/lib/api';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { breadcrumbJsonLd, productJsonLd } from '@/lib/seo';

export function ProductJsonLd({ product }: { product: Product }) {
  const crumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    ...(product.category
      ? [{ name: product.category.name, path: `/${product.category.slug}` }]
      : [{ name: 'Objects', path: '/objects' }]),
    { name: product.name, path: `/objects/${product.slug}` },
  ]);

  return <JsonLdScript data={[productJsonLd(product), crumbs]} />;
}