import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type CartItem = {
  productId: string;
  name: string;
  imageUrl?: string;
  unit: string;
  price: number;
  mrp: number;
  qty: number;
};

type CartState = {
  items: Record<string, CartItem>;
  couponCode: string | null;
  add: (item: Omit<CartItem, 'qty'>, qty?: number) => void;
  inc: (productId: string) => void;
  dec: (productId: string) => void;
  remove: (productId: string) => void;
  clear: () => void;
  setCoupon: (code: string | null) => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: {},
      couponCode: null,
      add: (item, qty = 1) =>
        set((s) => {
          const existing = s.items[item.productId];
          const nextQty = (existing?.qty ?? 0) + qty;
          return { items: { ...s.items, [item.productId]: { ...item, qty: nextQty } } };
        }),
      inc: (productId) =>
        set((s) => {
          const existing = s.items[productId];
          if (!existing) return s;
          return { items: { ...s.items, [productId]: { ...existing, qty: existing.qty + 1 } } };
        }),
      dec: (productId) =>
        set((s) => {
          const existing = s.items[productId];
          if (!existing) return s;
          const nextQty = Math.max(0, existing.qty - 1);
          if (nextQty === 0) {
            const { [productId]: _, ...rest } = s.items;
            return { items: rest };
          }
          return { items: { ...s.items, [productId]: { ...existing, qty: nextQty } } };
        }),
      remove: (productId) =>
        set((s) => {
          const { [productId]: _, ...rest } = s.items;
          return { items: rest };
        }),
      clear: () => set({ items: {}, couponCode: null }),
      setCoupon: (code) => set({ couponCode: code }),
    }),
    {
      name: 'freshcart_cart_v1',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ items: s.items, couponCode: s.couponCode }),
    }
  )
);

export function cartTotals(items: Record<string, CartItem>) {
  const list = Object.values(items);
  const subtotal = list.reduce((sum, it) => sum + it.price * it.qty, 0);
  const savings = list.reduce((sum, it) => sum + Math.max(0, (it.mrp - it.price) * it.qty), 0);
  return { subtotal, savings, count: list.reduce((s, it) => s + it.qty, 0) };
}

