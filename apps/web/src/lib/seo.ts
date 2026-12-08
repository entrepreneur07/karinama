import type { Metadata } from 'next';
import type { Product } from '@/lib/api';
import { getSiteUrl } from '@/lib/siteUrl';

const DEFAULT_OG = '/brand/karinama-logo.jpg';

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