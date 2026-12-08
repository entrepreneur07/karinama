import type { ProductStatus } from './api';

export function formatInr(paise: number | null | undefined) {
  if (paise == null || paise <= 0) return null;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(paise / 100);
}

/** Storefront list/card price — INR for India D2C; no USD on customer-facing UI. */
export function displayProductPrice(paise: number | null | undefined) {
  return formatInr(paise);
}

export function formatUsd(cents: number | null | undefined) {
  if (cents == null || cents <= 0) return null;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(cents / 100);
}

export function statusLabel(status: ProductStatus) {
  switch (status) {
    case 'AVAILABLE':
      return 'Available';
    case 'SOLD_OUT':
      return 'Sold out';
    default:
      return 'In development';
  }
}

export function formatWeight(grams: number | null | undefined) {
  if (grams == null) return null;
  if (grams >= 1000) return `${(grams / 1000).toFixed(2)} kg`;
  return `${grams} g`;
}

export function formatLeadTime(days: number | null | undefined, note: string | null | undefined) {
  if (note) return note;
  if (days == null) return null;
  if (days < 7) return `${days} days`;
  const weeks = Math.round(days / 7);
  return `≈ ${weeks} week${weeks === 1 ? '' : 's'}`;
}