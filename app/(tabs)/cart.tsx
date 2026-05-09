import React, { useMemo, useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link, router } from 'expo-router';
import Toast from 'react-native-toast-message';
import { useCartStore, cartTotals } from '@/src/store/cart';
import { Button } from '@/src/components/ui/Button';
import { QuantityStepper } from '@/src/components/ui/QuantityStepper';
import { useAppColors, radius, spacing } from '@/src/theme';

const DELIVERY_FEE = 25;

export default function CartScreen() {
  const c = useAppColors();
  const cart = useCartStore();
  const items = Object.values(cart.items);
  const totals = cartTotals(cart.items);
  const [coupon, setCoupon] = useState(cart.couponCode ?? '');

  const discount = useMemo(() => {
    const code = (cart.couponCode ?? '').toUpperCase();
    if (code === 'FRESH10') return Math.round(totals.subtotal * 0.1);
    if (code === 'SAVE50') return totals.subtotal >= 499 ? 50 : 0;
    return 0;
  }, [cart.couponCode, totals.subtotal]);

  const total = Math.max(0, totals.subtotal + (items.length ? DELIVERY_FEE : 0) - discount);

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: c.text }]}>Cart</Text>
        {items.length ? (
          <Pressable onPress={() => cart.clear()} style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}>
            <Text style={{ color: c.danger, fontWeight: '900' }}>Clear</Text>
          </Pressable>
        ) : null}
      </View>

      <FlatList
        data={items}
        keyExtractor={(it) => it.productId}
        contentContainerStyle={{ padding: spacing.xl, gap: spacing.md, paddingBottom: 220 }}
        renderItem={({ item }) => (
          <View style={[styles.row, { backgroundColor: c.card, borderColor: c.border }]}>
            <Image
              source={{ uri: item.imageUrl ?? 'https://images.unsplash.com/photo-1580913428735-bd3c269d6a82?auto=format&fit=crop&w=600&q=60' }}
              style={styles.image}
            />
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={{ color: c.text, fontWeight: '900' }} numberOfLines={2}>
                {item.name}
              </Text>
              <Text style={{ color: c.muted, fontWeight: '700', fontSize: 12 }}>{item.unit}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                <Text style={{ color: c.text, fontWeight: '900' }}>₹{item.price}</Text>
                {item.mrp > item.price ? (
                  <Text style={{ color: c.muted, fontWeight: '800', fontSize: 12, textDecorationLine: 'line-through' }}>
                    ₹{item.mrp}
                  </Text>
                ) : null}
              </View>
            </View>
            <View style={{ alignItems: 'flex-end', gap: spacing.sm }}>
              <Pressable onPress={() => cart.remove(item.productId)} hitSlop={10} style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}>
                <FontAwesome name="trash" size={18} color={c.danger} />
              </Pressable>
              <QuantityStepper value={item.qty} onInc={() => cart.inc(item.productId)} onDec={() => cart.dec(item.productId)} />
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', paddingTop: 60, gap: spacing.md }}>
            <FontAwesome name="shopping-cart" size={46} color={c.muted} />
            <Text style={{ color: c.text, fontWeight: '900', fontSize: 16 }}>Your cart is empty</Text>
            <Text style={{ color: c.muted, fontWeight: '700', textAlign: 'center' }}>
              Add items from Home or Categories.
            </Text>
            <Link href="/(tabs)" asChild>
              <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
                <Text style={{ color: c.tint, fontWeight: '900' }}>Go to Home</Text>
              </Pressable>
            </Link>
          </View>
        }
      />

      {items.length ? (
        <View style={[styles.bottom, { backgroundColor: c.background, borderTopColor: c.border }]}>
          <View style={[styles.coupon, { backgroundColor: c.card, borderColor: c.border }]}>
            <FontAwesome name="tag" size={16} color={c.muted} />
            <TextInput
              value={coupon}
              onChangeText={setCoupon}
              placeholder="Coupon (try FRESH10)"
              placeholderTextColor={c.muted}
              style={{ flex: 1, color: c.text, fontWeight: '800' }}
              autoCapitalize="characters"
            />
            <Pressable
              onPress={() => {
                const code = coupon.trim().toUpperCase();
                cart.setCoupon(code || null);
                Toast.show({ type: 'success', text1: 'Coupon applied', text2: code || 'Removed' });
              }}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
              <Text style={{ color: c.tint, fontWeight: '900' }}>Apply</Text>
            </Pressable>
          </View>

          <View style={[styles.summary, { backgroundColor: c.card, borderColor: c.border }]}>
            <Line label="Subtotal" value={`₹${totals.subtotal}`} />
            <Line label="Delivery fee" value={`₹${DELIVERY_FEE}`} />
            <Line label="Discount" value={`- ₹${discount}`} />
            <View style={[styles.hr, { backgroundColor: c.border }]} />
            <Line label="Total" value={`₹${total}`} strong />
          </View>

          <Button title="Proceed to Checkout" onPress={() => router.push('/checkout')} />
        </View>
      ) : null}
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
  container: { flex: 1 },
  header: { paddingTop: spacing.xxl, paddingHorizontal: spacing.xl, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 22, fontWeight: '900' },
  row: { borderWidth: 1, borderRadius: radius.xl, padding: spacing.md, flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  image: { width: 64, height: 64, borderRadius: radius.lg, backgroundColor: '#fff' },
  bottom: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: spacing.xl, borderTopWidth: 1, gap: spacing.md },
  coupon: { height: 48, borderWidth: 1, borderRadius: radius.xl, paddingHorizontal: spacing.md, flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  summary: { borderWidth: 1, borderRadius: radius.xl, padding: spacing.lg, gap: spacing.sm },
  hr: { height: 1, marginVertical: spacing.sm },
});

