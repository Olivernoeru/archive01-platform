const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';

export interface DbProduct {
  product_id: number;
  category_id: number | null;
  nama_produk: string;
  slug: string;
  target: string | null;
  deskripsi: string | null;
  kondisi: string | null;
  foto: string | null;
  ukuran: string | null;
  warna: string | null;
  harga: number;
  stok: number;
  status: 'aktif' | 'tidak_aktif';
  status_label: string;
  available: boolean;
  category: string | null;
  created_at: string;
  updated_at: string;
}

export interface DbCategory {
  category_id: number;
  nama_kategori: string;
  created_at: string;
  updated_at: string;
}

async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    cache: 'no-store',
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`Customer API ${path} returned ${res.status}`);
  const json = await res.json();
  if (!json || json.success !== true) throw new Error(`Customer API ${path} returned unsuccessful payload`);
  return json.data as T;
}

export async function fetchProducts(): Promise<DbProduct[]> {
  return fetchJson<DbProduct[]>('/api/products');
}

export async function fetchCategories(): Promise<DbCategory[]> {
  return fetchJson<DbCategory[]>('/api/categories');
}

export async function fetchProductBySlug(slug: string): Promise<DbProduct | null> {
  const products = await fetchProducts();
  return products.find((p) => p.slug === slug) ?? null;
}