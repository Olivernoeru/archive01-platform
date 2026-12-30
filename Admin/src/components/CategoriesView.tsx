import React, { useEffect, useMemo, useState } from 'react';
import { AlertCircle, Pencil, Plus, Trash2, X } from 'lucide-react';
import { Category, Product } from '../types';

interface CategoriesViewProps {
  categories: Category[];
  products: Product[];
  onAddCategory: (name: string) => void;
  onUpdateCategory: (id: number, name: string) => void;
  onDeleteCategory: (id: number) => void;
}

export const CategoriesView: React.FC<CategoriesViewProps> = ({
  categories,
  products,
  onAddCategory,
  onUpdateCategory,
  onDeleteCategory,
}) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [categoryName, setCategoryName] = useState('');
  const [formError, setFormError] = useState('');

  const [deletingCategory, setDeletingCategory] = useState<Category | null>(null);

  const productCountMap = useMemo(() => {
    const counts = new Map<number, number>();
    products.forEach((p) => {
      if (p.categoryId !== null) {
        counts.set(p.categoryId, (counts.get(p.categoryId) ?? 0) + 1);
      }
    });
    return counts;
  }, [products]);

  useEffect(() => {
    if (!isFormOpen && !deletingCategory) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFormOpen(false);
        setDeletingCategory(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isFormOpen, deletingCategory]);

  const openAddModal = () => {
    setEditingCategory(null);
    setCategoryName('');
    setFormError('');
    setIsFormOpen(true);
  };

  const openEditModal = (cat: Category) => {
    setEditingCategory(cat);
    setCategoryName(cat.name);
    setFormError('');
    setIsFormOpen(true);
  };

  const closeFormModal = () => {
    setIsFormOpen(false);
    setEditingCategory(null);
    setCategoryName('');
    setFormError('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = categoryName.trim();
    if (!trimmed) {
      setFormError('Nama kategori wajib diisi');
      return;
    }

    const isDuplicate = categories.some(
      (c) =>
        c.name.trim().toLowerCase() === trimmed.toLowerCase() &&
        c.id !== editingCategory?.id
    );
    if (isDuplicate) {
      setFormError('Nama kategori sudah ada');
      return;
    }

    if (editingCategory) {
      onUpdateCategory(editingCategory.id, trimmed);
    } else {
      onAddCategory(trimmed);
    }
    closeFormModal();
  };

  const deletingCount = deletingCategory
    ? (productCountMap.get(deletingCategory.id) ?? 0)
    : 0;

  return (
    <div className="w-full flex-1 max-w-[1440px] mx-auto px-5 md:px-12 py-8 md:py-10">
      {/* Page Title Block */}
      <section className="flex justify-between flex-col sm:flex-row sm:items-end gap-4 pb-6 md:pb-8">
        <div>
          <p className="font-space uppercase tracking-[0.2em] text-xs text-muted mb-1.5">
            KATALOG
          </p>
          <h1 className="font-syne text-[32px] sm:text-[36px] leading-[40px] font-bold text-platinum tracking-tighthead">
            Kategori
          </h1>
        </div>
        <div>
          <button
            type="button"
            onClick={openAddModal}
            className="w-full sm:w-auto bg-platinum text-obsidian px-5 py-3 font-space font-semibold text-xs tracking-widesttag uppercase hover:bg-white transition-colors cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" strokeWidth={2} />
            <span>TAMBAH KATEGORI</span>
          </button>
        </div>
      </section>

      {/* Category Table / List */}
      <section className="w-full mt-2 overflow-x-auto">
        <div className="font-space uppercase tracking-widesttag text-xs text-muted mb-3 tabular-nums">
          {categories.length} KATEGORI
        </div>

        <div className="min-w-[420px]">
          {/* Table Header Row */}
          <div className="grid grid-cols-12 items-center border-b border-hairline pb-3 text-[11px] font-space uppercase tracking-widesttag text-muted">
            <div className="col-span-7 sm:col-span-8 text-left">NAMA KATEGORI</div>
            <div className="col-span-3 sm:col-span-2 text-right pr-6 sm:pr-12">PRODUK</div>
            <div className="col-span-2 text-right">AKSI</div>
          </div>

          {categories.length === 0 ? (
            <div className="py-16 text-center border-b border-hairline">
              <p className="font-inter text-sm text-muted mb-4">Belum ada kategori.</p>
              <button
                type="button"
                onClick={openAddModal}
                className="px-5 py-2.5 border border-hairline-strong text-platinum hover:border-platinum transition-colors font-space text-xs uppercase tracking-widesttag cursor-pointer"
              >
                + TAMBAH KATEGORI
              </button>
            </div>
          ) : (
            <div className="divide-y divide-hairline border-b border-hairline">
              {categories.map((cat) => {
                const count = productCountMap.get(cat.id) ?? 0;
                return (
                  <article
                    key={cat.id}
                    className="grid grid-cols-12 items-center py-4 group hover:bg-obsidian-surface/60 transition-colors"
                  >
                    <div className="col-span-7 sm:col-span-8 text-left font-inter text-base text-platinum font-normal truncate pr-4">
                      {cat.name}
                    </div>
                    <div
                      className={`col-span-3 sm:col-span-2 text-right pr-6 sm:pr-12 font-inter text-sm whitespace-nowrap tabular-nums ${
                        count === 0 ? 'text-platinum/30' : 'text-platinum/80'
                      }`}
                    >
                      {count} produk
                    </div>
                    <div className="col-span-2 text-right flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(cat)}
                        aria-label={`Ubah ${cat.name}`}
                        title={`Ubah ${cat.name}`}
                        className="text-platinum/60 hover:text-platinum transition-colors p-2 cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" strokeWidth={1.6} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingCategory(cat)}
                        aria-label={`Hapus ${cat.name}`}
                        title={`Hapus ${cat.name}`}
                        className="text-platinum/60 hover:text-errortone transition-colors p-2 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.6} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Add / Edit Category Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/70 animate-fade-in"
            onClick={closeFormModal}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="categoryModalTitle"
            className="relative z-10 w-full max-w-[420px] bg-obsidian-raised border border-hairline p-6 sm:p-8 flex flex-col animate-fade-in"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="font-space text-[10px] uppercase tracking-widesttag text-muted mb-1">
                  KATALOG
                </p>
                <h2
                  id="categoryModalTitle"
                  className="font-syne text-xl text-platinum font-bold tracking-tighthead uppercase"
                >
                  {editingCategory ? 'Ubah Kategori' : 'Tambah Kategori'}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeFormModal}
                aria-label="Tutup dialog"
                className="p-1.5 text-muted hover:text-platinum transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} noValidate className="flex flex-col gap-6">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="categoryNameInput"
                  className="font-space text-[10px] font-semibold uppercase tracking-widesttag text-muted"
                >
                  NAMA KATEGORI *
                </label>
                <input
                  id="categoryNameInput"
                  type="text"
                  autoFocus
                  maxLength={60}
                  value={categoryName}
                  onChange={(e) => {
                    setCategoryName(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="Contoh: Outerwear, Accessories..."
                  className={`input-underline w-full py-2.5 px-0 font-inter text-sm text-platinum placeholder:text-muted/50 min-h-[44px] ${
                    formError ? 'input-error' : ''
                  }`}
                />
                {formError && (
                  <p className="mt-1 font-inter text-xs text-errortone flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
                    <span>{formError}</span>
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeFormModal}
                  className="px-5 py-2.5 border border-hairline text-muted hover:text-platinum hover:border-inputline transition-colors font-space text-xs uppercase tracking-widesttag cursor-pointer"
                >
                  BATAL
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-platinum text-obsidian hover:bg-white transition-colors font-space text-xs font-semibold uppercase tracking-widesttag cursor-pointer"
                >
                  SIMPAN
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Category Confirmation Modal */}
      {deletingCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/70 animate-fade-in"
            onClick={() => setDeletingCategory(null)}
            aria-hidden="true"
          />
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="deleteCategoryTitle"
            className="relative z-10 w-full max-w-[440px] bg-obsidian-raised border border-hairline p-6 sm:p-8 flex flex-col animate-fade-in"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 border border-errortone/40 text-errortone flex items-center justify-center shrink-0">
                <Trash2 className="w-4 h-4" strokeWidth={1.6} />
              </div>
              <h3
                id="deleteCategoryTitle"
                className="font-syne text-lg text-platinum uppercase font-bold tracking-tighthead"
              >
                Hapus kategori?
              </h3>
            </div>
            <p className="font-inter text-sm text-platinum/90 leading-relaxed mb-3">
              Kategori <span className="font-semibold text-platinum">{deletingCategory.name}</span>{' '}
              akan dihapus dari daftar katalog.
            </p>
            {deletingCount > 0 && (
              <div className="p-3 bg-obsidian border border-hairline mb-6">
                <p className="font-space text-[11px] text-muted leading-relaxed">
                  Terdapat <span className="text-platinum font-semibold">{deletingCount} produk</span>{' '}
                  pada kategori ini. Setelah dihapus, produk tersebut akan tampil sebagai{' '}
                  <span className="text-platinum">Tanpa Kategori (—)</span>.
                </p>
              </div>
            )}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeletingCategory(null)}
                className="px-5 py-2.5 border border-hairline text-muted hover:text-platinum hover:border-inputline transition-colors font-space text-xs uppercase tracking-widesttag cursor-pointer"
              >
                BATAL
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteCategory(deletingCategory.id);
                  setDeletingCategory(null);
                }}
                className="px-5 py-2.5 bg-transparent border border-errortone text-errortone hover:bg-errortone hover:text-obsidian transition-colors font-space text-xs font-semibold uppercase tracking-widesttag cursor-pointer"
              >
                HAPUS
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
