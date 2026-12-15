'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { SearchBar } from '@/components/SearchBar';
import { DealCard } from '@/components/DealCard';
import { GridSkeleton } from '@/components/Skeletons';
import { useDeals } from '@/lib/api';
import { mockCoupons } from '@/lib/mockData';
import { BellRing, Ticket } from 'lucide-react';

// A single illustrative example used only for the hero's one orchestrated
// reveal animation — real data on every other page comes from useDeals()/useSearch().
const heroExample = {
  name: 'iPhone 15, 128GB',
  tags: [
    { retailer: 'Croma', price: 72900 },
    { retailer: 'Flipkart', price: 69999 },
    { retailer: 'Amazon', price: 68499 },
  ],
};

export default function HomePage() {
  const { data: deals, isLoading } = useDeals();
  const lowest = Math.min(...heroExample.tags.map((t) => t.price));
  const sortedTags = [...heroExample.tags].sort((a, b) => a.price - b.price);

  return (
    <div>
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:pt-24">
        <div className="grid items-center gap-16 md:grid-cols-2">
          <div>
            <h1 className="font-display text-4xl font-semibold leading-[1.1] md:text-5xl">
              Know the real price before you tap buy.
            </h1>
            <p className="mt-6 max-w-md text-lg text-ink/60">
              Daamly checks Amazon, Flipkart, Myntra and 11 more Indian stores at once, so the
              price you see is the price you&apos;d actually find — not a guess.
            </p>
            <div className="mt-8">
              <SearchBar large />
            </div>
            <div className="mt-6 flex gap-8 text-sm text-ink/50">
              <span>14 retailers tracked</span>
              <span>Price history on every product</span>
            </div>
          </div>

          <div className="relative">
            <p className="mb-3 text-sm text-ink/50">{heroExample.name}</p>
            <div className="space-y-3">
              {sortedTags.map((tag, i) => (
                <motion.div
                  key={tag.retailer}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.15, ease: 'easeOut' }}
                  className={`flex items-center justify-between rounded-xl border px-5 py-4 ${
                    tag.price === lowest ? 'border-teal bg-teal/5' : 'border-line bg-white'
                  }`}
                >
                  <span className="font-medium">{tag.retailer}</span>
                  <span className="flex items-center gap-2">
                    {tag.price === lowest && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.9, type: 'spring', stiffness: 300 }}
                        className="rounded-full bg-teal px-2.5 py-0.5 text-xs font-medium text-white"
                      >
                        Lowest
                      </motion.span>
                    )}
                    <span className="font-display text-lg font-semibold">
                      ₹{tag.price.toLocaleString('en-IN')}
                    </span>
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-5 md:grid-cols-[1fr_1.5fr]">
          <div className="rounded-2xl bg-teal p-7 text-white">
            <BellRing className="h-6 w-6 text-marigold" />
            <h2 className="mt-5 font-display text-2xl font-semibold">Let a better price find you.</h2>
            <p className="mt-3 text-sm leading-6 text-white/75">Save any product, choose a target, and get notified when the price drops or a new offer is verified.</p>
            <Link href="/wishlist" className="mt-6 inline-block rounded-full bg-white px-4 py-2 text-sm font-medium text-teal">Set up alerts</Link>
          </div>
          <div className="rounded-2xl border border-line bg-white p-7">
            <div className="flex items-center gap-2"><Ticket className="h-5 w-5 text-clay" /><h2 className="font-display text-xl font-semibold">Offers worth using</h2></div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {mockCoupons.map((coupon) => <div key={coupon.id} className="rounded-xl bg-paper p-3"><p className="text-xs text-ink/55">{coupon.platformName}</p><p className="mt-1 font-mono text-sm font-semibold tracking-wide">{coupon.code}</p><p className="mt-1 text-xs leading-4 text-ink/55">{coupon.description}</p></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-display text-2xl font-semibold">Today&apos;s best drops</h2>
            <Link href="/deals" className="text-sm font-medium text-teal hover:underline">
              See all deals
            </Link>
          </div>
          {isLoading ? (
            <GridSkeleton count={4} />
          ) : deals && deals.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {deals.slice(0, 8).map((deal, i) => (
                <DealCard key={deal.id} deal={deal} index={i} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-ink/50">
              No live deals yet — once the price-collection engine has a few cycles of data,
              today&apos;s drops will show up here.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
