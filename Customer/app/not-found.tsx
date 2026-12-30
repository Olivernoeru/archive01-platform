import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 py-28 flex flex-col items-center justify-center text-center">
      <span className="font-label text-[11px] leading-4 tracking-[0.12em] font-semibold text-secondary uppercase mb-3">
        Archive · 404
      </span>
      <h1 className="font-display text-[32px] sm:text-[42px] leading-[1.1] font-bold uppercase tracking-[-0.02em] text-primary max-w-lg text-balance">
        Artifact Not Found
      </h1>
      <p className="font-sans text-[14px] leading-[22px] text-on-surface-variant max-w-md mt-3 mb-8">
        This catalog record may have been removed or the URL is incorrect.
        Return to the active archive to explore available pieces.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 h-[48px] px-7 bg-primary text-on-primary font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold uppercase hover:bg-inverse-surface transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        Return Home
      </Link>
    </div>
  );
}
