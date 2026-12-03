import type { ProductStatus } from './api';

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