/// Material Design Radio Button
/// Overview: https://m3.material.io/components/radio-button/overview
/// Specs: https://m3.material.io/components/radio-button/specs
/// Guidelines: https://m3.material.io/components/radio-button/guidelines
/// Accessibility: https://m3.material.io/components/radio-button/accessibility

import React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { Platform, View } from 'react-native';
import Animated, {
  Easing,
  Extrapolation,
  interpolate,
  interpolateColor,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { StyleSheet, UnistylesRuntime } from 'react-native-unistyles';
import { useAnimatedTheme } from 'react-native-unistyles/reanimated';

import { Pressable, useInteraction } from '@/components/custom/pressable';
import { createComponentContext, createOptionalComponentContext } from '@/utilities/create-component-context';
import { HostFrame } from '@/utilities/host-frame';
import { type SelectionGroup, useSelectionGroup, useSelectionItem, useToggleState } from '@/utilities/selection';

// =============================================================================
// Types
// =============================================================================

type RadioButtonGroupProps = {
  /** Currently selected value (controlled). */
  value?: string;
  /** Initial selected value (uncontrolled). */
  defaultValue?: string;
  /** Called when the selected value changes. */
  onValueChange?: (value: string) => void;
  /** Disables all radio buttons in the group. */
  disabled?: boolean;

  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
};

type RadioButtonProps = {
  /** Identifies this radio button in its RadioButtonGroup. Without it the button takes no part in the group. */
  value?: string;
  /** Whether the radio button is selected (controlled). Wins over the group's selection. */
  selected?: boolean;
  /** Initial selected state for uncontrolled usage outside a group. @default false */
  defaultSelected?: boolean;
  /** Called with `true` when a press on an unselected radio button selects it, inside a group or outside one. */
  onSelectedChange?: (selected: boolean) => void;
  /** Disables the radio button. */
  disabled?: boolean;
  /** Accessibility label for the touchable. */
  accessibilityLabel?: string;

  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
};

type RadioButtonToggleProps = {
  style?: StyleProp<ViewStyle>;
  /** Style applied to the outer ring container. */
  containerStyle?: StyleProp<ViewStyle>;
};

// =============================================================================
// Context (for RadioButtonGroup → RadioButton communication)
// =============================================================================

type RadioGroupContextValue = {
  selection: SelectionGroup | null;
  disabled: boolean;
};
// Optional: a RadioButton also works on its own.
const [RadioGroupProvider, useRadioGroupContext] =
  createOptionalComponentContext<RadioGroupContextValue>('RadioButtonGroup');

// =============================================================================
// Constants (M3 Specs)
// =============================================================================

const ICON_SIZE = 20;
const STATE_LAYER_SIZE = 40;
const TARGET_SIZE = 48;
const OUTER_STROKE = 2;
const INNER_DOT_SIZE = 10;

/** Clears the `selection` field of the frame and leaves its other fields. Module-level so its identity is stable. */
const NO_SELECTION: HostFrame = { selection: undefined };

// =============================================================================
// RadioButtonGroup (container — manages mutual exclusion via context)
// =============================================================================

function RadioButtonGroup({
  value: valueProp,
  defaultValue,
  onValueChange,
  disabled = false,
  style,
  children,
}: RadioButtonGroupProps) {
  // `required`: a radio group never goes back to nothing selected, so the change is never `null`.
  const selection = useSelectionGroup({
    selectionMode: 'single',
    required: true,
    value: valueProp,
    defaultValue,
    onValueChange: (next) => {
      if (next !== null) onValueChange?.(next);
    },
  });

  const contextValue = React.useMemo<RadioGroupContextValue>(() => ({ selection, disabled }), [selection, disabled]);

  return (
    <RadioGroupProvider value={contextValue}>
      {/* A `Selection` above the group is not about its radio buttons; everything else the frame holds stays. */}
      <HostFrame extend value={NO_SELECTION}>
        <View accessibilityRole="radiogroup" style={style}>
          {children}
        </View>
      </HostFrame>
    </RadioGroupProvider>
  );
}

// =============================================================================
// Context (RadioButton → Toggle/Label)
// =============================================================================

type RadioButtonContextValue = {
  selected: boolean;
  disabled: boolean;
  selectProgress: SharedValue<number>;
};

const [RadioButtonProvider, useRadioButton] = createComponentContext<RadioButtonContextValue>('RadioButton');

// =============================================================================
// RadioButton (parent — touch target + state management)
// =============================================================================

/**
 * M3 radio button: the touch target and the state. Place a `RadioButtonToggle` in it, and a `Text` for a
 * label, which takes the radio button's text color and typography. Its content reads whether it is selected
 * through `useSelection()`, which an `Icon` uses for `selectedName`.
 *
 * @example
 * ```tsx
 * <RadioButton value="weekly">
 *   <RadioButtonToggle />
 *   <Text>Weekly</Text>
 * </RadioButton>
 * ```
 */
function RadioButton({
  value: itemValue,
  selected: selectedProp,
  defaultSelected,
  onSelectedChange,
  disabled: disabledProp = false,
  accessibilityLabel,
  style,
  children,
}: RadioButtonProps) {
  const group = useRadioGroupContext();

  // A radio button with no `value` takes no part in its group, neither in selection nor in `disabled`.
  const inGroup = group !== null && itemValue !== undefined;
  const disabled = inGroup ? group.disabled || disabledProp : disabledProp;
  const item = useSelectionItem(group?.selection ?? null, itemValue);

  if (__DEV__ && inGroup && selectedProp !== undefined) {
    console.warn(
      'RadioButton: "selected" overrides the RadioButtonGroup, so more than one radio button can show as selected. Control the group with its "value" instead.',
    );
  }

  // Selected resolves as prop, then this group, then a `Selection` ambient, then the uncontrolled state.
  const { selected, setSelected } = useToggleState({
    toggle: true,
    selected: selectedProp ?? item.selected,
    defaultSelected,
    onSelectedChange: (next) => {
      onSelectedChange?.(next);
      item.onSelectedChange?.(next);
    },
  });

  const selectProgress = useSharedValue(selected ? 1 : 0);

  // Sync animation with value changes
  React.useEffect(() => {
    const theme = UnistylesRuntime.getTheme();
    selectProgress.value = withTiming(selected ? 1 : 0, {
      duration: theme.motion.duration.short2,
      easing: Easing.bezier(...theme.motion.easing.standard),
    });
  }, [selected, selectProgress]);

  const handlePress = React.useCallback(() => {
    if (disabled) return;
    // Radio buttons can only be selected, not deselected by tapping
    if (!selected) setSelected(true);
  }, [disabled, selected, setSelected]);

  const ctx = React.useMemo<RadioButtonContextValue>(
    () => ({
      selected,
      disabled,
      selectProgress,
    }),
    [selected, disabled, selectProgress],
  );

  // What a bare `Text` inside the radio button looks like, and this button's own selection, never the one a
  // group gave the button.
  const frame = React.useMemo<HostFrame>(
    () => ({
      content: { text: { color: 'onSurface', variant: 'body', size: 'large' }, dimmed: disabled },
      selection: { selected },
    }),
    [disabled, selected],
  );

  return (
    <Pressable
      style={[styles.root, style]}
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="radio"
      accessibilityState={{
        checked: selected,
        disabled,
      }}
      // RN Web does not read `accessibilityState`, so the web attribute is set by hand.
      {...(Platform.OS === 'web' && { 'aria-checked': selected })}
      accessibilityLabel={accessibilityLabel}
    >
      <HostFrame value={frame}>
        <RadioButtonProvider value={ctx}>{children}</RadioButtonProvider>
      </HostFrame>
    </Pressable>
  );
}

// =============================================================================
// RadioButtonToggle (visual circle — outer ring, inner dot, state layer)
// =============================================================================

function RadioButtonToggle({ style, containerStyle }: RadioButtonToggleProps) {
  const { selected, disabled, selectProgress } = useRadioButton();
  const interaction = useInteraction();

  styles.useVariants({ selected, disabled });

  const animatedTheme = useAnimatedTheme();

  // State layer opacity (press feedback)
  const animatedStateStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      interaction?.effects.press.value ?? 0,
      [0, 1],
      [0, animatedTheme.value.state.pressed],
      Extrapolation.CLAMP,
    ),
  }));

  // Inner dot scale animation
  const animatedDotStyle = useAnimatedStyle(() => ({
    opacity: interpolate(selectProgress.value, [0, 0.5], [0, 1], Extrapolation.CLAMP),
    transform: [
      {
        scale: interpolate(selectProgress.value, [0, 1], [0, 1], Extrapolation.CLAMP),
      },
    ],
  }));

  // Outer ring color transition
  const animatedRingStyle = useAnimatedStyle(() => {
    const t = animatedTheme.value;
    if (disabled) {
      return {
        borderColor: t.scheme.onSurface,
        opacity: t.state.disabledContent,
      };
    }
    // Interpolate between onSurfaceVariant (unselected) and primary (selected)
    // Since we can't interpolate colors in a worklet easily, we swap at the midpoint
    if (selectProgress.value > 0.5) return { borderColor: t.scheme.primary, opacity: 1 };
    // md.comp.radio-button.unselected.{hover,focus,pressed}.icon.color: the unselected ring turns `onSurface`,
    // fading with the state layer. The selected ring is `primary` in every state.
    const e = interaction?.effects;
    const amount = e ? Math.max(e.press.value, e.hover.value, e.focus.value) : 0;
    return {
      borderColor: interpolateColor(amount, [0, 1], [t.scheme.onSurfaceVariant, t.scheme.onSurface]),
      opacity: 1,
    };
  });

  return (
    <View style={[styles.toggleRoot, style]}>
      {/* State layer (circular press feedback) */}
      <Animated.View style={[styles.stateLayer, animatedStateStyle]} />

      {/* Outer ring */}
      <Animated.View style={[styles.outerRing, animatedRingStyle, containerStyle]} />

      {/* Inner dot (visible when selected) */}
      <Animated.View style={[styles.innerDot, animatedDotStyle]} />
    </View>
  );
}

// =============================================================================
// Styles
// =============================================================================

const styles = StyleSheet.create((theme) => ({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: TARGET_SIZE,
  },
  toggleRoot: {
    width: TARGET_SIZE,
    height: TARGET_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stateLayer: {
    position: 'absolute',
    width: STATE_LAYER_SIZE,
    height: STATE_LAYER_SIZE,
    borderRadius: theme.shape.full,

    variants: {
      selected: {
        // M3: selected pressed state layer = onSurface
        true: {
          backgroundColor: theme.scheme.onSurface,
        },
        // M3: unselected pressed state layer = primary
        false: {
          backgroundColor: theme.scheme.primary,
        },
      },
      disabled: {
        true: {
          backgroundColor: 'transparent',
        },
        false: {},
      },
    },
  },
  outerRing: {
    position: 'absolute',
    width: ICON_SIZE,
    height: ICON_SIZE,
    borderRadius: ICON_SIZE / 2,
    borderWidth: OUTER_STROKE,
    borderColor: theme.scheme.onSurfaceVariant,
  },
  innerDot: {
    position: 'absolute',
    width: INNER_DOT_SIZE,
    height: INNER_DOT_SIZE,
    borderRadius: INNER_DOT_SIZE / 2,
    backgroundColor: theme.scheme.primary,

    variants: {
      disabled: {
        true: {
          backgroundColor: theme.scheme.onSurface,
          opacity: theme.state.disabledContent,
        },
        false: {},
      },
    },
  },
}));

// =============================================================================
// Exports
// =============================================================================

RadioButton.displayName = 'RadioButton';
RadioButtonGroup.displayName = 'RadioButtonGroup';
RadioButtonToggle.displayName = 'RadioButtonToggle';

export type { RadioButtonGroupProps, RadioButtonProps, RadioButtonToggleProps };
export { RadioButton, RadioButtonGroup, RadioButtonToggle };
