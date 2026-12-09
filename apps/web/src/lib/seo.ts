import type { Metadata } from 'next';
import type { Product } from '@/lib/api';
import { getSiteUrl } from '@/lib/siteUrl';

const DEFAULT_OG = '/brand/karinama-logo.jpg';
const META_DESC_MAX = 160;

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
};

/** Static routes — unique meta descriptions (avoid inheriting root layout default). */
export function buildPageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const desc = truncateMetaDescription(description);
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl(DEFAULT_OG);
  const displayTitle = typeof title === 'string' ? title : title.absolute;

  return {
    title,
    description: desc,
    alternates: { canonical: url },
    openGraph: {
      title: displayTitle,
      description: desc,
      url,
      siteName: 'Karinama',
      type: 'website',
      images: [{ url: ogImage, width: 1200, height: 630, alt: 'Karinama' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: displayTitle,
      description: desc,
      images: [ogImage],
    },
  };
}

export function absoluteUrl(path: string) {
  const base = getSiteUrl();
  return path.startsWith('http') ? path : `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function productImageUrl(product: Product): string {
  const first = product.images[0];
  if (!first) return absoluteUrl(DEFAULT_OG);
  if (first.startsWith('http')) return first;
  return absoluteUrl(first);
}

export function buildProductMetadata(product: Product): Metadata {
  const description =
    product.storyExcerpt?.trim() ||
    product.description.slice(0, 160).trim() ||
    `${product.name} — handcrafted by Karinama artisans in India.`;
  const url = absoluteUrl(`/objects/${product.slug}`);
  const image = productImageUrl(product);

  return {
    title: product.name,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: product.name,
      description,
      url,
      siteName: 'Karinama',
      type: 'website',
      images: [{ url: image, alt: product.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      description,
      images: [image],
    },
  };
}

export function productJsonLd(product: Product) {
  const url = absoluteUrl(`/objects/${product.slug}`);
  const image = product.images.map((src) =>
    src.startsWith('http') ? src : absoluteUrl(src),
  );
  const inr = product.priceInrPaise && product.priceInrPaise > 0 ? product.priceInrPaise / 100 : null;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.storyExcerpt ?? product.description,
    image: image.length ? image : [absoluteUrl(DEFAULT_OG)],
    sku: product.slug,
    brand: {
      '@type': 'Brand',
      name: 'Karinama',
    },
    ...(inr
      ? {
          offers: {
            '@type': 'Offer',
            url,
            priceCurrency: 'INR',
            price: inr,
            availability:
              product.status === 'AVAILABLE'
                ? 'https://schema.org/InStock'
                : product.status === 'SOLD_OUT'
                  ? 'https://schema.org/OutOfStock'
                  : 'https://schema.org/PreOrder',
            seller: {
              '@type': 'Organization',
              name: 'Karinama',
            },
          },
        }
      : {}),
  };
}

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Karinama',
  url: absoluteUrl('/'),
  logo: absoluteUrl('/brand/karinama-emblem.png'),
  description:
    'Indian handcrafted kitchen, dining, and home objects — co-created with artisans, delivered across India.',
};