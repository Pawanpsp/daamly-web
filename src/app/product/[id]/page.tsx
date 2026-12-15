'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { BellRing, Heart } from 'lucide-react';
import { useState } from 'react';
import { ComparisonTable } from '@/components/ComparisonTable';
import { PriceHistoryChart } from '@/components/PriceHistoryChart';
import { useProduct, usePriceHistory, useAddToWishlist } from '@/lib/api';
import { useAuthStore } from '@/lib/authStore';

export default function ProductPage() {
  const params = useParams();
  const id = params.id as string;
  const { data: product, isLoading } = useProduct(id);
  const { data: history } = usePriceHistory(id);
  const user = useAuthStore((s) => s.user);
  const addToWishlist = useAddToWishlist();
  const [targetPrice, setTargetPrice] = useState('');

  if (isLoading) {
    return <div className="mx-auto max-w-5xl px-6 py-16 text-sm text-ink/50">Loading…</div>;
  }
  if (!product) {
    return (
      <div className="mx-auto max-w-5xl px-6 py-16 text-sm text-ink/50">
        We couldn&apos;t find that product.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <div className="grid gap-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="aspect-square rounded-2xl border border-line bg-white"
        >
          {product.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-full w-full object-contain p-10"
            />
          ) : null}
        </motion.div>

        <div>
          <p className="text-xs uppercase text-ink/50">{product.brand}</p>
          <h1 className="mt-1 font-display text-3xl font-semibold leading-tight">{product.name}</h1>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-display text-3xl font-semibold text-teal">
              ₹{product.lowestPrice.toLocaleString('en-IN')}
            </span>
            <span className="text-sm text-ink/50">
              lowest, across {product.retailers.length} retailers
            </span>
          </div>

          <div className="mt-6 rounded-2xl border border-line bg-white p-4">
            <div className="flex items-center gap-2 text-sm font-medium"><BellRing className="h-4 w-4 text-teal" /> Price-drop alert</div>
            <p className="mt-1 text-xs text-ink/55">We’ll notify you when this reaches your target or a verified offer appears.</p>
            <div className="mt-3 flex gap-2">
              <input value={targetPrice} onChange={(e) => setTargetPrice(e.target.value.replace(/\D/g, ''))} inputMode="numeric" placeholder={`Target below ₹${product.lowestPrice.toLocaleString('en-IN')}`} className="min-w-0 flex-1 rounded-lg border border-line px-3 py-2 text-sm outline-none focus:border-ink" />
              <button onClick={() => user && addToWishlist.mutate({ productId: product.id, targetPrice: targetPrice ? Number(targetPrice) : undefined })} disabled={!user || addToWishlist.isPending} className="flex shrink-0 items-center gap-2 rounded-lg bg-ink px-4 py-2 text-sm font-medium text-paper disabled:opacity-50">
                <Heart className="h-4 w-4" /> {user ? (addToWishlist.isSuccess ? 'Alert set' : 'Track') : 'Sign in'}
              </button>
            </div>
          </div>

          <div className="mt-10">
            <h2 className="mb-4 font-display text-xl font-semibold">Price history</h2>
            <PriceHistoryChart data={history || []} />
          </div>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="mb-4 font-display text-xl font-semibold">Compare across retailers</h2>
        <ComparisonTable retailers={product.retailers} />
      </div>
    </div>
  );
}
