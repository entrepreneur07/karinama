import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { buildSiteGraphJsonLd } from '@/lib/seo';

export function SiteOrganizationJsonLd() {
  return <JsonLdScript data={buildSiteGraphJsonLd()} />;
}