import Link from 'next/link';
import { ArchiveImage } from '@/components/archive-image';
import { cn } from '@/lib/utils';
import type { Product } from '@/lib/catalog';

interface ProductCardProps {
  product: Product;
  variant?: 'boxed' | 'flush';
  badgeStyle?: 'light' | 'dark';
  sizes?: string;
}

export function ProductCard({
  product,
  variant = 'boxed',
  badgeStyle = 'light',
  sizes,
}: ProductCardProps) {
  const isBoxed = variant === 'boxed';

  return (
    <Link
      href={`/products/${product.slug}`}
      className={cn(
        'group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
        isBoxed &&
          'bg-surface p-2.5 shadow-sm hover:shadow-md transition-shadow duration-300',
        !product.available && 'opacity-70'
      )}
    >
      <div
        className={cn(
          'relative w-full aspect-[3/4] overflow-hidden',
          product.available ? 'bg-surface-container' : 'bg-surface-container-high grayscale'
        )}
      >
        <ArchiveImage
          src={product.image}
          alt={product.imageAlt}
          sizes={
            sizes ??
            '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
          }
          className={cn(
            'transition-transform duration-500 ease-out',
            product.available && 'group-hover:scale-[1.03]'
          )}
        />

        {product.available ? (
          <div
            className={cn(
              'absolute top-2.5 left-2.5 px-2 py-0.5',
              badgeStyle === 'dark'
                ? 'bg-surface-tint text-surface'
                : 'bg-surface/90 backdrop-blur-md text-primary shadow-sm'
            )}
          >
            <span className="font-label text-[10px] leading-[14px] tracking-[0.12em] uppercase font-semibold block">
              {product.badgeText ?? 'AVAILABLE'}
            </span>
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-primary/25 backdrop-blur-[1px]">
            <div className="bg-primary text-on-primary px-3.5 py-1.5 shadow-md">
              <span className="font-label text-[11px] leading-[14px] tracking-[0.12em] uppercase font-semibold block">
                SOLD OUT
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col pt-3 gap-1">
        <span
          className={cn(
            'font-label text-[10px] leading-[14px] tracking-[0.12em] uppercase',
            product.available ? 'text-secondary' : 'text-outline'
          )}
        >
          {product.kicker}
        </span>
        <h3
          className={cn(
            'font-display text-[15px] leading-snug font-medium line-clamp-1 transition-colors',
            product.available
              ? 'text-primary group-hover:text-secondary'
              : 'text-secondary'
          )}
        >
          {product.title}
        </h3>
        <div className="flex items-center justify-between gap-2 pt-1">
          <span
            className={cn(
              'font-label text-[12px] leading-4 tracking-[0.04em] tabular-nums truncate',
              product.available ? 'text-on-surface-variant' : 'text-outline'
            )}
          >
            {product.sizeLabel} · Stok: {product.stock}
          </span>
          <span
            className={cn(
              'font-label text-[12px] leading-4 tracking-[0.04em] font-semibold tabular-nums whitespace-nowrap shrink-0',
              product.available ? 'text-primary' : 'text-outline line-through'
            )}
          >
            {product.priceFormatted}
          </span>
        </div>
      </div>
    </Link>
  );
}
