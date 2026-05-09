import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useAppColors, radius, spacing } from '@/src/theme';

export function QuantityStepper({
  value,
  onInc,
  onDec,
  compact,
}: {
  value: number;
  onInc: () => void;
  onDec: () => void;
  compact?: boolean;
}) {
  const c = useAppColors();
  const h = compact ? 34 : 40;
  const w = compact ? 34 : 40;

  return (
    <View style={[styles.wrap, { borderColor: c.border, height: h, borderRadius: radius.lg }]}>
      <Pressable
        accessibilityRole="button"
        onPress={onDec}
        style={({ pressed }) => [
          styles.btn,
          { width: w, height: h, opacity: pressed ? 0.7 : 1, borderRightColor: c.border },
        ]}>
        <FontAwesome name="minus" size={14} color={c.text} />
      </Pressable>
      <Text style={[styles.value, { color: c.text, minWidth: compact ? 34 : 44 }]}>{value}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={onInc}
        style={({ pressed }) => [
          styles.btn,
          { width: w, height: h, opacity: pressed ? 0.7 : 1, borderLeftColor: c.border },
        ]}>
        <FontAwesome name="plus" size={14} color={c.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    overflow: 'hidden',
  },
  btn: {
    alignItems: 'center',
    justifyContent: 'center',
    borderLeftWidth: 1,
    borderRightWidth: 1,
  },
  value: {
    textAlign: 'center',
    fontWeight: '800',
    paddingHorizontal: spacing.sm,
  },
});

