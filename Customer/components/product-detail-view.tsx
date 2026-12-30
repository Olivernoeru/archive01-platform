'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  BadgeCheck,
  Info,
  MessageCircle,
  Shirt,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  type Product,
  type ProductImage,
} from '@/lib/catalog';
import { ArchiveImage } from '@/components/archive-image';
import { EditorialReveal } from '@/components/editorial-reveal';
import { cn } from '@/lib/utils';

interface ProductDetailViewProps {
  product: Product;
  related: Product[];
}

export function ProductDetailView({
  product,
  related,
}: ProductDetailViewProps) {
  const gallery: ProductImage[] = product.gallery?.length
    ? product.gallery
    : [{ src: product.image, alt: product.imageAlt, label: 'VIEW 01' }];

  const [activeIndex, setActiveIndex] = useState(0);
  const currentView = gallery[activeIndex] ?? gallery[0];
  const whatsappUrl = buildWhatsAppUrl(product);

  const categoryDisplay = product.categoryName.toUpperCase();
  const backCategoryHref =
    product.categoryId !== null
      ? `/categories?category=${product.categoryId}`
      : '/categories?category=all';

  return (
    <div className="flex flex-col w-full">
      {/* Minimalist Editorial Breadcrumb */}
      <div className="w-full bg-surface">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-y-2 gap-x-4">
          <Link
            href={backCategoryHref}
            className="group inline-flex items-center gap-2 font-label text-[12px] leading-4 tracking-[0.04em] text-secondary hover:text-primary transition-colors whitespace-nowrap"
          >
            <ArrowLeft
              className="w-4 h-4 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>Back to Catalogue</span>
          </Link>
          <div className="flex items-center gap-2 font-label text-[11px] leading-[14px] tracking-[0.1em] uppercase text-on-surface-variant">
            <span>ARCHIVE / 01</span>
            <span className="text-outline-variant" aria-hidden="true">
              ·
            </span>
            <span>{product.dropLabel ?? 'ARCHIVE'}</span>
            <span className="text-outline-variant" aria-hidden="true">
              ·
            </span>
            <span className="text-primary font-semibold">{categoryDisplay}</span>
          </div>
        </div>
      </div>

      {/* Main PDP Two-Column Editorial Layout */}
      <div className="w-full bg-surface pb-16">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-8">
            {/* LEFT: Media Gallery & Multi-view Panels (7 Columns) */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div
                className={cn(
                  'relative w-full aspect-[4/5] bg-surface-container-low overflow-hidden',
                  !product.available && 'grayscale'
                )}
              >
                {/* Availability & SKU Overlay */}
                <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                  <span
                    className={cn(
                      'px-2.5 py-1 font-label text-[10px] tracking-[0.12em] uppercase font-semibold shadow-sm',
                      product.available
                        ? 'bg-primary text-surface'
                        : 'bg-error text-on-error'
                    )}
                  >
                    {product.available ? 'AVAILABLE' : 'SOLD OUT'}
                  </span>
                  <span className="bg-surface/90 backdrop-blur-md text-primary px-2.5 py-1 font-label text-[10px] tracking-[0.1em] uppercase tabular-nums">
                    SKU: {product.sku}
                  </span>
                </div>

                {/* Main Image with smooth crossfade */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentView.src}
                    initial={{ opacity: 0.25, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <ArchiveImage
                      src={currentView.src}
                      alt={currentView.alt}
                      priority
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Photo Index Counter */}
                <div className="absolute bottom-4 right-4 z-20 font-label text-[11px] text-surface tracking-[0.1em] bg-primary/55 px-2.5 py-0.5 backdrop-blur-sm tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(gallery.length).padStart(2, '0')}
                </div>
              </div>

              {/* Thumbnail Selector Strip */}
              {gallery.length > 1 && (
                <div className="grid grid-cols-4 gap-2 sm:gap-3 w-full">
                  {gallery.map((view, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={view.label}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`View ${idx + 1}: ${view.label}`}
                        className={cn(
                          'relative aspect-[3/4] bg-surface-container overflow-hidden transition-all text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                          isActive
                            ? 'ring-2 ring-primary opacity-100'
                            : 'opacity-70 hover:opacity-100'
                        )}
                      >
                        <ArchiveImage
                          src={view.src}
                          alt={view.alt}
                          sizes="160px"
                        />
                        <span className="absolute bottom-1 left-1.5 font-label text-[9px] leading-tight text-surface bg-primary/70 px-1.5 py-0.5 uppercase tracking-wider">
                          {view.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Archival Authenticity Box */}
              <EditorialReveal variant="quiet-fade">
                <div className="mt-2 p-6 bg-surface-container-low flex items-center gap-3.5">
                  <div className="w-10 h-10 bg-surface flex items-center justify-center shrink-0">
                    <BadgeCheck
                      className="w-5 h-5 text-primary stroke-[1.75]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold text-primary uppercase">
                      Archival Authenticity
                    </span>
                    <span className="font-sans text-[12px] leading-[18px] text-secondary mt-0.5">
                      Verified physical garment · Single-owner provenance
                    </span>
                  </div>
                </div>
              </EditorialReveal>
            </div>

            {/* RIGHT: Product Info, Sizing, Dimensions, Actions (5 Columns) */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="lg:sticky lg:top-24 flex flex-col gap-y-6">
                {/* Category & SKU */}
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold text-secondary uppercase">
                    {product.kicker}
                  </span>
                  <span className="font-label text-[12px] leading-4 tracking-[0.04em] text-secondary uppercase tabular-nums">
                    SKU: {product.sku}
                  </span>
                </div>

                {/* Title & Price */}
                <div className="flex flex-col gap-2">
                  <h1 className="font-display text-[28px] sm:text-[32px] leading-[1.15] font-semibold text-primary tracking-[-0.02em] text-balance">
                    {product.title}
                  </h1>
                  <div className="pt-1">
                    <span
                      className={cn(
                        'font-label text-[24px] font-semibold tracking-tight tabular-nums',
                        product.available
                          ? 'text-primary'
                          : 'text-outline line-through'
                      )}
                    >
                      {product.priceFormatted}
                    </span>
                  </div>
                </div>

                {/* Availability Status Bar */}
                <div className="p-3 bg-surface-container flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      'font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold uppercase tabular-nums',
                      product.available ? 'text-primary' : 'text-error'
                    )}
                  >
                    {product.available
                      ? `Available · ${product.stock} in Stock`
                      : 'Sold Out · 0 in Stock'}
                  </span>
                  <span className="font-label text-[11px] text-secondary uppercase tracking-[0.06em]">
                    One-of-One Piece
                  </span>
                </div>

                {/* Garment Specifications */}
                <div className="flex flex-col gap-2.5 pt-1">
                  <span className="font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold text-primary uppercase">
                    Garment Specifications
                  </span>
                  <div className="grid grid-cols-2 gap-2 bg-surface-container-low p-3.5">
                    <div className="flex flex-col p-2.5 bg-surface">
                      <span className="font-label text-[10px] text-secondary uppercase tracking-[0.06em]">
                        Condition
                      </span>
                      <span className="font-sans text-[13px] text-primary font-semibold mt-0.5 tabular-nums">
                        {product.condition}
                      </span>
                    </div>
                    <div className="flex flex-col p-2.5 bg-surface">
                      <span className="font-label text-[10px] text-secondary uppercase tracking-[0.06em]">
                        Size
                      </span>
                      <span className="font-sans text-[13px] text-primary font-semibold mt-0.5">
                        {product.sizeFull}
                      </span>
                    </div>
                    <div className="flex flex-col p-2.5 bg-surface">
                      <span className="font-label text-[10px] text-secondary uppercase tracking-[0.06em]">
                        Color
                      </span>
                      <span className="font-sans text-[13px] text-primary font-semibold mt-0.5">
                        {product.color}
                      </span>
                    </div>
                    <div className="flex flex-col p-2.5 bg-surface">
                      <span className="font-label text-[10px] text-secondary uppercase tracking-[0.06em]">
                        Available Stock
                      </span>
                      <span className="font-sans text-[13px] text-primary font-semibold mt-0.5 tabular-nums">
                        {product.stock} {product.stock === 1 ? 'Unit' : 'Units'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Primary WhatsApp Inquiry CTA */}
                <div className="flex flex-col gap-2 pt-1">
                  {product.available ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-[52px] bg-primary hover:bg-inverse-surface text-on-primary font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold uppercase flex items-center justify-center gap-2 transition-colors active:scale-[0.99]"
                    >
                      <MessageCircle className="w-[18px] h-[18px]" aria-hidden="true" />
                      <span>Contact via WhatsApp</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="w-full h-[52px] bg-surface-container-high text-secondary font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold uppercase flex items-center justify-center gap-2 cursor-not-allowed"
                    >
                      <span>Item Sold Out</span>
                    </button>
                  )}
                  <p className="font-sans text-[12px] leading-[18px] text-secondary">
                    Direct inquiry via WhatsApp. Availability and shipping
                    details are confirmed by our curator — clicking does not
                    reserve or order this item.
                  </p>
                </div>

                {/* Editorial Description */}
                <div className="flex flex-col gap-2 pt-3 border-t border-surface-container-highest/60">
                  <span className="font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold text-secondary uppercase">
                    Garment Provenance &amp; Anatomy
                  </span>
                  <p className="font-sans text-[14px] leading-[22px] text-on-surface">
                    {product.description}
                  </p>
                </div>

                {/* Hand-Measured Dimensions */}
                <div className="flex flex-col gap-2.5 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold text-primary uppercase">
                      Actual Measurements (Flat Lay)
                    </span>
                    <span className="font-label text-[10px] text-secondary uppercase tracking-[0.06em]">
                      Centimeters (cm)
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 bg-surface-container-low p-3.5">
                    {product.measurements.map((m) => (
                      <div key={m.label} className="flex flex-col p-2.5 bg-surface">
                        <span className="font-label text-[10px] text-secondary uppercase tracking-[0.06em]">
                          {m.label}
                        </span>
                        <span className="font-display text-[18px] leading-6 text-primary font-semibold mt-0.5 tabular-nums">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Curated Record & Care Code */}
                <div className="flex flex-col gap-3 pt-1">
                  <div className="p-4 bg-surface-container">
                    <div className="flex items-start gap-2.5">
                      <Info
                        className="w-[18px] h-[18px] text-primary mt-0.5 shrink-0 stroke-[1.75]"
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-1">
                        <span className="font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold text-primary uppercase">
                          Curated Record
                        </span>
                        <p className="font-sans text-[12px] leading-[18px] text-secondary">
                          {product.provenanceNote}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-surface-container-low">
                    <div className="flex items-start gap-2.5">
                      <Shirt
                        className="w-[18px] h-[18px] text-primary mt-0.5 shrink-0 stroke-[1.75]"
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-1">
                        <span className="font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold text-primary uppercase">
                          Maintenance Code
                        </span>
                        <p className="font-sans text-[12px] leading-[18px] text-secondary">
                          {product.careNote}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Archive Curations */}
      <section className="w-full bg-surface-container-low py-14">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <EditorialReveal variant="editorial-lift">
              <span className="font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold text-secondary uppercase block">
                More Artifacts
              </span>
              <h2 className="font-display text-[22px] leading-7 font-semibold text-primary mt-1">
                From the Same Drop
              </h2>
            </EditorialReveal>
            <EditorialReveal variant="quiet-fade" delay={0.08}>
              <Link
                href="/new-arrivals"
                className="font-label text-[12px] leading-4 tracking-[0.04em] text-primary hover:text-secondary transition-colors underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Explore All Drop 01
              </Link>
            </EditorialReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((item, idx) => (
              <EditorialReveal
                key={item.id}
                variant="card-stagger"
                delay={0.045 * idx}
              >
                <Link
                  href={`/products/${item.slug}`}
                  className={cn(
                    'flex flex-col group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                    !item.available && 'opacity-65'
                  )}
                >
                  <div
                    className={cn(
                      'relative aspect-[3/4] bg-surface-container overflow-hidden',
                      !item.available && 'grayscale'
                    )}
                  >
                    <ArchiveImage
                      src={item.image}
                      alt={item.imageAlt}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    {item.available ? (
                      <span
                        className={cn(
                          'absolute top-3 left-3 font-label text-[9px] px-2 py-0.5 uppercase tracking-[0.12em] font-semibold',
                          item.badgeText === 'LAST PIECE'
                            ? 'bg-secondary text-surface'
                            : 'bg-surface/90 text-primary'
                        )}
                      >
                        {item.badgeText ?? 'ONE PIECE'}
                      </span>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-primary/20">
                        <span className="bg-primary text-surface px-3 py-1 font-label text-[11px] tracking-[0.12em] font-semibold uppercase">
                          SOLD OUT
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-3 flex flex-col gap-1">
                    <span className="font-display text-[18px] leading-6 font-medium text-primary group-hover:text-secondary transition-colors">
                      {item.title}
                    </span>
                    <span className="font-label text-[12px] leading-4 tracking-[0.04em] text-secondary uppercase">
                      {item.sizeLabel} · {item.eraLabel ?? item.dropLabel ?? 'ARCHIVE'}
                    </span>
                    <span
                      className={cn(
                        'font-label text-[12px] leading-4 tracking-[0.04em] font-medium tabular-nums',
                        item.available ? 'text-primary' : 'text-outline line-through'
                      )}
                    >
                      {item.priceFormatted}
                    </span>
                  </div>
                </Link>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
