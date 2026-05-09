import React, { useMemo } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link } from 'expo-router';
import { useWishlistStore } from '@/src/store/wishlist';
import { useProducts } from '@/src/hooks/products';
import { useAppColors, spacing } from '@/src/theme';
import { ProductCard } from '@/src/components/ProductCard';

export default function WishlistScreen() {
  const c = useAppColors();
  const wishIds = useWishlistStore((s) => s.ids);
  const q = useProducts();

  const items = useMemo(() => {
    const list = q.data?.items ?? [];
    const set = new Set(wishIds);
    return list.filter((p) => set.has(p.id));
  }, [q.data?.items, wishIds]);

  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: c.text }]}>Wishlist</Text>
        <Text style={{ color: c.muted, fontWeight: '800' }}>{wishIds.length} items</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(it) => it.id}
        numColumns={2}
        columnWrapperStyle={{ gap: spacing.md }}
        contentContainerStyle={{ padding: spacing.xl, gap: spacing.md, paddingBottom: 120 }}
        renderItem={({ item }) => (
          <View style={{ flex: 1 }}>
            <ProductCard product={item} />
          </View>
        )}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', paddingTop: 70, gap: spacing.md }}>
            <FontAwesome name="heart-o" size={46} color={c.muted} />
            <Text style={{ color: c.text, fontWeight: '900', fontSize: 16 }}>No favourites yet</Text>
            <Text style={{ color: c.muted, fontWeight: '700', textAlign: 'center' }}>
              Tap the heart on any product to save it here.
            </Text>
            <Link href="/(tabs)" asChild>
              <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
                <Text style={{ color: c.tint, fontWeight: '900' }}>Browse products</Text>
              </Pressable>
            </Link>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: spacing.xxl, paddingHorizontal: spacing.xl, gap: 4 },
  title: { fontSize: 22, fontWeight: '900' },
});

