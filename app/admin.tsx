import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router } from 'expo-router';
import Toast from 'react-native-toast-message';
import { useAuthStore } from '@/src/store/auth';
import { useProducts } from '@/src/hooks/products';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { useAppColors, radius, spacing } from '@/src/theme';
import { useCatalogStore } from '@/src/store/catalog';
import { categories } from '@/src/data/catalog';
import { useOrdersStore } from '@/src/store/orders';

export default function AdminScreen() {
  const c = useAppColors();
  const user = useAuthStore((s) => s.user);
  const [tab, setTab] = useState<'products' | 'orders' | 'users' | 'analytics'>('products');

  if (user?.role !== 'ADMIN') {
    return (
      <View style={{ flex: 1, backgroundColor: c.background, paddingTop: spacing.xxl, paddingHorizontal: spacing.xl, gap: spacing.md }}>
        <Text style={{ color: c.text, fontWeight: '900', fontSize: 18 }}>Admin panel</Text>
        <Card>
          <Text style={{ color: c.text, fontWeight: '900' }}>Access denied</Text>
          <Text style={{ color: c.muted, fontWeight: '700', marginTop: 6 }}>
            Login as demo admin to access this screen.
          </Text>
        </Card>
        <Button title="Back" variant="secondary" onPress={() => router.back()} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <View style={[styles.header, { borderBottomColor: c.border }]}>
        <Pressable onPress={() => router.back()} style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}>
          <FontAwesome name="chevron-left" size={18} color={c.text} />
        </Pressable>
        <Text style={{ color: c.text, fontWeight: '900', fontSize: 18 }}>Admin</Text>
      </View>

      <View style={{ padding: spacing.xl, gap: spacing.md }}>
        <View style={{ flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' }}>
          <Tab text="Products" active={tab === 'products'} onPress={() => setTab('products')} />
          <Tab text="Orders" active={tab === 'orders'} onPress={() => setTab('orders')} />
          <Tab text="Users" active={tab === 'users'} onPress={() => setTab('users')} />
          <Tab text="Analytics" active={tab === 'analytics'} onPress={() => setTab('analytics')} />
        </View>

        {tab === 'products' ? <ProductsPanel /> : null}
        {tab === 'orders' ? <OrdersPanel /> : null}
        {tab === 'users' ? <UsersPanel /> : null}
        {tab === 'analytics' ? <AnalyticsPanel /> : null}
      </View>
    </View>
  );
}

function Tab({ text, active, onPress }: { text: string; active: boolean; onPress: () => void }) {
  const c = useAppColors();
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
      <View style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, backgroundColor: active ? c.tint : `${c.tint}15` }}>
        <Text style={{ color: active ? '#fff' : c.tint, fontWeight: '900', fontSize: 12 }}>{text}</Text>
      </View>
    </Pressable>
  );
}

function ProductsPanel() {
  const c = useAppColors();
  const addProduct = useCatalogStore((s) => s.addProduct);
  const deleteProduct = useCatalogStore((s) => s.deleteProduct);
  const [qText, setQText] = useState('');
  const q = useProducts({ q: qText.trim() || undefined });
  const items = q.data?.items ?? [];

  const [name, setName] = useState('');
  const [category, setCategory] = useState('fruits');
  const [price, setPrice] = useState('49');
  const [mrp, setMrp] = useState('59');
  const [unit, setUnit] = useState('500 g');
  const [stock, setStock] = useState('25');

  async function onAdd() {
    try {
      const id = `p_local_${Math.random().toString(16).slice(2)}${Date.now().toString(16)}`;
      addProduct({
        id,
        name: name.trim(),
        category,
        unit,
        price: Number(price),
        mrp: Number(mrp),
        inStock: Number(stock),
        rating: 4.2,
        ratingCount: 10,
        imageUrls: [
          'https://images.unsplash.com/photo-1580913428735-bd3c269d6a82?auto=format&fit=crop&w=1200&q=60',
        ],
        description: `${name.trim()} (${unit}). Added from admin panel.`,
        nutrition: { Calories: '—', Protein: '—', Carbs: '—' },
        tags: [],
      });
      Toast.show({ type: 'success', text1: 'Product added' });
      q.refetch();
      setName('');
    } catch (e: any) {
      Toast.show({ type: 'error', text1: 'Add failed', text2: e?.message ?? 'Try again.' });
    }
  }

  return (
    <View style={{ gap: spacing.md }}>
      <Card style={{ gap: spacing.sm }}>
        <Text style={{ color: c.text, fontWeight: '900' }}>Add product</Text>
        <View style={styles.grid}>
          <Field label="Name" value={name} onChangeText={setName} placeholder="e.g., Fresh Apples" />
          <Field
            label="Category (id)"
            value={category}
            onChangeText={setCategory}
            placeholder="fruits"
          />
          <Field label="Unit" value={unit} onChangeText={setUnit} placeholder="1 kg" />
          <Field label="Price" value={price} onChangeText={setPrice} placeholder="49" keyboardType="numeric" />
          <Field label="MRP" value={mrp} onChangeText={setMrp} placeholder="59" keyboardType="numeric" />
          <Field label="Stock" value={stock} onChangeText={setStock} placeholder="25" keyboardType="numeric" />
        </View>
        <Text style={{ color: c.muted, fontWeight: '700', marginTop: 2 }}>
          Category ids: {categories.map((x) => x.id).join(', ')}
        </Text>
        <Button title="Add" onPress={onAdd} disabled={!name.trim()} />
      </Card>

      <Card style={{ gap: spacing.sm }}>
        <Text style={{ color: c.text, fontWeight: '900' }}>Manage products</Text>
        <TextInput
          value={qText}
          onChangeText={setQText}
          placeholder="Search products…"
          placeholderTextColor={c.muted}
          style={[styles.search, { backgroundColor: c.background, borderColor: c.border, color: c.text }]}
        />

        <FlatList
          data={items}
          keyExtractor={(it) => it.id}
          scrollEnabled={false}
          contentContainerStyle={{ gap: spacing.sm }}
          renderItem={({ item }) => (
            <View style={[styles.row, { borderColor: c.border }]}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: c.text, fontWeight: '900' }} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={{ color: c.muted, fontWeight: '700', marginTop: 2 }} numberOfLines={1}>
                  {item.category} • {item.unit} • Stock {item.inStock}
                </Text>
              </View>
              <Pressable
                onPress={async () => {
                  deleteProduct(item.id);
                  Toast.show({ type: 'success', text1: 'Deleted' });
                  q.refetch();
                }}
                hitSlop={10}
                style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}>
                <FontAwesome name="trash" size={18} color={c.danger} />
              </Pressable>
            </View>
          )}
        />
      </Card>
    </View>
  );
}

function OrdersPanel() {
  const c = useAppColors();
  const data = useOrdersStore((s) => s.orders) as any[];

  return (
    <Card style={{ gap: spacing.sm }}>
      <Text style={{ color: c.text, fontWeight: '900' }}>Orders</Text>
      {(data ?? []).slice(0, 10).map((o) => (
        <View key={o.id} style={[styles.row, { borderColor: c.border }]}>
          <View style={{ flex: 1 }}>
            <Text style={{ color: c.text, fontWeight: '900' }}>{o.id.slice(0, 8)}</Text>
            <Text style={{ color: c.muted, fontWeight: '700', marginTop: 2 }}>{o.status} • ₹{o.total}</Text>
          </View>
          <Text style={{ color: c.tint, fontWeight: '900' }}>{o.items.length} items</Text>
        </View>
      ))}
      {!data?.length ? <Text style={{ color: c.muted, fontWeight: '700' }}>No orders yet.</Text> : null}
    </Card>
  );
}

function UsersPanel() {
  const c = useAppColors();
  const data = [
    { id: 'u_admin', name: 'FreshCart Admin', email: 'admin@freshcart.dev', role: 'ADMIN' },
    { id: 'u_demo', name: 'Demo User', email: 'demo@freshcart.dev', role: 'USER' },
  ];
  return (
    <Card style={{ gap: spacing.sm }}>
      <Text style={{ color: c.text, fontWeight: '900' }}>Users</Text>
      {(data ?? []).slice(0, 12).map((u) => (
        <View key={u.id} style={[styles.row, { borderColor: c.border }]}>
          <View style={{ flex: 1 }}>
            <Text style={{ color: c.text, fontWeight: '900' }}>{u.name}</Text>
            <Text style={{ color: c.muted, fontWeight: '700', marginTop: 2 }}>{u.email ?? '—'}</Text>
          </View>
          <Text style={{ color: c.tint, fontWeight: '900' }}>{u.role}</Text>
        </View>
      ))}
    </Card>
  );
}

function AnalyticsPanel() {
  const c = useAppColors();
  const orders = useOrdersStore((s) => s.orders) as any[];
  const data = React.useMemo(() => {
    const totalUsers = 2;
    const totalOrders = orders.length;
    const revenue = orders.reduce((s, o) => s + (o.total ?? 0), 0);
    const topCategory = 'fruits';
    return { totalUsers, totalOrders, revenue, topCategory };
  }, [orders]);

  const cards = useMemo(() => {
    if (!data) return [];
    return [
      { label: 'Total users', value: String(data.totalUsers), icon: 'users' },
      { label: 'Total orders', value: String(data.totalOrders), icon: 'shopping-bag' },
      { label: 'Revenue', value: `₹${data.revenue}`, icon: 'line-chart' },
      { label: 'Top category', value: data.topCategory ?? '—', icon: 'tags' },
    ];
  }, [data]);

  return (
    <View style={{ gap: spacing.md }}>
      <View style={{ flexDirection: 'row', gap: spacing.md, flexWrap: 'wrap' }}>
        {cards.map((x) => (
          <View key={x.label} style={[styles.metric, { backgroundColor: c.card, borderColor: c.border }]}>
            <View style={[styles.metricIcon, { backgroundColor: `${c.tint}15` }]}>
              <FontAwesome name={x.icon as any} size={18} color={c.tint} />
            </View>
            <Text style={{ color: c.muted, fontWeight: '800', marginTop: spacing.sm }}>{x.label}</Text>
            <Text style={{ color: c.text, fontWeight: '900', fontSize: 16, marginTop: 2 }} numberOfLines={1}>
              {x.value}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'numeric';
}) {
  const c = useAppColors();
  return (
    <View style={{ gap: 6, flex: 1, minWidth: '48%' }}>
      <Text style={{ color: c.muted, fontWeight: '800', fontSize: 12 }}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={c.muted}
        keyboardType={keyboardType}
        style={[styles.input, { backgroundColor: c.background, borderColor: c.border, color: c.text }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: spacing.xxl, paddingHorizontal: spacing.xl, paddingBottom: spacing.md, borderBottomWidth: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  input: { height: 44, borderWidth: 1, borderRadius: radius.lg, paddingHorizontal: 12, fontWeight: '800' },
  search: { height: 44, borderWidth: 1, borderRadius: radius.lg, paddingHorizontal: 12, fontWeight: '800' },
  row: { borderWidth: 1, borderRadius: radius.lg, padding: spacing.md, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  metric: { width: '48%', borderWidth: 1, borderRadius: radius.xl, padding: spacing.lg },
  metricIcon: { width: 40, height: 40, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center' },
});

