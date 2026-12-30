'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { Shirt } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ArchiveImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

type ImageStatus = 'loading' | 'loaded' | 'error';

export function ArchiveImage({
  src,
  alt,
  className,
  priority = false,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw',
}: ArchiveImageProps) {
  const normalizedSrc = src?.trim() ?? '';
  const [status, setStatus] = useState<ImageStatus>(
    normalizedSrc ? 'loading' : 'error'
  );

  // Reset status whenever src changes (e.g. switching gallery views).
  useEffect(() => {
    setStatus(normalizedSrc ? 'loading' : 'error');
  }, [normalizedSrc]);

  // Immediately reveal cached images without flashing the shimmer.
  const imgRef = useCallback((node: HTMLImageElement | null) => {
    if (node && node.complete) {
      setStatus(node.naturalWidth > 0 ? 'loaded' : 'error');
    }
  }, []);

  if (!normalizedSrc || status === 'error') {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface-container-high text-secondary p-4 text-center">
        <Shirt
          className="w-8 h-8 mb-2 stroke-[1.25] opacity-60"
          aria-hidden="true"
        />
        <span className="font-label text-[10px] uppercase tracking-widest opacity-80">
          Archive Image Unavailable
        </span>
      </div>
    );
  }

  return (
    <>
      {status === 'loading' && (
        <div
          aria-hidden="true"
          className="archive-skeleton absolute inset-0"
        />
      )}
      <Image
        ref={imgRef}
        src={normalizedSrc}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        referrerPolicy="no-referrer"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={cn(
          'object-cover object-center transition-opacity duration-500 ease-out',
          status === 'loaded' ? 'opacity-100' : 'opacity-0',
          className
        )}
      />
    </>
  );
}

