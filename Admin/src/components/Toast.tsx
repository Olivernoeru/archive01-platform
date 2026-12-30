import React from 'react';
import { CheckCircle2, Trash2, X } from 'lucide-react';
import { ToastMessage } from '../types';

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onDismiss }) => {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[70] bg-obsidian-raised border border-platinum text-platinum px-5 py-3 flex items-center gap-3 font-space text-xs uppercase tracking-widesttag animate-toast-in max-w-[calc(100vw-2rem)]"
    >
      {toast.type === 'delete' ? (
        <Trash2 className="w-4 h-4 text-errortone shrink-0" strokeWidth={1.6} />
      ) : (
        <CheckCircle2 className="w-4 h-4 text-platinum shrink-0" strokeWidth={1.6} />
      )}
      <span className="truncate">{toast.text}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Tutup notifikasi"
        className="text-muted hover:text-platinum transition-colors ml-1 shrink-0 cursor-pointer"
      >
        <X className="w-3.5 h-3.5" strokeWidth={1.6} />
      </button>
    </div>
  );
};
