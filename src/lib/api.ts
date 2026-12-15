import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from './apiClient';
import type { Product, PriceHistoryPoint, Deal, Coupon, WishlistItem, User } from './types';
import { historyFor, mockCoupons, mockDeals, mockProducts } from './mockData';

// The Python service is still being connected. Keep the app demonstrable by default;
// set NEXT_PUBLIC_USE_MOCK_DATA=false when the service is ready.
const useMockData = process.env.NEXT_PUBLIC_USE_MOCK_DATA !== 'false';
const pause = () => new Promise((resolve) => setTimeout(resolve, 180));
const wishlistKey = 'daamly-demo-wishlist';

function getDemoWishlist(): WishlistItem[] {
  if (typeof window === 'undefined') return [];
  try { return JSON.parse(localStorage.getItem(wishlistKey) || '[]'); } catch { return []; }
}
function saveDemoWishlist(items: WishlistItem[]) {
  if (typeof window !== 'undefined') localStorage.setItem(wishlistKey, JSON.stringify(items));
}

// ---- Auth (plain functions — called once, outside the render cycle) ----

export async function loginWithGoogle(idToken: string) {
  const { data } = await apiClient.post<{ user: User; accessToken: string; refreshToken: string }>(
    '/auth/google',
    { idToken }
  );
  return data;
}

export async function loginWithEmail(email: string, password: string) {
  if (useMockData) {
    await pause();
    if (!email.includes('@') || password.length < 6) throw new Error('Invalid credentials');
    const name = email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    return { user: { id: `demo-${email}`, name, email }, accessToken: 'demo-access-token', refreshToken: 'demo-refresh-token' };
  }
  const { data } = await apiClient.post<{ user: User; accessToken: string; refreshToken: string }>(
    '/auth/login',
    { email, password }
  );
  return data;
}

export async function registerWithEmail(name: string, email: string, password: string) {
  if (useMockData) {
    await pause();
    if (!name.trim() || !email.includes('@') || password.length < 6) throw new Error('Please complete all fields.');
    return { user: { id: `demo-${email}`, name: name.trim(), email }, accessToken: 'demo-access-token', refreshToken: 'demo-refresh-token' };
  }
  const { data } = await apiClient.post<{ user: User; accessToken: string; refreshToken: string }>('/auth/register', { name, email, password });
  return data;
}

// ---- Search / Products ----

export function useSearch(query: string) {
  return useQuery({
    queryKey: ['search', query],
    queryFn: async () => {
      if (useMockData) {
        await pause();
        const term = query.toLowerCase();
        return mockProducts.filter((product) => `${product.name} ${product.brand} ${product.category}`.toLowerCase().includes(term));
      }
      const { data } = await apiClient.get<Product[]>('/search', { params: { q: query } });
      return data;
    },
    enabled: query.length > 0,
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      if (useMockData) { await pause(); return mockProducts.find((product) => product.id === id); }
      const { data } = await apiClient.get<Product>(`/products/${id}`);
      return data;
    },
    enabled: !!id,
  });
}

export function usePriceHistory(variantId: string, range: string = '30d') {
  return useQuery({
    queryKey: ['price-history', variantId, range],
    queryFn: async () => {
      if (useMockData) { await pause(); const product = mockProducts.find((item) => item.id === variantId); return product ? historyFor(product) : []; }
      const { data } = await apiClient.get<PriceHistoryPoint[]>(`/price-history/${variantId}`, {
        params: { range },
      });
      return data;
    },
    enabled: !!variantId,
  });
}

export function useCoupons(platformId?: string) {
  return useQuery({
    queryKey: ['coupons', platformId],
    queryFn: async () => {
      if (useMockData) { await pause(); return platformId ? mockCoupons.filter((coupon) => coupon.platformName.toLowerCase().includes(platformId.toLowerCase())) : mockCoupons; }
      const { data } = await apiClient.get<Coupon[]>('/coupons', { params: { platformId } });
      return data;
    },
  });
}

// ---- Deals ----

export function useDeals() {
  return useQuery({
    queryKey: ['deals'],
    queryFn: async () => {
      if (useMockData) { await pause(); return mockDeals; }
      const { data } = await apiClient.get<Deal[]>('/deals');
      return data;
    },
  });
}

// ---- Wishlist ----

export function useWishlist() {
  return useQuery({
    queryKey: ['wishlist'],
    queryFn: async () => {
      if (useMockData) { await pause(); return getDemoWishlist(); }
      const { data } = await apiClient.get<WishlistItem[]>('/wishlist');
      return data;
    },
  });
}

export function useAddToWishlist() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ productId, targetPrice }: { productId: string; targetPrice?: number }) => {
      if (useMockData) {
        await pause();
        const current = getDemoWishlist();
        const existing = current.find((item) => item.product.id === productId);
        if (existing) return existing;
        const product = mockProducts.find((item) => item.id === productId);
        if (!product) throw new Error('Product not found');
        const item = { id: `wish-${productId}`, product, targetPrice, addedAt: new Date().toISOString() };
        saveDemoWishlist([item, ...current]);
        return item;
      }
      const { data } = await apiClient.post<WishlistItem>('/wishlist', { productId, targetPrice });
      return data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['wishlist'] }),
  });
}

export function useRemoveFromWishlist() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (wishlistItemId: string) => {
      if (useMockData) { saveDemoWishlist(getDemoWishlist().filter((item) => item.id !== wishlistItemId)); return; }
      await apiClient.delete(`/wishlist/${wishlistItemId}`);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['wishlist'] }),
  });
}
