import type { Coupon, Deal, PriceHistoryPoint, Product, RetailerPrice } from './types';

const now = new Date().toISOString();

function retailers(base: number, names: string[]): RetailerPrice[] {
  return names.map((platformName, index) => {
    const variation = [0, 450, 1100, 1900][index] || index * 700;
    const price = base + variation;
    return {
      platformId: platformName.toLowerCase().replace(/\s/g, '-'),
      platformName,
      price,
      originalPrice: Math.round(price * (index === 0 ? 1.14 : 1.08)),
      url: '#',
      inStock: index !== 3,
      deliveryEstimate: index === 0 ? 'Delivery tomorrow' : `${2 + index}–${4 + index} days`,
      cashbackPercent: index === 1 ? 5 : undefined,
      lastCheckedAt: now,
    };
  });
}

const productRows: Array<[string, string, string, string, number, string, string[]]> = [
  ['iphone-15-128', 'Apple', 'iPhone 15 (128 GB)', 'Mobiles', 58499, 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=700&q=85', ['Amazon', 'Flipkart', 'Croma', 'Vijay Sales']],
  ['galaxy-s24', 'Samsung', 'Galaxy S24 5G (256 GB)', 'Mobiles', 54999, 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=700&q=85', ['Amazon', 'Samsung Store', 'Flipkart', 'Croma']],
  ['sony-wh1000xm5', 'Sony', 'WH-1000XM5 Wireless Headphones', 'Audio', 24990, 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=700&q=85', ['Amazon', 'Croma', 'Reliance Digital', 'Flipkart']],
  ['macbook-air-m3', 'Apple', 'MacBook Air M3, 13-inch', 'Laptops', 89990, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=85', ['Amazon', 'Croma', 'Apple Store', 'Flipkart']],
  ['nike-air-force', 'Nike', 'Air Force 1 ’07 Sneakers', 'Fashion', 5995, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85', ['Myntra', 'Nike', 'Ajio', 'Amazon']],
  ['dyson-v8', 'Dyson', 'V8 Absolute Cord-Free Vacuum', 'Home', 27900, 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=700&q=85', ['Amazon', 'Croma', 'Reliance Digital', 'Flipkart']],
  ['kindle-paperwhite', 'Amazon', 'Kindle Paperwhite (16 GB)', 'Electronics', 13499, 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=700&q=85', ['Amazon', 'Croma', 'Flipkart']],
  ['bo-atlas', 'boAt', 'Airdopes Atlas ANC Earbuds', 'Audio', 1999, 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=85', ['Myntra', 'Amazon', 'Flipkart', 'boAt']],
];

export const mockProducts: Product[] = productRows.map(([id, brand, name, category, lowestPrice, imageUrl, stores], index) => {
  const storePrices = retailers(lowestPrice, stores);
  return {
    id, brand, name, category, imageUrl, lowestPrice,
    highestPrice: Math.max(...storePrices.map((store) => store.price)),
    retailers: storePrices,
    rating: 4.2 + (index % 4) / 10,
    reviewCount: 345 + index * 217,
  };
});

const dealRows: Array<[number, number, string]> = [
  [0, 27, 'Lowest in 30 days'], [2, 31, 'Bank offer'], [4, 40, 'Flash deal'],
  [5, 26, 'Price drop'], [7, 44, 'Coupon applied'], [6, 18, 'Member price'],
];

export const mockDeals: Deal[] = dealRows.map(([index, discountPercent, tag], id) => ({
  id: `deal-${id}`, product: mockProducts[index], discountPercent, tag,
}));

export const mockCoupons: Coupon[] = [
  { id: 'coupon-amazon', platformName: 'Amazon', code: 'DAAMLY10', description: 'Extra 10% off on eligible electronics', expiresAt: '2027-01-01' },
  { id: 'coupon-myntra', platformName: 'Myntra', code: 'STYLE15', description: '15% off fashion orders above ₹1,999', expiresAt: '2027-01-03' },
  { id: 'coupon-flipkart', platformName: 'Flipkart', code: 'SAVE500', description: '₹500 off on carts above ₹9,999', expiresAt: '2027-01-05' },
];

export function historyFor(product: Product): PriceHistoryPoint[] {
  const pattern = [1.16, 1.13, 1.12, 1.1, 1.12, 1.08, 1.06, 1.07, 1.04, 1.02, 1];
  return pattern.map((multiplier, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (pattern.length - 1 - index) * 3);
    return { date: date.toISOString(), price: Math.round(product.lowestPrice * multiplier), platformName: product.retailers[0].platformName };
  });
}
