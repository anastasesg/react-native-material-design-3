import type { Spacing } from '@/theme/spacing';

/** `md.sys.measurement.space<N>` → key `N`, in dp. */
export function buildSpacing(): Spacing {
  return {
    0: 0,
    25: 2,
    50: 4,
    75: 6,
    100: 8,
    125: 10,
    150: 12,
    175: 14,
    200: 16,
    250: 20,
    300: 24,
    400: 32,
    450: 36,
    500: 40,
    600: 48,
    700: 56,
    800: 64,
    900: 72,
  };
}
