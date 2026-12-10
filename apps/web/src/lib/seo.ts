import type { Metadata } from 'next';
import type { Product } from '@/lib/api';
import type { Artist } from '@/lib/api';
import { supportEmail } from '@/lib/siteContact';
import { getSiteUrl } from '@/lib/siteUrl';

const DEFAULT_OG = '/brand/karinama-logo.jpg';
const META_DESC_MAX = 160;
const SITE_NAME = 'Karinama';

export function truncateMetaDescription(text: string, max = META_DESC_MAX): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= max) return normalized;
  const cut = normalized.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  const trimmed = lastSpace > 72 ? cut.slice(0, lastSpace) : cut;
  return `${trimmed.trimEnd()}…`;
}

type PageMetadataInput = {
  title: string | { absolute: string };
  description: string;
  path: string;
  /** Defaults to index,follow for marketing pages */
  robots?: Metadata['robots'];
};

export function absoluteUrl(path: string) {
  const base = getSiteUrl();
  return path.startsWith('http') ? path : `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

function displayTitle(title: string | { absolute: string }) {
  return typeof title === 'string' ? title : title.absolute;
}

/** Shared OG/Twitter + canonical for static and CMS-driven routes */
export function buildPageMetadata({
  title,
  description,
  path,
  robots,
}: PageMetadataInput): Metadata {
  const desc = truncateMetaDescription(description);
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl(DEFAULT_OG);
  const pageTitle = displayTitle(title);

  return {
    title,
    description: desc,
    alternates: {
      canonical: url,
      languages: { 'en-IN': url },
    },
    robots: robots ?? { index: true, follow: true },
    openGraph: {
      title: pageTitle,
      description: desc,
      url,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type: 'website',
      images: [{ url: ogImage, width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: desc,
      images: [ogImage],
    },
  };
}

export function productImageUrl(product: Product): string {
  const first = product.images[0];
  if (!first) return absoluteUrl(DEFAULT_OG);
  if (first.startsWith('http')) return first;
  return absoluteUrl(first);
}

export function buildProductMetadata(product: Product): Metadata {
  const rawDescription =
    product.storyExcerpt?.trim() ||
    product.description.trim() ||
    `${product.name} — handcrafted by Karinama artisans in India.`;
  const description = truncateMetaDescription(rawDescription);
  const url = absoluteUrl(`/objects/${product.slug}`);
  const image = productImageUrl(product);

  return {
    title: product.name,
    description,
    alternates: {
      canonical: url,
      languages: { 'en-IN': url },
    },
    robots: { index: true, follow: true },
    openGraph: {
      title: product.name,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type: 'website',
      images: [{ url: image, width: 1200, height: 630, alt: product.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      description,
      images: [image],
    },
  };
}

export function buildArtistMetadata(artist: {
  name: string;
  bio: string;
  slug: string;
  title?: string | null;
}): Metadata {
  const lead = artist.title ? `${artist.name} — ${artist.title}. ` : `${artist.name}. `;
  return buildPageMetadata({
    title: artist.name,
    description: truncateMetaDescription(`${lead}${artist.bio}`),
    path: `/artists/${artist.slug}`,
  });
}

export function buildOrganizationJsonLd() {
  const url = absoluteUrl('/');
  return {
    '@type': 'Organization',
    '@id': `${url}#organization`,
    name: SITE_NAME,
    url,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/brand/karinama-emblem.png'),
    },
    description:
      'Indian handcrafted kitchen, dining, and home objects — co-created with artisans, delivered across India.',
    email: supportEmail(),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Varanasi',
      addressRegion: 'Uttar Pradesh',
      addressCountry: 'IN',
    },
  };
}

export function buildWebSiteJsonLd() {
  const url = absoluteUrl('/');
  return {
    '@type': 'WebSite',
    '@id': `${url}#website`,
    url,
    name: SITE_NAME,
    description:
      'Karinama — authentic traditional Indian kitchen, dining, and home craft with documented artisan provenance.',
    publisher: { '@id': `${url}#organization` },
    inLanguage: 'en-IN',
  };
}

/** Site-wide Organization + WebSite graph (layout). */
export function buildSiteGraphJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [buildOrganizationJsonLd(), buildWebSiteJsonLd()],
  };
}

/** @deprecated Use buildSiteGraphJsonLd — kept for imports */
export const organizationJsonLd = buildOrganizationJsonLd();

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function productJsonLd(product: Product) {
  const url = absoluteUrl(`/objects/${product.slug}`);
  const images = product.images.map((src) =>
    src.startsWith('http') ? src : absoluteUrl(src),
  );
  const inr =
    product.priceInrPaise && product.priceInrPaise > 0 ? product.priceInrPaise / 100 : null;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#product`,
    name: product.name,
    description: truncateMetaDescription(
      product.storyExcerpt ?? product.description,
      5000,
    ),
    image: images.length ? images : [absoluteUrl(DEFAULT_OG)],
    url,
    sku: product.slug,
    material: product.materials,
    category: product.category?.name,
    countryOfOrigin: {
      '@type': 'Country',
      name: 'India',
    },
    brand: {
      '@type': 'Brand',
      name: SITE_NAME,
    },
    manufacturer: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
    ...(inr
      ? {
          offers: {
            '@type': 'Offer',
            url,
            priceCurrency: 'INR',
            price: inr.toFixed(2),
            priceValidUntil: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000)
              .toISOString()
              .slice(0, 10),
            availability:
              product.status === 'AVAILABLE'
                ? 'https://schema.org/InStock'
                : product.status === 'SOLD_OUT'
                  ? 'https://schema.org/OutOfStock'
                  : 'https://schema.org/PreOrder',
            itemCondition: 'https://schema.org/NewCondition',
            seller: {
              '@type': 'Organization',
              name: SITE_NAME,
            },
          },
        }
      : {}),
  };
}

export function artistPersonJsonLd(artist: Artist) {
  const url = absoluteUrl(`/artists/${artist.slug}`);
  const image = artist.portraitUrl
    ? artist.portraitUrl.startsWith('http')
      ? artist.portraitUrl
      : absoluteUrl(artist.portraitUrl)
    : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${url}#person`,
    name: artist.name,
    url,
    jobTitle: artist.title ?? artist.craftLine,
    description: truncateMetaDescription(artist.bio, 5000),
    worksFor: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: absoluteUrl('/'),
    },
    ...(image ? { image } : {}),
  };
}

export function itemListJsonLd(
  name: string,
  items: { name: string; url: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: item.url.startsWith('http') ? item.url : absoluteUrl(item.url),
    })),
  };
}

export function googleSiteVerificationMetadata(): Pick<Metadata, 'verification'> | undefined {
  const token = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
  if (!token) return undefined;
  return {
    verification: {
      google: token,
    },
  };
}