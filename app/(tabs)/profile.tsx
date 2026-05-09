import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link, router } from 'expo-router';
import Toast from 'react-native-toast-message';
import { useAuthStore } from '@/src/store/auth';
import { useCartStore } from '@/src/store/cart';
import { useWishlistStore } from '@/src/store/wishlist';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { useAppColors, spacing } from '@/src/theme';

export default function ProfileScreen() {
  const c = useAppColors();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  async function onLogout() {
    useCartStore.getState().clear();
    useWishlistStore.getState().clear();
    await logout();
    router.replace('/(auth)/login');
  }

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <Text style={[styles.title, { color: c.text }]}>Profile</Text>

      <Card style={{ gap: spacing.sm }}>
        <Text style={{ color: c.muted, fontWeight: '800' }}>Logged in as</Text>
        <Text style={{ color: c.text, fontWeight: '900', fontSize: 18 }}>{user?.name ?? 'Guest'}</Text>
        <Text style={{ color: c.muted, fontWeight: '800' }}>{user?.email ?? 'guest@freshcart'}</Text>
        <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm }}>
          <Chip text={user?.role ?? 'GUEST'} />
          <Chip text="Dark mode" onPress={() => Toast.show({ type: 'info', text1: 'Dark mode', text2: 'Use device theme (system setting).' })} />
          <Chip text="Push UI" onPress={() => Toast.show({ type: 'info', text1: 'Push notifications UI', text2: 'Connect Expo push later.' })} />
        </View>
      </Card>

      <Card style={{ gap: spacing.md }}>
        <Row icon="map-marker" title="Saved addresses" subtitle="Home, Hostel, Work" onPress={() => Toast.show({ type: 'info', text1: 'Address UI', text2: 'Prototype section.' })} />
        <Row icon="shopping-bag" title="My orders" subtitle="Track your deliveries" onPress={() => Toast.show({ type: 'info', text1: 'Orders UI', text2: 'You can place an order from Cart → Checkout.' })} />
        <Row icon="barcode" title="Barcode scanner UI" subtitle="Scan to find product" onPress={() => Toast.show({ type: 'info', text1: 'Scanner UI', text2: 'Coming next (expo-barcode-scanner).' })} />
        <Row icon="magic" title="ML recommendations" subtitle="Personalized & trending" onPress={() => Toast.show({ type: 'info', text1: 'ML API', text2: 'Backend exposes /recommendations endpoints.' })} />
      </Card>

      {user?.role === 'ADMIN' ? (
        <Link href="/admin" asChild>
          <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
            <Card>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
                  <View style={[styles.icon, { backgroundColor: `${c.tint}15` }]}>
                    <FontAwesome name="shield" size={18} color={c.tint} />
                  </View>
                  <View>
                    <Text style={{ color: c.text, fontWeight: '900' }}>Admin panel</Text>
                    <Text style={{ color: c.muted, fontWeight: '700', marginTop: 2 }}>Manage products, inventory & orders</Text>
                  </View>
                </View>
                <FontAwesome name="chevron-right" size={16} color={c.muted} />
              </View>
            </Card>
          </Pressable>
        </Link>
      ) : null}

      <Button title="Logout" variant="danger" onPress={onLogout} />
    </View>
  );
}

function Row({
  icon,
  title,
  subtitle,
  onPress,
}: {
  icon: React.ComponentProps<typeof FontAwesome>['name'];
  title: string;
  subtitle: string;
  onPress: () => void;
}) {
  const c = useAppColors();
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
        <View style={[styles.icon, { backgroundColor: `${c.tint}15` }]}>
          <FontAwesome name={icon} size={18} color={c.tint} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ color: c.text, fontWeight: '900' }}>{title}</Text>
          <Text style={{ color: c.muted, fontWeight: '700', marginTop: 2 }}>{subtitle}</Text>
        </View>
        <FontAwesome name="chevron-right" size={16} color={c.muted} />
      </View>
    </Pressable>
  );
}

function Chip({ text, onPress }: { text: string; onPress?: () => void }) {
  const c = useAppColors();
  const content = (
    <View style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, backgroundColor: `${c.tint}15` }}>
      <Text style={{ color: c.tint, fontWeight: '900', fontSize: 12 }}>{text}</Text>
    </View>
  );
  if (!onPress) return content;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.xl, paddingTop: spacing.xxl, gap: spacing.md },
  title: { fontSize: 22, fontWeight: '900' },
  icon: { width: 40, height: 40, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
});

