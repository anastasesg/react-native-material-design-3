import React, { createContext, useContext, useImperativeHandle, useMemo } from 'react';
import type { Insets, NativeSyntheticEvent, StyleProp, TargetedEvent, ViewProps, ViewStyle } from 'react-native';
import { View } from 'react-native';
import type {
  ComposedGesture,
  HoverGestureEvent,
  LongPressGestureEvent,
  SingleGesture,
  TapGestureEvent,
} from 'react-native-gesture-handler';
import {
  GestureDetector,
  useExclusiveGestures,
  useHoverGesture,
  useLongPressGesture,
  usePanGesture,
  useSimultaneousGestures,
  useTapGesture,
} from 'react-native-gesture-handler';
import { type SharedValue, useSharedValue, withSpring } from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';
import { scheduleOnRN } from 'react-native-worklets';

import { type MotionSpeed, useMotionConfig } from '@/hooks/use-motion-config';
import type { MotionScheme } from '@/theme/motion';

// ---------------------------------------------------------------------------
// Event types — re-exported for consumers
// ---------------------------------------------------------------------------

/** Tap gesture event (press, pressIn, pressOut). */
type TapEvent = TapGestureEvent;

/** Hover gesture event (hoverIn, hoverOut). */
type HoverEvent = HoverGestureEvent;

/** Long press gesture event. */
type LongPressEvent = LongPressGestureEvent;

// ---------------------------------------------------------------------------
// Interaction context
// ---------------------------------------------------------------------------

/** A set of spring-animated progress values (0–1) for each interaction state. */
type InteractionSet = {
  press: SharedValue<number>;
  hover: SharedValue<number>;
  focus: SharedValue<number>;
  drag: SharedValue<number>;
};

/**
 * Spring-animated progress values for each interaction state, split by spring type.
 *
 * - `effects` — driven by effects springs (no overshoot). Use for opacity, color,
 *   elevation, and other visual effects.
 * - `spatial` — driven by spatial springs (allows overshoot). Use for shape morphing,
 *   position, and other physical/spatial properties.
 *
 * Read by child components via {@link useInteraction}.
 */
type InteractionProgress = {
  effects: InteractionSet;
  spatial: InteractionSet;
};

/**
 * What one level gives the components directly inside it: the `progress` they read, and the `drive` the
 * nearest `Pressable` drives instead of its own. A `Pressable` publishes `{ progress }` alone, so a nested
 * `Pressable` never picks up the `drive` meant for its parent.
 */
type InteractionValue = {
  progress: InteractionProgress | null;
  drive?: InteractionProgress;
};

const InteractionContext = createContext<InteractionValue | null>(null);
InteractionContext.displayName = 'Interaction';

/**
 * The progress of the nearest `Pressable`, driven by it: `null` without one.
 */
function useInteraction(): InteractionProgress | null {
  return useContext(InteractionContext)?.progress ?? null;
}

/**
 * Hands the nearest `Pressable` a progress object to drive instead of its own.
 * Provide it from a wrapper that must own the press progress of a child it does not know about.
 * `Pressable` clears it for its subtree, so a nested `Pressable` never picks up its parent's.
 * `value={null}` clears a hoist from above, and keeps the progress that `useInteraction()` returns.
 */
function DriveInteraction({ value, children }: { value: InteractionProgress | null; children?: React.ReactNode }) {
  const parent = useContext(InteractionContext)?.progress ?? null;
  const next = useMemo<InteractionValue>(
    () => (value ? { progress: parent, drive: value } : { progress: parent }),
    [parent, value],
  );
  return <InteractionContext value={next}>{children}</InteractionContext>;
}

/**
 * Creates the eight spring-driven shared values a `Pressable` drives (four interactions on
 * two channels) and returns them as one stable object.
 *
 * Call it in a wrapper that needs to own the progress, then pass the result to a `Pressable`
 * through its `interaction` prop or provide it with {@link DriveInteraction}.
 */
function useInteractionProgress(): InteractionProgress {
  // Effects springs — for opacity, color, elevation (no overshoot)
  const ePress = useSharedValue(0);
  const eHover = useSharedValue(0);
  const eFocus = useSharedValue(0);
  const eDrag = useSharedValue(0);

  // Spatial springs — for shape morphing, position (allows overshoot)
  const sPress = useSharedValue(0);
  const sHover = useSharedValue(0);
  const sFocus = useSharedValue(0);
  const sDrag = useSharedValue(0);

  return useMemo<InteractionProgress>(
    () => ({
      effects: { press: ePress, hover: eHover, focus: eFocus, drag: eDrag },
      spatial: { press: sPress, hover: sHover, focus: sFocus, drag: sDrag },
    }),
    [ePress, eHover, eFocus, eDrag, sPress, sHover, sFocus, sDrag],
  );
}

// ---------------------------------------------------------------------------
// PressableProps
// ---------------------------------------------------------------------------

type PressableProps = Omit<ViewProps, 'style' | 'hitSlop'> & {
  ref?: React.Ref<React.ComponentRef<typeof View>>;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;

  /** Called when a tap gesture completes successfully. */
  onPress?: (e: TapEvent) => void;
  /** Called when a touch begins (finger down). */
  onPressIn?: (e: TapEvent) => void;
  /** Called when a touch ends or is cancelled (finger up). */
  onPressOut?: (e: TapEvent) => void;
  /** Called when a long press gesture is recognized. */
  onLongPress?: (e: LongPressEvent) => void;
  /**
   * Called when a recognized long press ends: the finger lifts, or the gesture is cancelled. `onPressOut` is
   * no substitute, because the tap gives way to the long press as soon as that one activates.
   * It never runs without `onLongPress`.
   */
  onLongPressOut?: (e: LongPressEvent) => void;

  /** Called when a pointer enters the view bounds (web/desktop). */
  onHoverIn?: (e: HoverEvent) => void;
  /** Called when a pointer leaves the view bounds (web/desktop). */
  onHoverOut?: (e: HoverEvent) => void;

  /** Called when the view receives focus (keyboard/screen reader). */
  onFocus?: (e: NativeSyntheticEvent<TargetedEvent>) => void;
  /** Called when the view loses focus. */
  onBlur?: (e: NativeSyntheticEvent<TargetedEvent>) => void;

  /** Disables all gestures and interaction state tracking. */
  disabled?: boolean;
  /** Extends the touchable area beyond the view bounds. Accepts a number for uniform padding. */
  hitSlop?: Insets | number;
  /** Secondary contextual description announced after the accessibility label by screen readers. */
  accessibilityHint?: string;
  /** Minimum press duration (ms) before `onLongPress` fires. Default: 500 */
  delayLongPress?: number;

  /** Enable built-in drag state tracking via Pan gesture. Default: false */
  draggable?: boolean;

  /**
   * Spring speed tier for interaction animations (press, hover, focus, drag).
   * Maps to the effects spring at this speed: `fastEffects`, `defaultEffects`, or `slowEffects`.
   * @default 'default'
   */
  speed?: MotionSpeed;

  /**
   * Override the active motion scheme for this Pressable's interaction springs.
   * When omitted, uses the theme's active scheme (`expressive` or `standard`).
   */
  scheme?: MotionScheme;

  /**
   * Additional gesture composed simultaneously with the built-in gestures.
   * Use this to add Pan, Pinch, or custom gestures while keeping press/hover/focus behavior.
   *
   * @example
   * ```tsx
   * const swipe = usePanGesture({ onDeactivate: () => { 'worklet'; ... } });
   * <Pressable gesture={swipe} onPress={handlePress}>
   * ```
   *
   * Accepts gestures created with the react-native-gesture-handler v3 hooks
   * (`useTapGesture`, `usePanGesture`, `useSimultaneousGestures`, …). The legacy
   * `Gesture.*` builder objects are not supported.
   */
  gesture?: SingleGesture | ComposedGesture;

  /**
   * Ref to expose interaction shared values to the parent component.
   *
   * By default, interaction progress is only available to *children* via
   * `useInteraction()` context. This ref lets the component that *renders*
   * the Pressable also access the shared values — useful for driving
   * animations outside the Pressable tree (e.g., FABMenu morph).
   *
   * The ref is assigned synchronously during render via `useMemo` — it's
   * safe to read `.current` in `useEffect` or `useAnimatedStyle`.
   *
   * @example
   * ```tsx
   * const interaction = useRef<InteractionProgress>(null);
   * <Pressable interactionRef={interaction} onPress={handlePress}>
   *   ...
   * </Pressable>
   * // Parent can read interaction.current.spatial.hover.value in worklets
   * ```
   */
  interactionRef?: React.RefObject<InteractionProgress | null>;

  /**
   * Progress object to drive instead of this Pressable's own, from {@link useInteractionProgress}.
   * Use it when a wrapper must own the press progress of a Pressable it renders.
   * Resolution order: this prop, then the nearest {@link DriveInteraction}, then the Pressable's own.
   * A Pressable that is handed progress still allocates its own eight shared values (hooks cannot
   * allocate lazily); they stay unused.
   */
  interaction?: InteractionProgress;
};

// ---------------------------------------------------------------------------
// Pressable component
// ---------------------------------------------------------------------------

/**
 * Custom Pressable built on React Native Gesture Handler.
 *
 * Replaces RN's Pressable with a gesture-driven state machine that tracks
 * press, hover, focus, and drag interactions as spring-animated SharedValues.
 * Interaction progress is provided to children via React context — child
 * components like {@link StateLayer} and {@link Surface} read it
 * automatically without prop drilling.
 *
 * ## Architecture
 *
 * All touch/hover gestures run on the UI thread via RNGH. Spring animations
 * fire directly in gesture callbacks (zero JS bridge crossings, zero React
 * re-renders for interaction state). Focus/blur use RN's native events on the
 * JS thread since RNGH has no focus gesture.
 *
 * ## Gesture composition
 *
 * Built-in gestures (tap, long press, hover, drag) are composed internally.
 * Pass an additional `gesture` prop to compose consumer gestures simultaneously.
 *
 * @example
 * ```tsx
 * <Pressable onPress={handlePress} speed="fast" scheme="expressive">
 *   <Surface shape="full" shapes={{ press: 'medium' }}>
 *     <StateLayer color="onPrimary" />
 *     <Text>Click me</Text>
 *   </Surface>
 * </Pressable>
 * ```
 */
function Pressable({
  ref,
  children,
  style,
  onPress,
  onPressIn,
  onPressOut,
  onLongPress,
  onLongPressOut,
  onHoverIn,
  onHoverOut,
  onFocus,
  onBlur,
  disabled = false,
  hitSlop,
  delayLongPress,
  draggable = false,
  speed = 'default',
  scheme,
  gesture: externalGesture,
  interactionRef,
  interaction,
  ...viewProps
}: PressableProps) {
  styles.useVariants({ disabled });

  // Progress this Pressable drives: the prop, then a hoisting ancestor, then its own.
  const hoisted = useContext(InteractionContext)?.drive;
  const own = useInteractionProgress();
  const progress = interaction ?? hoisted ?? own;
  const published = useMemo<InteractionValue>(() => ({ progress }), [progress]);
  const { press: ePress, hover: eHover, focus: eFocus, drag: eDrag } = progress.effects;
  const { press: sPress, hover: sHover, focus: sFocus, drag: sDrag } = progress.spatial;

  // Guard to prevent double-firing onPress from both keyboard handler and gesture.
  // Browsers generate synthetic click events for role="button" elements on Enter/Space,
  // which RNGH's tap gesture captures. The keyboard handler sets this flag so the
  // gesture can skip the duplicate onPress call.
  const keyboardActive = useSharedValue(0);

  // Spring configs — centralized via useMotionConfig, available on both JS and UI threads.
  const motion = useMotionConfig(speed, scheme);

  // Normalize hitSlop to Insets once — used by both gesture handlers and the native View
  // (TalkBack uses View bounds, not gesture hitSlop)
  const hitSlopInsets: Insets | undefined =
    typeof hitSlop === 'number' ? { top: hitSlop, right: hitSlop, bottom: hitSlop, left: hitSlop } : hitSlop;

  // --- Tap gesture ---
  // onBegin: finger down → press springs to 1
  // onDeactivate: successful tap → fires onPress callback
  // onFinalize: any completion → press springs to 0
  const tap = useTapGesture({
    enabled: !disabled,
    hitSlop: hitSlopInsets ?? 0,
    onBegin: (e) => {
      'worklet';
      ePress.value = withSpring(1, motion.effects.value);
      sPress.value = withSpring(1, motion.spatial.value);
      if (onPressIn) scheduleOnRN(onPressIn, e);
    },
    onDeactivate: (e) => {
      'worklet';
      // Skip if keyboard handler already fired onPress (prevents double-toggle)
      if (keyboardActive.value > 0) return;
      if (onPress) scheduleOnRN(onPress, e);
    },
    onFinalize: (e) => {
      'worklet';
      ePress.value = withSpring(0, motion.effects.value);
      sPress.value = withSpring(0, motion.spatial.value);
      if (onPressOut) scheduleOnRN(onPressOut, e);
    },
  });

  // --- Long press gesture ---
  // Takes priority over tap via useExclusiveGestures(longPress, tap)
  const longPress = useLongPressGesture({
    enabled: !disabled && !!onLongPress,
    minDuration: delayLongPress ?? 500,
    onActivate: (e) => {
      'worklet';
      if (onLongPress) scheduleOnRN(onLongPress, e);
    },
    // Runs only after an activation, whether the finger lifted or the gesture was cancelled.
    onDeactivate: (e) => {
      'worklet';
      if (onLongPressOut) scheduleOnRN(onLongPressOut, e);
    },
  });

  // --- Hover gesture ---
  // Tracks pointer enter/leave for web and desktop platforms
  const hoverGesture = useHoverGesture({
    enabled: !disabled,
    onBegin: (e) => {
      'worklet';
      eHover.value = withSpring(1, motion.effects.value);
      sHover.value = withSpring(1, motion.spatial.value);
      if (onHoverIn) scheduleOnRN(onHoverIn, e);
    },
    onFinalize: (e) => {
      'worklet';
      eHover.value = withSpring(0, motion.effects.value);
      sHover.value = withSpring(0, motion.spatial.value);
      if (onHoverOut) scheduleOnRN(onHoverOut, e);
    },
  });

  // --- Drag gesture (opt-in) ---
  // Only tracks drag state (0/1) for state layer opacity.
  // Does not move the view — consumers handle translation via the `gesture` prop.
  const dragGesture = usePanGesture({
    enabled: !disabled && draggable,
    onActivate: () => {
      'worklet';
      eDrag.value = withSpring(1, motion.effects.value);
      sDrag.value = withSpring(1, motion.spatial.value);
    },
    onFinalize: () => {
      'worklet';
      eDrag.value = withSpring(0, motion.effects.value);
      sDrag.value = withSpring(0, motion.spatial.value);
    },
  });

  // --- Compose gestures ---
  // Hooks must run unconditionally, but only gestures that are actually needed are
  // placed in the tree to avoid RNGH recognition latency. Gestures that are created
  // but left out of the composition are never attached to the detector.
  const longPressOverTap = useExclusiveGestures(longPress, tap);
  const pressGesture = onLongPress ? longPressOverTap : tap;

  const parts: (SingleGesture | ComposedGesture)[] = [pressGesture, hoverGesture];
  if (draggable) parts.push(dragGesture);
  if (externalGesture) parts.push(externalGesture);

  const composed = useSimultaneousGestures(...parts);

  // --- Focus / blur (JS thread — no RNGH equivalent) ---
  const handleFocus = React.useCallback((e: NativeSyntheticEvent<TargetedEvent>) => {
    // Skip focus animation if caused by pointer (press/hover active = pointer-triggered focus)
    if (ePress.value > 0.1 || eHover.value > 0.1) {
      onFocus?.(e);
      return;
    }
    eFocus.value = withSpring(1, motion.effects.value);
    sFocus.value = withSpring(1, motion.spatial.value);
    onFocus?.(e);
  }, [eFocus, ePress, eHover, sFocus, onFocus, motion.effects, motion.spatial]);

  const handleBlur = React.useCallback((e: NativeSyntheticEvent<TargetedEvent>) => {
    eFocus.value = withSpring(0, motion.effects.value);
    sFocus.value = withSpring(0, motion.spatial.value);
    onBlur?.(e);
  }, [eFocus, sFocus, onBlur, motion.effects, motion.spatial]);

  // Expose interaction state to parent via ref. Uses useImperativeHandle
  // so the assignment happens during React's commit phase (safe with concurrent mode).
  useImperativeHandle(interactionRef, () => progress, [progress]);

  // Web keyboard activation — mirrors the touch gesture pattern:
  // keyDown (non-repeat) → press animation starts (like gesture onBegin)
  // keyUp → press animation ends + fires callbacks (like gesture onEnd + onFinalize)
  // This avoids unreliable withSpring completion callbacks and prevents double-firing
  // from synthetic click events that browsers generate after Enter/Space keyup.
  const handleKeyDown = React.useCallback((e: any) => {
    if (disabled) return;
    const key = e.key ?? e.nativeEvent?.key;
    if (key === ' ' || key === 'Enter') {
      e.preventDefault?.();
      if (!e.repeat) {
        keyboardActive.value = 1;
        ePress.value = withSpring(1, motion.effects.value);
        sPress.value = withSpring(1, motion.spatial.value);
        if (onPressIn) onPressIn({} as TapEvent);
      }
    }
  }, [disabled, keyboardActive, ePress, sPress, motion.effects, motion.spatial, onPressIn]);

  const handleKeyUp = React.useCallback((e: any) => {
    if (disabled) return;
    const key = e.key ?? e.nativeEvent?.key;
    if (key === ' ' || key === 'Enter') {
      // Fire onPress first (matches gesture onEnd → onFinalize order)
      onPress?.({} as TapEvent);
      // Then release press animation (matches gesture onFinalize)
      ePress.value = withSpring(0, motion.effects.value);
      sPress.value = withSpring(0, motion.spatial.value);
      if (onPressOut) onPressOut({} as TapEvent);
      // Clear keyboard guard after the synthetic click would have fired.
      // requestAnimationFrame ensures the guard is still active when the browser
      // dispatches the synthetic click event (which RNGH's tap gesture would capture).
      requestAnimationFrame(() => {
        keyboardActive.value = 0;
      });
    }
  }, [disabled, onPress, onPressOut, keyboardActive, ePress, sPress, motion.effects, motion.spatial]);

  // Suppress synthetic click events generated by the browser after Enter/Space keyup
  // on role="button" elements. Without this, RNGH's tap gesture captures the synthetic
  // click and fires onPress a second time — causing double-toggle (cancels out).
  // event.detail === 0 identifies keyboard-initiated clicks (mouse clicks have detail >= 1).
  const handleClick = React.useCallback((e: any) => {
    if (e.detail === 0 || e.nativeEvent?.detail === 0) {
      e.stopPropagation();
    }
  }, []);

  return (
    <GestureDetector gesture={composed}>
      <View
        ref={ref}
        accessible
        tabIndex={disabled ? -1 : 0}
        hitSlop={hitSlopInsets}
        onFocus={handleFocus}
        onBlur={handleBlur}
        // Web-only event handlers — exist on react-native-web but not in RN types
        {...({ onClick: handleClick, onKeyDown: handleKeyDown, onKeyUp: handleKeyUp } as any)}
        style={[styles.root, style]}
        {...viewProps}
      >
        {/* Publishing `{ progress }` alone drops the hoist, so a nested Pressable drives its own progress. */}
        <InteractionContext value={published}>{children}</InteractionContext>
      </View>
    </GestureDetector>
  );
}

Pressable.displayName = 'Pressable';

const styles = StyleSheet.create({
  root: {
    cursor: 'pointer',
    _web: {
      _focus: {
        // Use transparent instead of 'none' — in forced-colors mode (Windows High Contrast),
        // the system overrides transparent to the system highlight color, preserving a visible
        // focus indicator. The M3 focus ring is rendered by Surface's animated outline.
        outline: '2px solid transparent',
      },
    },
    variants: {
      disabled: {
        true: { cursor: 'auto' },
        false: {},
      },
    },
  },
});

export type { HoverEvent, InteractionProgress, InteractionSet, LongPressEvent, MotionSpeed, PressableProps, TapEvent };
export { DriveInteraction, Pressable, useInteraction, useInteractionProgress };
