import { getSiteUrl } from './siteUrl';

function apiBase() {
  if (typeof window !== 'undefined') return '';
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL.replace(/\/$/, '');
  }
  return getSiteUrl();
}

export type ProductStatus = 'IN_DEVELOPMENT' | 'AVAILABLE' | 'SOLD_OUT';

export type Category = {
  id: string;
  slug: string;
  name: string;
  tagline: string | null;
  description: string;
  heroImageUrl: string | null;
  sortOrder: number;
  _count?: { products: number };
  products?: ProductSummary[];
};

export type Artist = {
  id: string;
  slug: string;
  name: string;
  honorific: string | null;
  title: string | null;
  bio: string;
  portraitUrl: string | null;
  cluster: string;
  craftLine: string;
  yearsActive: string | null;
  sortOrder: number;
  products?: ProductSummary[];
};

/** Grid/card rows — subset of Product fields from list queries. */
export type ProductSummary = {
  id: string;
  slug: string;
  name: string;
  categoryId?: string;
  artistId?: string;
  status: ProductStatus;
  priceInrPaise: number | null;
  images: string[];
  sortOrder?: number;
  category?: Pick<Category, 'slug' | 'name'>;
  artist?: Pick<Artist, 'slug' | 'name' | 'portraitUrl'>;
};

export type Product = ProductSummary & {
  categoryId: string;
  artistId: string;
  sortOrder: number;
  description: string;
  storyExcerpt: string | null;
  materials: string;
  artform: string;
  giTag: string | null;
  provenance: string;
  authenticityNotes: string;
  careInstructions: string | null;
  complianceNotes: string | null;
  dimensionsIn: string | null;
  dimensionsCm: string | null;
  weightGrams: number | null;
  clusterLocation: string | null;
  priceUsdCents: number | null;
  priceInrPaise: number | null;
  status: ProductStatus;
  leadTimeDays: number | null;
  leadTimeNote: string | null;
  specifications: Record<string, string>;
  images: string[];
  category?: Pick<Category, 'slug' | 'name'> | Category;
  artist?: (Pick<Artist, 'slug' | 'name'> & Partial<Pick<Artist, 'portraitUrl' | 'craftLine' | 'bio'>>) | Artist;
};

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const base = apiBase();
  const res = await fetch(`${base}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
    next: init?.cache === 'no-store' ? undefined : { revalidate: 60 },
  });
  if (!res.ok) {
    throw new Error(`API ${res.status}: ${path}`);
  }
  return res.json() as Promise<T>;
}

export async function getCategories() {
  const { data } = await fetchJson<{ data: Category[] }>('/api/v1/categories');
  return data;
}

export async function getCategory(slug: string) {
  const { data } = await fetchJson<{ data: Category }>(`/api/v1/categories/${slug}`);
  return data;
}

export async function getArtist(slug: string) {
  const { data } = await fetchJson<{ data: Artist }>(`/api/v1/artists/${slug}`);
  return data;
}

export async function getProducts(params?: { category?: string }) {
  const qs = params?.category ? `?category=${encodeURIComponent(params.category)}` : '';
  const { data } = await fetchJson<{ data: Product[] }>(`/api/v1/objects${qs}`);
  return data;
}

export async function getProduct(slug: string) {
  const { data } = await fetchJson<{ data: Product }>(`/api/v1/objects/${slug}`);
  return data;
}

export async function submitInquiry(body: {
  type: string;
  name: string;
  email: string;
  message: string;
}) {
  return fetchJson<{ data: { id: string; ok: boolean } }>('/api/v1/inquiries', {
    method: 'POST',
    body: JSON.stringify(body),
    cache: 'no-store',
  });
}

export async function adminCreateProduct(body: Record<string, unknown>) {
  const base = apiBase() || getSiteUrl();
  const res = await fetch(`${base}/api/v1/admin/objects`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify(body),
    cache: 'no-store',
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { error?: { message?: string } })?.error?.message ?? 'Create failed');
  }
  return res.json();
}