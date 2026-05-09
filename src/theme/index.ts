import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export type AppColorScheme = 'light' | 'dark';

export function useAppColors() {
  const scheme = (useColorScheme() ?? 'light') as AppColorScheme;
  return Colors[scheme];
}

export const spacing = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
} as const;

