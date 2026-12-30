import React, { useMemo, useRef, useState } from 'react';
import { Package, Pencil, Plus, Search, SearchX, Trash2, X } from 'lucide-react';
import { Category, Product } from '../types';
import {
  getDisplayStatus,
  getPriceRange,
  getSizeSummary,
  getTotalStock,
} from '../utils/format';
import { ProductImage } from './ProductImage';

interface ProductsViewProps {
  products: Product[];
  categories: Category[];
  onAddProduct: () => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (product: Product) => void;
}

export const ProductsView: React.FC<ProductsViewProps> = ({
  products,
  categories,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const categoryMap = useMemo(() => {
    const map = new Map<number, string>();
    categories.forEach((cat) => map.set(cat.id, cat.name));
    return map;
  }, [categories]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => {
      const catName = p.categoryId !== null ? (categoryMap.get(p.categoryId) ?? '') : '';
      return (
        p.name.toLowerCase().includes(q) ||
        catName.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.target.toLowerCase().includes(q)
      );
    });
  }, [products, searchQuery, categoryMap]);

  const clearSearch = () => {
    setSearchQuery('');
    searchInputRef.current?.focus();
  };

  return (
    <div className="w-full flex-1 max-w-[1440px] mx-auto px-5 md:px-12 py-8 md:py-10">
      {/* Page Header */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 md:pb-8">
        <div>
          <p className="font-space uppercase tracking-[0.2em] text-xs text-muted mb-1.5">
            KATALOG
          </p>
          <h1 className="font-syne text-[32px] sm:text-[36px] leading-[40px] font-bold text-platinum tracking-tighthead">
            Produk
          </h1>
        </div>
        <button
          type="button"
          onClick={onAddProduct}
          className="w-full sm:w-auto px-5 py-3 bg-platinum text-obsidian hover:bg-white transition-colors font-space text-xs uppercase tracking-widesttag font-semibold inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" strokeWidth={2} />
          <span>TAMBAH PRODUK</span>
        </button>
      </section>

      {/* Search Bar */}
      {products.length > 0 && (
        <div className="w-full mb-4">
          <div className="relative flex items-center w-full sm:w-80 bg-obsidian-surface border border-hairline focus-within:border-platinum transition-colors">
            <Search className="w-4 h-4 text-muted ml-3.5 shrink-0 pointer-events-none" strokeWidth={1.6} />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama produk..."
              aria-label="Cari nama produk"
              className="w-full bg-transparent px-3 py-2.5 text-sm font-inter text-platinum placeholder:text-muted/60 outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Hapus pencarian"
                className="pr-3 text-muted hover:text-platinum transition-colors cursor-pointer flex items-center"
              >
                <X className="w-4 h-4" strokeWidth={1.6} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Empty Catalog State */}
      {products.length === 0 ? (
        <div className="w-full border border-hairline bg-obsidian-surface py-20 px-6 flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 border border-hairline flex items-center justify-center mb-6 text-muted">
            <Package className="w-5 h-5" strokeWidth={1.5} />
          </div>
          <h2 className="font-syne text-xl text-platinum tracking-tighthead font-bold mb-2 uppercase">
            Belum ada produk
          </h2>
          <p className="font-inter text-sm text-muted max-w-sm mb-8">
            Tambahkan produk pertama untuk mulai berjualan dan mengelola arsip inventaris.
          </p>
          <button
            type="button"
            onClick={onAddProduct}
            className="px-6 py-3 bg-platinum text-obsidian hover:bg-white transition-colors font-space text-xs font-semibold uppercase tracking-widesttag cursor-pointer"
          >
            TAMBAH PRODUK
          </button>
        </div>
      ) : filteredProducts.length === 0 ? (
        /* Empty Search Result State */
        <div className="w-full flex flex-col">
          <div className="w-full border border-hairline bg-obsidian-surface py-16 px-6 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 border border-hairline flex items-center justify-center mb-5 text-muted">
              <SearchX className="w-5 h-5" strokeWidth={1.5} />
            </div>
            <h3 className="font-syne text-lg text-platinum tracking-tighthead font-bold mb-2 uppercase">
              Tidak ada produk yang cocok
            </h3>
            <p className="font-inter text-sm text-muted max-w-sm mb-6">
              Tidak ada produk yang cocok dengan pencarian &ldquo;{searchQuery.trim()}&rdquo;.
            </p>
            <button
              type="button"
              onClick={clearSearch}
              className="px-5 py-2.5 bg-transparent border border-hairline-strong text-platinum hover:border-platinum transition-colors font-space text-xs uppercase tracking-widesttag cursor-pointer"
            >
              HAPUS PENCARIAN
            </button>
          </div>
          <div className="w-full flex items-center justify-between pt-4 pb-2">
            <span className="font-space text-xs text-muted uppercase tracking-widesttag tabular-nums">
              MENAMPILKAN 0 PRODUK
            </span>
          </div>
        </div>
      ) : (
        /* Data Table View */
        <div className="w-full flex flex-col">
          <div className="w-full border border-hairline overflow-x-auto bg-obsidian">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="bg-obsidian-surface border-b border-hairline">
                  <th
                    scope="col"
                    className="py-3 px-4 w-[36%] font-space text-[11px] font-medium text-muted uppercase tracking-widesttag"
                  >
                    FOTO &amp; PRODUK
                  </th>
                  <th
                    scope="col"
                    className="py-3 px-4 w-[14%] font-space text-[11px] font-medium text-muted uppercase tracking-widesttag"
                  >
                    KATEGORI
                  </th>
                  <th
                    scope="col"
                    className="py-3 px-4 w-[16%] font-space text-[11px] font-medium text-muted uppercase tracking-widesttag"
                  >
                    HARGA
                  </th>
                  <th
                    scope="col"
                    className="py-3 px-4 w-[10%] font-space text-[11px] font-medium text-muted uppercase tracking-widesttag"
                  >
                    STOK
                  </th>
                  <th
                    scope="col"
                    className="py-3 px-4 w-[14%] font-space text-[11px] font-medium text-muted uppercase tracking-widesttag"
                  >
                    STATUS
                  </th>
                  <th
                    scope="col"
                    className="py-3 px-4 w-[10%] text-right font-space text-[11px] font-medium text-muted uppercase tracking-widesttag"
                  >
                    AKSI
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {filteredProducts.map((product) => {
                  const categoryName =
                    product.categoryId !== null ? categoryMap.get(product.categoryId) : undefined;
                  const totalStock = getTotalStock(product);
                  const priceRange = getPriceRange(product);
                  const displayStatus = getDisplayStatus(product);
                  const sizeSummary = getSizeSummary(product);

                  return (
                    <tr
                      key={product.id}
                      className={`hover:bg-obsidian-surface transition-colors group ${
                        displayStatus === 'NONAKTIF' ? 'opacity-75' : ''
                      }`}
                    >
                      {/* FOTO & PRODUK */}
                      <td className="py-4 px-4 align-top">
                        <div className="flex items-start gap-3.5">
                          <div className="w-14 h-14 bg-obsidian-raised shrink-0 border border-hairline overflow-hidden">
                            <ProductImage src={product.imageUrl} alt={product.name} />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <div className="flex items-center gap-2 mb-1 font-space text-[10px] text-muted tracking-widesttag uppercase">
                              <span className="tabular-nums">#{product.id}</span>
                              <span aria-hidden="true">·</span>
                              <span>{product.target}</span>
                            </div>
                            <span className="font-inter text-sm text-platinum font-medium leading-snug line-clamp-2">
                              {product.name}
                            </span>
                            <span className="font-space text-[11px] text-muted mt-1">
                              {sizeSummary} · {product.color} · {product.condition}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* KATEGORI */}
                      <td className="py-4 px-4 align-top">
                        {categoryName ? (
                          <span className="font-space text-xs text-platinum tracking-wide">
                            {categoryName}
                          </span>
                        ) : (
                          <span className="font-space text-xs text-muted/60">—</span>
                        )}
                      </td>

                      {/* HARGA */}
                      <td className="py-4 px-4 align-top">
                        <span className="font-space text-xs text-platinum tabular-nums whitespace-nowrap">
                          {priceRange.label}
                        </span>
                      </td>

                      {/* STOK */}
                      <td className="py-4 px-4 align-top">
                        <span
                          className={`font-space text-xs font-bold tabular-nums ${
                            totalStock === 0 ? 'text-errortone' : 'text-platinum'
                          }`}
                        >
                          {totalStock}
                        </span>
                      </td>

                      {/* STATUS */}
                      <td className="py-4 px-4 align-top">
                        {displayStatus === 'TERSEDIA' && (
                          <span className="h-[22px] px-2.5 border border-platinum text-platinum font-space text-[10px] tracking-widesttag inline-flex items-center uppercase whitespace-nowrap">
                            TERSEDIA
                          </span>
                        )}
                        {displayStatus === 'HABIS' && (
                          <span className="h-[22px] px-2.5 bg-platinum text-obsidian font-space text-[10px] font-bold tracking-widesttag inline-flex items-center uppercase whitespace-nowrap">
                            HABIS
                          </span>
                        )}
                        {displayStatus === 'NONAKTIF' && (
                          <span className="h-[22px] px-2.5 border border-dashed border-muted text-muted font-space text-[10px] tracking-widesttag inline-flex items-center uppercase whitespace-nowrap">
                            NONAKTIF
                          </span>
                        )}
                      </td>

                      {/* AKSI */}
                      <td className="py-4 px-4 align-top text-right">
                        <div className="flex items-center justify-end gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                          <button
                            type="button"
                            onClick={() => onEditProduct(product)}
                            aria-label={`Ubah ${product.name}`}
                            title="Ubah Produk"
                            className="p-2 text-muted hover:text-platinum hover:bg-obsidian-raised transition-colors cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" strokeWidth={1.6} />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteProduct(product)}
                            aria-label={`Hapus ${product.name}`}
                            title="Hapus Produk"
                            className="p-2 text-muted hover:text-errortone hover:bg-obsidian-raised transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" strokeWidth={1.6} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Table Footer Metadata */}
          <div className="w-full flex items-center justify-between pt-4 pb-2">
            <span className="font-space text-xs text-muted uppercase tracking-widesttag tabular-nums">
              MENAMPILKAN {filteredProducts.length} PRODUK
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
