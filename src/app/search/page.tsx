'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SearchBar } from '@/components/SearchBar';
import { ProductCard } from '@/components/ProductCard';
import { GridSkeleton } from '@/components/Skeletons';
import { useSearch } from '@/lib/api';

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-6 py-12">
          <GridSkeleton />
        </div>
      }
    >
      <SearchPageContent />
    </Suspense>
  );
}

function SearchPageContent() {
  const params = useSearchParams();
  const q = params.get('q') || '';
  const { data: results, isLoading, isError } = useSearch(q);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <SearchBar initialQuery={q} large />
      <div className="mt-10">
        {!q ? (
          <p className="text-sm text-ink/50">
            Search for a product to compare prices across every retailer we track.
          </p>
        ) : isLoading ? (
          <GridSkeleton />
        ) : isError ? (
          <p className="text-sm text-clay">
            Couldn&apos;t reach the price-comparison service just now. Try again in a moment.
          </p>
        ) : results && results.length > 0 ? (
          <>
            <p className="mb-6 text-sm text-ink/50">
              {results.length} results for &quot;{q}&quot;
            </p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {results.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </>
        ) : (
          <p className="text-sm text-ink/50">
            No results for &quot;{q}&quot; yet — try a different search term.
          </p>
        )}
      </div>
    </div>
  );
}
