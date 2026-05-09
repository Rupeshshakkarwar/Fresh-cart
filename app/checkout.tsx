import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router } from 'expo-router';
import Toast from 'react-native-toast-message';
import { useCartStore, cartTotals } from '@/src/store/cart';
import { useCreateOrder } from '@/src/hooks/orders';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { useAppColors, spacing } from '@/src/theme';

const DELIVERY_FEE = 25;

const addresses = [
  { label: 'Home', line1: 'B-12, Green Park Society', city: 'Pune', pincode: '411001' },
  { label: 'Hostel', line1: 'College Hostel, Block C', city: 'Pune', pincode: '411007' },
];

const payments = [
  { id: 'UPI', label: 'UPI' },
  { id: 'CREDIT_CARD', label: 'Credit Card' },
  { id: 'DEBIT_CARD', label: 'Debit Card' },
  { id: 'COD', label: 'Cash on Delivery' },
] as const;

export default function CheckoutScreen() {
  const c = useAppColors();
  const cart = useCartStore();
  const totals = cartTotals(cart.items);
  const items = Object.values(cart.items);

  const [addressIdx, setAddressIdx] = useState(0);
  const [payment, setPayment] = useState<(typeof payments)[number]['id']>('UPI');
  const createOrder = useCreateOrder();

  const discount = useMemo(() => {
    const code = (cart.couponCode ?? '').toUpperCase();
    if (code === 'FRESH10') return Math.round(totals.subtotal * 0.1);
    if (code === 'SAVE50') return totals.subtotal >= 499 ? 50 : 0;
    return 0;
  }, [cart.couponCode, totals.subtotal]);

  const total = Math.max(0, totals.subtotal + (items.length ? DELIVERY_FEE : 0) - discount);

  async function onPlace() {
    if (!items.length) return;
    try {
      const order = await createOrder.mutateAsync({
        items: items.map((it) => ({ productId: it.productId, qty: it.qty, price: it.price, name: it.name, imageUrl: it.imageUrl })),
        address: addresses[addressIdx],
        paymentMethod: payment,
        couponCode: cart.couponCode,
      });
      cart.clear();
      Toast.show({ type: 'success', text1: 'Order placed', text2: 'Tracking your order now.' });
      router.replace({ pathname: '/tracking/[orderId]', params: { orderId: order.id } });
    } catch (e: any) {
      Toast.show({ type: 'error', text1: 'Order failed', text2: e?.response?.data?.message ?? 'Try again.' });
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <View style={[styles.header, { borderBottomColor: c.border }]}>
        <Pressable onPress={() => router.back()} style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}>
          <FontAwesome name="chevron-left" size={18} color={c.text} />
        </Pressable>
        <Text style={{ color: c.text, fontWeight: '900', fontSize: 18 }}>Checkout</Text>
      </View>

      <View style={{ padding: spacing.xl, gap: spacing.md }}>
        <Card style={{ gap: spacing.sm }}>
          <Text style={{ color: c.text, fontWeight: '900', fontSize: 16 }}>Address</Text>
          {addresses.map((a, idx) => (
            <Pressable
              key={a.label}
              onPress={() => setAddressIdx(idx)}
              style={({ pressed }) => [{ opacity: pressed ? 0.8 : 1 }]}>
              <View style={[styles.option, { borderColor: idx === addressIdx ? c.tint : c.border }]}>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: c.text, fontWeight: '900' }}>{a.label}</Text>
                  <Text style={{ color: c.muted, fontWeight: '700', marginTop: 2 }}>
                    {a.line1}, {a.city} - {a.pincode}
                  </Text>
                </View>
                <FontAwesome name={idx === addressIdx ? 'check-circle' : 'circle-thin'} size={18} color={idx === addressIdx ? c.tint : c.muted} />
              </View>
            </Pressable>
          ))}
        </Card>

        <Card style={{ gap: spacing.sm }}>
          <Text style={{ color: c.text, fontWeight: '900', fontSize: 16 }}>Payment method</Text>
          {payments.map((p) => (
            <Pressable key={p.id} onPress={() => setPayment(p.id)} style={({ pressed }) => [{ opacity: pressed ? 0.8 : 1 }]}>
              <View style={[styles.option, { borderColor: p.id === payment ? c.tint : c.border }]}>
                <Text style={{ color: c.text, fontWeight: '900', flex: 1 }}>{p.label}</Text>
                <FontAwesome name={p.id === payment ? 'check-circle' : 'circle-thin'} size={18} color={p.id === payment ? c.tint : c.muted} />
              </View>
            </Pressable>
          ))}
        </Card>

        <Card style={{ gap: spacing.sm }}>
          <Text style={{ color: c.text, fontWeight: '900', fontSize: 16 }}>Price summary</Text>
          <Line label="Subtotal" value={`₹${totals.subtotal}`} />
          <Line label="Delivery fee" value={`₹${items.length ? DELIVERY_FEE : 0}`} />
          <Line label="Discount" value={`- ₹${discount}`} />
          <View style={[styles.hr, { backgroundColor: c.border }]} />
          <Line label="Total" value={`₹${total}`} strong />
        </Card>

        <Button title={createOrder.isPending ? 'Placing order…' : 'Place order'} onPress={onPlace} disabled={!items.length || createOrder.isPending} />
      </View>
    </View>
  );
}

function Line({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  const c = useAppColors();
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <Text style={{ color: strong ? c.text : c.muted, fontWeight: strong ? '900' : '800' }}>{label}</Text>
      <Text style={{ color: c.text, fontWeight: '900' }}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: spacing.xxl, paddingHorizontal: spacing.xl, paddingBottom: spacing.md, borderBottomWidth: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  option: { borderWidth: 1, borderRadius: 16, padding: spacing.md, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  hr: { height: 1, marginVertical: spacing.sm },
});

