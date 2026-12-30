export default function ProductDetailLoading() {
  return (
    <div
      role="status"
      aria-label="Loading product details"
      className="flex flex-col w-full"
    >
      {/* Breadcrumb Skeleton */}
      <div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 py-4 flex items-center justify-between gap-4">
        <div className="archive-skeleton h-4 w-44" />
        <div className="archive-skeleton h-3 w-24" />
      </div>

      {/* Main Split Layout Skeleton */}
      <div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Gallery Column */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="archive-skeleton w-full aspect-[3/4]" />
            <div className="grid grid-cols-4 gap-3">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="archive-skeleton aspect-[3/4]" />
              ))}
            </div>
          </div>

          {/* Info Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="space-y-3">
              <div className="archive-skeleton h-3 w-36" />
              <div className="archive-skeleton h-10 w-4/5" />
              <div className="archive-skeleton h-7 w-40" />
            </div>
            <div className="h-px w-full bg-surface-container-highest/60" />
            <div className="space-y-2.5">
              <div className="archive-skeleton h-4 w-full" />
              <div className="archive-skeleton h-4 w-11/12" />
              <div className="archive-skeleton h-4 w-3/4" />
            </div>
            <div className="archive-skeleton h-12 w-full" />
            <div className="archive-skeleton h-20 w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
