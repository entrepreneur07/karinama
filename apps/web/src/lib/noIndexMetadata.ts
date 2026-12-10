import type { Metadata } from 'next';

/** Account, checkout, and admin routes — keep out of the index. */
export function noIndexMetadata(title: string, description?: string): Metadata {
  return {
    title,
    ...(description ? { description } : {}),
    robots: { index: false, follow: false },
  };
}