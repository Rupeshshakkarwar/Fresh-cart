import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';

const TOKEN_KEY = 'freshcart_token_v1';
const USER_KEY = 'freshcart_user_v1';

export type AppUser = {
  id: string;
  name: string;
  email?: string;
  role: 'USER' | 'ADMIN' | 'GUEST';
};

type AuthState = {
  isHydrated: boolean;
  token: string | null;
  user: AppUser | null;
  hydrate: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  guestLogin: () => Promise<void>;
  logout: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set, get) => ({
  isHydrated: false,
  token: null,
  user: null,
  hydrate: async () => {
    const [token, userJson] = await Promise.all([
      SecureStore.getItemAsync(TOKEN_KEY),
      SecureStore.getItemAsync(USER_KEY),
    ]);
    set({
      isHydrated: true,
      token: token ?? null,
      user: userJson ? (JSON.parse(userJson) as AppUser) : null,
    });
  },
  login: async (email, password) => {
    // Frontend-only demo auth:
    // Admin login: admin@freshcart.dev / admin123
    // Any other email: password must be 123456 (demo)
    const e = email.trim().toLowerCase();
    const isAdmin = e === 'admin@freshcart.dev' && password === 'admin123';
    const ok = isAdmin || password === '123456' || password === 'password123';
    if (!ok) throw new Error('Invalid credentials');

    const user: AppUser = isAdmin
      ? { id: 'u_admin', name: 'FreshCart Admin', email: e, role: 'ADMIN' }
      : { id: `u_${Math.random().toString(16).slice(2)}`, name: e.split('@')[0] || 'User', email: e, role: 'USER' };

    const token = `demo_${Date.now()}`;
    await Promise.all([
      SecureStore.setItemAsync(TOKEN_KEY, token),
      SecureStore.setItemAsync(USER_KEY, JSON.stringify(user)),
    ]);
    set({ token, user });
  },
  signup: async (name, email, password) => {
    if (password.length < 6) throw new Error('Password too short');
    const user: AppUser = { id: `u_${Math.random().toString(16).slice(2)}`, name: name.trim(), email: email.trim().toLowerCase(), role: 'USER' };
    const token = `demo_${Date.now()}`;
    await Promise.all([
      SecureStore.setItemAsync(TOKEN_KEY, token),
      SecureStore.setItemAsync(USER_KEY, JSON.stringify(user)),
    ]);
    set({ token, user });
  },
  guestLogin: async () => {
    const user: AppUser = { id: `g_${Math.random().toString(16).slice(2)}`, name: 'Guest', role: 'GUEST' };
    const token = `demo_${Date.now()}`;
    await Promise.all([
      SecureStore.setItemAsync(TOKEN_KEY, token),
      SecureStore.setItemAsync(USER_KEY, JSON.stringify(user)),
    ]);
    set({ token, user });
  },
  logout: async () => {
    await Promise.all([SecureStore.deleteItemAsync(TOKEN_KEY), SecureStore.deleteItemAsync(USER_KEY)]);
    set({ token: null, user: null });
  },
}));

export async function getAuthToken() {
  const fromStore = useAuthStore.getState().token;
  if (fromStore) return fromStore;
  return await SecureStore.getItemAsync(TOKEN_KEY);
}

