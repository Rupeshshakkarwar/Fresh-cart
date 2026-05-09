import React, { useMemo } from 'react';
import { Dimensions, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router, useLocalSearchParams } from 'expo-router';
import Toast from 'react-native-toast-message';
import { useProduct } from '@/src/hooks/products';
import { useCartStore } from '@/src/store/cart';
import { useWishlistStore } from '@/src/store/wishlist';
import { Button } from '@/src/components/ui/Button';
import { QuantityStepper } from '@/src/components/ui/QuantityStepper';
import { Card } from '@/src/components/ui/Card';
import { useAppColors, spacing } from '@/src/theme';

export default function ProductDetails() {
  const c = useAppColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const q = useProduct(id ?? '');
  const p = q.data;
  const cart = useCartStore();
  const wish = useWishlistStore();

  const item = p ? cart.items[p.id] : undefined;
  const qty = item?.qty ?? 0;

  const discountPct = useMemo(() => {
    if (!p || p.mrp <= p.price) return 0;
    return Math.round(((p.mrp - p.price) / p.mrp) * 100);
  }, [p?.mrp, p?.price]);

  if (!p) {
    return (
      <View style={{ flex: 1, backgroundColor: c.background, paddingTop: spacing.xxl, paddingHorizontal: spacing.xl }}>
        <Text style={{ color: c.text, fontWeight: '900' }}>Loading…</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <View style={[styles.topBar, { borderBottomColor: c.border }]}>
        <Pressable onPress={() => router.back()} style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}>
          <FontAwesome name="chevron-left" size={18} color={c.text} />
        </Pressable>
        <Text style={{ color: c.text, fontWeight: '900', fontSize: 16, flex: 1 }} numberOfLines={1}>
          {p.name}
        </Text>
        <Pressable
          onPress={() => {
            wish.toggle(p.id);
            Toast.show({ type: 'success', text1: wish.has(p.id) ? 'Added to wishlist' : 'Removed from wishlist' });
          }}
          hitSlop={10}
          style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}>
          <FontAwesome name={wish.has(p.id) ? 'heart' : 'heart-o'} size={20} color={c.tint} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 190 }} showsVerticalScrollIndicator={false}>
        <ImageCarousel urls={p.imageUrls} />

        <View style={{ padding: spacing.xl, gap: spacing.md }}>
          <View style={{ gap: 6 }}>
            <Text style={{ color: c.text, fontWeight: '900', fontSize: 22 }}>{p.name}</Text>
            <Text style={{ color: c.muted, fontWeight: '700' }}>
              {p.category} • {p.unit}
            </Text>
          </View>

          <Card>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View style={{ gap: 4 }}>
                <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: spacing.sm }}>
                  <Text style={{ color: c.text, fontWeight: '900', fontSize: 22 }}>₹{p.price}</Text>
                  {p.mrp > p.price ? (
                    <Text style={{ color: c.muted, fontWeight: '800', textDecorationLine: 'line-through' }}>₹{p.mrp}</Text>
                  ) : null}
                  {discountPct ? <Text style={{ color: c.tint, fontWeight: '900' }}>{discountPct}% OFF</Text> : null}
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <FontAwesome name="star" size={14} color="#fbbf24" />
                  <Text style={{ color: c.text, fontWeight: '900' }}>{p.rating.toFixed(1)}</Text>
                  <Text style={{ color: c.muted, fontWeight: '700' }}>{`(${p.ratingCount} ratings)`}</Text>
                </View>
              </View>
              <Text style={{ color: p.inStock > 0 ? c.muted : c.danger, fontWeight: '900' }}>
                {p.inStock > 0 ? `${p.inStock} in stock` : 'Out of stock'}
              </Text>
            </View>
          </Card>

          <Card style={{ gap: spacing.sm }}>
            <Text style={{ color: c.text, fontWeight: '900', fontSize: 16 }}>Description</Text>
            <Text style={{ color: c.muted, fontWeight: '700', lineHeight: 20 }}>{p.description}</Text>
          </Card>

          <Card style={{ gap: spacing.sm }}>
            <Text style={{ color: c.text, fontWeight: '900', fontSize: 16 }}>Nutrition details</Text>
            {p.nutrition ? (
              Object.entries(p.nutrition).map(([k, v]) => (
                <View key={k} style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ color: c.muted, fontWeight: '800' }}>{k}</Text>
                  <Text style={{ color: c.text, fontWeight: '900' }}>{v}</Text>
                </View>
              ))
            ) : (
              <Text style={{ color: c.muted, fontWeight: '700' }}>Nutrition info not available.</Text>
            )}
          </Card>

          <Card style={{ gap: spacing.sm }}>
            <Text style={{ color: c.text, fontWeight: '900', fontSize: 16 }}>Reviews</Text>
            <Text style={{ color: c.muted, fontWeight: '700' }}>
              This prototype includes ratings UI. Connect a real reviews DB for production.
            </Text>
          </Card>
        </View>
      </ScrollView>

      <View style={[styles.bottom, { borderTopColor: c.border, backgroundColor: c.background }]}>
        {qty > 0 ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <QuantityStepper value={qty} onInc={() => cart.inc(p.id)} onDec={() => cart.dec(p.id)} />
            <Button title="Go to Cart" onPress={() => router.push('/(tabs)/cart')} />
          </View>
        ) : (
          <Button
            title={p.inStock > 0 ? 'Add to Cart' : 'Out of Stock'}
            onPress={() => {
              cart.add(
                { productId: p.id, name: p.name, unit: p.unit, price: p.price, mrp: p.mrp, imageUrl: p.imageUrls?.[0] },
                1
              );
              Toast.show({ type: 'success', text1: 'Added to cart' });
            }}
            disabled={p.inStock <= 0}
          />
        )}

        <Pressable
          onPress={() => Toast.show({ type: 'info', text1: 'Delivery timer', text2: 'ETA is shown during order tracking.' })}
          style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, alignItems: 'center' }]}>
          <Text style={{ color: c.muted, fontWeight: '800', marginTop: spacing.sm }}>Delivery in 10–20 minutes</Text>
        </Pressable>
      </View>
    </View>
  );
}

function ImageCarousel({ urls }: { urls: string[] }) {
  const c = useAppColors();
  const w = Dimensions.get('window').width;
  const height = Math.round(w * 0.8);
  return (
    <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} style={{ backgroundColor: c.card }}>
      {urls.map((u, idx) => (
        <View key={`${u}-${idx}`} style={{ width: w, height, alignItems: 'center', justifyContent: 'center' }}>
          <Image source={{ uri: u }} style={{ width: w, height }} resizeMode="contain" />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  topBar: {
    paddingTop: spacing.xxl,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  bottom: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: spacing.xl, borderTopWidth: 1 },
});

