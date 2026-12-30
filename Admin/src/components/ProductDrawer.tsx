import React, { useEffect, useState } from 'react';
import { AlertCircle, ChevronDown, Loader2, Package, X } from 'lucide-react';
import { Category, Product, ProductStatus, ProductTarget } from '../types';
import { ProductImage } from './ProductImage';

interface ProductDrawerProps {
  isOpen: boolean;
  editingProduct: Product | null;
  categories: Category[];
  onClose: () => void;
  onSave: (productData: Omit<Product, 'id' | 'hasOrders'>, existingId?: number, photoFile?: File) => void;
}

const TARGET_OPTIONS: ProductTarget[] = ['Women', 'Men', 'Unisex'];

export const ProductDrawer: React.FC<ProductDrawerProps> = ({
  isOpen,
  editingProduct,
  categories,
  onClose,
  onSave,
}) => {
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState<string>('');
  const [target, setTarget] = useState<ProductTarget>('Unisex');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [color, setColor] = useState('');
  const [condition, setCondition] = useState('');
  const [status, setStatus] = useState<ProductStatus>('Tersedia');
  const [ukuran, setUkuran] = useState('');
  const [harga, setHarga] = useState('');
  const [stok, setStok] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState('');

  const [nameError, setNameError] = useState('');
  const [priceStockError, setPriceStockError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    setNameError('');
    setPriceStockError('');
    setIsSaving(false);

    if (editingProduct) {
      setName(editingProduct.name);
      setCategoryId(editingProduct.categoryId !== null ? String(editingProduct.categoryId) : '');
      setTarget(editingProduct.target);
      setDescription(editingProduct.description);
      setImageUrl(editingProduct.imageUrl);
      setImagePreview(editingProduct.imageUrl);
      setColor(editingProduct.color);
      setCondition(editingProduct.condition);
      setStatus(editingProduct.status);
      setUkuran(editingProduct.ukuran || '');
      setHarga(editingProduct.harga > 0 ? String(editingProduct.harga) : '');
      setStok(String(editingProduct.stok ?? 1));
    } else {
      setName('');
      setCategoryId('');
      setTarget('Unisex');
      setDescription('');
      setImageUrl('');
      setImagePreview('');
      setColor('');
      setCondition('9/10');
      setStatus('Tersedia');
      setUkuran('M');
      setHarga('');
      setStok('1');
    }
  }, [isOpen, editingProduct]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSaving) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSaving, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const numericPrice = Number(harga.replace(/[^\d]/g, ''));
    const numericStock = Number(stok);
    let valid = true;

    if (!trimmedName) {
      setNameError('Nama produk wajib diisi');
      valid = false;
    } else if (trimmedName.length > 150) {
      setNameError('Nama produk maksimal 150 karakter');
      valid = false;
    } else {
      setNameError('');
    }

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setPriceStockError('Harga harus lebih dari 0');
      valid = false;
    } else if (!Number.isFinite(numericStock) || numericStock < 0) {
      setPriceStockError('Stok tidak boleh negatif');
      valid = false;
    } else {
      setPriceStockError('');
    }

    if (!valid) return;

    setIsSaving(true);

    onSave(
      {
        name: trimmedName,
        categoryId: categoryId ? Number(categoryId) : null,
        target,
        description: description.trim(),
        imageUrl: selectedFile ? '' : imageUrl.trim(),
        color: color.trim() || '—',
        condition: condition.trim() || '—',
        status,
        harga: Math.round(numericPrice),
        stok: Math.max(0, Math.floor(numericStock)),
        ukuran: ukuran.trim() || 'M',
        warna: color.trim() || '—',
      },
      editingProduct?.id,
      selectedFile ?? undefined
    );
    setIsSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/65 animate-fade-in"
        onClick={() => {
          if (!isSaving) onClose();
        }}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="productDrawerHeading"
        className="relative z-10 h-full w-full sm:w-[480px] bg-obsidian-raised border-l border-hairline flex flex-col justify-between animate-drawer-in"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-hairline flex items-center justify-between shrink-0 bg-obsidian-raised">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-space text-xs text-muted tabular-nums whitespace-nowrap">
              {editingProduct ? `#${editingProduct.id}` : 'BARU'}
            </span>
            <span className="text-hairline-strong">|</span>
            <h2
              id="productDrawerHeading"
              className="font-syne text-lg text-platinum uppercase font-bold tracking-tighthead truncate"
            >
              {editingProduct ? 'Ubah Produk' : 'Tambah Produk'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            aria-label="Tutup panel"
            className="p-1.5 text-muted hover:text-platinum transition-colors cursor-pointer disabled:opacity-40"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form
          id="product-drawer-form"
          onSubmit={handleSubmit}
          noValidate
          className={`flex-1 overflow-y-auto p-6 space-y-6 transition-opacity ${
            isSaving ? 'opacity-50 pointer-events-none' : ''
          }`}
        >
          {/* Nama Produk */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="formNamaProduk"
              className="font-space text-[10px] font-semibold uppercase text-muted tracking-widesttag"
            >
              NAMA PRODUK *
            </label>
            <input
              id="formNamaProduk"
              type="text"
              maxLength={150}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (nameError) setNameError('');
              }}
              placeholder="Masukkan nama produk..."
              className={`w-full bg-obsidian-surface border px-3.5 py-2.5 text-sm font-inter text-platinum placeholder:text-muted/50 outline-none transition-colors ${
                nameError
                  ? 'border-errortone focus:border-errortone'
                  : 'border-inputline focus:border-platinum'
              }`}
            />
            <div className="flex items-center justify-between gap-2 text-[11px] font-space">
              {nameError ? (
                <span className="text-errortone flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
                  <span>{nameError}</span>
                </span>
              ) : (
                <span />
              )}
              <span className="text-muted tabular-nums ml-auto">{name.length}/150</span>
            </div>
          </div>

          {/* Kategori */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="formKategori"
              className="font-space text-[10px] font-semibold uppercase text-muted tracking-widesttag"
            >
              KATEGORI (OPSIONAL)
            </label>
            <div className="relative">
              <select
                id="formKategori"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full bg-obsidian-surface border border-inputline focus:border-platinum px-3.5 py-2.5 pr-10 text-sm font-inter text-platinum outline-none appearance-none transition-colors cursor-pointer"
              >
                <option value="" className="bg-obsidian-raised text-platinum">
                  — Tanpa Kategori —
                </option>
                {categories.map((cat) => (
                  <option
                    key={cat.id}
                    value={String(cat.id)}
                    className="bg-obsidian-raised text-platinum"
                  >
                    {cat.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.6}
              />
            </div>
          </div>

          {/* Target */}
          <div className="flex flex-col gap-2">
            <span className="font-space text-[10px] font-semibold uppercase text-muted tracking-widesttag">
              TARGET *
            </span>
            <div className="grid grid-cols-3 gap-2">
              {TARGET_OPTIONS.map((opt) => {
                const isSelected = target === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setTarget(opt)}
                    className={`w-full py-2.5 px-3 text-center border font-space text-[11px] uppercase tracking-widesttag transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-platinum bg-platinum text-obsidian font-semibold'
                        : 'border-hairline bg-obsidian-surface text-muted hover:text-platinum hover:border-hairline-strong'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Deskripsi */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="formDeskripsi"
              className="font-space text-[10px] font-semibold uppercase text-muted tracking-widesttag"
            >
              DESKRIPSI
            </label>
            <textarea
              id="formDeskripsi"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Catatan kurasi, kondisi fisik, dan detail vintage..."
              className="w-full bg-obsidian-surface border border-inputline focus:border-platinum p-3 text-sm font-inter text-platinum placeholder:text-muted/50 outline-none transition-colors resize-none leading-relaxed"
            />
          </div>

          {/* Foto Upload + Preview */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="formFoto"
              className="font-space text-[10px] font-semibold uppercase text-muted tracking-widesttag"
            >
              FOTO PRODUK
            </label>
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-obsidian-surface shrink-0 border border-hairline overflow-hidden relative">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt={name || 'Preview foto produk'}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).src = ''; }}
                  />
                ) : imageUrl ? (
                  <ProductImage src={imageUrl} alt={name || 'Preview foto produk'} />
                ) : (
                  <div className="w-full h-full bg-obsidian-raised flex items-center justify-center text-muted">
                    <Package className="w-5 h-5" strokeWidth={1.4} />
                  </div>
                )}
                {(selectedFile || imagePreview || imageUrl) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedFile(null);
                      setImagePreview('');
                      setImageUrl('');
                    }}
                    className="absolute top-1 right-1 w-5 h-5 bg-errortone text-surface flex items-center justify-center rounded text-[10px] hover:bg-errortone/90 transition-colors cursor-pointer"
                    aria-label="Hapus foto"
                  >
                    �
                  </button>
                )}
                <label htmlFor="formFotoInput" className="absolute inset-0 w-full h-full cursor-pointer">
                  <input
                    id="formFotoInput"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => {
                      const file = e.target.files?.[0] ?? null;
                      setSelectedFile(file);
                      if (file) {
                        const preview = URL.createObjectURL(file);
                        setImagePreview(preview);
                        setImageUrl('');
                      }
                    }}
                    className="sr-only"
                  />
                </label>
              </div>
              <button
                type="button"
                onClick={() => {
                  const input = document.getElementById('formFotoInput');
                  input && input.click();
                }}
                disabled={!!selectedFile}
                className={"px-4 py-2 text-xs font-space uppercase tracking-widesttag border rounded transition-colors " + (selectedFile ? 'bg-errortone text-surface border-errortone cursor-not-allowed' : 'bg-obsidian-surface text-platinum border-hairline hover:border-platinum cursor-pointer')}
              >
                {selectedFile ? 'FILE DIPILIH' : 'UPLOAD FOTO'}
              </button>
            </div>
            {selectedFile && (
              <p className="text-[10px] text-muted/60 font-space">
                {selectedFile.name} � {(selectedFile.size / 1024).toFixed(1)} KB
              </p>
            )}
          </div>

          {/* Warna & Kondisi */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="formWarna"
                className="font-space text-[10px] font-semibold uppercase text-muted tracking-widesttag"
              >
                WARNA
              </label>
              <input
                id="formWarna"
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="Black"
                className="w-full bg-obsidian-surface border border-inputline focus:border-platinum px-3 py-2 text-sm font-inter text-platinum placeholder:text-muted/50 outline-none transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="formKondisi"
                className="font-space text-[10px] font-semibold uppercase text-muted tracking-widesttag"
              >
                KONDISI
              </label>
              <input
                id="formKondisi"
                type="text"
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                placeholder="9/10"
                className="w-full bg-obsidian-surface border border-inputline focus:border-platinum px-3 py-2 text-sm font-inter text-platinum placeholder:text-muted/50 outline-none transition-colors"
              />
            </div>
          </div>

          {/* Status Produk */}
          <div className="flex flex-col gap-2.5 pt-4 border-t border-hairline">
            <span className="font-space text-[10px] font-semibold uppercase text-muted tracking-widesttag">
              STATUS PRODUK *
            </span>
            <div className="space-y-2.5">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name="formStatus"
                  value="Tersedia"
                  checked={status === 'Tersedia'}
                  onChange={() => setStatus('Tersedia')}
                  className="accent-platinum cursor-pointer w-4 h-4"
                />
                <span className="font-inter text-[13px] text-platinum group-hover:text-white transition-colors">
                  Tersedia (Aktif di katalog pembeli)
                </span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name="formStatus"
                  value="Tidak Tersedia"
                  checked={status === 'Tidak Tersedia'}
                  onChange={() => setStatus('Tidak Tersedia')}
                  className="accent-platinum cursor-pointer w-4 h-4"
                />
                <span className="font-inter text-[13px] text-muted group-hover:text-platinum transition-colors">
                  Tidak Tersedia (Disembunyikan dari katalog)
                </span>
              </label>
            </div>
            <p className="text-[11px] text-muted/80 font-space leading-relaxed mt-0.5">
              * Label &ldquo;HABIS&rdquo; dihitung otomatis bila stok bernilai 0.
            </p>
          </div>

          {/* Ukuran, Harga & Stok */}
          <div className="flex flex-col gap-3 pt-4 border-t border-hairline">
            <span className="font-space text-[10px] font-semibold uppercase text-muted tracking-widesttag">
              UKURAN, HARGA &amp; STOK *
            </span>
            <div className="grid grid-cols-3 gap-3">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="formUkuran"
                  className="font-space text-[10px] font-semibold uppercase text-muted tracking-widesttag"
                >
                  UKURAN
                </label>
                <input
                  id="formUkuran"
                  type="text"
                  value={ukuran}
                  onChange={(e) => setUkuran(e.target.value)}
                  placeholder="M"
                  className="w-full bg-obsidian-surface border border-inputline focus:border-platinum px-3 py-2 text-sm font-inter text-platinum placeholder:text-muted/50 outline-none transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="formHarga"
                  className="font-space text-[10px] font-semibold uppercase text-muted tracking-widesttag"
                >
                  HARGA (RP) *
                </label>
                <input
                  id="formHarga"
                  type="text"
                  inputMode="numeric"
                  value={harga}
                  onChange={(e) => {
                    setHarga(e.target.value.replace(/[^\d]/g, ''));
                    if (priceStockError) setPriceStockError('');
                  }}
                  placeholder="385000"
                  className={`w-full bg-obsidian-surface border px-3 py-2 text-sm font-space text-platinum placeholder:text-muted/50 outline-none transition-colors tabular-nums ${
                    priceStockError ? 'border-errortone focus:border-errortone' : 'border-inputline focus:border-platinum'
                  }`}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="formStok"
                  className="font-space text-[10px] font-semibold uppercase text-muted tracking-widesttag"
                >
                  STOK *
                </label>
                <input
                  id="formStok"
                  type="number"
                  min={0}
                  value={stok}
                  onChange={(e) => {
                    setStok(e.target.value);
                    if (priceStockError) setPriceStockError('');
                  }}
                  placeholder="1"
                  className={`w-full bg-obsidian-surface border px-3 py-2 text-sm font-space text-platinum placeholder:text-muted/50 outline-none transition-colors tabular-nums ${
                    priceStockError ? 'border-errortone focus:border-errortone' : 'border-inputline focus:border-platinum'
                  }`}
                />
              </div>
            </div>
            {priceStockError && (
              <div className="text-[11px] font-space text-errortone flex items-center gap-1.5" role="alert">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
                <span>{priceStockError}</span>
              </div>
            )}
          </div>
        </form>

        {/* Drawer Footer */}
        <div className="p-6 border-t border-hairline bg-obsidian-raised shrink-0 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="px-5 py-2.5 border border-hairline text-muted hover:text-platinum hover:border-inputline transition-colors font-space text-xs uppercase tracking-widesttag cursor-pointer disabled:opacity-40"
          >
            BATAL
          </button>
          <button
            type="submit"
            form="product-drawer-form"
            disabled={isSaving}
            className={`px-6 py-2.5 bg-platinum text-obsidian hover:bg-white transition-colors font-space text-xs font-semibold uppercase tracking-widesttag flex items-center gap-2 ${
              isSaving ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
            }`}
          >
            {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" strokeWidth={2} />}
            <span>{isSaving ? 'MENYIMPAN…' : 'SIMPAN'}</span>
          </button>
        </div>
      </aside>
    </div>
  );
};
