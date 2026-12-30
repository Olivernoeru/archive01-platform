'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  RefreshCw,
  Search,
  SearchX,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  ALL_CATEGORY_META,
  getCategoryMeta,
  type CategoryMeta,
  type CategorySlug,
  type Product,
} from '@/lib/catalog';
import { ProductCard } from '@/components/product-card';
import { EditorialReveal } from '@/components/editorial-reveal';
import { cn } from '@/lib/utils';

interface CategoryBrowserProps {
  initialProducts: Product[];
  initialCategories: CategoryMeta[];
  productsError?: boolean;
  categoriesError?: boolean;
}

export function CategoryBrowser({
  initialProducts,
  initialCategories,
  productsError = false,
  categoriesError = false,
}: CategoryBrowserProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawCategory = searchParams.get('category');

  const categories = useMemo(
    () =>
      initialCategories.length > 0 ? initialCategories : [ALL_CATEGORY_META],
    [initialCategories]
  );

  const activeCategory: CategorySlug = categories.some(
    (c) => c.slug === rawCategory
  )
    ? (rawCategory as CategorySlug)
    : 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const meta = getCategoryMeta(activeCategory, categories);

  const categoryProducts = useMemo(() => {
    if (activeCategory === 'all') return initialProducts;
    return initialProducts.filter(
      (product) =>
        product.categoryId !== null &&
        String(product.categoryId) === activeCategory
    );
  }, [initialProducts, activeCategory]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return categoryProducts;
    return categoryProducts.filter((product) => {
      const haystack = [
        product.title,
        product.kicker,
        product.categoryName,
        product.sku,
        product.color,
        product.sizeLabel,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [categoryProducts, searchQuery]);

  const handleCategorySelect = (slug: CategorySlug) => {
    setSearchQuery('');
    router.replace(`/categories?category=${slug}`, { scroll: false });
  };

  const countPadded = String(filteredProducts.length).padStart(2, '0');
  const isCategoryEmpty = categoryProducts.length === 0;
  const isSearchEmpty =
    !isCategoryEmpty &&
    filteredProducts.length === 0 &&
    searchQuery.trim().length > 0;

  return (
    <div className="flex flex-col w-full pb-16">
      {/* Editorial Category Masthead & Strip */}
      <section className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 pt-10 pb-6">
        <header className="pb-6 flex flex-col max-w-3xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold text-secondary uppercase tabular-nums">
              Archive Category · {countPadded}{' '}
              {filteredProducts.length === 1 ? 'Artifact' : 'Artifacts'}
            </span>
          </div>
          <h1 className="font-display text-[32px] md:text-[48px] leading-[1.08] font-bold text-primary tracking-[-0.03em] uppercase text-balance">
            {meta.heading}
          </h1>
          <p className="font-sans text-[14px] md:text-[15px] leading-[22px] text-on-surface-variant mt-3">
            {meta.description}
          </p>
        </header>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2 border-b border-surface-container-highest/60">
          <nav
            aria-label="Category Filter Tabs"
            className="w-full lg:w-auto overflow-x-auto no-scrollbar"
          >
            <div className="flex items-center gap-6 min-w-max py-2">
              {categories.map((category) => {
                const isActive = category.slug === activeCategory;
                return (
                  <button
                    key={category.slug}
                    type="button"
                    onClick={() => handleCategorySelect(category.slug)}
                    className={cn(
                      'relative font-label text-[12px] leading-4 tracking-[0.08em] uppercase py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                      isActive
                        ? 'text-primary font-semibold'
                        : 'text-secondary hover:text-primary'
                    )}
                  >
                    {category.label}
                    {isActive && (
                      <motion.span
                        layoutId="category-tab-underline"
                        transition={{
                          type: 'spring',
                          stiffness: 450,
                          damping: 36,
                        }}
                        className="absolute -bottom-[9px] left-0 right-0 h-[2px] bg-primary"
                      />
                    )}
                  </button>
                );
              })}
              {categoriesError && (
                <span className="font-label text-[11px] leading-4 tracking-[0.06em] uppercase text-outline whitespace-nowrap shrink-0">
                  Unable to sync categories
                </span>
              )}
            </div>
          </nav>

          <div className="relative w-full lg:w-72 shrink-0 pb-2 lg:pb-0">
            <Search
              className="w-[17px] h-[17px] text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={meta.searchPlaceholder}
              aria-label={`Search ${meta.heading} products`}
              className="w-full h-10 pl-9 pr-9 bg-surface-container-low border border-outline-variant/60 focus:border-primary focus:outline-none font-label text-[12px] leading-4 tracking-[0.02em] text-primary placeholder:text-outline rounded-none transition-colors"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-secondary hover:text-primary p-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Grid / Error / Empty / Search Empty States */}
      <div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 pt-4">
        {productsError ? (
          <div className="w-full py-24 flex flex-col items-center justify-center text-center bg-surface-container-lowest border-y border-surface-container-highest px-6">
            <div className="w-16 h-16 flex items-center justify-center mb-6 bg-surface-container text-primary">
              <AlertCircle className="w-7 h-7 stroke-[1.5]" aria-hidden="true" />
            </div>
            <span className="font-label text-[11px] leading-4 tracking-[0.12em] text-secondary uppercase mb-2">
              Archive 01 · Connection Error
            </span>
            <h2 className="font-display text-[22px] leading-7 uppercase text-primary font-bold max-w-md">
              Unable to load archive
            </h2>
            <p className="font-sans text-[14px] leading-[22px] text-secondary max-w-md mt-2 mb-8">
              We could not reach the catalogue server. Please ensure the backend
              is running and try again.
            </p>
            <button
              type="button"
              onClick={() => router.refresh()}
              className="inline-flex items-center justify-center gap-2 h-[48px] px-7 bg-primary text-on-primary font-label text-[11px] leading-[14px] uppercase tracking-[0.12em] font-semibold hover:bg-inverse-surface transition-colors cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              Try Again
            </button>
          </div>
        ) : isCategoryEmpty ? (
          <div className="w-full py-24 flex flex-col items-center justify-center text-center bg-surface-container-lowest border-y border-surface-container-highest px-6">
            <div className="w-16 h-16 flex items-center justify-center mb-6 bg-surface-container text-primary">
              <ShoppingBag className="w-7 h-7 stroke-[1.5]" aria-hidden="true" />
            </div>
            <span className="font-label text-[11px] leading-4 tracking-[0.12em] text-secondary uppercase mb-2">
              Archive 01 · Selection Empty
            </span>
            <h2 className="font-display text-[22px] leading-7 uppercase text-primary font-bold max-w-md">
              No pieces in this category yet
            </h2>
            <p className="font-sans text-[14px] leading-[22px] text-secondary max-w-md mt-2 mb-8">
              Artifacts for this selection are currently undergoing fiber
              inspection, authentication, and studio documentation. Explore our
              latest drop in the meantime.
            </p>
            <Link
              href="/new-arrivals"
              className="inline-flex items-center justify-center gap-2 h-[48px] px-7 bg-primary text-on-primary font-label text-[11px] leading-[14px] uppercase tracking-[0.12em] font-semibold hover:bg-inverse-surface transition-colors whitespace-nowrap"
            >
              View New Arrivals
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        ) : isSearchEmpty ? (
          <div className="w-full py-20 flex flex-col items-center justify-center text-center bg-surface-container-lowest border-y border-surface-container-highest px-6">
            <div className="w-14 h-14 flex items-center justify-center mb-5 bg-surface-container text-primary">
              <SearchX className="w-6 h-6 stroke-[1.5]" aria-hidden="true" />
            </div>
            <span className="font-label text-[11px] leading-4 tracking-[0.12em] text-secondary uppercase mb-2 tabular-nums">
              Search · 0 Results
            </span>
            <h2 className="font-display text-[22px] leading-7 uppercase text-primary font-bold max-w-md">
              No products found
            </h2>
            <p className="font-sans text-[14px] leading-[22px] text-secondary max-w-md mt-2 mb-8">
              No pieces in {meta.label} matched{' '}
              <span className="text-primary font-semibold">
                &ldquo;{searchQuery.trim()}&rdquo;
              </span>
              .
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="inline-flex items-center justify-center h-[48px] px-8 bg-primary text-on-primary font-label text-[11px] leading-[14px] uppercase tracking-[0.12em] font-semibold hover:bg-inverse-surface transition-colors cursor-pointer whitespace-nowrap"
            >
              Show All {meta.label}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {filteredProducts.map((product, idx) => (
              <EditorialReveal
                key={product.id}
                variant="card-stagger"
                delay={0.04 * (idx % 3)}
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

        <div className="mt-16 pb-6 flex flex-col items-center justify-center text-center">
          <span className="font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold text-secondary uppercase">
            ARCHIVE / 01 — Preloved Garments · One-of-One · All Artifacts Final
            Sale · © 2025
          </span>
          <div className="w-8 h-px bg-secondary/30 mt-3" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

export function CategoryGridSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading archive categories"
      className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 pt-10 pb-16"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
        <div className="space-y-3 max-w-xl w-full">
          <div className="archive-skeleton h-3 w-44" />
          <div className="archive-skeleton h-10 w-64" />
          <div className="archive-skeleton h-4 w-full" />
        </div>
        <div className="archive-skeleton h-10 w-full md:w-72 shrink-0" />
      </div>
      <div className="flex items-center gap-6 py-3 mb-6 border-y border-surface-container-highest/60 overflow-hidden">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div key={idx} className="archive-skeleton h-4 w-20 shrink-0" />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="flex flex-col">
            <div className="archive-skeleton w-full aspect-[3/4]" />
            <div className="flex flex-col pt-3 gap-2">
              <div className="archive-skeleton h-3 w-24" />
              <div className="archive-skeleton h-5 w-4/5" />
              <div className="archive-skeleton h-3 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
