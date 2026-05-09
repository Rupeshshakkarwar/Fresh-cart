import React, { useMemo } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link } from 'expo-router';
import { ApiProduct } from '@/src/lib/api';
import { useAppColors, radius, spacing } from '@/src/theme';
import { useCartStore } from '@/src/store/cart';
import { useWishlistStore } from '@/src/store/wishlist';
import { QuantityStepper } from '@/src/components/ui/QuantityStepper';

export function ProductCard({ product, compact }: { product: ApiProduct; compact?: boolean }) {
  const c = useAppColors();
  const cart = useCartStore();
  const wish = useWishlistStore();

  const discountPct = useMemo(() => {
    if (!product.mrp || product.mrp <= product.price) return 0;
    return Math.round(((product.mrp - product.price) / product.mrp) * 100);
  }, [product.mrp, product.price]);

  const item = cart.items[product.id];
  const qty = item?.qty ?? 0;
  const img = product.imageUrls?.[0];

  return (
    <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
      <Link href={{ pathname: '/product/[id]', params: { id: product.id } }} asChild>
        <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.95 : 1 }]}>
          <View style={styles.topRow}>
            {discountPct ? (
              <View style={[styles.badge, { backgroundColor: c.tint }]}>
                <Text style={styles.badgeText}>{discountPct}% OFF</Text>
              </View>
            ) : (
              <View />
            )}

            <Pressable
              onPress={() => wish.toggle(product.id)}
              hitSlop={10}
              style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}>
              <FontAwesome name={wish.has(product.id) ? 'heart' : 'heart-o'} size={18} color={c.tint} />
            </Pressable>
          </View>

          <View style={[styles.imageWrap, { borderRadius: radius.lg }]}>
            {img ? (
              <Image source={{ uri: img }} style={styles.image} resizeMode="contain" />
            ) : (
              <View style={[styles.image, { backgroundColor: c.background }]} />
            )}
          </View>

          <Text style={[styles.name, { color: c.text }]} numberOfLines={2}>
            {product.name}
          </Text>
          <Text style={[styles.unit, { color: c.muted }]} numberOfLines={1}>
            {product.unit}
          </Text>

          <View style={styles.priceRow}>
            <Text style={[styles.price, { color: c.text }]}>₹{product.price}</Text>
            {product.mrp > product.price ? (
              <Text style={[styles.mrp, { color: c.muted }]}>₹{product.mrp}</Text>
            ) : null}
          </View>

          <View style={styles.metaRow}>
            <View style={styles.rating}>
              <FontAwesome name="star" size={14} color="#fbbf24" />
              <Text style={[styles.ratingText, { color: c.text }]}>{product.rating.toFixed(1)}</Text>
              <Text style={[styles.ratingCount, { color: c.muted }]}>{`(${product.ratingCount})`}</Text>
            </View>
            <Text style={[styles.stock, { color: product.inStock > 0 ? c.muted : c.danger }]}>
              {product.inStock > 0 ? `${product.inStock} left` : 'Out of stock'}
            </Text>
          </View>
        </Pressable>
      </Link>

      <View style={styles.ctaRow}>
        {qty > 0 ? (
          <QuantityStepper value={qty} onInc={() => cart.inc(product.id)} onDec={() => cart.dec(product.id)} compact />
        ) : (
          <Pressable
            disabled={product.inStock <= 0}
            onPress={() =>
              cart.add(
                {
                  productId: product.id,
                  name: product.name,
                  unit: product.unit,
                  price: product.price,
                  mrp: product.mrp,
                  imageUrl: img,
                },
                1
              )
            }
            style={({ pressed }) => [
              styles.addBtn,
              {
                borderColor: c.tint,
                backgroundColor: pressed ? `${c.tint}15` : 'transparent',
                opacity: product.inStock <= 0 ? 0.5 : 1,
              },
            ]}>
            <Text style={[styles.addText, { color: c.tint }]}>{product.inStock > 0 ? 'ADD' : 'NA'}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: radius.xl,
    padding: spacing.md,
    gap: spacing.sm,
  },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  badge: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 },
  badgeText: { color: '#fff', fontWeight: '900', fontSize: 11, letterSpacing: 0.2 },
  imageWrap: { width: '100%', aspectRatio: 1.25, overflow: 'hidden', backgroundColor: '#fff' },
  image: { width: '100%', height: '100%' },
  name: { fontWeight: '800', fontSize: 14, lineHeight: 18 },
  unit: { fontSize: 12, fontWeight: '600' },
  priceRow: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.sm },
  price: { fontSize: 16, fontWeight: '900' },
  mrp: { fontSize: 12, fontWeight: '800', textDecorationLine: 'line-through' },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  ratingText: { fontWeight: '900', fontSize: 12 },
  ratingCount: { fontWeight: '700', fontSize: 11 },
  stock: { fontWeight: '800', fontSize: 11 },
  ctaRow: { flexDirection: 'row', justifyContent: 'flex-end' },
  addBtn: {
    height: 34,
    paddingHorizontal: 14,
    borderRadius: radius.lg,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addText: { fontWeight: '900', letterSpacing: 0.4, fontSize: 12 },
});

