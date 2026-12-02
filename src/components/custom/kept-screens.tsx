import { type ReactNode, useEffect, useState } from 'react';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';

import { useMotionConfig } from '@/hooks/use-motion-config';

// =============================================================================
// Kept screens
// =============================================================================
// The screens of a navigator that switches between sibling routes (bottom tabs, top tabs, drawer). A screen
// mounts the first time its route is focused and stays mounted, so its state and scroll position survive a
// switch. It takes plain data, so every adapter (React Navigation and Expo Router) can use it.

type KeptScreen = {
  /** Route key, stable for the life of the route. */
  key: string;
  /** Renders the route's screen. Called only once the route has been focused. */
  render: () => ReactNode;
};

/**
 * How the screens change places. `fade-through` is the M3 top-level transition: the departing screen fades out,
 * then the arriving one fades in. `none` swaps them at once.
 */
type KeptScreensTransition = 'fade-through' | 'none';

type KeptScreensProps = {
  /** Every route's screen, in route order. */
  screens: KeptScreen[];
  /** Key of the focused route. */
  focusedKey: string;
  /** @default 'fade-through' */
  transition?: KeptScreensTransition;
};

// The departing screen fades out over the first half of the progress and the arriving one fades in over the
// second half (no shared element, no scale: the spec asks for neither).
const FADE_THROUGH_INPUT = [0, 0.5, 1];
const FADE_THROUGH_OUTPUT = [0, 0, 1];

type ScreenFrameProps = {
  focused: boolean;
  /** Whether the screen appears without fading in. */
  instant: boolean;
  transition: KeptScreensTransition;
  children: ReactNode;
};

/**
 * Keeps one screen mounted. Hidden screens keep their layout (so a scroll offset survives, which `display: none`
 * would reset on web) and are taken out of touch and the accessibility tree.
 */
function ScreenFrame({ focused, instant, transition, children }: ScreenFrameProps) {
  const motion = useMotionConfig('default');
  const progress = useSharedValue(focused && instant ? 1 : 0);

  useEffect(() => {
    const target = focused ? 1 : 0;
    progress.value = transition === 'none' ? target : withSpring(target, motion.effects.value);
  }, [focused, transition, progress, motion.effects]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, FADE_THROUGH_INPUT, FADE_THROUGH_OUTPUT, Extrapolation.CLAMP),
  }));

  return (
    <Animated.View
      pointerEvents={focused ? 'auto' : 'none'}
      aria-hidden={!focused}
      style={[styles.frame, animatedStyle]}
    >
      {children}
    </Animated.View>
  );
}

ScreenFrame.displayName = 'ScreenFrame';

/** Fills its parent with the screens that have been focused so far. */
function KeptScreens({ screens, focusedKey, transition = 'fade-through' }: KeptScreensProps) {
  // A route that was never focused is not mounted: Expo Router lists every tab, visited or not.
  const [initialKey] = useState(focusedKey);
  const [visited, setVisited] = useState<string[]>(() => [focusedKey]);
  if (!visited.includes(focusedKey)) setVisited([...visited, focusedKey]);

  return screens
    .filter((screen) => screen.key === focusedKey || visited.includes(screen.key))
    .map((screen) => (
      <ScreenFrame
        key={screen.key}
        focused={screen.key === focusedKey}
        // Without a transition a screen has nothing to fade in, so a newly visited one is shown straight away.
        instant={screen.key === initialKey || transition === 'none'}
        transition={transition}
      >
        {screen.render()}
      </ScreenFrame>
    ));
}

KeptScreens.displayName = 'KeptScreens';

const styles = StyleSheet.create(() => ({
  frame: {
    ...StyleSheet.absoluteFillObject,
  },
}));

export type { KeptScreen, KeptScreensProps, KeptScreensTransition };
export { KeptScreens };
