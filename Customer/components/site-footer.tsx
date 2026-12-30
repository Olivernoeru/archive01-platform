export function SiteFooter() {
  return (
    <footer className="w-full bg-surface border-t border-surface-container pb-28 pt-10">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col md:flex-row items-baseline justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-display text-[18px] leading-6 font-medium uppercase tracking-tight text-primary">
            ARCHIVE / 01
          </span>
          <p className="font-sans text-[12px] leading-[18px] tracking-[0.01em] text-on-surface-variant max-w-sm">
            Curated single-owner archival garments, historical streetwear, and
            preserved runway silhouettes.
          </p>
        </div>
        <div className="flex flex-col md:items-end gap-1">
          <span className="font-label text-[11px] leading-[14px] tracking-[0.12em] font-semibold text-secondary uppercase">
            Preloved Garments · One-of-One
          </span>
          <span className="font-label text-[12px] leading-4 tracking-[0.04em] text-outline tabular-nums">
            All Artifacts Final Sale · © 2025
          </span>
        </div>
      </div>
    </footer>
  );
}
