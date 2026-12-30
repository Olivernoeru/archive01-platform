import { Product } from '../types';

export function formatRupiah(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return 'Rp ' + safeAmount.toLocaleString('id-ID');
}

export function getTotalStock(product: Product): number {
  return Math.max(0, product.stok);
}

export function getPriceRange(product: Product): { min: number; max: number; label: string } {
  const price = Number.isFinite(product.harga) ? Math.max(0, Math.round(product.harga)) : 0;
  return { min: price, max: price, label: formatRupiah(price) };
}

export function getSizeSummary(product: Product): string {
  if (!product.ukuran) return '—';
  return `Size ${product.ukuran}`;
}

export type DisplayStatus = 'TERSEDIA' | 'HABIS' | 'NONAKTIF';

export function getDisplayStatus(product: Product): DisplayStatus {
  if (product.status === 'Tidak Tersedia') return 'NONAKTIF';
  if (product.stok <= 0) return 'HABIS';
  return 'TERSEDIA';
}
