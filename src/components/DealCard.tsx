'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Deal } from '@/lib/types';

export function DealCard({ deal, index = 0 }: { deal: Deal; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
    >
      <Link
        href={`/product/${deal.product.id}`}
        className="group block overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-[0_12px_24px_-12px_rgba(23,19,15,0.18)]"
      >
        <div className="relative aspect-[4/3] bg-paper">
          {deal.product.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={deal.product.imageUrl}
              alt={deal.product.name}
              className="h-full w-full object-contain p-6"
            />
          ) : null}
          <span className="absolute left-3 top-3 rounded-full bg-marigold px-3 py-1 text-xs font-semibold text-ink">
            {deal.discountPercent}% off
          </span>
        </div>
        <div className="p-4">
          <p className="text-xs uppercase text-ink/50">{deal.product.brand}</p>
          <h3 className="mt-1 line-clamp-2 font-medium">{deal.product.name}</h3>
          <p className="mt-2 font-display text-lg font-semibold">
            ₹{deal.product.lowestPrice.toLocaleString('en-IN')}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
