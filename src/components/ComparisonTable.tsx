'use client';

import { motion } from 'framer-motion';
import type { RetailerPrice } from '@/lib/types';

export function ComparisonTable({ retailers }: { retailers: RetailerPrice[] }) {
  const sorted = [...retailers].sort((a, b) => a.price - b.price);
  const lowest = sorted[0]?.price;

  return (
    <div className="divide-y divide-line overflow-hidden rounded-xl border border-line">
      {sorted.map((r, i) => {
        const isLowest = r.price === lowest;
        return (
          <motion.a
            key={r.platformId}
            href={r.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.06 }}
            className={`flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-paper ${
              isLowest ? 'bg-teal/5' : ''
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="font-medium">{r.platformName}</span>
              {isLowest && (
                <span className="rounded-full bg-teal px-2.5 py-0.5 text-xs font-medium text-white">
                  Lowest price
                </span>
              )}
              {!r.inStock && (
                <span className="rounded-full bg-clay/10 px-2.5 py-0.5 text-xs font-medium text-clay">
                  Out of stock
                </span>
              )}
            </div>
            <div className="flex items-center gap-4">
              {r.cashbackPercent ? (
                <span className="hidden text-xs text-ink/50 sm:inline">
                  {r.cashbackPercent}% cashback
                </span>
              ) : null}
              {r.deliveryEstimate && (
                <span className="hidden text-xs text-ink/50 sm:inline">{r.deliveryEstimate}</span>
              )}
              <span className="font-display text-lg font-semibold">
                ₹{r.price.toLocaleString('en-IN')}
              </span>
            </div>
          </motion.a>
        );
      })}
    </div>
  );
}
