import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link } from 'expo-router';
import { useCategories } from '@/src/hooks/products';
import { useAppColors, radius, spacing } from '@/src/theme';

export default function CategoriesScreen() {
  const c = useAppColors();
  const q = useCategories();

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <Text style={[styles.title, { color: c.text }]}>Categories</Text>

      <FlatList
        data={q.data?.items ?? []}
        keyExtractor={(it) => it.id}
        numColumns={2}
        columnWrapperStyle={{ gap: spacing.md }}
        contentContainerStyle={{ padding: spacing.xl, gap: spacing.md, paddingBottom: 120 }}
        renderItem={({ item }) => (
          <Link href={{ pathname: '/listing/[category]', params: { category: item.id } }} asChild>
            <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.85 : 1, flex: 1 }]}>
              <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
                <View style={[styles.icon, { backgroundColor: `${c.tint}15` }]}>
                  <FontAwesome name={item.icon as any} size={20} color={c.tint} />
                </View>
                <Text style={[styles.name, { color: c.text }]} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={{ color: c.muted, fontWeight: '700', fontSize: 12 }}>View items</Text>
              </View>
            </Pressable>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { paddingTop: spacing.xxl, paddingHorizontal: spacing.xl, fontSize: 22, fontWeight: '900' },
  card: { flex: 1, borderWidth: 1, borderRadius: radius.xl, padding: spacing.lg, gap: spacing.sm, minHeight: 120 },
  icon: { width: 40, height: 40, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center' },
  name: { fontWeight: '900', fontSize: 14 },
});

