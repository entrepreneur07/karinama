import type { Artist } from '@/lib/api';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { breadcrumbJsonLd, itemListJsonLd } from '@/lib/seo';

export function ArtistsIndexJsonLd({ artists }: { artists: Pick<Artist, 'name' | 'slug'>[] }) {
  const items = artists.map((a) => ({
    name: a.name,
    url: `/artists/${a.slug}`,
  }));

  return (
    <JsonLdScript
      data={[
        breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Artists', path: '/artists' },
        ]),
        itemListJsonLd('Karinama artisan partners', items),
      ]}
    />
  );
}