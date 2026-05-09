import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { ApiOrder, ApiOrderStatus } from '@/src/lib/api';

type OrdersState = {
  orders: ApiOrder[];
  create: (order: Omit<ApiOrder, 'id' | 'createdAt' | 'status'>) => ApiOrder;
  get: (id: string) => ApiOrder | undefined;
  updateStatus: (id: string, status: ApiOrderStatus) => void;
  clear: () => void;
};

export const useOrdersStore = create<OrdersState>()(
  persist(
    (set, get) => ({
      orders: [],
      create: (order) => {
        const id = `o_${Math.random().toString(16).slice(2)}${Date.now().toString(16)}`;
        const createdAt = new Date().toISOString();
        const next: ApiOrder = { ...order, id, createdAt, status: 'PLACED', etaMinutes: order.etaMinutes ?? 18 };
        set((s) => ({ orders: [next, ...s.orders] }));
        return next;
      },
      get: (id) => get().orders.find((o) => o.id === id),
      updateStatus: (id, status) =>
        set((s) => ({
          orders: s.orders.map((o) =>
            o.id === id
              ? {
                  ...o,
                  status,
                  etaMinutes:
                    status === 'OUT_FOR_DELIVERY' ? 8 : status === 'DELIVERED' ? 0 : o.etaMinutes ?? 18,
                }
              : o
          ),
        })),
      clear: () => set({ orders: [] }),
    }),
    { name: 'freshcart_orders_v1', storage: createJSONStorage(() => AsyncStorage) }
  )
);

export function scheduleDemoProgress(orderId: string) {
  const store = useOrdersStore;
  const updates: Array<{ t: number; status: ApiOrderStatus }> = [
    { t: 10_000, status: 'PACKED' },
    { t: 22_000, status: 'OUT_FOR_DELIVERY' },
    { t: 38_000, status: 'DELIVERED' },
  ];
  for (const u of updates) {
    setTimeout(() => {
      store.getState().updateStatus(orderId, u.status);
    }, u.t);
  }
}

