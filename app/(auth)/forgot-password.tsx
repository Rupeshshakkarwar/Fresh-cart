import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router } from 'expo-router';
import Toast from 'react-native-toast-message';
import { Button } from '@/src/components/ui/Button';
import { useAppColors, radius, spacing } from '@/src/theme';

export default function ForgotPasswordScreen() {
  const c = useAppColors();
  const [email, setEmail] = useState('');
  const can = useMemo(() => email.includes('@'), [email]);

  function onSend() {
    Toast.show({
      type: 'success',
      text1: 'Password reset link sent',
      text2: 'This is a prototype UI for portfolio.',
    });
    router.back();
  }

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <Pressable onPress={() => router.back()} style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }, styles.back]}>
        <FontAwesome name="chevron-left" size={18} color={c.text} />
        <Text style={{ color: c.text, fontWeight: '900' }}>Back</Text>
      </Pressable>

      <Text style={[styles.title, { color: c.text }]}>Forgot password</Text>
      <Text style={[styles.subtitle, { color: c.muted }]}>Enter your email and we’ll send a reset link.</Text>

      <View style={[styles.field, { borderColor: c.border, backgroundColor: c.card }]}>
        <FontAwesome name="envelope" size={16} color={c.muted} />
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
          placeholderTextColor={c.muted}
          style={[styles.input, { color: c.text }]}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <Button title="Send reset link" onPress={onSend} disabled={!can} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.xl, paddingTop: spacing.xxl, gap: spacing.md },
  back: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, alignSelf: 'flex-start' },
  title: { fontSize: 22, fontWeight: '900', marginTop: spacing.md },
  subtitle: { fontSize: 13, fontWeight: '700', marginBottom: spacing.md },
  field: {
    height: 50,
    borderWidth: 1,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  input: { flex: 1, fontSize: 14, fontWeight: '700' },
});

