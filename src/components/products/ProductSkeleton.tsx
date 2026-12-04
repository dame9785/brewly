export default function ProductSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="border-border bg-surface overflow-hidden rounded-xl border">
          {/* Image skeleton */}
          <div className="bg-surface-muted aspect-square w-full animate-pulse" />

          {/* Product information skeleton */}
          <div className="space-y-3 p-4">
            <div className="bg-surface-muted h-3 w-1/3 animate-pulse rounded" />

            <div className="bg-surface-muted h-5 w-3/4 animate-pulse rounded" />

            <div className="bg-surface-muted h-4 w-1/2 animate-pulse rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}
