import type { Metadata } from 'next';
import { getCatalogProductsSnapshot } from '@/lib/catalog';
import { ProductCard } from '@/components/product-card';
import { EditorialReveal } from '@/components/editorial-reveal';

export const metadata: Metadata = {
  title: 'New Arrivals — ARCHIVE / 01',
  description: 'New archival and preloved pieces recently added to ARCHIVE / 01.',
};

export const dynamic = 'force-dynamic';

export default async function NewArrivalsPage() {
  const { products: allProducts, error } = await getCatalogProductsSnapshot();
  const products = allProducts.filter((p) => p.available).slice(0, 8);

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 pb-16">
      {/* Opening Area */}
      <EditorialReveal
        immediate
        variant="editorial-lift"
        className="pt-10 pb-10 flex flex-col max-w-3xl"
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold text-secondary uppercase">
            Collection Discovery · Catalogue
          </span>
        </div>
        <h1 className="font-display text-[32px] md:text-[48px] leading-[1.08] font-bold text-primary tracking-[-0.03em] uppercase text-balance">
          Just Dropped — New Arrivals
        </h1>
        <p className="font-sans text-[14px] md:text-[15px] leading-[22px] text-on-surface-variant mt-3">
          New pieces recently added to the archive.
        </p>
      </EditorialReveal>

      {error ? (
        <div className="w-full py-24 flex flex-col items-center justify-center text-center bg-surface-container-lowest border-y border-surface-container-highest px-6">
          <span className="font-label text-[11px] leading-4 tracking-[0.12em] text-secondary uppercase mb-2">
            Archive 01 · Connection Issue
          </span>
          <h2 className="font-display text-[22px] leading-7 uppercase text-primary font-bold max-w-md">
            Unable to load new arrivals
          </h2>
          <p className="font-sans text-[14px] leading-[22px] text-secondary max-w-md mt-2">
            We could not reach the archive server right now. Please refresh in a
            moment.
          </p>
        </div>
      ) : products.length === 0 ? (
        <div className="w-full py-24 flex flex-col items-center justify-center text-center bg-surface-container-lowest border-y border-surface-container-highest px-6">
          <h2 className="font-display text-[22px] leading-7 uppercase text-primary font-bold max-w-md">
            No new arrivals yet
          </h2>
          <p className="font-sans text-[14px] leading-[22px] text-secondary max-w-md mt-2">
            New pieces will appear here as soon as they are added to the archive.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {products.map((product, idx) => (
            <EditorialReveal
              key={product.id}
              variant="card-stagger"
              delay={0.045 * (idx % 3)}
            >
              <ProductCard
                product={product}
                variant="flush"
                badgeStyle="dark"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </EditorialReveal>
          ))}
        </div>
      )}

      {/* Catalog Endnote Summary */}
      <div className="mt-16 pb-6 flex flex-col items-center justify-center text-center">
        <span className="font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold text-secondary uppercase">
          ARCHIVE / 01 — Preloved Garments · One-of-One · All Artifacts Final
          Sale · © 2025
        </span>
        <div className="w-8 h-px bg-secondary/30 mt-3" aria-hidden="true" />
      </div>
    </div>
  );
}