import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { ApiProduct } from '@/src/lib/api';
import { products as seededProducts } from '@/src/data/catalog';

type CatalogState = {
  products: ApiProduct[];
  addProduct: (p: ApiProduct) => void;
  deleteProduct: (id: string) => void;
  updateStock: (id: string, inStock: number) => void;
  clear: () => void;
};

export const useCatalogStore = create<CatalogState>()(
  persist(
    (set, get) => ({
      products: seededProducts,
      addProduct: (p) => set((s) => ({ products: [p, ...s.products] })),
      deleteProduct: (id) => set((s) => ({ products: s.products.filter((p) => p.id !== id) })),
      updateStock: (id, inStock) =>
        set((s) => ({ products: s.products.map((p) => (p.id === id ? { ...p, inStock } : p)) })),
      clear: () => set({ products: seededProducts }),
    }),
    {
      name: 'freshcart_catalog_v1',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

