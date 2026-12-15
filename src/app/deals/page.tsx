'use client';

import { DealCard } from '@/components/DealCard';
import { GridSkeleton } from '@/components/Skeletons';
import { useDeals } from '@/lib/api';

export default function DealsPage() {
  const { data: deals, isLoading } = useDeals();

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="font-display text-3xl font-semibold">Today&apos;s best drops</h1>
      <p className="mt-2 text-ink/60">
        Curated from live price movements across every retailer we track.
      </p>

      <div className="mt-10">
        {isLoading ? (
          <GridSkeleton count={12} />
        ) : deals && deals.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {deals.map((deal, i) => (
              <DealCard key={deal.id} deal={deal} index={i} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-ink/50">No deals live right now — check back soon.</p>
        )}
      </div>
    </div>
  );
}
