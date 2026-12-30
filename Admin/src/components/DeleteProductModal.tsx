import React, { useEffect } from 'react';
import { Ban, Trash2 } from 'lucide-react';
import { Product } from '../types';

interface DeleteProductModalProps {
  product: Product | null;
  onCancel: () => void;
  onConfirmDelete: (productId: number) => void;
  onSetUnavailable: (productId: number) => void;
}

export const DeleteProductModal: React.FC<DeleteProductModalProps> = ({
  product,
  onCancel,
  onConfirmDelete,
  onSetUnavailable,
}) => {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onCancel]);

  if (!product) return null;

  if (product.hasOrders) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="fixed inset-0 bg-black/70 animate-fade-in"
          onClick={onCancel}
          aria-hidden="true"
        />
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="deleteRefusedTitle"
          className="relative z-10 w-full max-w-[440px] bg-obsidian-raised border border-hairline p-6 sm:p-8 flex flex-col animate-fade-in"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 border border-muted text-muted flex items-center justify-center shrink-0">
              <Ban className="w-4 h-4" strokeWidth={1.6} />
            </div>
            <h3
              id="deleteRefusedTitle"
              className="font-syne text-lg text-platinum uppercase font-bold tracking-tighthead"
            >
              Penghapusan Ditolak
            </h3>
          </div>
          <p className="font-inter text-sm text-platinum/90 leading-relaxed mb-3">
            Produk <span className="font-semibold text-platinum">#{product.id} {product.name}</span>{' '}
            sudah punya riwayat pesanan dan tidak dapat dihapus untuk menjaga integritas transaksi
            dan pembukuan pesanan.
          </p>
          <div className="p-3 bg-obsidian border border-hairline mb-6">
            <p className="font-space text-[11px] text-muted leading-relaxed">
              Nonaktifkan item dari etalase dengan mengubah status menjadi{' '}
              <span className="text-platinum">Tidak Tersedia</span>.
            </p>
          </div>
          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2.5 border border-hairline text-muted hover:text-platinum hover:border-hairline-strong transition-colors font-space text-xs uppercase tracking-widesttag cursor-pointer"
            >
              TUTUP
            </button>
            <button
              type="button"
              onClick={() => onSetUnavailable(product.id)}
              className="px-5 py-2.5 bg-platinum text-obsidian hover:bg-white transition-colors font-space text-xs font-semibold uppercase tracking-widesttag cursor-pointer"
            >
              SET TIDAK TERSEDIA
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/70 animate-fade-in"
        onClick={onCancel}
        aria-hidden="true"
      />
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="deleteConfirmTitle"
        className="relative z-10 w-full max-w-[440px] bg-obsidian-raised border border-hairline p-6 sm:p-8 flex flex-col animate-fade-in"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 border border-errortone/40 text-errortone flex items-center justify-center shrink-0">
            <Trash2 className="w-4 h-4" strokeWidth={1.6} />
          </div>
          <h3
            id="deleteConfirmTitle"
            className="font-syne text-lg text-platinum uppercase font-bold tracking-tighthead"
          >
            Hapus produk #{product.id}?
          </h3>
        </div>
        <p className="font-inter text-sm text-platinum/90 leading-relaxed mb-3">
          <span className="font-medium text-platinum">{product.name}</span> akan dihapus permanen
          dari sistem inventaris.
        </p>
        <div className="p-3 bg-obsidian border border-hairline mb-6">
          <p className="font-space text-[11px] text-muted leading-relaxed">
            <span className="text-platinum font-semibold">CATATAN:</span> Produk yang sudah punya
            riwayat pesanan tidak dapat dihapus. Ubah status menjadi{' '}
            <span className="text-platinum">Tidak Tersedia</span> bila ingin menonaktifkan.
          </p>
        </div>
        <div className="flex items-center justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 border border-hairline text-muted hover:text-platinum hover:border-inputline transition-colors font-space text-xs uppercase tracking-widesttag cursor-pointer"
          >
            BATAL
          </button>
          <button
            type="button"
            onClick={() => onConfirmDelete(product.id)}
            className="px-5 py-2.5 bg-transparent border border-errortone text-errortone hover:bg-errortone hover:text-obsidian transition-colors font-space text-xs font-semibold uppercase tracking-widesttag cursor-pointer"
          >
            HAPUS
          </button>
        </div>
      </div>
    </div>
  );
};
