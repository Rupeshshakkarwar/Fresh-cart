import { useMutation, useQuery } from '@tanstack/react-query';
import { ApiOrder } from '@/src/lib/api';
import { scheduleDemoProgress, useOrdersStore } from '@/src/store/orders';

export function useCreateOrder() {
  return useMutation({
    mutationFn: async (payload: {
      items: Array<{ productId: string; qty: number; price: number; name: string; imageUrl?: string }>;
      address: { line1: string; city: string; pincode: string; label?: string };
      paymentMethod: 'UPI' | 'CREDIT_CARD' | 'DEBIT_CARD' | 'COD';
      couponCode?: string | null;
    }) => {
      const subtotal = payload.items.reduce((s, it) => s + it.price * it.qty, 0);
      const deliveryFee = 25;
      const total = subtotal + deliveryFee;
      const order = useOrdersStore.getState().create({
        userId: 'local_user',
        items: payload.items,
        subtotal,
        deliveryFee,
        total,
        address: payload.address,
        paymentMethod: payload.paymentMethod,
        etaMinutes: 18,
      });
      scheduleDemoProgress(order.id);
      return order as ApiOrder;
    },
  });
}

export function useOrder(orderId: string) {
  return useQuery({
    queryKey: ['order', orderId],
    queryFn: async () => {
      const o = useOrdersStore.getState().get(orderId);
      if (!o) throw new Error('Not found');
      return o as ApiOrder;
    },
    enabled: !!orderId,
    refetchInterval: 3000,
  });
}

