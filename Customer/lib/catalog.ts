
import {
  fetchCategories,
  fetchProductBySlug,
  fetchProducts,
  type DbCategory,
  type DbProduct,
} from './api';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';

/**
 * Dynamic category identifier:
 * - 'all' represents the full catalog tab.
 * - Numeric string (e.g. '1', '2') corresponds to category.category_id in the database.
 */
export type CategorySlug = string;

export interface ProductImage {
  src: string;
  alt: string;
  label: string;
}

export interface ProductMeasurement {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  title: string;
  kicker: string;
  category: CategorySlug;
  categoryId: number | null;
  categoryName: string;
  price: number;
  priceFormatted: string;
  sizeLabel: string;
  sizeFull: string;
  stock: number;
  available: boolean;
  condition: string;
  color: string;
  description: string;
  provenanceNote: string;
  careNote: string;
  measurements: ProductMeasurement[];
  image: string;
  imageAlt: string;
  gallery?: ProductImage[];
  newArrivalImage?: string;
  featuredCollection?: 'just-dropped' | 'vault' | 'category';
  isNewArrival?: boolean;
  dropLabel?: string;
  eraLabel?: string;
  badgeText?: string;
}

export interface CategoryMeta {
  id: number | null;
  slug: CategorySlug;
  label: string;
  heading: string;
  description: string;
  searchPlaceholder: string;
}

export interface CatalogSnapshot {
  products: Product[];
  categories: CategoryMeta[];
  productsError: boolean;
  categoriesError: boolean;
}

export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';

export const HERO_MEDIA = {
  portrait: {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHV67absXst55Oo79TSnZjoqKv6OvXVokOTcIQA5irViKj7vzmqNHAtZoHcx-vAL6bmdKdXRr_z__d_Sb_Fx_t3gYqXJl9qjb0BHOya5qTF-Xy49WzSP_mX7W-tfwcnI6VC7Azp_otjZYs6KvbWNhOB9SD4b20Vi5kzBG0y1DZBrqCYgVOQeyiZRQbyOtJCfcSwXBRjYkAuTGHSbD_9Osv6MuPBuMZAPsSyssgzG_fcQvib0a8yVgKXiE3w1DOICtAyVyezoxIFpkKKT0',
    alt: 'Editorial fashion portrait of a model wearing a rare 1990s archival distressed oversized washed stone t-shirt and vintage tailored trousers',
  },
  macroTexture: {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiYXcs45anKM2q5aTLtX6lcBq12ZRplBDo2B9TXNaR2qVPOCH2U4L-RfgXS9aXaYpLG0vFQyILFvgIBFoFMnFbtDypAGNI0lTlTFnoKBcGgDVDaicxJuKQRtOnQyB06cPU9UUs0-PoWN6BES7TbnRUvV4rq7hURwyhiBjCgbsbzS-UL4zeupI4Cv5vsIMoQ2xp13Hin6wrMHc_Abtx6ZwtgNBp2nZ3WZCkCS-b8YHxQqhs8nSJ-vV1wEVRe-GbC8nWUQnf-LbyLB_2BB4',
    alt: 'Close-up macro shot of vintage heavy cotton garment weave texture with subtle distress and contrast double needle chain-stitching',
  },
};

export const ALL_CATEGORY_META: CategoryMeta = {
  id: null,
  slug: 'all',
  label: 'ALL',
  heading: 'ALL ARCHIVES',
  description:
    'Complete catalog of verified vintage garments, archival silhouettes, and one-of-one preloved pieces. Every garment is individually inspected and available in a single unit.',
  searchPlaceholder: 'Search all garments...',
};

export function mapDbCategoryToMeta(c: DbCategory): CategoryMeta {
  const cleanName = c.nama_kategori.trim();
  const upperName = cleanName.toUpperCase();
  return {
    id: c.category_id,
    slug: String(c.category_id),
    label: upperName,
    heading: upperName,
    description: `Curated ${cleanName.toLowerCase()} selection from the ARCHIVE / 01 inventory. Individually inspected preloved garments, released one per edition.`,
    searchPlaceholder: `Search ${cleanName}...`,
  };
}

export function formatRupiah(value: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(value);
}

function mapDbProductToCustomer(p: DbProduct): Product {
  const available = p.status === 'aktif' && Number(p.stok) > 0;
  const categoryId = p.category_id ?? null;
  const categoryName = p.category?.trim() || 'Unclassified';
  const categorySlug: CategorySlug =
    categoryId !== null ? String(categoryId) : 'all';

  const imageUrl = p.foto
    ? p.foto.startsWith('http')
      ? p.foto
      : `${API_BASE}${p.foto.startsWith('/') ? '' : '/'}${p.foto}`
    : '';

  return {
    id: String(p.product_id),
    slug: p.slug,
    sku: `ARC-${String(p.product_id).padStart(3, '0')}`,
    title: p.nama_produk,
    kicker: `${(p.target ?? 'UNISEX').toUpperCase()} // ${categoryName.toUpperCase()}`,
    category: categorySlug,
    categoryId,
    categoryName,
    price: Number(p.harga) || 0,
    priceFormatted: formatRupiah(Number(p.harga) || 0),
    sizeLabel: p.ukuran ?? '—',
    sizeFull: p.ukuran ?? '—',
    stock: Number(p.stok) || 0,
    available,
    condition: p.kondisi ?? 'Pre-loved',
    color: p.warna ?? '-',
    description: p.deskripsi ?? '-',
    provenanceNote: 'Preloved & one-of-a-kind. Cataloged from ARCHIVE / 01 inventory.',
    careNote: 'Cold gentle wash inside out. Handle with care.',
    measurements: [],
    image: imageUrl,
    imageAlt: p.nama_produk,
    gallery: imageUrl
      ? [{ src: imageUrl, alt: p.nama_produk, label: 'VIEW 01' }]
      : undefined,
    isNewArrival: false,
    badgeText: available
      ? Number(p.stok) === 1
        ? 'LAST PIECE'
        : 'ONE PIECE'
      : undefined,
  };
}

export async function getCatalogProductsSnapshot(): Promise<{
  products: Product[];
  error: boolean;
}> {
  try {
    const rows = await fetchProducts();
    return { products: rows.map(mapDbProductToCustomer), error: false };
  } catch {
    return { products: [], error: true };
  }
}

export async function getCatalogCategoriesSnapshot(): Promise<{
  categories: CategoryMeta[];
  error: boolean;
}> {
  try {
    const rows = await fetchCategories();
    return {
      categories: [ALL_CATEGORY_META, ...rows.map(mapDbCategoryToMeta)],
      error: false,
    };
  } catch {
    return { categories: [ALL_CATEGORY_META], error: true };
  }
}

export async function getCatalogSnapshot(): Promise<CatalogSnapshot> {
  const [productsRes, categoriesRes] = await Promise.all([
    getCatalogProductsSnapshot(),
    getCatalogCategoriesSnapshot(),
  ]);

  return {
    products: productsRes.products,
    categories: categoriesRes.categories,
    productsError: productsRes.error,
    categoriesError: categoriesRes.error,
  };
}

export async function getCatalogProducts(): Promise<Product[]> {
  const { products } = await getCatalogProductsSnapshot();
  return products;
}

export async function getCatalogCategories(): Promise<CategoryMeta[]> {
  const { categories } = await getCatalogCategoriesSnapshot();
  return categories;
}

export async function getProductBySlug(
  slug: string
): Promise<Product | undefined> {
  const p = await fetchProductBySlug(slug);
  if (!p) return undefined;
  return mapDbProductToCustomer(p);
}

export async function getJustDropped(): Promise<Product[]> {
  const all = await getCatalogProducts();
  return all.filter((p) => p.available).slice(0, 8);
}

export async function getVaultSelection(): Promise<Product[]> {
  const all = await getCatalogProducts();
  return all.filter((p) => p.available).slice(0, 8);
}

export async function getRelatedProducts(
  currentSlug: string
): Promise<Product[]> {
  const all = await getCatalogProducts();
  return all
    .filter((p) => p.slug !== currentSlug && p.available)
    .slice(0, 3);
}

export async function getCategoryShowcase(
  category: CategorySlug
): Promise<Product[]> {
  const all = await getCatalogProducts();
  if (category === 'all') return all.filter((p) => p.available);
  return all.filter(
    (p) => p.available && p.categoryId !== null && String(p.categoryId) === category
  );
}

export function getCategoryMeta(
  slug: string | null,
  categories: CategoryMeta[] = [ALL_CATEGORY_META]
): CategoryMeta {
  if (!slug || slug === 'all') return ALL_CATEGORY_META;
  const found = categories.find((c) => c.slug === slug);
  return found ?? ALL_CATEGORY_META;
}

export function buildWhatsAppUrl(product: Product): string {
  const message = `Hello ARCHIVE/01, I am interested in the following product:\nProduct: ${product.title}\nSKU: ${product.sku}\nPrice: ${product.priceFormatted}\nIs this item still available? I would like to know more about the purchase and shipping details.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
