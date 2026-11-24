/// Material Design Split Button
/// Overview: https://m3.material.io/components/split-button/overview
/// Specs: https://m3.material.io/components/split-button/specs
/// Guidelines: https://m3.material.io/components/split-button/guidelines
/// Accessibility: https://m3.material.io/components/split-button/accessibility

import React, { useMemo, useRef } from 'react';
import { Platform, type StyleProp, View, type ViewProps, type ViewStyle } from 'react-native';
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';

import type { TapEvent } from '@/components/custom/pressable';
import type { ShapeToken } from '@/components/custom/surface';
import { Button, ButtonIcon, type ButtonProps } from '@/components/ui/button';
import type { IconProps } from '@/components/ui/icon';
import { useControllableState } from '@/hooks/use-controllable-state';
import { useMotionConfig } from '@/hooks/use-motion-config';
import { createComponentContext } from '@/utilities/create-component-context';
import { Defaults } from '@/utilities/defaults';
import { type Edges, EdgesAmbient, seamInteractions } from '@/utilities/edges';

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
   * Unlike {@link Button}, the `'text'` variant is not available for split buttons.
   * @default 'filled'
   */
  variant?: SplitButtonVariant;

  /** Disables both halves — prevents press events, dims content, removes elevation. */
  disabled?: boolean;

  /** Additional style for the outer layout container. */
  style?: StyleProp<ViewStyle>;

  children?: React.ReactNode;
};

// ---------------------------------------------------------------------------
// Internal context — shared between SplitButton and its sub-components
// ---------------------------------------------------------------------------

/** @internal State passed from SplitButton to its sub-components via context. */
type SplitButtonCtx = {
  size: SplitButtonSize;
  variant: SplitButtonVariant;
  disabled: boolean;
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
 * {@link Button} applies to all four corners.
 */
function getSplitInnerPressedToken(size: SplitButtonSize): ShapeToken {
  if (size === 'xsmall') return 'small';
  if (size === 'large' || size === 'xlarge') return 'largeIncreased';
  return 'medium';
}

/**
 * The `Edges` a half provides to its `Button`. The leading half touches the trailing one on its end
 * side, the trailing half on its start side, and logical sides keep RTL working. Split halves morph
 * on hover and focus as well as press, per the M3 spec. When the trailing half is open, its inner
 * corner is `full` in every state, which makes a complete pill.
 */
function splitEdges(side: 'leading' | 'trailing', size: SplitButtonSize, open: boolean): Edges {
  const rest = open ? 'full' : getSplitInnerRestToken(size);
  const pressed = open ? 'full' : getSplitInnerPressedToken(size);
  return {
    seam: side === 'leading' ? { end: true } : { start: true },
    inner: { rest, press: pressed, hover: pressed, focus: pressed },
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
 * The root is a non-pressable `View` that lays out two independently pressable
 * halves side by side with a 2dp gap. Each half is a {@link Button}: the root sets
 * `size` and `variant` for them through a `Defaults` ambient, and each half provides
 * an `Edges` ambient that marks the seam. State (size, variant, disabled) also flows
 * to the split sub-components through context.
 *
 * ## Composition
 *
 * Assemble using {@link SplitButtonLeading} (primary action) and
 * {@link SplitButtonTrailing} (menu trigger). Place {@link ButtonIcon}
 * and {@link ButtonLabel} inside the leading half, as in a plain Button.
 *
 * ## Layer stack
 *
 * ```
 * View (root)                           ← non-pressable layout container, Defaults for button
 *   ├─ EdgesAmbient (seam: end)
 *   │    └─ Button                      ← leading half
 *   │         ├─ ButtonIcon
 *   │         └─ ButtonLabel
 *   └─ EdgesAmbient (seam: start)
 *        └─ Button                      ← trailing half
 *             └─ Animated.View          ← chevron rotation
 *                  └─ SplitButtonTrailingIcon
 * ```
 *
 * ## Shape
 *
 * Outer corners are always `'full'` (pill). Inner corners (at the seam) use size-dependent tokens
 * that morph on press, hover and focus.
 *
 * @example
 * ```tsx
 * // Basic split button
 * <SplitButton variant="filled" size="medium">
 *   <SplitButtonLeading onPress={handleSave}>
 *     <ButtonIcon name="save" />
 *     <ButtonLabel>Save</ButtonLabel>
 *   </SplitButtonLeading>
 *   <SplitButtonTrailing onOpenChange={setMenuOpen} />
 * </SplitButton>
 *
 * // Outlined variant, controlled trailing state
 * <SplitButton variant="outlined">
 *   <SplitButtonLeading onPress={handleAction}>
 *     <ButtonLabel>Options</ButtonLabel>
 *   </SplitButtonLeading>
 *   <SplitButtonTrailing open={menuOpen} onOpenChange={setMenuOpen} />
 * </SplitButton>
 * ```
 */
function SplitButton({
  ref,
  size = 'small',
  variant = 'filled',
  disabled = false,
  style,
  children,
  ...viewProps
}: SplitButtonProps) {
  const ctx = useMemo<SplitButtonCtx>(() => ({ size, variant, disabled }), [size, variant, disabled]);
  // `shape` is pinned too: the halves' outer corners are always pills, so an ancestor `Defaults` asking for
  // square buttons must not reach them (the interaction shapes below assume a pill).
  const defaults = useMemo(() => ({ button: { size, variant, shape: 'rounded' as const } }), [size, variant]);

  // TODO: M3 spec requires RTL keyboard focus order to reverse (trailing first,
  // then leading). CSS direction:rtl mirrors visual order via flexDirection but
  // does not reverse DOM tab order on web. Needs platform-specific tabIndex
  // management or DOM order swap with row-reverse compensation.

  return (
    // accessibilityRole="none" — the root View is a layout container, not an
    // interactive element. Each half (leading/trailing) has its own role="button".
    <View ref={ref} style={[styles.root, style]} accessibilityRole="none" {...viewProps}>
      <SplitButtonProvider value={ctx}>
        <Defaults value={defaults}>{children}</Defaults>
      </SplitButtonProvider>
    </View>
  );
}

// ---------------------------------------------------------------------------
// SplitButtonLeading
// ---------------------------------------------------------------------------

type SplitButtonLeadingProps = Omit<
  ButtonProps,
  'size' | 'variant' | 'shape' | 'elevation' | 'toggle' | 'selected' | 'defaultSelected' | 'onSelectedChange'
> & {
  /**
   * Enables toggle mode. When true, the leading button alternates between
   * 'selected' and 'unselected' states on each press.
   * @default false
   */
  toggle?: boolean;

  /**
   * Controlled selected state. Ignored unless `toggle={true}`.
   * When provided, the consumer owns the toggle state and must update it
   * via `onSelectedChange`. Omit to use uncontrolled mode with `defaultSelected`.
   */
  selected?: boolean;

  /**
   * Initial selected state for uncontrolled toggle buttons.
   * Ignored unless `toggle={true}` and `selected` is not provided.
   * @default false
   */
  defaultSelected?: boolean;

  /**
   * Called when the toggle state changes (on each press in toggle mode).
   * Ignored unless `toggle={true}`.
   */
  onSelectedChange?: (selected: boolean) => void;
};

/**
 * Leading (primary action) half of a {@link SplitButton}. Must be used inside
 * a SplitButton.
 *
 * A {@link Button} that touches the trailing half on its end side. Place
 * {@link ButtonIcon} and {@link ButtonLabel} as children.
 *
 * ## Toggle mode
 *
 * The leading half supports toggle mode via `toggle={true}`. Unlike
 * {@link Button}, toggle only affects the accessibility state — it does
 * not change container color, shape inversion, or label color (the M3 split
 * button spec does not define visual toggle states). Supports both controlled
 * (`selected` + `onSelectedChange`) and uncontrolled (`defaultSelected`) modes
 * via {@link useControllableState}.
 *
 * ## Shape
 *
 * Outer corners (start side) are always `'full'` (pill), also while pressed. Inner corners
 * (end side, toward the trailing half) use size-dependent tokens that morph
 * on press/hover/focus interactions.
 *
 * @example
 * ```tsx
 * <SplitButton variant="tonal">
 *   <SplitButtonLeading onPress={handleAction}>
 *     <ButtonIcon name="edit" />
 *     <ButtonLabel>Edit</ButtonLabel>
 *   </SplitButtonLeading>
 *   <SplitButtonTrailing />
 * </SplitButton>
 * ```
 */
function SplitButtonLeading({
  toggle = false,
  selected: selectedProp,
  defaultSelected,
  onSelectedChange,
  interactionShapes: interactionShapesProp,
  containerStyle,
  hitSlop,
  onPress,
  children,
  ...props
}: SplitButtonLeadingProps) {
  const { size, disabled } = useSplitButton();

  // -- DEV-only prop-misuse guards --
  // Inline (not useEffect) — consistent with Button's approach and avoids
  // warning floods from effects re-firing on every prop identity change.
  if (__DEV__ && !toggle && selectedProp !== undefined) {
    console.warn('SplitButtonLeading: "selected" prop has no effect without toggle={true}.');
  }
  if (__DEV__ && !toggle && defaultSelected !== undefined) {
    console.warn('SplitButtonLeading: "defaultSelected" prop has no effect without toggle={true}.');
  }
  if (__DEV__ && !toggle && onSelectedChange !== undefined) {
    console.warn('SplitButtonLeading: "onSelectedChange" prop has no effect without toggle={true}.');
  }

  const [selected, setSelected] = useControllableState({
    value: toggle ? selectedProp : undefined,
    defaultValue: toggle ? (defaultSelected ?? false) : false,
    onChange: toggle ? onSelectedChange : undefined,
  });

  // Memoized: Surface keys its shape effects on object identity.
  const edges = useMemo(() => splitEdges('leading', size, false), [size]);
  // Button morphs all four corners on press. A split half keeps its outer corners `full`, so it passes
  // its own interaction shapes, built from the same seam: only the inner corners change.
  const interactionShapes = useMemo(
    () => interactionShapesProp ?? seamInteractions('full', 'full', edges),
    [interactionShapesProp, edges],
  );
  const mergedContainerStyle = useMemo(() => [LEADING_CONTAINER[size], containerStyle], [size, containerStyle]);

  const handlePress = React.useCallback((e: TapEvent) => {
    if (toggle) setSelected((prev) => !prev);
    onPress?.(e);
  }, [toggle, setSelected, onPress]);

  // On native, use `checked` — VoiceOver announces "checked/not checked" and
  // TalkBack announces toggle state reliably. `selected` maps to
  // UIAccessibilityTraitSelected which is ambiguous for toggles. Button spreads its props after its
  // own accessibilityState, so this object replaces it and must carry `disabled`.
  const accessibilityState = useMemo(
    () => ({ disabled, ...(toggle && Platform.OS !== 'web' && { checked: selected }) }),
    [disabled, toggle, selected],
  );

  return (
    <EdgesAmbient reset value={edges}>
      <Button
        disabled={disabled}
        hitSlop={hitSlop ?? TOUCH_TARGET_HIT_SLOP[size]}
        interactionShapes={interactionShapes}
        containerStyle={mergedContainerStyle}
        onPress={handlePress}
        accessibilityState={accessibilityState}
        // Web: aria-pressed is semantically correct for toggle buttons (RN Web maps
        // accessibilityState.selected to aria-selected, which is wrong for toggles).
        {...(toggle && { 'aria-pressed': selected })}
        {...props}
      >
        {children}
      </Button>
    </EdgesAmbient>
  );
}

// ---------------------------------------------------------------------------
// SplitButtonTrailing
// ---------------------------------------------------------------------------

type SplitButtonTrailingProps = Omit<
  ButtonProps,
  'size' | 'variant' | 'shape' | 'elevation' | 'toggle' | 'selected' | 'defaultSelected' | 'onSelectedChange'
> & {
  /** Controlled open state. When provided, the component is fully controlled. */
  open?: boolean;

  /** Initial open state for uncontrolled usage. @default false */
  defaultOpen?: boolean;

  /** Called when the open state changes (on each press). */
  onOpenChange?: (open: boolean) => void;
};

/**
 * Trailing (menu trigger) half of a {@link SplitButton}. Must be used inside
 * a SplitButton.
 *
 * An icon-only {@link Button} that touches the leading half on its start side. It renders a
 * chevron icon (`keyboard_arrow_down`) that rotates 180° when toggled open. Supports both
 * controlled (`open` + `onOpenChange`) and uncontrolled (`defaultOpen`) modes via
 * {@link useControllableState}.
 *
 * ## Shape
 *
 * Outer corners (end side) are always `'full'` (pill), also while pressed. Inner corners
 * (start side, toward the leading half) morph between rest and pressed tokens
 * on interaction. When `open` is true, inner corners expand to `'full'` to
 * visually indicate the expanded state.
 *
 * ## Animation
 *
 * The chevron rotation uses {@link useMotionConfig} with `'fast'` speed and
 * `'standard'` easing, and includes a subtle vertical offset correction for
 * optical centering. This animation channel is independent from the shape
 * morphing driven by Pressable interaction progress.
 *
 * @example
 * ```tsx
 * // Uncontrolled
 * <SplitButtonTrailing onOpenChange={(open) => console.log('Menu:', open)} />
 *
 * // Controlled
 * <SplitButtonTrailing open={isMenuOpen} onOpenChange={setIsMenuOpen} />
 * ```
 */
function SplitButtonTrailing({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  interactionShapes: interactionShapesProp,
  containerStyle,
  hitSlop,
  onPress,
  accessibilityLabel,
  children,
  ...props
}: SplitButtonTrailingProps) {
  if (__DEV__ && !accessibilityLabel) {
    console.warn(
      'SplitButtonTrailing: provide an accessibilityLabel contextually related to the leading ' +
        'action (e.g. "More save options" when the leading button says "Save"). M3 spec requires ' +
        'the trailing label to describe the primary action. Falling back to "More options".',
    );
  }

  const { size, disabled } = useSplitButton();
  const [open, setOpen] = useControllableState({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  // Memoized: Surface keys its shape effects on object identity.
  const edges = useMemo(() => splitEdges('trailing', size, open), [size, open]);
  // See SplitButtonLeading: outer corners stay `full` on every interaction.
  const interactionShapes = useMemo(
    () => interactionShapesProp ?? seamInteractions('full', 'full', edges),
    [interactionShapesProp, edges],
  );
  const mergedContainerStyle = useMemo(() => [TRAILING_CONTAINER[size], containerStyle], [size, containerStyle]);

  // iconOffset must be a SharedValue — plain JS values captured in useAnimatedStyle
  // worklets are frozen at definition time and won't update if `size` changes.
  // Assigned inline (not via useEffect) to avoid a one-frame stale value.
  const iconOffsetSV = useSharedValue(TRAILING_ICON_OFFSET[size]);
  iconOffsetSV.value = TRAILING_ICON_OFFSET[size];

  // -- Chevron rotation animation --
  // Independent from the shape morph, which Pressable's interaction progress drives. The chevron
  // rotates 180° on open/close with the theme's fast spring, and the vertical offset correction
  // animates in sync to keep optical centering throughout.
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

  const handlePress = React.useCallback((e: TapEvent) => {
    setOpen((prev) => !prev);
    onPress?.(e);
  }, [setOpen, onPress]);

  // expanded: tells screen readers this is a disclosure control. Button spreads its props after its
  // own accessibilityState, so this object replaces it and must carry `disabled`.
  const accessibilityState = useMemo(() => ({ expanded: open, disabled }), [open, disabled]);

  return (
    <EdgesAmbient reset value={edges}>
      <Button
        disabled={disabled}
        hitSlop={hitSlop ?? TOUCH_TARGET_HIT_SLOP[size]}
        interactionShapes={interactionShapes}
        containerStyle={mergedContainerStyle}
        onPress={handlePress}
        accessibilityLabel={accessibilityLabel ?? 'More options'}
        accessibilityState={accessibilityState}
        // iOS VoiceOver doesn't always announce `expanded` for role="button".
        // Supplement with a hint so the state is communicated.
        {...(Platform.OS === 'ios' && { accessibilityHint: open ? 'Expanded' : 'Collapsed' })}
        {...props}
      >
        {/* Default children: SplitButtonTrailingIcon renders the chevron.
            Consumers can override children to wrap the icon (e.g., with Badge)
            while the Animated.View handles the rotation animation. */}
        <Animated.View style={animatedIconStyle}>{children ?? <SplitButtonTrailingIcon />}</Animated.View>
      </Button>
    </EdgesAmbient>
  );
}

// ---------------------------------------------------------------------------
// SplitButtonTrailingIcon
// ---------------------------------------------------------------------------

type SplitButtonTrailingIconProps = Omit<IconProps, 'size' | 'name'> & {
  /** Icon name. Defaults to `'keyboard_arrow_down'`. Overriding triggers a dev-mode warning. */
  name?: IconProps['name'];
};

/**
 * Chevron icon sub-component for {@link SplitButtonTrailing}. Renders
 * `keyboard_arrow_down` by default. The icon name can be overridden, but
 * a dev-mode warning will fire — the M3 spec says: "The trailing button
 * should always have the expand and collapse icon. Avoid modifying the icon."
 *
 * Can be wrapped with a `Badge` for notification indicators.
 *
 * @example
 * ```tsx
 * // Default chevron
 * <SplitButtonTrailing>
 *   <SplitButtonTrailingIcon />
 * </SplitButtonTrailing>
 *
 * // Wrapped with badge
 * <SplitButtonTrailing>
 *   <Badge count={3}>
 *     <SplitButtonTrailingIcon />
 *   </Badge>
 * </SplitButtonTrailing>
 * ```
 */
function SplitButtonTrailingIcon({ name = 'keyboard_arrow_down', ...props }: SplitButtonTrailingIconProps) {
  if (__DEV__ && name !== 'keyboard_arrow_down') {
    console.warn(
      'SplitButtonTrailingIcon: M3 spec requires the trailing icon to be "keyboard_arrow_down". ' +
        `Received "${name}". Avoid modifying the trailing icon.`,
    );
  }

  const { size } = useSplitButton();

  // ButtonIcon takes color and opacity from the Button around it; the chevron only needs its own size.
  return <ButtonIcon name={name} size={TRAILING_ICON_SIZE[size]} {...props} />;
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
SplitButtonLeading.displayName = 'SplitButtonLeading';
SplitButtonTrailing.displayName = 'SplitButtonTrailing';
SplitButtonTrailingIcon.displayName = 'SplitButtonTrailingIcon';

export type {
  SplitButtonLeadingProps,
  SplitButtonProps,
  SplitButtonSize,
  SplitButtonTrailingIconProps,
  SplitButtonTrailingProps,
  SplitButtonVariant,
};
export { SplitButton, SplitButtonLeading, SplitButtonTrailing, SplitButtonTrailingIcon, useSplitButton };
