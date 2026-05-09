import React from 'react';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { useAppColors, radius, spacing } from '@/src/theme';

type Props = {
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  style?: ViewStyle;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
};

export function Button({ title, onPress, variant = 'primary', style, disabled, leftIcon }: Props) {
  const c = useAppColors();

  const bg =
    variant === 'primary'
      ? c.tint
      : variant === 'secondary'
        ? c.card
        : variant === 'danger'
          ? c.danger
          : 'transparent';

  const borderColor = variant === 'secondary' ? c.border : 'transparent';
  const textColor =
    variant === 'primary' || variant === 'danger' ? '#fff' : variant === 'ghost' ? c.tint : c.text;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: bg,
          borderColor,
          opacity: disabled ? 0.5 : pressed ? 0.9 : 1,
          transform: [{ scale: pressed ? 0.99 : 1 }],
        },
        style,
      ]}>
      {leftIcon ? <>{leftIcon}</> : null}
      <Text style={[styles.text, { color: textColor }]} numberOfLines={1}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 48,
    borderWidth: 1,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  text: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});

