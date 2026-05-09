import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type WishlistState = {
  ids: string[];
  toggle: (productId: string) => void;
  has: (productId: string) => boolean;
  clear: () => void;
};

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (productId) =>
        set((s) => {
          const has = s.ids.includes(productId);
          return { ids: has ? s.ids.filter((id) => id !== productId) : [productId, ...s.ids] };
        }),
      has: (productId) => get().ids.includes(productId),
      clear: () => set({ ids: [] }),
    }),
    { name: 'freshcart_wishlist_v1', storage: createJSONStorage(() => AsyncStorage) }
  )
);

