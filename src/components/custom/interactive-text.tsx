import { type TextProps } from 'react-native';
import Animated, { interpolateColor, useAnimatedStyle } from 'react-native-reanimated';
import { useAnimatedTheme } from 'react-native-unistyles/reanimated';

import { useInteraction } from '@/components/custom/pressable';
import type { Scheme } from '@/theme/scheme';

type InteractiveTextProps = TextProps & {
  /** Theme color role at rest. */
  rest: keyof Scheme;
  /** Theme color role while the nearest `Pressable` is hovered, focused or pressed. */
  target: keyof Scheme;
};

/**
 * A text view whose color moves from `rest` to `target` with the interaction progress of the nearest
 * `Pressable`, which is how `Icon` and `Text` take the `interactionColor` of a `Content` ambient.
 *
 * The color blends by the strongest of press, hover and focus on the effects springs, so it fades with the state
 * layer, on the UI thread and with no React state. Without a `Pressable` above, it stays at `rest`. The `style`
 * must not set `color`: this view owns it, and the caller falls back to a plain view when a color is set.
 */
function InteractiveText({ rest, target, style, ...props }: InteractiveTextProps) {
  const progress = useInteraction();
  const animatedTheme = useAnimatedTheme();

  const animatedStyle = useAnimatedStyle(() => {
    const scheme = animatedTheme.value.scheme;
    if (!progress) return { color: scheme[rest] };
    const e = progress.effects;
    const amount = Math.max(e.press.value, e.hover.value, e.focus.value);
    return { color: interpolateColor(amount, [0, 1], [scheme[rest], scheme[target]]) };
  });

  return <Animated.Text {...props} style={[style, animatedStyle]} />;
}

InteractiveText.displayName = 'InteractiveText';

export type { InteractiveTextProps };
export { InteractiveText };
