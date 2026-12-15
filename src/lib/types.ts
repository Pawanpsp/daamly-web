export interface RetailerPrice {
  platformId: string;
  platformName: string;
  price: number;
  originalPrice?: number;
  url: string;
  inStock: boolean;
  deliveryEstimate?: string;
  cashbackPercent?: number;
  lastCheckedAt: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  imageUrl: string;
  lowestPrice: number;
  highestPrice: number;
  retailers: RetailerPrice[];
  rating?: number;
  reviewCount?: number;
}

export interface PriceHistoryPoint {
  date: string;
  price: number;
  platformName: string;
}

export interface Coupon {
  id: string;
  platformName: string;
  code: string;
  description: string;
  expiresAt?: string;
}

export interface Deal {
  id: string;
  product: Product;
  discountPercent: number;
  tag?: string;
}

export interface WishlistItem {
  id: string;
  product: Product;
  targetPrice?: number;
  addedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}
