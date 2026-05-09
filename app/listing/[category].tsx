import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router, useLocalSearchParams } from 'expo-router';
import Toast from 'react-native-toast-message';
import { useProducts } from '@/src/hooks/products';
import { ProductCard } from '@/src/components/ProductCard';
import { useAppColors, spacing } from '@/src/theme';

export default function ListingScreen() {
  const c = useAppColors();
  const { category } = useLocalSearchParams<{ category: string }>();
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [sort, setSort] = useState<'relevance' | 'price_asc' | 'price_desc' | 'rating_desc'>('relevance');

  const q = useProducts({ category, sort });
  const items = q.data?.items ?? [];

  const title = useMemo(() => (category ?? 'Products').toString().replaceAll('-', ' '), [category]);

  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <View style={[styles.header, { borderBottomColor: c.border }]}>
        <View style={styles.headerTop}>
          <Pressable onPress={() => router.back()} style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}>
            <FontAwesome name="chevron-left" size={18} color={c.text} />
          </Pressable>
          <Text style={{ color: c.text, fontWeight: '900', fontSize: 18, flex: 1 }} numberOfLines={1}>
            {title}
          </Text>
          <Pressable
            onPress={() => setView((v) => (v === 'grid' ? 'list' : 'grid'))}
            style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}>
            <FontAwesome name={view === 'grid' ? 'th-list' : 'th-large'} size={18} color={c.text} />
          </Pressable>
        </View>

        <View style={styles.filters}>
          <Chip
            text={sort === 'relevance' ? 'Sort' : `Sort: ${label(sort)}`}
            onPress={() => {
              const next =
                sort === 'relevance' ? 'price_asc' : sort === 'price_asc' ? 'price_desc' : sort === 'price_desc' ? 'rating_desc' : 'relevance';
              setSort(next);
              Toast.show({ type: 'info', text1: 'Sorting', text2: `Now: ${label(next)}` });
            }}
          />
          <Chip
            text="Filters"
            onPress={() => Toast.show({ type: 'info', text1: 'Filters UI', text2: 'Add price/brand/rating filters later.' })}
          />
          <Chip
            text="Stock"
            onPress={() => Toast.show({ type: 'info', text1: 'Real-time stock', text2: 'Backend supports stock updates (SSE).' })}
          />
        </View>
      </View>

      <FlatList
        data={items}
        key={view}
        keyExtractor={(it) => it.id}
        numColumns={view === 'grid' ? 2 : 1}
        columnWrapperStyle={view === 'grid' ? { gap: spacing.md } : undefined}
        contentContainerStyle={{ padding: spacing.xl, gap: spacing.md, paddingBottom: 120 }}
        renderItem={({ item }) => (
          <View style={{ flex: 1 }}>
            <ProductCard product={item} />
          </View>
        )}
      />
    </View>
  );
}

function Chip({ text, onPress }: { text: string; onPress: () => void }) {
  const c = useAppColors();
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
      <View style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, backgroundColor: `${c.tint}15` }}>
        <Text style={{ color: c.tint, fontWeight: '900', fontSize: 12 }}>{text}</Text>
      </View>
    </Pressable>
  );
}

function label(sort: string) {
  if (sort === 'price_asc') return 'Price ↑';
  if (sort === 'price_desc') return 'Price ↓';
  if (sort === 'rating_desc') return 'Rating';
  return 'Relevance';
}

const styles = StyleSheet.create({
  header: { paddingTop: spacing.xxl, paddingHorizontal: spacing.xl, paddingBottom: spacing.md, borderBottomWidth: 1, gap: spacing.md },
  headerTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  filters: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' },
});

