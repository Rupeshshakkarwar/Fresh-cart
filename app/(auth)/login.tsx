import React, { useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link, router } from 'expo-router';
import Toast from 'react-native-toast-message';
import { useAuthStore } from '@/src/store/auth';
import { Button } from '@/src/components/ui/Button';
import { useAppColors, radius, spacing } from '@/src/theme';

export default function LoginScreen() {
  const c = useAppColors();
  const [email, setEmail] = useState('admin@freshcart.dev');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);

  const login = useAuthStore((s) => s.login);
  const guestLogin = useAuthStore((s) => s.guestLogin);

  const canSubmit = useMemo(() => email.trim().length >= 3 && password.length >= 3, [email, password]);

  async function onLogin() {
    try {
      setLoading(true);
      await login(email.trim().toLowerCase(), password);
      Toast.show({ type: 'success', text1: 'Welcome back!', text2: 'Logged in successfully.' });
      router.replace('/(tabs)');
    } catch (e: any) {
      Toast.show({ type: 'error', text1: 'Login failed', text2: e?.response?.data?.message ?? 'Try again.' });
    } finally {
      setLoading(false);
    }
  }

  async function onGuest() {
    try {
      setLoading(true);
      await guestLogin();
      Toast.show({ type: 'success', text1: 'Guest mode', text2: 'Browse and place sample orders.' });
      router.replace('/(tabs)');
    } catch {
      Toast.show({ type: 'error', text1: 'Guest login failed', text2: 'Try again.' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
      <View style={[styles.container, { backgroundColor: c.background }]}>
        <View style={styles.header}>
          <View style={[styles.logo, { backgroundColor: c.tint }]}>
            <FontAwesome name="shopping-basket" size={26} color="#fff" />
          </View>
          <Text style={[styles.title, { color: c.text }]}>Welcome to FreshCart</Text>
          <Text style={[styles.subtitle, { color: c.muted }]}>Login to continue</Text>
        </View>

        <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
          <Field icon="envelope" value={email} onChangeText={setEmail} placeholder="Email" keyboardType="email-address" />
          <Field icon="lock" value={password} onChangeText={setPassword} placeholder="Password" secureTextEntry />

          <View style={styles.row}>
            <Link href="/(auth)/forgot-password" asChild>
              <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
                <Text style={[styles.link, { color: c.tint }]}>Forgot password?</Text>
              </Pressable>
            </Link>
          </View>

          <Button title={loading ? 'Please wait…' : 'Login'} onPress={onLogin} disabled={!canSubmit || loading} />

          <Button title="Continue as Guest" onPress={onGuest} variant="secondary" disabled={loading} />

          <View style={styles.footer}>
            <Text style={{ color: c.muted, fontWeight: '700' }}>New here? </Text>
            <Link href="/(auth)/signup" asChild>
              <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
                <Text style={[styles.link, { color: c.tint }]}>Create account</Text>
              </Pressable>
            </Link>
          </View>
        </View>

        <View style={styles.hint}>
          <Text style={[styles.hintText, { color: c.muted }]}>
            Demo admin: <Text style={{ color: c.text, fontWeight: '900' }}>admin@freshcart.dev</Text> /{' '}
            <Text style={{ color: c.text, fontWeight: '900' }}>admin123</Text> • Demo user password:{' '}
            <Text style={{ color: c.text, fontWeight: '900' }}>123456</Text>
          </Text>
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
  header: { alignItems: 'center', gap: spacing.sm },
  logo: { width: 56, height: 56, borderRadius: radius.xl, alignItems: 'center', justifyContent: 'center' },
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
  row: { flexDirection: 'row', justifyContent: 'flex-end' },
  link: { fontWeight: '900' },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  hint: { alignItems: 'center' },
  hintText: { fontSize: 12, fontWeight: '700', textAlign: 'center' },
});

