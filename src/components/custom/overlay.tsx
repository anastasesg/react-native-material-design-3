import React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { Modal } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';
import { scheduleOnRN } from 'react-native-worklets';

import { Pressable } from '@/components/custom/pressable';
import { useMotionConfig } from '@/hooks/use-motion-config';
import { createComponentContext } from '@/utilities/create-component-context';

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

/** What an overlay shares with the content it hosts. */
type OverlayContextValue = {
  /** 0 while closed, 1 while open. It moves on the fast spatial spring, so it can overshoot 1 briefly. Drive scale and position from it. */
  progress: SharedValue<number>;
  /** 0 while closed, 1 while open. It moves on the fast effects spring, which never overshoots. Drive opacity from it. */
  fade: SharedValue<number>;
};

const [OverlayProvider, useOverlay] = createComponentContext<OverlayContextValue>('Overlay');

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

/** Scrim opacity at full progress: md.sys.color.scrim at 32%, the value M3 gives every modal scrim. */
const SCRIM_OPACITY = 0.32;

/** iOS limits a Modal to portrait unless this is set, so a landscape window would not rotate it. */
const SUPPORTED_ORIENTATIONS: React.ComponentProps<typeof Modal>['supportedOrientations'] = [
  'portrait',
  'portrait-upside-down',
  'landscape',
  'landscape-left',
  'landscape-right',
];

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type OverlayProps = {
  /** Whether the overlay is open. It stays mounted until the exit animation ends. */
  open: boolean;

  /** Called when the scrim is pressed or the hardware back button is used. The host decides whether to close. */
  onDismiss: () => void;

  /**
   * Draws the scrim behind the content, and makes a press on it dismiss the overlay.
   * @default true
   */
  scrim?: boolean;

  /** Style applied to the scrim after its own, so a consumer can change its color or opacity. */
  scrimStyle?: StyleProp<ViewStyle>;

  /**
   * Accessibility label of the scrim, which is a button that dismisses the overlay.
   * @default 'Close'
   */
  scrimLabel?: string;

  /** The hosted content. It fills the overlay, so position it with an absolutely filled view. */
  children?: React.ReactNode;
};

// ---------------------------------------------------------------------------
// Overlay
// ---------------------------------------------------------------------------

/**
 * The shell a modal surface (a dialog, a sheet) is hosted in: a native `Modal`, an optional scrim and the
 * presence motion. It owns when the content mounts, so a host animates its own views from `useOverlay()`
 * and never tracks `mounted` itself.
 *
 * The overlay renders nothing while closed. On open it mounts, `progress` springs to 1 on the spatial spring
 * and `fade` on the effects spring. On close both spring to 0, and the content unmounts when `fade`
 * finishes, because opacity is what the eye follows out. The springs come from `useMotionConfig`, so reduced
 * motion applies: `progress` snaps and `fade` stays a quick fade. An overlay that is open on its first render
 * still animates in.
 *
 * The content sits in a `GestureHandlerRootView`, because the `Pressable` of the scrim and of every button in
 * the content runs on gesture handler, and a `Modal`'s content is outside the app's root view on Android.
 *
 * It uses RN `Modal`, which `.claude/rules/motion.md` discourages, because an always-mounted overlay cannot
 * render above the app without a portal host and the library has none yet. Every host sits behind this one
 * file, so a portal host replaces the `Modal` here and nowhere else.
 *
 * @example
 * ```tsx
 * <Overlay open={open} onDismiss={() => setOpen(false)}>
 *   <Sheet />   // reads `progress` from `useOverlay()`
 * </Overlay>
 * ```
 */
function Overlay({ open, onDismiss, scrim = true, scrimStyle, scrimLabel = 'Close', children }: OverlayProps) {
  const motion = useMotionConfig('fast');
  const progress = useSharedValue(0);
  const fade = useSharedValue(0);
  const [mounted, setMounted] = React.useState(open);
  const isFirstRun = React.useRef(true);

  React.useEffect(() => {
    const first = isFirstRun.current;
    isFirstRun.current = false;
    if (open) {
      setMounted(true);
      progress.value = withSpring(1, motion.spatial.value);
      fade.value = withSpring(1, motion.effects.value);
    } else if (!first) {
      // Not on the first run: an overlay that starts closed has nothing to animate out.
      progress.value = withSpring(0, motion.spatial.value);
      fade.value = withSpring(0, motion.effects.value, (finished) => {
        'worklet';
        if (finished) scheduleOnRN(setMounted, false);
      });
    }
  }, [open, progress, fade, motion.spatial, motion.effects]);

  const scrimAnimatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(fade.value, [0, 1], [0, SCRIM_OPACITY], Extrapolation.CLAMP),
  }));

  const ctx = React.useMemo<OverlayContextValue>(() => ({ progress, fade }), [progress, fade]);

  if (!mounted) return null;

  return (
    <OverlayProvider value={ctx}>
      {/* All four orientations: on iOS a Modal supports portrait only unless told otherwise. */}
      <Modal
        transparent
        visible
        onRequestClose={onDismiss}
        statusBarTranslucent
        supportedOrientations={SUPPORTED_ORIENTATIONS}
      >
        <GestureHandlerRootView style={overlayStyles.root}>
          {scrim && (
            <Pressable
              style={overlayStyles.scrimTarget}
              onPress={onDismiss}
              accessibilityRole="button"
              accessibilityLabel={scrimLabel}
            >
              <Animated.View style={[overlayStyles.scrim, scrimAnimatedStyle, scrimStyle]} />
            </Pressable>
          )}
          {children}
        </GestureHandlerRootView>
      </Modal>
    </OverlayProvider>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const overlayStyles = StyleSheet.create((theme) => ({
  root: {
    flex: 1,
  },
  scrimTarget: {
    ...StyleSheet.absoluteFillObject,
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.scheme.scrim,
  },
}));

Overlay.displayName = 'Overlay';

export type { OverlayContextValue, OverlayProps };
export { Overlay, useOverlay };
