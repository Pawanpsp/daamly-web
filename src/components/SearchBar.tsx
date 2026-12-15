'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Search } from 'lucide-react';

export function SearchBar({
  initialQuery = '',
  large = false,
}: {
  initialQuery?: string;
  large?: boolean;
}) {
  const [q, setQ] = useState(initialQuery);
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}`);
  }

  return (
    <form onSubmit={handleSubmit} className={`relative w-full ${large ? 'max-w-2xl' : 'max-w-md'}`}>
      <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/40" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search for a phone, laptop, sneakers…"
        className={`w-full rounded-full border border-line bg-white pl-12 pr-4 outline-none transition focus:border-ink ${
          large ? 'py-4 text-lg' : 'py-3'
        }`}
      />
    </form>
  );
}
