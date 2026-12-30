import { Suspense } from 'react';
import type { Metadata } from 'next';
import {
  CategoryBrowser,
  CategoryGridSkeleton,
} from '@/components/category-browser';
import { getCatalogSnapshot } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Categories — ARCHIVE / 01',
  description:
    'Browse curated vintage garments and archival preloved pieces across all live archive categories.',
};

export const dynamic = 'force-dynamic';

export default async function CategoriesPage() {
  const { products, categories, productsError, categoriesError } =
    await getCatalogSnapshot();

  return (
    <Suspense fallback={<CategoryGridSkeleton />}>
      <CategoryBrowser
        initialProducts={products}
        initialCategories={categories}
        productsError={productsError}
        categoriesError={categoriesError}
      />
    </Suspense>
  );
}
