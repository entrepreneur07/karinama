import type { Product } from '@/lib/api';
import { organizationJsonLd, productJsonLd } from '@/lib/seo';

export function ProductJsonLd({ product }: { product: Product }) {
  const data = [organizationJsonLd, productJsonLd(product)];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}