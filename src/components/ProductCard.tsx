'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import type { Product } from '@/lib/types';
import { useAuthStore } from '@/lib/authStore';
import { useAddToWishlist } from '@/lib/api';

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const user = useAuthStore((s) => s.user);
  const addToWishlist = useAddToWishlist();
  const savings = product.highestPrice - product.lowestPrice;
  const savingsPercent =
    product.highestPrice > 0 ? Math.round((savings / product.highestPrice) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
      className="group relative rounded-2xl border border-line bg-white p-4 transition hover:-translate-y-1 hover:shadow-[0_12px_24px_-12px_rgba(23,19,15,0.18)]"
    >
      <button
        onClick={(e) => {
          e.preventDefault();
          if (user) addToWishlist.mutate({ productId: product.id });
        }}
        className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 opacity-0 shadow transition group-hover:opacity-100"
        aria-label="Track this price"
      >
        <Heart className="h-4 w-4" />
      </button>
      <Link href={`/product/${product.id}`}>
        <div className="aspect-square overflow-hidden rounded-xl bg-paper">
          {product.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-full w-full object-contain p-4"
            />
          ) : null}
        </div>
        <div className="mt-4">
          <p className="text-xs uppercase text-ink/50">{product.brand}</p>
          <h3 className="mt-1 line-clamp-2 font-medium leading-snug">{product.name}</h3>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-xl font-semibold">
              ₹{product.lowestPrice.toLocaleString('en-IN')}
            </span>
            {savingsPercent > 0 && (
              <span className="text-xs text-ink/40 line-through">
                ₹{product.highestPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
          {savingsPercent > 0 && (
            <span className="mt-2 inline-block rounded-full bg-teal/10 px-2.5 py-1 text-xs font-medium text-teal">
              {product.retailers.length} retailers · save up to {savingsPercent}%
            </span>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
