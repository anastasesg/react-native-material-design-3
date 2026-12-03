import type { Elevation } from '@/theme/elevation';
import type { Motion } from '@/theme/motion';
import type { Palettes } from '@/theme/pallette';
import type { Scheme } from '@/theme/scheme';
import type { Shape } from '@/theme/shape';
import type { Spacing } from '@/theme/spacing';
import type { State } from '@/theme/state';
import type { Typography } from '@/theme/typography';

export type Theme = {
  elevation: Elevation;
  motion: Motion;
  shape: Shape;
  spacing: Spacing;
  scheme: Scheme;
  state: State;
  pallettes: Palettes;
  typography: Typography;
};

export type Themes = {
  dark: Theme;
  light: Theme;
};
