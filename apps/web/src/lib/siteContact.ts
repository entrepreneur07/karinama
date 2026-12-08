import { getSiteUrl } from '@/lib/siteUrl';

export function supportEmail() {
  return process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? 'sarthak@karinama.com';
}

export function supportPhoneDisplay() {
  return process.env.NEXT_PUBLIC_SUPPORT_PHONE ?? '';
}

export function supportPhoneTel() {
  const raw = process.env.NEXT_PUBLIC_SUPPORT_PHONE ?? '';
  const digits = raw.replace(/\D/g, '');
  return digits || null;
}

export function whatsAppNumber() {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '';
  const digits = raw.replace(/\D/g, '');
  return digits || null;
}

type BuyTarget = {
  name: string;
  slug: string;
  priceInrPaise?: number | null;
};

export function whatsAppBuyUrl(product: BuyTarget) {
  const num = whatsAppNumber();
  if (!num) return null;
  const lines = [
    'Hello Karinama — I would like to buy this piece:',
    product.name,
  ];
  if (product.priceInrPaise && product.priceInrPaise > 0) {
    lines.push(`MRP: ${formatInrPlain(product.priceInrPaise)}`);
  }
  lines.push(`${getSiteUrl()}/objects/${product.slug}`);
  return `https://wa.me/${num}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function bulkOrderMailto(product?: BuyTarget) {
  const subject = product
    ? `Bulk order enquiry — ${product.name}`
    : 'Bulk / wholesale enquiry — Karinama';
  const body = product
    ? `Hello Karinama,\n\nI'm interested in a bulk order for:\n${product.name} (${product.slug})\n\nMOQ / timeline / delivery city:\n\n`
    : `Hello Karinama,\n\nI'm interested in bulk or wholesale ordering.\n\nCategories / MOQ / timeline:\n\n`;
  return `mailto:${supportEmail()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function formatInrPlain(paise: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(paise / 100);
}