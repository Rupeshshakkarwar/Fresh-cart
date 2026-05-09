import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router, useLocalSearchParams } from 'expo-router';
import { useOrder } from '@/src/hooks/orders';
import { Card } from '@/src/components/ui/Card';
import { useAppColors, spacing } from '@/src/theme';

const steps = [
  { id: 'PLACED', label: 'Order Placed', icon: 'check' },
  { id: 'PACKED', label: 'Packed', icon: 'archive' },
  { id: 'OUT_FOR_DELIVERY', label: 'Out for Delivery', icon: 'truck' },
  { id: 'DELIVERED', label: 'Delivered', icon: 'home' },
] as const;

export default function TrackingScreen() {
  const c = useAppColors();
  const { orderId } = useLocalSearchParams<{ orderId: string }>();
  const q = useOrder(orderId ?? '');
  const order = q.data;

  const idx = useMemo(() => {
    const s = order?.status ?? 'PLACED';
    return steps.findIndex((st) => st.id === s);
  }, [order?.status]);

  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <View style={[styles.header, { borderBottomColor: c.border }]}>
        <Pressable onPress={() => router.replace('/(tabs)')} style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}>
          <FontAwesome name="chevron-left" size={18} color={c.text} />
        </Pressable>
        <Text style={{ color: c.text, fontWeight: '900', fontSize: 18 }}>Order Tracking</Text>
      </View>

      <View style={{ padding: spacing.xl, gap: spacing.md }}>
        <Card style={{ gap: spacing.sm }}>
          <Text style={{ color: c.text, fontWeight: '900', fontSize: 16 }}>Live progress</Text>
          <Text style={{ color: c.muted, fontWeight: '700' }}>
            {order ? `Order #${order.id.slice(0, 8)} • ETA ${order.etaMinutes ?? 18} min` : 'Fetching latest status…'}
          </Text>
        </Card>

        <Card style={{ gap: spacing.md }}>
          {steps.map((s, i) => {
            const done = i <= idx;
            return (
              <View key={s.id} style={styles.stepRow}>
                <View style={[styles.stepIcon, { backgroundColor: done ? c.tint : c.card, borderColor: done ? c.tint : c.border }]}>
                  <FontAwesome name={s.icon as any} size={16} color={done ? '#fff' : c.muted} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: c.text, fontWeight: '900' }}>{s.label}</Text>
                  <Text style={{ color: done ? c.tint : c.muted, fontWeight: '700', marginTop: 2 }}>
                    {done ? 'Completed' : 'Pending'}
                  </Text>
                </View>
                {done ? <FontAwesome name="check-circle" size={18} color={c.tint} /> : <FontAwesome name="circle-thin" size={18} color={c.muted} />}
              </View>
            );
          })}
        </Card>

        <Card style={{ gap: spacing.sm }}>
          <Text style={{ color: c.text, fontWeight: '900', fontSize: 16 }}>Delivery address</Text>
          <Text style={{ color: c.muted, fontWeight: '700' }}>
            {order ? `${order.address.label ?? ''} ${order.address.line1}, ${order.address.city} - ${order.address.pincode}` : '—'}
          </Text>
        </Card>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: spacing.xxl, paddingHorizontal: spacing.xl, paddingBottom: spacing.md, borderBottomWidth: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  stepIcon: { width: 40, height: 40, borderRadius: 14, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
});

