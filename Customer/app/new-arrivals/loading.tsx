export default function NewArrivalsLoading() {
  return (
    <div
      role="status"
      aria-label="Loading new arrivals"
      className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 pb-16"
    >
      <div className="pt-10 pb-10 flex flex-col gap-3 max-w-3xl">
        <div className="archive-skeleton h-3 w-48" />
        <div className="archive-skeleton h-12 w-full max-w-xl" />
        <div className="archive-skeleton h-4 w-72" />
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
