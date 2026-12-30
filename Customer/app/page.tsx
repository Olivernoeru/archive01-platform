import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  History,
  Shirt,
  Sparkles,
} from 'lucide-react';
import {
  HERO_MEDIA,
  getCatalogSnapshot,
} from '@/lib/catalog';
import { ArchiveImage } from '@/components/archive-image';
import { ProductCard } from '@/components/product-card';
import { EditorialReveal } from '@/components/editorial-reveal';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const { products, categories, productsError, categoriesError } =
    await getCatalogSnapshot();
  const availableProducts = products.filter((p) => p.available);
  const justDropped = availableProducts.slice(0, 8);
  const vaultSelection = availableProducts.slice(0, 8);
  const availableVaultCount = vaultSelection.filter((p) => p.available).length;

  return (
    <div className="flex flex-col w-full">
      {/* EDITORIAL OPENING HERO */}
      <section className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 pt-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Typographic Manifesto Side */}
          <EditorialReveal
            immediate
            variant="editorial-lift"
            className="lg:col-span-6 flex flex-col justify-between pr-0 lg:pr-10 py-2"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 font-label text-[12px] leading-4 tracking-[0.06em] uppercase">
                <span className="text-on-surface-variant">Curated Archive</span>
                <span className="text-outline-variant" aria-hidden="true">
                  ·
                </span>
                <span className="text-secondary">Preloved Selection</span>
              </div>
              <h1 className="font-display text-[36px] sm:text-[48px] leading-[1.06] font-bold uppercase tracking-[-0.03em] text-primary text-balance">
                ARCHIVE
                <br className="hidden sm:inline" /> / 01
              </h1>
            </div>

            <div className="my-10 flex flex-col gap-6">
              <p className="font-sans text-[16px] leading-[26px] tracking-[-0.01em] text-on-surface-variant max-w-lg">
                Curated vintage garments, archival silhouettes, and selected
                one-of-one preloved pieces. Restored, verified, and cataloged
                for the contemporary wardrobe.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/categories?category=all"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-on-primary font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold uppercase hover:bg-inverse-surface transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Catalogue
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/new-arrivals"
                  className="inline-flex items-center gap-2 px-5 py-3 border border-outline-variant/80 text-primary font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold uppercase hover:border-primary transition-colors whitespace-nowrap shrink-0"
                >
                  New Arrivals
                </Link>
              </div>
            </div>

            {/* Archival Metric Bar */}
            <div className="pt-6 border-t border-surface-container-highest/70">
              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col">
                  <span className="font-label text-[11px] leading-4 tracking-[0.06em] text-outline uppercase">
                    Selection
                  </span>
                  <span className="font-display text-[17px] sm:text-[18px] leading-6 font-medium text-primary mt-0.5 uppercase">
                    Curated
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-[11px] leading-4 tracking-[0.06em] text-outline uppercase">
                    Edition
                  </span>
                  <span className="font-display text-[17px] sm:text-[18px] leading-6 font-medium text-primary mt-0.5 tabular-nums">
                    2025
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-[11px] leading-4 tracking-[0.06em] text-outline uppercase">
                    Archive
                  </span>
                  <span className="font-display text-[17px] sm:text-[18px] leading-6 font-medium text-primary mt-0.5 uppercase">
                    Independent
                  </span>
                </div>
              </div>
            </div>
          </EditorialReveal>

          {/* Hero Visual Diptych */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 mt-4 lg:mt-0">
            {/* Main Portrait */}
            <EditorialReveal
              immediate
              variant="image-curtain"
              delay={0.08}
              className="sm:col-span-8 group relative aspect-[3/4] overflow-hidden bg-surface-container shadow-md"
            >
              <ArchiveImage
                src={HERO_MEDIA.portrait.src}
                alt={HERO_MEDIA.portrait.alt}
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 66vw, 35vw"
                className="transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute bottom-3 left-3 bg-surface/90 backdrop-blur-md px-2.5 py-1">
                <span className="font-label text-[10px] leading-[14px] tracking-[0.12em] font-semibold text-primary uppercase">
                  Catalogue · Look 01
                </span>
              </div>
            </EditorialReveal>

            {/* Secondary Detail Frame + Curator Notes */}
            <EditorialReveal
              immediate
              variant="quiet-fade"
              delay={0.14}
              className="sm:col-span-4 flex flex-col gap-4"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-high shadow-sm group">
                <ArchiveImage
                  src={HERO_MEDIA.macroTexture.src}
                  alt={HERO_MEDIA.macroTexture.alt}
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 18vw"
                  className="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-primary/5 pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute top-3 right-3 bg-surface/90 backdrop-blur-md px-2 py-0.5">
                  <span className="font-label text-[10px] text-secondary uppercase tracking-tight">
                    Macro Texture
                  </span>
                </div>
              </div>

              <div className="p-4 bg-surface-container-low flex flex-col justify-between flex-grow">
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-[10px] text-secondary uppercase tracking-[0.12em] font-semibold">
                    Curator Notes
                  </span>
                  <p className="font-sans text-[12px] leading-[18px] text-on-surface-variant">
                    Selected garments chosen for distinctive character, unique
                    textile patina, and enduring silhouette quality.
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="font-label text-[11px] text-primary font-semibold tracking-[0.04em] uppercase">
                    Jakarta / Tokyo
                  </span>
                  <CheckCircle2
                    className="w-4 h-4 text-secondary shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* CATEGORY NAVIGATION STRIP */}
      <section className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 pb-6">
        <EditorialReveal variant="quiet-fade">
          <nav
            aria-label="Category Navigation"
            className="w-full overflow-x-auto no-scrollbar border-y border-surface-container-highest/60"
          >
            <div className="flex items-center justify-between gap-6 min-w-max py-3">
              <div className="flex items-center gap-6">
                <span className="font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold text-secondary uppercase">
                  Categories
                </span>
                {categories.map((category) => (
                  <Link
                    key={category.slug}
                    href={`/categories?category=${category.slug}`}
                    className={
                      category.slug === 'all'
                        ? 'font-label text-[12px] leading-4 tracking-[0.08em] uppercase text-primary font-semibold py-1 whitespace-nowrap shrink-0'
                        : 'font-label text-[12px] leading-4 tracking-[0.08em] uppercase text-secondary hover:text-primary transition-colors py-1 whitespace-nowrap shrink-0'
                    }
                  >
                    {category.label}
                  </Link>
                ))}
                {categoriesError ? (
                  <span className="font-label text-[11px] leading-4 tracking-[0.06em] uppercase text-outline whitespace-nowrap shrink-0">
                    Categories unavailable
                  </span>
                ) : categories.length <= 1 ? (
                  <span className="font-label text-[11px] leading-4 tracking-[0.06em] uppercase text-outline whitespace-nowrap shrink-0">
                    No categories added yet
                  </span>
                ) : null}
              </div>
              <Link
                href="/new-arrivals"
                className="font-label text-[12px] leading-4 tracking-[0.08em] uppercase text-primary hover:text-secondary transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                New Arrivals
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </EditorialReveal>
      </section>

      {/* SECTION: JUST DROPPED */}
      <section
        id="just-dropped"
        className="w-full bg-surface-container-low/60 py-12"
      >
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2">
            <EditorialReveal variant="editorial-lift" className="flex flex-col gap-1">
              <span className="font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold text-secondary uppercase">
                Latest Catalogue
              </span>
              <h2 className="font-display text-[28px] sm:text-[32px] leading-[1.15] font-semibold uppercase tracking-[-0.02em] text-primary">
                Just Dropped
              </h2>
            </EditorialReveal>
            <EditorialReveal variant="quiet-fade" delay={0.08}>
              <p className="font-label text-[12px] leading-4 tracking-[0.04em] text-on-surface-variant max-w-sm sm:text-right uppercase">
                New pieces cataloged — archival &amp; preloved finds
              </p>
            </EditorialReveal>
          </div>

          {productsError ? (
            <div className="w-full py-12 px-6 text-center bg-surface border border-surface-container-highest/70">
              <span className="font-label text-[11px] tracking-[0.12em] font-semibold uppercase text-secondary block">
                Connection Issue
              </span>
              <p className="font-sans text-[14px] leading-[22px] text-on-surface-variant mt-1.5">
                Unable to load products from the archive server right now.
              </p>
            </div>
          ) : justDropped.length === 0 ? (
            <div className="w-full py-12 px-6 text-center bg-surface border border-surface-container-highest/70">
              <span className="font-label text-[11px] tracking-[0.12em] font-semibold uppercase text-secondary block">
                Archive Empty
              </span>
              <p className="font-sans text-[14px] leading-[22px] text-on-surface-variant mt-1.5">
                No pieces are currently available in the catalogue.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {justDropped.map((product, idx) => (
                <EditorialReveal
                  key={product.id}
                  variant="card-stagger"
                  delay={0.045 * (idx % 4)}
                >
                  <ProductCard
                    product={product}
                    variant="boxed"
                    badgeStyle="light"
                  />
                </EditorialReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* EDITORIAL INTERLUDE / BRAND ETHOS STRIP */}
      <section className="w-full bg-surface-container-highest/40 py-16">
        <div className="max-w-[1080px] mx-auto px-4 md:px-8 text-center flex flex-col items-center gap-5">
          <div className="flex items-center gap-3">
            <EditorialReveal
              variant="hairline-expand"
              origin="right"
              className="h-px w-10 bg-outline-variant"
            />
            <EditorialReveal variant="quiet-fade" delay={0.06}>
              <span className="font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold text-secondary uppercase">
                Editorial Perspective
              </span>
            </EditorialReveal>
            <EditorialReveal
              variant="hairline-expand"
              origin="left"
              className="h-px w-10 bg-outline-variant"
            />
          </div>
          <EditorialReveal variant="editorial-lift" delay={0.08}>
            <blockquote className="font-display text-[24px] sm:text-[32px] leading-[1.2] font-semibold uppercase tracking-[-0.02em] text-primary max-w-3xl text-balance">
              &ldquo;Every garment has an origin. We curate authentic preloved
              garments for those who value individuality over mass
              production.&rdquo;
            </blockquote>
          </EditorialReveal>
          <EditorialReveal variant="quiet-fade" delay={0.14}>
            <div className="flex flex-wrap items-center justify-center gap-6 pt-2">
              <div className="flex items-center gap-2">
                <Shirt className="w-4 h-4 text-primary stroke-[1.75]" aria-hidden="true" />
                <span className="font-label text-[12px] tracking-[0.04em] text-on-surface-variant uppercase">
                  Preloved Selection
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary stroke-[1.75]" aria-hidden="true" />
                <span className="font-label text-[12px] tracking-[0.04em] text-on-surface-variant uppercase">
                  One-of-a-Kind
                </span>
              </div>
              <div className="flex items-center gap-2">
                <History className="w-4 h-4 text-primary stroke-[1.75]" aria-hidden="true" />
                <span className="font-label text-[12px] tracking-[0.04em] text-on-surface-variant uppercase">
                  Archival Silhouettes
                </span>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* SECTION: CURATED SELECTION / VAULT */}
      <section className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 py-16 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2">
          <EditorialReveal variant="editorial-lift" className="flex flex-col gap-1">
            <span className="font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold text-secondary uppercase">
              Permanent Catalogue
            </span>
            <h2 className="font-display text-[28px] sm:text-[32px] leading-[1.15] font-semibold uppercase tracking-[-0.02em] text-primary">
              Curated Selection · Vault
            </h2>
          </EditorialReveal>
          <EditorialReveal variant="quiet-fade" delay={0.08}>
            <span className="font-label text-[12px] leading-4 tracking-[0.04em] text-secondary uppercase tabular-nums">
              Batch 2025.04 · 0{availableVaultCount} Available
            </span>
          </EditorialReveal>
        </div>

        {productsError ? (
          <div className="w-full py-12 px-6 text-center bg-surface-container-low border border-surface-container-highest/70">
            <span className="font-label text-[11px] tracking-[0.12em] font-semibold uppercase text-secondary block">
              Connection Issue
            </span>
            <p className="font-sans text-[14px] leading-[22px] text-on-surface-variant mt-1.5">
              Unable to load the vault selection right now.
            </p>
          </div>
        ) : vaultSelection.length === 0 ? (
          <div className="w-full py-12 px-6 text-center bg-surface-container-low border border-surface-container-highest/70">
            <span className="font-label text-[11px] tracking-[0.12em] font-semibold uppercase text-secondary block">
              Archive Empty
            </span>
            <p className="font-sans text-[14px] leading-[22px] text-on-surface-variant mt-1.5">
              New curated pieces will appear here once added.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {vaultSelection.map((product, idx) => (
              <EditorialReveal
                key={product.id}
                variant="card-stagger"
                delay={0.045 * (idx % 4)}
              >
                <ProductCard
                  product={product}
                  variant="boxed"
                  badgeStyle="light"
                />
              </EditorialReveal>
            ))}
          </div>
        )}
      </section>

      {/* CLOSING DISPATCH */}
      <section className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 pt-4 pb-16">
        <EditorialReveal variant="quiet-fade">
          <div className="bg-surface-container-high/60 p-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div className="flex flex-col gap-1">
              <span className="font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold text-secondary uppercase">
                Archive Notice
              </span>
              <p className="font-sans text-[14px] leading-[22px] text-primary font-medium">
                ARCHIVE / 01 — All pieces are preloved and one-of-a-kind.
              </p>
            </div>
            <span className="font-label text-[12px] leading-4 tracking-[0.04em] text-on-surface-variant shrink-0 tabular-nums">
              Jakarta · GMT+7
            </span>
          </div>
        </EditorialReveal>
      </section>
    </div>
  );
}
