import { type ReactNode, useEffect, useState } from 'react';
import { type LayoutChangeEvent, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { StyleSheet, UnistylesRuntime } from 'react-native-unistyles';

import { useMotionConfig } from '@/hooks/use-motion-config';

// =============================================================================
// Kept screens
// =============================================================================
// The screens of a navigator that switches between sibling routes (bottom tabs, top tabs, drawer, rail). A screen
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
 * then the arriving one fades in. `lateral` is the M3 lateral transition for peers such as tabs: the screens sit
 * side by side in route order and slide together, with no fade. `none` swaps them at once.
 */
type KeptScreensTransition = 'fade-through' | 'lateral' | 'none';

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

type LateralFrameProps = {
  focused: boolean;
  /** Position of the screen in route order. */
  index: number;
  /** Route index of the focused screen, animated: a fraction while the screens slide. */
  position: SharedValue<number>;
  /** Width of the strip, from its layout. */
  width: SharedValue<number>;
  children: ReactNode;
};

/**
 * Keeps one screen mounted, laid out one strip width away from the focused one for every step in route order,
 * so a screen mounted on its first visit is already in the right place. Every frame follows the same `position`,
 * which makes the screens move together. The container clips what is off screen.
 */
function LateralFrame({ focused, index, position, width, children }: LateralFrameProps) {
  // Shared values, not captured numbers: a frame's index changes when routes are added or removed.
  const indexSV = useSharedValue(index);
  const rtl = useSharedValue(UnistylesRuntime.rtl);

  useEffect(() => {
    indexSV.value = index;
  }, [index, indexSV]);

  const animatedStyle = useAnimatedStyle(() => ({
    // Until the strip is measured every frame would sit at 0, so only the focused one is drawn.
    opacity: width.value === 0 && indexSV.value !== position.value ? 0 : 1,
    transform: [{ translateX: (indexSV.value - position.value) * width.value * (rtl.value ? -1 : 1) }],
  }));

  return (
    // A hidden screen keeps its layout and is taken out of touch and the accessibility tree, as in the fade.
    <Animated.View
      pointerEvents={focused ? 'auto' : 'none'}
      aria-hidden={!focused}
      style={[styles.frame, animatedStyle]}
    >
      {children}
    </Animated.View>
  );
}

LateralFrame.displayName = 'LateralFrame';

/** Fills its parent with the screens that have been focused so far. */
function KeptScreens({ screens, focusedKey, transition = 'fade-through' }: KeptScreensProps) {
  const motion = useMotionConfig('default');
  // A route that was never focused is not mounted: Expo Router lists every tab, visited or not.
  const [initialKey] = useState(focusedKey);
  const [visited, setVisited] = useState<string[]>(() => [focusedKey]);
  if (!visited.includes(focusedKey)) setVisited([...visited, focusedKey]);

  const lateral = transition === 'lateral';
  const focusedIndex = Math.max(
    0,
    screens.findIndex((screen) => screen.key === focusedKey),
  );
  const position = useSharedValue(focusedIndex);
  const width = useSharedValue(0);

  useEffect(() => {
    // Position is spatial, so it takes the spatial spring. Clamped, because an overshoot would show the next screen.
    // Reduced motion makes the spring snap, so the screens switch without sliding.
    position.value = lateral
      ? withSpring(focusedIndex, { ...motion.spatial.value, overshootClamping: true })
      : focusedIndex;
  }, [focusedIndex, lateral, position, motion.spatial]);

  const onLayout = (event: LayoutChangeEvent) => {
    width.value = event.nativeEvent.layout.width;
  };

  return (
    <View pointerEvents="box-none" onLayout={onLayout} style={styles.strip}>
      {screens.map((screen, index) => {
        if (screen.key !== focusedKey && !visited.includes(screen.key)) return null;
        const focused = screen.key === focusedKey;
        return lateral ? (
          <LateralFrame key={screen.key} focused={focused} index={index} position={position} width={width}>
            {screen.render()}
          </LateralFrame>
        ) : (
          <ScreenFrame
            key={screen.key}
            focused={focused}
            // Without a transition a screen has nothing to fade in, so a newly visited one is shown straight away.
            instant={screen.key === initialKey || transition === 'none'}
            transition={transition}
          >
            {screen.render()}
          </ScreenFrame>
        );
      })}
    </View>
  );
}

KeptScreens.displayName = 'KeptScreens';

const styles = StyleSheet.create(() => ({
  // Clips the lateral strip; the other transitions have nothing outside it.
  strip: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  frame: {
    ...StyleSheet.absoluteFillObject,
  },
}));

export type { KeptScreen, KeptScreensProps, KeptScreensTransition };
export { KeptScreens };
