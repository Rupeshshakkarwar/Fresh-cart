import React, { useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link, router } from 'expo-router';
import Toast from 'react-native-toast-message';
import { Button } from '@/src/components/ui/Button';
import { useAuthStore } from '@/src/store/auth';
import { useAppColors, radius, spacing } from '@/src/theme';

export default function SignupScreen() {
  const c = useAppColors();
  const [name, setName] = useState('Rupesh');
  const [email, setEmail] = useState('rupesh@example.com');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const signup = useAuthStore((s) => s.signup);

  const canSubmit = useMemo(() => name.trim().length >= 2 && email.includes('@') && password.length >= 6, [name, email, password]);

  async function onSignup() {
    try {
      setLoading(true);
      await signup(name.trim(), email.trim().toLowerCase(), password);
      Toast.show({ type: 'success', text1: 'Account created', text2: 'Welcome to FreshCart.' });
      router.replace('/(tabs)');
    } catch (e: any) {
      Toast.show({ type: 'error', text1: 'Signup failed', text2: e?.response?.data?.message ?? 'Try again.' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
      <View style={[styles.container, { backgroundColor: c.background }]}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: c.text }]}>Create your account</Text>
          <Text style={[styles.subtitle, { color: c.muted }]}>Fresh groceries, fast delivery</Text>
        </View>

        <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
          <Field icon="user" value={name} onChangeText={setName} placeholder="Full name" />
          <Field icon="envelope" value={email} onChangeText={setEmail} placeholder="Email" keyboardType="email-address" />
          <Field icon="lock" value={password} onChangeText={setPassword} placeholder="Password (min 6 chars)" secureTextEntry />

          <Button title={loading ? 'Please wait…' : 'Sign up'} onPress={onSignup} disabled={!canSubmit || loading} />

          <View style={styles.footer}>
            <Text style={{ color: c.muted, fontWeight: '700' }}>Already have an account? </Text>
            <Link href="/(auth)/login" asChild>
              <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
                <Text style={[styles.link, { color: c.tint }]}>Login</Text>
              </Pressable>
            </Link>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

function Field(props: React.ComponentProps<typeof TextInput> & { icon: React.ComponentProps<typeof FontAwesome>['name'] }) {
  const c = useAppColors();
  return (
    <View style={[styles.field, { borderColor: c.border, backgroundColor: c.background }]}>
      <FontAwesome name={props.icon} size={16} color={c.muted} />
      <TextInput
        {...props}
        placeholderTextColor={c.muted}
        style={[styles.input, { color: c.text }]}
        autoCapitalize="none"
        autoCorrect={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.xl, paddingTop: spacing.xxl, gap: spacing.xl },
  header: { gap: spacing.xs },
  title: { fontSize: 22, fontWeight: '900' },
  subtitle: { fontSize: 13, fontWeight: '700' },
  card: { borderWidth: 1, borderRadius: radius.xl, padding: spacing.lg, gap: spacing.md },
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
  link: { fontWeight: '900' },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
});

