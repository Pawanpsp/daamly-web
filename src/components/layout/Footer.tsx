import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-ink/60">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-lg text-ink">daamly</p>
          <p>Compare Prices. Save Money. Shop Smart.</p>
          <div className="flex gap-6">
            <Link href="/deals">Deals</Link>
            <Link href="/wishlist">Wishlist</Link>
            <Link href="/login">Sign in</Link>
          </div>
        </div>
        <p className="mt-6 text-xs">
          Daamly compares publicly listed prices and redirects you to the retailer to complete
          your purchase. Prices shown may change before checkout. &copy; {new Date().getFullYear()}{' '}
          Daamly Technologies Private Limited.
        </p>
      </div>
    </footer>
  );
}
