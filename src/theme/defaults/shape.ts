import type { Shape } from '@/theme/shape';

export function buildShape(): Shape {
  return {
    none: 0,
    xsmall: 4,
    small: 8,
    medium: 12,
    large: 16,
    largeIncreased: 20,
    xlarge: 28,
    xlargeIncreased: 32,
    xxlarge: 48,
    full: 9999,
  };
}
