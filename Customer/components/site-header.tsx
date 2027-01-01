'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { BrandWordmark } from '@/components/brand-wordmark';

const HEADER_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/categories', label: 'Categories' },
  { href: '/new-arrivals', label: 'New Arrivals' },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-surface/85 backdrop-blur-xl border-b border-surface-container-highest/60">
      <div className="h-16 max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 flex items-center justify-between gap-4 md:gap-8">
        <Link
          href="/"
          aria-label="ARCHIVE / 01 — Home"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <BrandWordmark className="block w-[156px] sm:w-[176px] md:w-[188px] h-auto" />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6"
        >
          {HEADER_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'font-label text-[12px] leading-4 tracking-[0.06em] uppercase whitespace-nowrap shrink-0 py-1 transition-colors border-b',
                  isActive
                    ? 'text-primary font-semibold border-primary'
                    : 'text-secondary border-transparent hover:text-primary hover:border-outline-variant'
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/categories?category=all"
          className="font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold uppercase text-primary whitespace-nowrap shrink-0 px-3.5 py-2 border border-outline-variant/70 hover:bg-primary hover:text-on-primary hover:border-primary transition-colors"
        >
          Browse Catalogue
        </Link>
      </div>
    </header>
  );
}
