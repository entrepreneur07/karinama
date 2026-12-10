import type { Artist } from '@/lib/api';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { artistPersonJsonLd, breadcrumbJsonLd } from '@/lib/seo';

export function ArtistJsonLd({ artist }: { artist: Artist }) {
  return (
    <JsonLdScript
      data={[
        artistPersonJsonLd(artist),
        breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Artists', path: '/artists' },
          { name: artist.name, path: `/artists/${artist.slug}` },
        ]),
      ]}
    />
  );
}