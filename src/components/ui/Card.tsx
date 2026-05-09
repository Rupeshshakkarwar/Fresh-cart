import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { useAppColors, radius, spacing } from '@/src/theme';

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  const c = useAppColors();
  return <View style={[styles.base, { backgroundColor: c.card, borderColor: c.border }, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
    borderRadius: radius.xl,
    padding: spacing.md,
  },
});

