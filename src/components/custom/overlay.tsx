import React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { Modal, View } from 'react-native';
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
import { type ShapeSpec, Surface } from '@/components/custom/surface';
import { useMotionConfig } from '@/hooks/use-motion-config';
import type { ElevationLevel } from '@/theme/elevation';
import { createComponentContext } from '@/utilities/create-component-context';
import { EdgesAmbient } from '@/utilities/edges';
import { SeamScopeReset } from '@/utilities/seam-scope';
import { SelectionAmbient } from '@/utilities/selection';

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

/** md.comp.dialog.container.shape and md.comp.date-picker.modal.container.shape: md.sys.shape.corner.extra-large. */
const CARD_SHAPE = 'xlarge';
/** md.comp.dialog.container.elevation and md.comp.date-picker.modal.container.elevation: md.sys.elevation.level3. */
const CARD_ELEVATION = 3;
/** The distance a card keeps from the window edge (the 56dp margin of the dialog spec's positioning zone). */
const CARD_INSET = 56;
/** The card starts at this scale and grows to 1 as it opens. */
const CARD_START_SCALE = 0.9;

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
// OverlayCard
// ---------------------------------------------------------------------------

type OverlayCardProps = {
  /**
   * Fills the window and fades in, instead of a centered card that scales in. It has no corners and no elevation.
   * @default false
   */
  fullScreen?: boolean;

  /**
   * Corner shape of the card. Ignored by a full-screen card unless set.
   * @default 'xlarge' (md.sys.shape.corner.extra-large), or 'none' when `fullScreen`
   */
  shape?: ShapeSpec;

  /**
   * Elevation level of the card.
   * @default 3 (md.sys.elevation.level3), or 0 when `fullScreen`
   */
  elevation?: ElevationLevel;

  /**
   * The distance the card keeps from the window edge, in dp. The card's `maxHeight` is the window less twice this.
   * A full-screen card has none.
   * @default 56
   */
  inset?: number;

  /**
   * ARIA role of the card. A modal that interrupts for a decision is an `alertdialog`.
   * @default 'dialog'
   */
  role?: 'dialog' | 'alertdialog';

  /** Names the card for a screen reader. Use it when no visible element names it. */
  accessibilityLabel?: string;

  /** The `nativeID` of the element that names the card, which `aria-labelledby` points at. */
  labelledBy?: string;

  /** Style applied to the animated frame, for width and height limits. The frame is `width: '100%'` by default. */
  frameStyle?: StyleProp<ViewStyle>;

  /** Style applied to the card's surface, for background, padding and layout. Its corners follow `shape`. */
  style?: StyleProp<ViewStyle>;

  /** The card's content. */
  children?: React.ReactNode;
};

/**
 * The card a modal surface (a dialog, a date picker) draws inside an {@link Overlay}: a centered, animated frame
 * around a static `Surface`. It reads `progress` and `fade` from the overlay, so the card scales in on the
 * spatial spring and fades on the effects spring. A full-screen card only fades.
 *
 * The `Surface` has no `Pressable` above it, so it draws its rest shape and elevation and takes no focus ring.
 * A `Pressable` would put a gesture detector over the card's own buttons and scroll area.
 *
 * It resets `Edges`, `Selection` and the seam scope for its content: a card's seam is not its content's, so a
 * card opened from inside a button group stands alone.
 *
 * @example
 * ```tsx
 * <Overlay open={open} onDismiss={dismiss}>
 *   <OverlayCard accessibilityLabel="Select date" frameStyle={{ width: 360 }} style={{ height: 524 }}>
 *     {children}
 *   </OverlayCard>
 * </Overlay>
 * ```
 */
function OverlayCard({
  fullScreen = false,
  shape,
  elevation,
  inset = CARD_INSET,
  role = 'dialog',
  accessibilityLabel,
  labelledBy,
  frameStyle,
  style,
  children,
}: OverlayCardProps) {
  const { progress, fade } = useOverlay();

  // Opacity follows the effects spring (`fade`) and the scale follows the spatial spring (`progress`), so the
  // card settles with a bounce while its fade never overshoots. Opacity is clamped, the scale is not.
  const frameAnimatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(fade.value, [0, 1], [0, 1], Extrapolation.CLAMP),
    transform: [{ scale: fullScreen ? 1 : CARD_START_SCALE + (1 - CARD_START_SCALE) * progress.value }],
  }));

  return (
    <View style={overlayStyles.anchor(fullScreen ? 0 : inset)} pointerEvents="box-none">
      <Animated.View
        style={[overlayStyles.frame, frameStyle, frameAnimatedStyle]}
        role={role}
        aria-modal
        accessibilityViewIsModal
        aria-labelledby={labelledBy}
        accessibilityLabel={accessibilityLabel}
      >
        {/* Static container: no Pressable above it, so Surface draws its rest shape and elevation, and takes no focus ring. */}
        <Surface
          shape={shape ?? (fullScreen ? 'none' : CARD_SHAPE)}
          elevation={elevation ?? (fullScreen ? 0 : CARD_ELEVATION)}
          focus={false}
          style={[overlayStyles.card(fullScreen, inset), style]}
        >
          {/* The card's seam and selection are not its content's: reset so a nested Button or IconButton stands alone. */}
          <EdgesAmbient reset value={{}}>
            <SelectionAmbient reset value={{}}>
              <SeamScopeReset>{children}</SeamScopeReset>
            </SelectionAmbient>
          </EdgesAmbient>
        </Surface>
      </Animated.View>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const overlayStyles = StyleSheet.create((theme, rt) => ({
  root: {
    flex: 1,
  },
  // Centers the card, `inset` from every window edge.
  anchor: (inset: number) => ({
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    padding: inset,
  }),
  // The animated, named card. A host sets size limits here through `frameStyle`, and the Surface inside fills it.
  frame: {
    width: '100%',
  },
  // Applied to the Surface's inner view. A card is bounded by the window, so a tall body scrolls and its actions
  // never leave the screen. The Surface's outer view has no height of its own for a percentage to resolve against.
  card: (fullScreen: boolean, inset: number) =>
    fullScreen ? { height: rt.screen.height } : { maxHeight: rt.screen.height - 2 * inset },
  scrimTarget: {
    ...StyleSheet.absoluteFillObject,
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.scheme.scrim,
  },
}));

Overlay.displayName = 'Overlay';
OverlayCard.displayName = 'OverlayCard';

export type { OverlayCardProps, OverlayContextValue, OverlayProps };
export { Overlay, OverlayCard, useOverlay };
