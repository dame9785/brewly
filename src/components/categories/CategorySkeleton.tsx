export default function CategorySkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="border-border bg-surface overflow-hidden rounded-xl border">
          {/* Image skeleton */}
          <div className="bg-surface-muted aspect-[16/10] w-full animate-pulse" />

          {/* Category information skeleton */}
          <div className="space-y-3 p-5">
            <div className="bg-surface-muted h-5 w-2/3 animate-pulse rounded" />

            <div className="bg-surface-muted h-3 w-full animate-pulse rounded" />

            <div className="bg-surface-muted h-3 w-4/5 animate-pulse rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}
