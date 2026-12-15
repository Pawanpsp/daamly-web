'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Heart, Menu, User as UserIcon, X } from 'lucide-react';
import { useAuthStore } from '@/lib/authStore';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const user = useAuthStore((s) => s.user);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-2xl font-semibold tracking-tight">
          daamly
        </Link>

        <nav className="hidden items-center gap-8 text-sm md:flex">
          <Link href="/search" className="transition hover:text-teal">
            Search
          </Link>
          <Link href="/deals" className="transition hover:text-teal">
            Deals
          </Link>
          <Link href="/wishlist" className="flex items-center gap-1.5 transition hover:text-teal">
            <Heart className="h-4 w-4" /> Wishlist
          </Link>
          {user ? (
            <span className="flex items-center gap-1.5">
              <UserIcon className="h-4 w-4" /> {user.name.split(' ')[0]}
            </span>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-ink px-4 py-2 text-paper transition hover:bg-ink/90"
            >
              Sign in
            </Link>
          )}
        </nav>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4 text-sm">
            <Link href="/search" onClick={() => setOpen(false)}>
              Search
            </Link>
            <Link href="/deals" onClick={() => setOpen(false)}>
              Deals
            </Link>
            <Link href="/wishlist" onClick={() => setOpen(false)}>
              Wishlist
            </Link>
            <Link href={user ? '/wishlist' : '/login'} onClick={() => setOpen(false)}>
              {user ? user.name.split(' ')[0] : 'Sign in'}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
