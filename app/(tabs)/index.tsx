import React, { useMemo, useState } from 'react';
import { Dimensions, FlatList, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link } from 'expo-router';
import { MotiView } from 'moti';
import Toast from 'react-native-toast-message';
import { useAuthStore } from '@/src/store/auth';
import { SearchBar } from '@/src/components/SearchBar';
import { useAppColors, radius, spacing } from '@/src/theme';
import { useCategories, useProducts } from '@/src/hooks/products';
import { ProductCard } from '@/src/components/ProductCard';
import { Card } from '@/src/components/ui/Card';

const banners = [
  {
    id: 'b1',
    title: 'Fresh fruits & veggies',
    subtitle: 'Up to 30% off today',
    image:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=60',
  },
  {
    id: 'b2',
    title: 'Snacks for your study night',
    subtitle: 'Combos starting ₹99',
    image:
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1400&q=60',
  },
  {
    id: 'b3',
    title: 'Dairy essentials',
    subtitle: 'Milk, curd, butter & more',
    image:
      'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=1400&q=60',
  },
];

export default function HomeScreen() {
  const c = useAppColors();
  const user = useAuthStore((s) => s.user);
  const [q, setQ] = useState('');

  const categories = useCategories();
  const productsQ = useProducts({ q: q.trim() || undefined });

  const featured = useMemo(() => (productsQ.data?.items ?? []).slice(0, 8), [productsQ.data?.items]);
  const offers = useMemo(() => (productsQ.data?.items ?? []).filter((p) => p.mrp > p.price).slice(0, 8), [productsQ.data?.items]);
  const recommended = useMemo(() => (productsQ.data?.items ?? []).slice(8, 16), [productsQ.data?.items]);

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <View style={[styles.header, { borderBottomColor: c.border }]}>
        <View style={styles.headerTop}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.hello, { color: c.muted }]} numberOfLines={1}>
              Deliver to
            </Text>
            <Text style={[styles.location, { color: c.text }]} numberOfLines={1}>
              Home • 5–12 min
            </Text>
          </View>
          <View style={styles.headerRight}>
            <Pressable
              onPress={() => Toast.show({ type: 'info', text1: 'Notifications UI', text2: 'Prototype screen coming soon.' })}
              hitSlop={10}
              style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}>
              <FontAwesome name="bell-o" size={20} color={c.text} />
            </Pressable>
            <View style={[styles.avatar, { backgroundColor: c.card, borderColor: c.border }]}>
              <Text style={{ color: c.text, fontWeight: '900' }}>{(user?.name ?? 'G')[0]}</Text>
            </View>
          </View>
        </View>
        <SearchBar
          value={q}
          onChangeText={setQ}
          onVoicePress={() => Toast.show({ type: 'info', text1: 'Voice search UI', text2: 'Add speech-to-text later.' })}
        />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 20 }} showsVerticalScrollIndicator={false}>
        <SectionTitle title="Categories" rightText="See all" href="/(tabs)/categories" />
        <FlatList
          data={categories.data?.items ?? []}
          keyExtractor={(it) => it.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: spacing.xl, gap: spacing.md }}
          renderItem={({ item }) => (
            <Link href={{ pathname: '/listing/[category]', params: { category: item.id } }} asChild>
              <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.85 : 1 }]}>
                <View style={[styles.cat, { backgroundColor: c.card, borderColor: c.border }]}>
                  <View style={[styles.catIcon, { backgroundColor: `${c.tint}15` }]}>
                    <FontAwesome name={item.icon as any} size={18} color={c.tint} />
                  </View>
                  <Text style={[styles.catText, { color: c.text }]} numberOfLines={1}>
                    {item.name}
                  </Text>
                </View>
              </Pressable>
            </Link>
          )}
        />

        <View style={{ height: spacing.lg }} />
        <BannerCarousel />

        <ProductStrip title="Featured products" items={featured} />
        <ProductStrip title="Best offers" items={offers} />

        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 500 }}
          style={{ paddingHorizontal: spacing.xl, marginTop: spacing.xl }}>
          <Card>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: c.text, fontWeight: '900', fontSize: 16 }}>Smart recommendations (ML)</Text>
                <Text style={{ color: c.muted, fontWeight: '700', marginTop: spacing.xs }}>
                  Personalized + frequently bought together + trending.
                </Text>
              </View>
              <Link href="/(tabs)/profile" asChild>
                <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
                  <Text style={{ color: c.tint, fontWeight: '900' }}>Setup</Text>
                </Pressable>
              </Link>
            </View>
          </Card>
        </MotiView>

        <ProductStrip title="Recommended for you" items={recommended} />
      </ScrollView>
    </View>
  );
}

function SectionTitle({ title, rightText, href }: { title: string; rightText?: string; href?: string }) {
  const c = useAppColors();
  return (
    <View style={styles.sectionTitle}>
      <Text style={[styles.sectionText, { color: c.text }]}>{title}</Text>
      {rightText && href ? (
        <Link href={href} asChild>
          <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
            <Text style={[styles.sectionRight, { color: c.tint }]}>{rightText}</Text>
          </Pressable>
        </Link>
      ) : null}
    </View>
  );
}

function BannerCarousel() {
  const c = useAppColors();
  const w = Dimensions.get('window').width;
  const width = w - spacing.xl * 2;
  const height = 150;

  return (
    <ScrollView
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: spacing.xl, gap: spacing.md }}>
      {banners.map((b) => (
        <View key={b.id} style={[styles.banner, { width, height, borderColor: c.border, backgroundColor: c.card }]}>
          <Image source={{ uri: b.image }} style={StyleSheet.absoluteFillObject} resizeMode="cover" />
          <View style={[StyleSheet.absoluteFillObject, { backgroundColor: 'rgba(0,0,0,0.25)' }]} />
          <View style={{ padding: spacing.lg, gap: spacing.xs }}>
            <Text style={{ color: '#fff', fontWeight: '900', fontSize: 18 }}>{b.title}</Text>
            <Text style={{ color: 'rgba(255,255,255,0.92)', fontWeight: '700' }}>{b.subtitle}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

function ProductStrip({ title, items }: { title: string; items: any[] }) {
  const c = useAppColors();
  return (
    <View style={{ marginTop: spacing.xl }}>
      <View style={[styles.sectionTitle, { marginBottom: spacing.sm }]}>
        <Text style={[styles.sectionText, { color: c.text }]}>{title}</Text>
        <Text style={[styles.sectionRight, { color: c.muted }]}>Swipe</Text>
      </View>
      <FlatList
        data={items}
        keyExtractor={(it) => it.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: spacing.xl, gap: spacing.md }}
        renderItem={({ item }) => <View style={{ width: 170 }}>{<ProductCard product={item} compact />}</View>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.lg,
    borderBottomWidth: 1,
    gap: spacing.md,
  },
  headerTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  hello: { fontSize: 12, fontWeight: '800' },
  location: { fontSize: 16, fontWeight: '900' },
  avatar: { width: 36, height: 36, borderRadius: 999, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  sectionTitle: { paddingHorizontal: spacing.xl, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: spacing.xl },
  sectionText: { fontSize: 18, fontWeight: '900' },
  sectionRight: { fontWeight: '900' },
  cat: { width: 108, borderWidth: 1, borderRadius: radius.xl, padding: spacing.md, gap: spacing.sm },
  catIcon: { width: 34, height: 34, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center' },
  catText: { fontWeight: '900', fontSize: 12 },
  banner: { borderWidth: 1, borderRadius: radius.xl, overflow: 'hidden' },
});
