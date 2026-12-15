export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-line bg-white p-4">
      <div className="aspect-square rounded-xl bg-line/60" />
      <div className="mt-4 space-y-2">
        <div className="h-3 w-1/3 rounded bg-line/60" />
        <div className="h-4 w-full rounded bg-line/60" />
        <div className="h-5 w-1/2 rounded bg-line/60" />
      </div>
    </div>
  );
}

export function GridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
