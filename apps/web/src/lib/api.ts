import { getSiteUrl } from './siteUrl';

function apiBase() {
  if (typeof window !== 'undefined') return '';
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL.replace(/\/$/, '');
  }
  return getSiteUrl();
}

export type ProductStatus = 'IN_DEVELOPMENT' | 'AVAILABLE' | 'SOLD_OUT';

export type Chronicle = {
  id: string;
  code: string;
  slug: string;
  title: string;
  subtitle: string | null;
  cluster: string;
  materials: string;
  storyHook: string;
  heroImageUrl: string | null;
  sortOrder: number;
  _count?: { products: number };
  products?: Product[];
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  chronicleId: string;
  description: string;
  materials: string;
  dimensionsIn: string | null;
  dimensionsCm: string | null;
  artisanName: string | null;
  clusterLocation: string | null;
  priceUsdCents: number | null;
  status: ProductStatus;
  images: string[];
  sortOrder: number;
  chronicle?: Pick<Chronicle, 'code' | 'slug' | 'title'>;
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

export async function getChronicles() {
  const { data } = await fetchJson<{ data: Chronicle[] }>('/api/v1/chronicles');
  return data;
}

export async function getChronicle(slug: string) {
  const { data } = await fetchJson<{ data: Chronicle }>(`/api/v1/chronicles/${slug}`);
  return data;
}

export async function getProducts(params?: { chronicle?: string }) {
  const qs = params?.chronicle ? `?chronicle=${encodeURIComponent(params.chronicle)}` : '';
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

export async function adminCreateProduct(
  body: Record<string, unknown>,
  adminKey: string,
) {
  const base = apiBase() || getSiteUrl();
  const res = await fetch(`${base}/api/v1/admin/objects`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-admin-key': adminKey,
    },
    body: JSON.stringify(body),
    cache: 'no-store',
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { error?: { message?: string } })?.error?.message ?? 'Create failed');
  }
  return res.json();
}