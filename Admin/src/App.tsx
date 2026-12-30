/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CategoriesView } from './components/CategoriesView';
import { DeleteProductModal } from './components/DeleteProductModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LoginView } from './components/LoginView';
import { ProductDrawer } from './components/ProductDrawer';
import { ProductsView } from './components/ProductsView';
import { Toast } from './components/Toast';
import { ActiveTab, Category, Product, ToastMessage } from './types';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

async function apiRequest(path: string, options: RequestInit = {}) {
  const token = typeof window !== 'undefined' ? window.localStorage.getItem('archive01_token') : null;
  const isFormData = options.body instanceof FormData;
  const headers: Record<string, string> = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(options.headers as Record<string, string>),
  };
  if (token) headers['Authorization'] = 'Bearer ' + token;
  const res = await fetch(API_BASE + path, { ...options, headers });
  return res;
}

async function apiJson<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await apiRequest(path, options);
  return res.json() as Promise<T>;
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('produk');

  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);

  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem('archive01_token');
    setIsAuthenticated(!!saved && saved !== 'true');
    if (saved === 'true') {
      window.localStorage.removeItem('archive01_token');
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    async function loadInitialData() {
      try {
        const [catRes, prodRes] = await Promise.all([
          apiJson<{ success: boolean; data: any[] }>('/api/categories'),
          apiJson<{ success: boolean; data: any[] }>('/api/products'),
        ]);
        if (mounted) {
          if (catRes.success) {
            setCategories(catRes.data.map((c: any) => ({ id: c.category_id, name: c.nama_kategori })));
          }
          if (prodRes.success) setProducts(prodRes.data.map((p: any) => mapDbProductToAdmin(p)));
        }
      } catch {
        // Silahkan gagal saat awal load; data akan kosong
      }
    }
    loadInitialData();
    return () => { mounted = false; };
  }, []);

  const showToast = useCallback((text: string, type: ToastMessage['type'] = 'success') => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), text, type });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3200);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  function mapDbProductToAdmin(p: any): Product {
    return {
      id: p.product_id,
      name: p.nama_produk,
      categoryId: p.category_id ?? null,
      target: p.target,
      description: p.deskripsi,
      imageUrl: p.foto,
      color: p.warna,
      condition: p.kondisi,
      status: p.status === 'aktif' ? 'Tersedia' : 'Tidak Tersedia',
      hasOrders: false,
      harga: Number(p.harga) || 0,
      stok: p.stok,
      ukuran: p.ukuran || '',
      warna: p.warna || '',
    };
  }

  const handleLoginSuccess = useCallback((token: string) => {
    window.localStorage.setItem('archive01_token', token);
    setIsAuthenticated(true);
    setActiveTab('produk');
    showToast('Berhasil masuk ke panel admin.');
  }, [showToast]);

  const handleLogout = () => {
    setIsDrawerOpen(false);
    setEditingProduct(null);
    setDeletingProduct(null);
    setIsAuthenticated(false);
    window.localStorage.removeItem('archive01_token');
  };

  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setIsDrawerOpen(true);
  };

  const handleOpenEditProduct = (product: Product) => {
    setEditingProduct(product);
    setIsDrawerOpen(true);
  };

  const handleSaveProduct = async (
    data: Omit<Product, 'id' | 'hasOrders'>,
    existingId?: number,
    photoFile?: File
  ) => {
    try {
      if (existingId !== undefined) {
        let res;
        if (photoFile) {
          const fd = new FormData();
          fd.append('nama_produk', data.name);
          fd.append('category_id', String(data.categoryId));
          fd.append('target', data.target);
          fd.append('deskripsi', data.description);
          fd.append('kondisi', data.condition);
          fd.append('foto', data.imageUrl);
          fd.append('ukuran', data.ukuran);
          fd.append('warna', data.warna);
          fd.append('harga', String(data.harga));
          fd.append('stok', String(data.stok));
          fd.append('status', String(data.status));
          fd.append('foto', photoFile);
          res = await apiRequest('/api/products/' + existingId, { method: 'PUT', body: fd });
        } else {
          res = await apiRequest('/api/products/' + existingId, {
            method: 'PUT',
            body: JSON.stringify({
              nama_produk: data.name,
              category_id: data.categoryId,
              target: data.target,
              deskripsi: data.description,
              kondisi: data.condition,
              foto: data.imageUrl,
              ukuran: data.ukuran,
              warna: data.warna,
              harga: data.harga,
              stok: data.stok,
              status: data.status,
            }),
          });
        }
        if (res.ok) {
          showToast(`Produk #${existingId} berhasil disimpan.`);
        } else {
          showToast('Gagal menyimpan produk.', 'info');
        }
      } else {
        let res;
        if (photoFile) {
          const fd = new FormData();
          fd.append('nama_produk', data.name);
          fd.append('category_id', String(data.categoryId));
          fd.append('target', data.target);
          fd.append('deskripsi', data.description);
          fd.append('kondisi', data.condition);
          fd.append('foto', data.imageUrl);
          fd.append('ukuran', data.ukuran);
          fd.append('warna', data.warna);
          fd.append('harga', String(data.harga));
          fd.append('stok', String(data.stok));
          fd.append('status', String(data.status));
          fd.append('foto', photoFile);
          res = await apiRequest('/api/products', { method: 'POST', body: fd });
        } else {
          res = await apiRequest('/api/products', {
            method: 'POST',
            body: JSON.stringify({
              nama_produk: data.name,
              category_id: data.categoryId,
              target: data.target,
              deskripsi: data.description,
              kondisi: data.condition,
              foto: data.imageUrl,
              ukuran: data.ukuran,
              warna: data.warna,
              harga: data.harga,
              stok: data.stok,
              status: data.status,
            }),
          });
        }
        if (res.ok) {
          const result = await res.json();
          const newProduct = mapDbProductToAdmin(result.data);
          setProducts((prev) => [newProduct, ...prev]);
          showToast(`Produk #${newProduct.id} berhasil ditambahkan.`);
        } else {
          showToast('Gagal menambahkan produk.', 'info');
        }
      }

      const prodRes = await apiJson<{ success: boolean; data: Product[] }>('/api/products');
      if (prodRes.success) {
        setProducts(prodRes.data.map((p: any) => mapDbProductToAdmin(p)));
      }

      setIsDrawerOpen(false);
      setEditingProduct(null);
    } catch {
      showToast('Gagal menyimpan produk.', 'info');
      setIsDrawerOpen(false);
      setEditingProduct(null);
    }
  };

  const handleConfirmDeleteProduct = async (productId: number) => {
    try {
      await apiRequest('/api/products/' + productId, { method: 'DELETE' });
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      setDeletingProduct(null);
      showToast(`Produk #${productId} berhasil dihapus.`, 'delete');
    } catch {
      showToast('Gagal menghapus produk.', 'info');
      setDeletingProduct(null);
    }
  };

  const handleSetProductUnavailable = async (productId: number) => {
    try {
      await apiRequest('/api/products/' + productId, {
        method: 'PUT',
        body: JSON.stringify({ status: 'Tidak Tersedia' }),
      });
      setProducts((prev) =>
        prev.map((p) => (p.id === productId ? { ...p, status: 'Tidak Tersedia' } : p))
      );
      setDeletingProduct(null);
      showToast('Status diubah ke Tidak Tersedia.');
    } catch {
      showToast('Gagal mengubah status.', 'info');
      setDeletingProduct(null);
    }
  };

  const handleAddCategory = async (name: string) => {
    try {
      const res = await apiRequest('/api/categories', {
        method: 'POST',
        body: JSON.stringify({ nama_kategori: name }),
      });
      if (res.ok) {
        const result = await res.json();
        setCategories((prev) => [...prev, { id: result.data.category_id, name: result.data.nama_kategori }]);
        showToast(`Kategori "${name}" ditambahkan.`);
      } else {
        showToast('Gagal menambahkan kategori.', 'info');
      }
    } catch {
      showToast('Gagal menambahkan kategori.', 'info');
    }
  };

  const handleUpdateCategory = async (id: number, name: string) => {
    try {
      const res = await apiRequest('/api/categories/' + id, {
        method: 'PUT',
        body: JSON.stringify({ nama_kategori: name }),
      });
      if (res.ok) {
        setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, name } : c)));
        showToast(`Kategori diperbarui menjadi "${name}".`);
      } else {
        showToast('Gagal memperbarui kategori.', 'info');
      }
    } catch {
      showToast('Gagal memperbarui kategori.', 'info');
    }
  };

  const handleDeleteCategory = async (id: number) => {
    try {
      const res = await apiRequest('/api/categories/' + id, { method: 'DELETE' });
      if (res.ok) {
        const targetCat = categories.find((c) => c.id === id);
        setCategories((prev) => prev.filter((c) => c.id !== id));
        setProducts((prev) =>
          prev.map((p) => (p.categoryId === id ? { ...p, categoryId: null } : p))
        );
        showToast(
          targetCat ? `Kategori "${targetCat.name}" dihapus.` : 'Kategori berhasil dihapus.',
          'delete'
        );
      } else {
        showToast('Gagal menghapus kategori.', 'info');
      }
    } catch {
      showToast('Gagal menghapus kategori.', 'info');
    }
  };

  if (!isAuthenticated) {
    return (
      <>
        <LoginView onLoginSuccess={handleLoginSuccess} />
        <Toast toast={toast} onDismiss={dismissToast} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian-canvas text-platinum flex flex-col justify-between overflow-x-hidden">
      <Header activeTab={activeTab} onTabChange={setActiveTab} onLogout={handleLogout} />

      <main className="w-full flex-1 flex flex-col">
        {activeTab === 'produk' ? (
          <ProductsView
            products={products}
            categories={categories}
            onAddProduct={handleOpenAddProduct}
            onEditProduct={handleOpenEditProduct}
            onDeleteProduct={setDeletingProduct}
          />
        ) : (
          <CategoriesView
            categories={categories}
            products={products}
            onAddCategory={handleAddCategory}
            onUpdateCategory={handleUpdateCategory}
            onDeleteCategory={handleDeleteCategory}
          />
        )}
      </main>

      <Footer />

      <ProductDrawer
        isOpen={isDrawerOpen}
        editingProduct={editingProduct}
        categories={categories}
        onClose={() => {
          setIsDrawerOpen(false);
          setEditingProduct(null);
        }}
        onSave={handleSaveProduct}
      />

      <DeleteProductModal
        product={deletingProduct}
        onCancel={() => setDeletingProduct(null)}
        onConfirmDelete={handleConfirmDeleteProduct}
        onSetUnavailable={handleSetProductUnavailable}
      />

      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
