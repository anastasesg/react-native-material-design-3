import type { State } from '@/theme/state';

export function buildState(): State {
  return {
    hover: 0.08,
    focus: 0.1,
    pressed: 0.1,
    dragged: 0.16,
    disabledContainer: 0.12,
    disabledContent: 0.38,
  };
}
