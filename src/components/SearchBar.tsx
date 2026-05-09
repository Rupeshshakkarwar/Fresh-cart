import React from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useAppColors, radius, spacing } from '@/src/theme';

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search for groceries, snacks…',
  onVoicePress,
}: {
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  onVoicePress?: () => void;
}) {
  const c = useAppColors();

  return (
    <View style={[styles.wrap, { backgroundColor: c.card, borderColor: c.border }]}>
      <FontAwesome name="search" size={18} color={c.muted} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={c.muted}
        style={[styles.input, { color: c.text }]}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
      />
      <Pressable onPress={onVoicePress} hitSlop={10} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
        <FontAwesome name="microphone" size={18} color={c.tint} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderWidth: 1,
    borderRadius: radius.xl,
    paddingHorizontal: spacing.md,
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
  },
});

