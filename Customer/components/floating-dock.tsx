'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { Home, LayoutGrid, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const DOCK_ITEMS = [
  { href: '/', label: 'Home', icon: Home, match: (p: string) => p === '/' },
  {
    href: '/categories?category=all',
    label: 'Categories',
    icon: LayoutGrid,
    match: (p: string) => p.startsWith('/categories'),
  },
  {
    href: '/new-arrivals',
    label: 'New',
    icon: Sparkles,
    match: (p: string) => p.startsWith('/new-arrivals'),
  },
];

export function FloatingDock() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav
        aria-label="Bottom Navigation"
        className="pointer-events-auto relative flex items-center gap-1 sm:gap-2 p-1.5 rounded-full bg-surface/92 backdrop-blur-xl border border-outline-variant/50 shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
      >
        {DOCK_ITEMS.map((item) => {
          const isActive = item.match(pathname);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'relative flex flex-col items-center justify-center min-w-[72px] sm:min-w-[80px] min-h-[44px] py-1.5 px-3 rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                isActive
                  ? 'text-primary font-semibold'
                  : 'text-secondary hover:text-primary'
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="dock-active-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-surface-container shadow-sm"
                />
              )}
              <Icon className="relative z-10 w-[18px] h-[18px] stroke-[1.75]" aria-hidden="true" />
              <span className="relative z-10 font-label text-[9px] leading-none tracking-[0.1em] uppercase mt-1">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
