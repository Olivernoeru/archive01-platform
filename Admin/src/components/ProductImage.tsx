import React, { useEffect, useState } from 'react';
import { Package } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const ProductImage: React.FC<ProductImageProps> = ({ src, alt, className = '' }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const trimmed = src?.trim() ?? '';
  if (!trimmed || hasError) {
    return (
      <div
        className={`w-full h-full bg-obsidian-raised flex items-center justify-center text-muted ${className}`}
        aria-label={alt}
      >
        <Package className="w-5 h-5" strokeWidth={1.4} />
      </div>
    );
  }

  return (
    <img
      src={trimmed}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover grayscale contrast-125 ${className}`}
    />
  );
};
