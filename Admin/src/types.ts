export type ProductTarget = 'Women' | 'Men' | 'Unisex';

export type ProductStatus = 'Tersedia' | 'Tidak Tersedia';

export type ActiveTab = 'produk' | 'kategori';

export interface Product {
  id: number;
  name: string;
  categoryId: number | null;
  target: ProductTarget;
  description: string;
  imageUrl: string;
  color: string;
  condition: string;
  status: ProductStatus;
  hasOrders: boolean;
  harga: number;
  stok: number;
  ukuran: string;
  warna: string;
}

export interface Category {
  id: number;
  name: string;
}

export interface ToastMessage {
  id: number;
  text: string;
  type: 'success' | 'delete' | 'info';
}
