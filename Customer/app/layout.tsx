import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { FloatingDock } from '@/components/floating-dock';
import { MotionProvider } from '@/components/motion-provider';

export const metadata: Metadata = {
  title: 'ARCHIVE / 01 — Curated Preloved Garments',
  description:
    'Curated vintage garments, archival silhouettes, and selected one-of-one preloved pieces. Restored, verified, and cataloged for the contemporary wardrobe.',
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
  },
  openGraph: {
    title: 'ARCHIVE / 01 — Curated Preloved Garments',
    description:
      'Curated vintage garments, archival silhouettes, and selected one-of-one preloved pieces. Restored, verified, and cataloged for the contemporary wardrobe.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ARCHIVE / 01 — Curated Preloved Garments',
    description:
      'Curated vintage garments, archival silhouettes, and selected one-of-one preloved pieces. Restored, verified, and cataloged for the contemporary wardrobe.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="bg-surface font-sans text-on-surface antialiased selection:bg-primary selection:text-surface min-h-screen flex flex-col"
      >
        <MotionProvider>
          <SiteHeader />
          <main className="w-full pt-16 bg-surface flex-1">{children}</main>
          <SiteFooter />
          <FloatingDock />
        </MotionProvider>
      </body>
    </html>
  );
}
