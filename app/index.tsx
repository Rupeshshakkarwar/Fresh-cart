import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router } from 'expo-router';
import { MotiView } from 'moti';
import { useAuthStore } from '@/src/store/auth';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { radius, spacing } from '@/src/theme';

export default function SplashRoute() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const c = Colors[scheme];
  const hydrate = useAuthStore((s) => s.hydrate);
  const token = useAuthStore((s) => s.token);
  const isHydrated = useAuthStore((s) => s.isHydrated);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    const t = setTimeout(() => {
      if (!isHydrated) return;
      router.replace(token ? '/(tabs)' : '/(auth)/login');
    }, 1100);
    return () => clearTimeout(t);
  }, [isHydrated, token]);

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <MotiView
        from={{ opacity: 0, translateY: 18, scale: 0.96 }}
        animate={{ opacity: 1, translateY: 0, scale: 1 }}
        transition={{ type: 'timing', duration: 550 }}
        style={styles.center}>
        <MotiView
          from={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 14, stiffness: 160 }}
          style={[styles.logo, { backgroundColor: Colors.brand.green }]}>
          <FontAwesome name="shopping-basket" size={34} color="#fff" />
        </MotiView>

        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 650, delay: 120 }}>
          <Text style={[styles.title, { color: c.text }]}>FreshCart</Text>
          <Text style={[styles.subtitle, { color: c.muted }]}>Fresh groceries in minutes</Text>
        </MotiView>
      </MotiView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  center: { alignItems: 'center', gap: spacing.lg },
  logo: {
    width: 86,
    height: 86,
    borderRadius: radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 34, fontWeight: '900', letterSpacing: 0.3, textAlign: 'center' },
  subtitle: { marginTop: spacing.xs, fontSize: 14, fontWeight: '700', textAlign: 'center' },
});

