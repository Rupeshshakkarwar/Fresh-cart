import { useQuery } from '@tanstack/react-query';
import Fuse from 'fuse.js';
import { ApiProduct } from '@/src/lib/api';
import { categories, products } from '@/src/data/catalog';
import { useCatalogStore } from '@/src/store/catalog';

export function useProducts(params?: { q?: string; category?: string; sort?: string }) {
  const catalog = useCatalogStore((s) => s.products);
  return useQuery({
    queryKey: ['products', params ?? {}],
    queryFn: async () => {
      const q = (params?.q ?? '').trim();
      const category = (params?.category ?? '').trim();
      const sort = params?.sort ?? 'relevance';

      let items = catalog.slice();
      if (category) items = items.filter((p) => p.category === category);

      if (q) {
        const fuse = new Fuse(items, { keys: ['name', 'category', 'unit'], threshold: 0.35 });
        items = fuse.search(q).map((r) => r.item);
      }

      if (sort === 'price_asc') items.sort((a, b) => a.price - b.price);
      if (sort === 'price_desc') items.sort((a, b) => b.price - a.price);
      if (sort === 'rating_desc') items.sort((a, b) => b.rating - a.rating);

      return { items } as { items: ApiProduct[] };
    },
  });
}

export function useProduct(id: string) {
  const catalog = useCatalogStore((s) => s.products);
  return useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      const item = catalog.find((p) => p.id === id);
      if (!item) throw new Error('Not found');
      return item;
    },
    enabled: !!id,
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => ({ items: categories as any }),
  });
}

