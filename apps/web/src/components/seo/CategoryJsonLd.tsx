import type { Category } from '@/lib/api';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { breadcrumbJsonLd, itemListJsonLd } from '@/lib/seo';

export function CategoryJsonLd({ category }: { category: Category }) {
  const path = `/${category.slug}`;
  const products =
    category.products?.map((p) => ({
      name: p.name,
      url: `/objects/${p.slug}`,
    })) ?? [];

  return (
    <JsonLdScript
      data={[
        breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: category.name, path },
        ]),
        ...(products.length
          ? [itemListJsonLd(`${category.name} — Karinama`, products)]
          : []),
      ]}
    />
  );
}