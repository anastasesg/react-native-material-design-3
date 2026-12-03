/// Material Design Split Button
/// Overview: https://m3.material.io/components/split-button/overview
/// Specs: https://m3.material.io/components/split-button/specs
/// Guidelines: https://m3.material.io/components/split-button/guidelines
/// Accessibility: https://m3.material.io/components/split-button/accessibility

import React, { useCallback, useMemo, useRef } from 'react';
import { Platform, type StyleProp, View, type ViewProps, type ViewStyle } from 'react-native';
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';

import type { TapEvent } from '@/components/custom/pressable';
import { SeamScope } from '@/components/custom/seam-scope';
import type { ShapeToken } from '@/components/custom/surface';
import { Button, type ButtonProps } from '@/components/ui/button';
import { Icon, type IconProps } from '@/components/ui/icon';
import { useControllableState } from '@/hooks/use-controllable-state';
import { useMotionConfig } from '@/hooks/use-motion-config';
import { createComponentContext } from '@/utilities/create-component-context';
import { Defaults } from '@/utilities/defaults';
import type { Edges } from '@/utilities/edges';
import { HostFrame } from '@/utilities/host-frame';
import type { SeamShared } from '@/utilities/seam';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** Split button size — controls padding, gap, typography, corner radii, and icon sizes. */
type SplitButtonSize = 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge';

/** Split button variant — determines container color, elevation, and border treatment. */
type SplitButtonVariant = 'filled' | 'elevated' | 'tonal' | 'outlined';

type SplitButtonProps = Omit<ViewProps, 'style'> & {
  ref?: React.Ref<React.ComponentRef<typeof View>>;

  /**
   * Button size tier. Controls padding, corner radii, icon size, and typography scale.
   *
   * `'small'` is the M3 baseline default. `'xsmall'`, `'medium'`, `'large'`, and
   * `'xlarge'` are **M3 Expressive** configurations.
   * @default 'small'
   */
  size?: SplitButtonSize;

  /**
   * Visual variant — determines container color, elevation, and border.
   * Unlike `Button`, the `'text'` variant is not available for split buttons.
   * @default 'filled'
   */
  variant?: SplitButtonVariant;

  /**
   * Disables both halves — prevents press events, dims content, removes elevation.
   * @default false
   */
  disabled?: boolean;

  /**
   * Controlled open state of the menu the trailing half opens. When provided, the consumer owns it and
   * must update it from `onOpenChange`.
   */
  open?: boolean;

  /**
   * Initial open state for uncontrolled usage. Ignored when `open` is provided.
   * @default false
   */
  defaultOpen?: boolean;

  /** Called when the open state changes, which is on each press of the trailing half. */
  onOpenChange?: (open: boolean) => void;

  /** Additional style for the outer layout container. */
  style?: StyleProp<ViewStyle>;

  /** A `Button` for the primary action, then a `SplitButtonTrailing` for the menu trigger. */
  children?: React.ReactNode;
};

// ---------------------------------------------------------------------------
// Internal context — shared between SplitButton and its sub-components
// ---------------------------------------------------------------------------

/**
 * Props that make the trailing `Button` a disclosure control: the press toggles `open`, and the
 * accessibility state says so. Spread them onto the trailing `Button`.
 */
type SplitButtonDisclosureProps = {
  onPress: () => void;
  /** Carries `disabled` as well, because `Button` spreads its props after its own state. */
  accessibilityState: { expanded: boolean; disabled: boolean };
  /** iOS VoiceOver does not always announce `expanded` for role="button", so the hint says it. */
  accessibilityHint: string | undefined;
};

type SplitButtonCtx = {
  size: SplitButtonSize;
  variant: SplitButtonVariant;
  disabled: boolean;
  open: boolean;
  setOpen: (next: boolean | ((prev: boolean) => boolean)) => void;
  /** Spread onto the trailing `Button`. */
  trailingProps: SplitButtonDisclosureProps;
};

const [SplitButtonProvider, useSplitButton] = createComponentContext<SplitButtonCtx>('SplitButton');

// ---------------------------------------------------------------------------
// Seam helpers
// ---------------------------------------------------------------------------

/**
 * Inner corner token at rest. The inner corners (where the halves meet) are smaller than the outer
 * pill corners, which creates the "split" effect. Larger sizes get larger inner corners.
 */
function getSplitInnerRestToken(size: SplitButtonSize): ShapeToken {
  if (size === 'large') return 'small';
  if (size === 'xlarge') return 'medium';
  return 'xsmall';
}

/**
 * Inner corner token on press, hover and focus. The inner corners round outward, the same squish
 * `Button` applies to all four corners.
 */
function getSplitInnerPressedToken(size: SplitButtonSize): ShapeToken {
  if (size === 'xsmall') return 'small';
  if (size === 'large' || size === 'xlarge') return 'largeIncreased';
  return 'medium';
}

/** Clears an `edges` from above and keeps the rest of the frame. Module-level so its identity is stable. */
const CLEAR_EDGES: HostFrame = { edges: undefined };

/**
 * The `Edges` of one half. The leading half touches the trailing one on its end side, the trailing half
 * on its start side, and logical sides keep RTL working. Split halves morph on hover and focus as well
 * as press, per the M3 spec. When the trailing half is open, its inner corner is `full` in every state,
 * which makes a complete pill. The outer corners are `full` in every state, also while pressed.
 */
function splitEdges(side: 'leading' | 'trailing', size: SplitButtonSize, open: boolean): Edges {
  const rest = open ? 'full' : getSplitInnerRestToken(size);
  const pressed = open ? 'full' : getSplitInnerPressedToken(size);
  return {
    seam: side === 'leading' ? { end: true } : { start: true },
    inner: { rest, press: pressed, hover: pressed, focus: pressed },
    outer: { rest: 'full', press: 'full', hover: 'full', focus: 'full' },
  };
}

// ---------------------------------------------------------------------------
// Size token tables (from M3 spec)
// ---------------------------------------------------------------------------

/** Trailing chevron icon size per size (dp). */
const TRAILING_ICON_SIZE: Record<SplitButtonSize, number> = {
  xsmall: 22,
  small: 22,
  medium: 26,
  large: 38,
  xlarge: 50,
};

/**
 * Leading half padding. The outer (start) side is the pill end and needs more padding than the inner
 * (end) side. No vertical padding: `minHeight` sets the height, as in the M3 split button spec.
 */
const LEADING_CONTAINER: Record<SplitButtonSize, ViewStyle> = {
  xsmall: { paddingStart: 12, paddingEnd: 10, paddingVertical: 0 },
  small: { paddingStart: 16, paddingEnd: 12, paddingVertical: 0 },
  medium: { paddingStart: 24, paddingEnd: 24, paddingVertical: 0 },
  large: { paddingStart: 48, paddingEnd: 48, paddingVertical: 0 },
  xlarge: { paddingStart: 64, paddingEnd: 64, paddingVertical: 0 },
};

/**
 * Trailing half padding. Symmetric, and slightly more than half the chevron size to give the M3
 * proportions.
 */
const TRAILING_CONTAINER: Record<SplitButtonSize, ViewStyle> = {
  xsmall: { paddingHorizontal: 13, paddingVertical: 0 },
  small: { paddingHorizontal: 13, paddingVertical: 0 },
  medium: { paddingHorizontal: 15, paddingVertical: 0 },
  large: { paddingHorizontal: 29, paddingVertical: 0 },
  xlarge: { paddingHorizontal: 43, paddingVertical: 0 },
};

/**
 * Vertical-only hit slop that extends each half to the 48dp minimum touch target. `Button`'s numeric
 * hit slop would also extend sideways, so the two halves' touch areas would overlap across the 2dp gap.
 */
const TOUCH_TARGET_HIT_SLOP: Partial<Record<SplitButtonSize, { top: number; bottom: number }>> = {
  xsmall: { top: 8, bottom: 8 }, // (48 - 32) / 2
  small: { top: 4, bottom: 4 }, // (48 - 40) / 2
};

/**
 * Chevron vertical offset when collapsed (dp). The chevron sits slightly above center when pointing
 * down for optical balance. When expanded (rotated 180°) the offset animates to 0.
 */
const TRAILING_ICON_OFFSET: Record<SplitButtonSize, number> = {
  xsmall: -1,
  small: -1,
  medium: -2,
  large: -3,
  xlarge: -6,
};

// ---------------------------------------------------------------------------
// SplitButton
// ---------------------------------------------------------------------------

/**
 * M3 Split Button — a two-part action component with a primary action and a
 * secondary menu trigger.
 *
 * The root is a non-pressable `View` that lays out two independently pressable halves side by side with
 * a 2dp gap. Each half is a `Button`, the first (bare) for the primary action and the second (through
 * `SplitButtonTrailing`) for the menu trigger. The root sets what they aim at, and they know nothing of it:
 *
 * - `Defaults` gives both `size`, `variant` and `disabled`.
 * - A scope the buttons register in gives each its corners (`Edges`), and its split paddings and hit
 *   slop (`slot`), by position, in the host frame of its slot.
 * - Context gives the chevron and the trailing half the `open` state.
 *
 * ## Composition
 *
 * ```tsx
 * <SplitButton variant="tonal" open={open} onOpenChange={setOpen}>
 *   <Button onPress={handleSave}>
 *     <Icon name="save" />
 *     <Text>Save</Text>
 *   </Button>
 *   <SplitButtonTrailing accessibilityLabel="More save options" />
 * </SplitButton>
 * ```
 *
 * `SplitButtonTrailing` is the menu trigger: a `Button` whose press toggles `open`. The leading half is a
 * plain `Button`.
 *
 * ## Layer stack
 *
 * ```
 * View (root)                           ← non-pressable layout container, 2dp gap
 *   └─ SeamScope                        ← corners and paddings of each half, by position
 *        ├─ View (slot)                 ← registers the button; first position
 *        │    └─ Button                 ← primary action: Pressable → Surface → StateLayer
 *        │         ├─ Icon
 *        │         └─ Text
 *        └─ View (slot)                 ← last position
 *             └─ SplitButtonTrailing
 *                  └─ Button            ← menu trigger
 *                       └─ SplitButtonChevron  ← chevron rotation
 * ```
 *
 * ## Shape
 *
 * Outer corners are always `'full'` (pill). Inner corners (at the seam) use size-dependent tokens
 * that morph on press, hover and focus. While `open`, the trailing half's inner corner is `'full'`.
 */
function SplitButton({
  ref,
  size = 'small',
  variant = 'filled',
  disabled = false,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  style,
  children,
  ...viewProps
}: SplitButtonProps) {
  const [open, setOpen] = useControllableState({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  const toggle = useCallback(() => setOpen((prev) => !prev), [setOpen]);
  const trailingProps = useMemo<SplitButtonDisclosureProps>(
    () => ({
      onPress: toggle,
      accessibilityState: { expanded: open, disabled },
      accessibilityHint: Platform.OS === 'ios' ? (open ? 'Expanded' : 'Collapsed') : undefined,
    }),
    [toggle, open, disabled],
  );
  const ctx = useMemo<SplitButtonCtx>(
    () => ({ size, variant, disabled, open, setOpen, trailingProps }),
    [size, variant, disabled, open, setOpen, trailingProps],
  );

  // `shape` is pinned too: the halves' outer corners are always pills, so an ancestor `Defaults` asking for
  // square buttons must not reach them. `undefined` leaves an ancestor's `disabled` alone.
  const defaults = useMemo(
    () => ({ button: { size, variant, shape: 'rounded' as const, disabled: disabled ? true : undefined } }),
    [size, variant, disabled],
  );
  // Memoized: `Surface` keys its shape effects on the identity of the `Edges` inside `edges`. The scope
  // hands the first position the leading half's corners and the last position the trailing half's.
  const shared = useMemo<SeamShared>(() => {
    const hitSlop = TOUCH_TARGET_HIT_SLOP[size];
    return {
      layout: { kind: 'plain' },
      edges: { first: splitEdges('leading', size, false), last: splitEdges('trailing', size, open) },
      slot: {
        first: { containerStyle: LEADING_CONTAINER[size], hitSlop },
        last: { containerStyle: TRAILING_CONTAINER[size], hitSlop },
      },
      selection: null,
    };
  }, [size, open]);

  // TODO: M3 spec requires RTL keyboard focus order to reverse (trailing first,
  // then leading). CSS direction:rtl mirrors visual order via flexDirection but
  // does not reverse DOM tab order on web. Needs platform-specific tabIndex
  // management or DOM order swap with row-reverse compensation.

  return (
    // accessibilityRole="none" — the root View is a layout container, not an
    // interactive element. Each half has its own role="button".
    <View ref={ref} style={[styles.root, style]} accessibilityRole="none" {...viewProps}>
      <SplitButtonProvider value={ctx}>
        {/* An `edges` from above would win over the scope's, so it is cleared; the rest of the frame stays. */}
        <HostFrame extend value={CLEAR_EDGES}>
          <SeamScope shared={shared}>
            <Defaults value={defaults}>{children}</Defaults>
          </SeamScope>
        </HostFrame>
      </SplitButtonProvider>
    </View>
  );
}

// ---------------------------------------------------------------------------
// SplitButtonChevron
// ---------------------------------------------------------------------------

type SplitButtonChevronProps = Omit<IconProps, 'size' | 'name' | 'selectedName'>;

/**
 * The chevron of the trailing half, sized for the split button's size. It points down and rotates 180°
 * while the split button is `open`. Place it as the only child of the trailing `Button`. The M3 spec says:
 * "The trailing button should always have the expand and collapse icon. Avoid modifying the icon", so
 * there is no `name`.
 *
 * ## Animation
 *
 * The rotation uses {@link useMotionConfig} with `'fast'` speed and `'standard'` easing, and includes a
 * subtle vertical offset correction for optical centering. This animation channel is independent from
 * the shape morphing driven by `Pressable` interaction progress.
 *
 * Wrap it in a `Badge` for notification indicators.
 */
function SplitButtonChevron(props: SplitButtonChevronProps) {
  const { size, open } = useSplitButton();

  // iconOffset must be a SharedValue — plain JS values captured in useAnimatedStyle
  // worklets are frozen at definition time and won't update if `size` changes.
  // Assigned inline (not via useEffect) to avoid a one-frame stale value.
  const iconOffsetSV = useSharedValue(TRAILING_ICON_OFFSET[size]);
  iconOffsetSV.value = TRAILING_ICON_OFFSET[size];

  const motion = useMotionConfig('fast', 'standard');
  const expandProgress = useSharedValue(open ? 1 : 0);
  const isFirstRender = useRef(true);

  React.useEffect(() => {
    // Skip the initial effect — the shared value is already initialized to the
    // correct value. Firing withSpring on mount is a no-op that wastes a frame.
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    expandProgress.value = withSpring(open ? 1 : 0, motion.effects.value);
  }, [open, expandProgress, motion.effects]);

  const animatedIconStyle = useAnimatedStyle(() => ({
    transform: [
      // Rotate: 0° (collapsed, chevron points down) → 180° (expanded, chevron points up)
      { rotate: `${interpolate(expandProgress.value, [0, 1], [0, 180])}deg` },
      // Vertical offset: collapsed state needs a slight upward nudge for optical
      // centering; expanded state (180° rotated) looks centered without adjustment.
      { translateY: interpolate(expandProgress.value, [0, 1], [iconOffsetSV.value, 0]) },
    ],
  }));

  // The icon takes color and opacity from the Button around it; the chevron only needs its own size.
  return (
    <Animated.View style={animatedIconStyle}>
      <Icon name="keyboard_arrow_down" size={TRAILING_ICON_SIZE[size]} {...props} />
    </Animated.View>
  );
}

// ---------------------------------------------------------------------------
// SplitButtonTrailing
// ---------------------------------------------------------------------------

type SplitButtonTrailingProps = Omit<
  ButtonProps,
  'size' | 'variant' | 'shape' | 'elevation' | 'toggle' | 'selected' | 'defaultSelected' | 'onSelectedChange' | 'value'
>;

/**
 * The menu trigger half of a {@link SplitButton}: a `Button` that is a disclosure control. Use it as the
 * second child. Must be used inside a `SplitButton`.
 *
 * It is a bare `Button` made ready: the press toggles the split button's `open` state (and then calls your
 * `onPress`), the accessibility state says `expanded`, iOS gets a hint, and the content is a
 * {@link SplitButtonChevron} unless you pass children (for example a `Badge` around the chevron). Its
 * corners and paddings come from the split button's scope like the leading half's, so the leading half
 * stays a plain `Button`.
 *
 * Give it an `accessibilityLabel` that describes the primary action ("More save options"). It falls back to
 * "More options" and warns in `__DEV__`, because the M3 spec asks for a label tied to the leading action.
 *
 * @example
 * ```tsx
 * <SplitButton variant="tonal" onOpenChange={setMenuOpen}>
 *   <Button onPress={handleSave}>
 *     <Icon name="save" />
 *     <Text>Save</Text>
 *   </Button>
 *   <SplitButtonTrailing accessibilityLabel="More save options" />
 * </SplitButton>
 * ```
 */
function SplitButtonTrailing({ onPress, accessibilityLabel, children, ...props }: SplitButtonTrailingProps) {
  if (__DEV__ && !accessibilityLabel) {
    console.warn(
      'SplitButtonTrailing: provide an accessibilityLabel contextually related to the leading ' +
        'action (e.g. "More save options" when the leading button says "Save"). M3 spec requires ' +
        'the trailing label to describe the primary action. Falling back to "More options".',
    );
  }

  const { trailingProps } = useSplitButton();
  const { onPress: toggle } = trailingProps;
  const handlePress = useCallback(
    (e: TapEvent) => {
      toggle();
      onPress?.(e);
    },
    [toggle, onPress],
  );

  return (
    <Button
      accessibilityLabel={accessibilityLabel ?? 'More options'}
      // `Button` spreads its props after its own accessibility state, so this replaces it and carries `disabled`.
      accessibilityState={trailingProps.accessibilityState}
      accessibilityHint={trailingProps.accessibilityHint}
      // RN Web does not read `accessibilityState`, so the web attribute is set by hand.
      {...(Platform.OS === 'web' && { 'aria-expanded': trailingProps.accessibilityState.expanded })}
      onPress={handlePress}
      {...props}
    >
      {children ?? <SplitButtonChevron />}
    </Button>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  // Outer row container. gap:2 is the M3-spec 2dp seam between the halves, fixed for every size.
  // No alignSelf, like Button: the parent decides placement, so a centered parent centers it.
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
});

SplitButton.displayName = 'SplitButton';
SplitButtonChevron.displayName = 'SplitButtonChevron';
SplitButtonTrailing.displayName = 'SplitButtonTrailing';

export type {
  SplitButtonChevronProps,
  SplitButtonDisclosureProps,
  SplitButtonProps,
  SplitButtonSize,
  SplitButtonTrailingProps,
  SplitButtonVariant,
};
export { SplitButton, SplitButtonChevron, SplitButtonTrailing, useSplitButton };
