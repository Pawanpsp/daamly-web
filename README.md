# daamly-web

The public, consumer-facing price-comparison site for Daamly — the web counterpart to the
Android app. Search, compare, track, get notified. Built with Next.js (App Router) + TypeScript
+ Tailwind + Framer Motion, talking to `daamly-api` over REST.

## Setup (Node 22+ recommended)

```bash
npm install
cp .env.local.example .env.local
# edit .env.local — point NEXT_PUBLIC_API_URL at your running daamly-api instance
npm run dev
```

## Environment variables

| Variable | What it's for |
|---|---|
| `NEXT_PUBLIC_API_URL` | Base URL of `daamly-api`, e.g. `http://localhost:4000/api/v1` in dev |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | The same Google OAuth client ID your backend's Google auth validates against |

## API contract this app assumes

I don't have `daamly-api`'s actual OpenAPI spec in this session, so the client layer
(`src/lib/api.ts`, `src/lib/apiClient.ts`) assumes REST endpoints shaped like your other
documented modules (Auth, Products, Search, Wishlist, Deals, Coupons, PriceHistory):

- `POST /auth/login` `{ email, password }` → `{ user, accessToken, refreshToken }`
- `POST /auth/google` `{ idToken }` → `{ user, accessToken, refreshToken }`
- `POST /auth/refresh` `{ refreshToken }` → `{ accessToken, refreshToken }`
- `GET /search?q=` → `Product[]`
- `GET /products/:id` → `Product`
- `GET /price-history/:variantId?range=30d` → `PriceHistoryPoint[]`
- `GET /deals` → `Deal[]`
- `GET /coupons?platformId=` → `Coupon[]`
- `GET /wishlist` → `WishlistItem[]`
- `POST /wishlist` `{ productId, targetPrice? }` → `WishlistItem`
- `DELETE /wishlist/:id`

If your real `daamly-api` shapes any of these differently, the only files that need to change
are `src/lib/types.ts` and `src/lib/api.ts` — every page and component consumes the typed hooks,
not the raw HTTP calls, so a contract mismatch is a one-file fix, not a page-by-page one.

## What's built

- **Home** (`/`) — hero, search, today's deals
- **Search** (`/search?q=`) — live results grid
- **Product detail** (`/product/[id]`) — price history chart + full retailer comparison table
- **Wishlist** (`/wishlist`) — auth-gated, with remove/un-track
- **Deals** (`/deals`) — full curated deals grid
- **Login** (`/login`) — Google Identity Services + email/password, JWT stored via Zustand
  (`persist` middleware → localStorage), auto-refresh on 401 via an axios interceptor

## Deliberately not built yet (flagging rather than faking)

- **Server-side route protection** — `/wishlist` currently gates client-side (shows a sign-in
  prompt if there's no user in the store). A logged-out user briefly sees the page shell before
  the check runs. True protection needs a `middleware.ts` reading an httpOnly cookie, which means
  deciding how `daamly-api` issues that cookie — a backend decision, not a frontend one.
- **Profile/Settings page** — not built in this pass; same component patterns as Wishlist would
  cover it quickly once you want it.
- **SSR/SSG for product pages** — pages are currently client-rendered (`'use client'`) for speed
  of building against a REST API with client-side auth state. For the SEO payoff Next.js is
  actually chosen for, `product/[id]/page.tsx` should become a server component fetching via
  `fetch()` with Next's cache, with the interactive bits (wishlist button, chart) split into
  small client components. Flagging this as the single highest-value next change.

## Design system

Color and type tokens live in `tailwind.config.ts`. Palette: warm paper background (`#FAFAF7`),
warm ink text (`#17130F`), marigold accent (`#E8A33D`) for price/CTA emphasis, teal (`#0F6E5C`)
for savings/lowest-price signals, clay (`#C4472E`) used sparingly for out-of-stock/error states
only. Type: Fraunces for display headlines and price numerals, IBM Plex Sans for UI and body —
loaded via `next/font/google` in `src/app/layout.tsx`.

## Verified

Built and boot-tested on Next.js 16.4.2 / React 19.3 (Next 14 and 15 are both past end-of-life
as of this writing, and 16.4.1+ carries the October 2026 RCE fixes — don't pin lower).

- `next build` compiles clean, TypeScript passes, 7 routes generated
- `next start` served `/`, `/search`, `/deals`, `/login`, `/wishlist`, `/product/[id]` with HTTP 200
- Build caught one real bug (missing `<Suspense>` around `useSearchParams()` on `/search`) — fixed

**Not verified here:** (1) the Google Fonts step — the build sandbox couldn't reach
`fonts.googleapis.com`, so the build was tested with the font loader stubbed out; on a normal
connection `next/font/google` works as written. (2) Live data flow — no running `daamly-api` was
reachable, so the next real test is pointing `NEXT_PUBLIC_API_URL` at it. Expect contract
mismatches (your Android testing found nine); `src/lib/types.ts` and `src/lib/api.ts` are the only
files to touch when they surface.
