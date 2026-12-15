'use client';

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import type { PriceHistoryPoint } from '@/lib/types';

export function PriceHistoryChart({ data }: { data: PriceHistoryPoint[] }) {
  if (!data || data.length === 0) {
    return (
      <div className="flex h-56 items-center justify-center rounded-xl border border-dashed border-line text-sm text-ink/40">
        Not enough history yet — check back after a few price checks.
      </div>
    );
  }

  return (
    <div className="h-56 rounded-xl border border-line p-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="#E4E1D8" vertical={false} />
          <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#17130F99' }} axisLine={false} tickLine={false} />
          <YAxis
            tick={{ fontSize: 11, fill: '#17130F99' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `₹${v.toLocaleString('en-IN')}`}
            width={64}
          />
          <Tooltip
            formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, 'Price']}
            contentStyle={{ borderRadius: 12, border: '1px solid #E4E1D8' }}
          />
          <Line type="monotone" dataKey="price" stroke="#0F6E5C" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
