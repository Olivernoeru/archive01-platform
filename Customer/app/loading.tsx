export default function HomeLoading() {
  return (
    <div
      role="status"
      aria-label="Loading ARCHIVE / 01"
      className="flex flex-col w-full"
    >
      {/* Hero Skeleton */}
      <section className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 pt-8 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between pr-0 lg:pr-10 py-2 gap-8">
            <div className="space-y-4">
              <div className="archive-skeleton h-3 w-48" />
              <div className="archive-skeleton h-12 w-full max-w-md" />
              <div className="archive-skeleton h-12 w-4/5 max-w-sm" />
              <div className="archive-skeleton h-4 w-full max-w-md mt-4" />
              <div className="archive-skeleton h-4 w-3/4 max-w-sm" />
            </div>
            <div className="flex gap-3">
              <div className="archive-skeleton h-11 w-48" />
              <div className="archive-skeleton h-11 w-36" />
            </div>
          </div>
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
            <div className="sm:col-span-8 archive-skeleton aspect-[3/4]" />
            <div className="sm:col-span-4 flex flex-col gap-4">
              <div className="archive-skeleton aspect-[4/5]" />
              <div className="archive-skeleton h-24 w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Category Strip Skeleton */}
      <div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 pb-6">
        <div className="flex items-center gap-6 py-3 border-y border-surface-container-highest/60 overflow-hidden">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="archive-skeleton h-4 w-20 shrink-0" />
          ))}
        </div>
      </div>

      {/* Just Dropped Grid Skeleton */}
      <section className="w-full bg-surface-container-low/60 py-12">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col gap-6">
          <div className="space-y-2">
            <div className="archive-skeleton h-3 w-32" />
            <div className="archive-skeleton h-8 w-52" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="flex flex-col bg-surface p-3 gap-3 border border-surface-container-highest/40"
              >
                <div className="archive-skeleton w-full aspect-[3/4]" />
                <div className="archive-skeleton h-3 w-20" />
                <div className="archive-skeleton h-4 w-4/5" />
                <div className="archive-skeleton h-3 w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
