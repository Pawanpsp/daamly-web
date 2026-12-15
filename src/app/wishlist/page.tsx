'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { useWishlist, useRemoveFromWishlist } from '@/lib/api';
import { useAuthStore } from '@/lib/authStore';
import { GridSkeleton } from '@/components/Skeletons';

export default function WishlistPage() {
  const user = useAuthStore((s) => s.user);
  const { data: items, isLoading } = useWishlist();
  const removeItem = useRemoveFromWishlist();

  if (!user) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-2xl font-semibold">Sign in to track prices</h1>
        <p className="mt-3 text-ink/60">Your wishlist and price-drop alerts live on your account.</p>
        <Link
          href="/login"
          className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper"
        >
          Sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="font-display text-3xl font-semibold">Your wishlist</h1>
      <p className="mt-2 text-ink/60">We&apos;ll alert you the moment any of these drop in price.</p>

      <div className="mt-10">
        {isLoading ? (
          <GridSkeleton count={4} />
        ) : items && items.length > 0 ? (
          <div className="divide-y divide-line rounded-xl border border-line">
            {items.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between gap-4 p-5"
              >
                <Link href={`/product/${item.product.id}`} className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-lg bg-paper">
                    {item.product.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        className="h-full w-full object-contain p-2"
                      />
                    ) : null}
                  </div>
                  <div>
                    <p className="font-medium">{item.product.name}</p>
                    <p className="text-sm text-ink/50">
                      ₹{item.product.lowestPrice.toLocaleString('en-IN')}
                      {item.targetPrice
                        ? ` · alert below ₹${item.targetPrice.toLocaleString('en-IN')}`
                        : ''}
                    </p>
                  </div>
                </Link>
                <button
                  onClick={() => removeItem.mutate(item.id)}
                  className="rounded-full p-2 text-ink/40 hover:bg-clay/10 hover:text-clay"
                  aria-label="Stop tracking"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-line p-12 text-center text-ink/50">
            Nothing tracked yet. Find a product and tap &quot;Track this price&quot; to add it here.
          </div>
        )}
      </div>
    </div>
  );
}
