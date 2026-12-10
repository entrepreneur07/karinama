import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { breadcrumbJsonLd, itemListJsonLd } from '@/lib/seo';
import type { ProductSummary } from '@/lib/api';

export function CatalogJsonLd({
  products,
  listName = 'Karinama objects catalog',
}: {
  products: ProductSummary[];
  listName?: string;
}) {
  const items = products.map((p) => ({
    name: p.name,
    url: `/objects/${p.slug}`,
  }));

  return (
    <JsonLdScript
      data={[
        breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Objects', path: '/objects' },
        ]),
        itemListJsonLd(listName, items),
      ]}
    />
  );
}