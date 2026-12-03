/// Material Design Checkbox
/// Overview: https://m3.material.io/components/checkbox/overview
/// Specs: https://m3.material.io/components/checkbox/specs
/// Guidelines: https://m3.material.io/components/checkbox/guidelines
/// Accessibility: https://m3.material.io/components/checkbox/accessibility

import React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { Platform, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { StyleSheet, UnistylesRuntime } from 'react-native-unistyles';
import { useAnimatedTheme } from 'react-native-unistyles/reanimated';

import { Pressable, useInteraction } from '@/components/custom/pressable';
import { useControllableState } from '@/hooks/use-controllable-state';
import { createComponentContext } from '@/utilities/create-component-context';
import { HostFrame } from '@/utilities/host-frame';

// =============================================================================
// Types
// =============================================================================

type CheckboxValue = 'unselected' | 'selected' | 'indeterminate';

type CheckboxProps = {
  /** Current value (controlled). */
  value?: CheckboxValue;
  /** Initial value (uncontrolled). Defaults to 'unselected'. */
  defaultValue?: CheckboxValue;
  /** Called when the user toggles the checkbox. */
  onValueChange?: (value: CheckboxValue) => void;
  /** Shows error styling. */
  error?: boolean;
  /** Disables the checkbox. */
  disabled?: boolean;
  /** Accessibility label for the touchable. */
  accessibilityLabel?: string;

  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
};

type CheckboxToggleProps = {
  style?: StyleProp<ViewStyle>;
  /** Style applied to the checkbox square container. */
  containerStyle?: StyleProp<ViewStyle>;
};

// =============================================================================
// Context
// =============================================================================

type CheckboxContextValue = {
  value: CheckboxValue;
  error: boolean;
  disabled: boolean;
  checkProgress: SharedValue<number>;
};

const [CheckboxProvider, useCheckbox] = createComponentContext<CheckboxContextValue>('Checkbox');

// =============================================================================
// Constants (M3 Specs)
// =============================================================================

const CONTAINER_SIZE = 18;
const CONTAINER_RADIUS = 2;
const STATE_LAYER_SIZE = 40;
const TARGET_SIZE = 48;
const OUTLINE_WIDTH = 2;

// Checkmark geometry (drawn as L-shape via border trick)
const CHECK_WIDTH = 12;
const CHECK_HEIGHT = 7;
const CHECK_STROKE = 2;

// Indeterminate dash geometry
const DASH_WIDTH = 12;
const DASH_HEIGHT = 2;

// =============================================================================
// Checkbox (parent — touch target + state management)
// =============================================================================

/**
 * M3 checkbox: the touch target and the state. Place a `CheckboxToggle` in it, and a `Text` for a label,
 * which takes the checkbox's text color and typography. Its content reads whether it is `'selected'`
 * through `useSelection()`, which an `Icon` uses for `selectedName`; `'indeterminate'` is not selected.
 *
 * @example
 * ```tsx
 * <Checkbox defaultValue="selected">
 *   <CheckboxToggle />
 *   <Text>Remember me</Text>
 * </Checkbox>
 * ```
 */
function Checkbox({
  value: valueProp,
  defaultValue = 'unselected',
  onValueChange,
  error = false,
  disabled = false,
  accessibilityLabel,
  style,
  children,
}: CheckboxProps) {
  const [value, setValue] = useControllableState({
    value: valueProp,
    defaultValue,
    onChange: onValueChange,
  });

  const isFilled = value === 'selected' || value === 'indeterminate';

  const checkProgress = useSharedValue(isFilled ? 1 : 0);

  // Sync animation with value changes
  React.useEffect(() => {
    const { fastSpatial } = UnistylesRuntime.getTheme().motion.spring;
    checkProgress.value = withSpring(isFilled ? 1 : 0, fastSpatial);
  }, [isFilled, checkProgress]);

  const handlePress = React.useCallback(() => {
    if (disabled) return;
    setValue(isFilled ? 'unselected' : 'selected');
  }, [disabled, isFilled, setValue]);

  const ctx = React.useMemo<CheckboxContextValue>(
    () => ({
      value,
      error,
      disabled,
      checkProgress,
    }),
    [value, error, disabled, checkProgress],
  );

  // What a bare `Text` inside the checkbox looks like, and the checkbox's own state for an `Icon`'s `selectedName`.
  const selected = value === 'selected';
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
      accessibilityRole="checkbox"
      accessibilityState={{
        checked: value === 'indeterminate' ? 'mixed' : value === 'selected',
        disabled,
      }}
      // RN Web does not read `accessibilityState`, so the web attribute is set by hand.
      {...(Platform.OS === 'web' && {
        'aria-checked': value === 'indeterminate' ? ('mixed' as const) : value === 'selected',
      })}
      accessibilityLabel={accessibilityLabel}
    >
      <HostFrame value={frame}>
        <CheckboxProvider value={ctx}>{children}</CheckboxProvider>
      </HostFrame>
    </Pressable>
  );
}

// =============================================================================
// CheckboxToggle (visual box — container, state layer, checkmark, dash)
// =============================================================================

function CheckboxToggle({ style, containerStyle }: CheckboxToggleProps) {
  const { value, error, disabled, checkProgress } = useCheckbox();
  const interaction = useInteraction();

  const isFilled = value === 'selected' || value === 'indeterminate';
  const isSelected = value === 'selected';

  styles.useVariants({ filled: isFilled, error, disabled });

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

  // Container fill (animates in when selected/indeterminate)
  const animatedFill = useAnimatedStyle(() => {
    const t = animatedTheme.value;
    const bgColor = error ? t.scheme.error : t.scheme.primary;
    return {
      backgroundColor: bgColor,
      opacity: checkProgress.value,
    };
  });

  // Outline (fades out as fill animates in)
  const animatedOutline = useAnimatedStyle(() => ({
    opacity: interpolate(checkProgress.value, [0, 0.5], [1, 0], Extrapolation.CLAMP),
  }));

  // Checkmark (appears in second half of transition, scales up)
  const animatedCheckmark = useAnimatedStyle(() => ({
    opacity: isSelected ? interpolate(checkProgress.value, [0.5, 1], [0, 1], Extrapolation.CLAMP) : 0,
    transform: [
      {
        scale: interpolate(checkProgress.value, [0.5, 1], [0.5, 1], Extrapolation.CLAMP),
      },
    ],
  }));

  // Indeterminate dash (same timing as checkmark)
  const animatedDash = useAnimatedStyle(() => ({
    opacity: value === 'indeterminate' ? interpolate(checkProgress.value, [0.5, 1], [0, 1], Extrapolation.CLAMP) : 0,
    transform: [
      {
        scaleX: interpolate(checkProgress.value, [0.5, 1], [0, 1], Extrapolation.CLAMP),
      },
    ],
  }));

  return (
    <View style={[styles.toggleRoot, style]}>
      {/* State layer (circular press feedback) */}
      <Animated.View style={[styles.stateLayer, animatedStateStyle]} />

      {/* Container */}
      <View style={[styles.container, containerStyle]}>
        {/* Outline (visible when unselected) */}
        <Animated.View style={[styles.outline, animatedOutline]} />

        {/* Filled background (animates in) */}
        <Animated.View style={[styles.fill, animatedFill]} />

        {/* Checkmark — always mounted, driven by animated opacity */}
        <Animated.View style={[styles.iconContainer, animatedCheckmark]}>
          <View style={styles.checkmark} />
        </Animated.View>

        {/* Indeterminate dash — always mounted, driven by animated opacity */}
        <Animated.View style={[styles.iconContainer, animatedDash]}>
          <View style={styles.dash} />
        </Animated.View>

        {/* Disabled overlay for filled state */}
        {disabled && isFilled && <View style={styles.disabledFill} />}
      </View>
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
      filled: {
        // M3 spec: selected pressed state layer = on-surface
        true: {
          backgroundColor: theme.scheme.onSurface,
        },
        // M3 spec: unselected pressed state layer = primary
        false: {
          backgroundColor: theme.scheme.primary,
        },
      },
      error: {
        true: {
          backgroundColor: theme.scheme.error,
        },
        false: {},
      },
      disabled: {
        true: {
          backgroundColor: 'transparent',
        },
        false: {},
      },
    },
  },
  container: {
    width: CONTAINER_SIZE,
    height: CONTAINER_SIZE,
    borderRadius: CONTAINER_RADIUS,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outline: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: CONTAINER_RADIUS,
    borderWidth: OUTLINE_WIDTH,

    variants: {
      error: {
        true: {
          borderColor: theme.scheme.error,
        },
        false: {
          borderColor: theme.scheme.onSurfaceVariant,
        },
      },
      disabled: {
        true: {
          borderColor: theme.scheme.onSurface,
          opacity: theme.state.disabledContent,
        },
        false: {},
      },
    },
  },
  fill: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: CONTAINER_RADIUS,
  },
  disabledFill: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: CONTAINER_RADIUS,
    backgroundColor: theme.scheme.onSurface,
    opacity: theme.state.disabledContent,
  },
  iconContainer: {
    position: 'absolute',
    width: CONTAINER_SIZE,
    height: CONTAINER_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    width: CHECK_WIDTH,
    height: CHECK_HEIGHT,
    borderLeftWidth: CHECK_STROKE,
    borderBottomWidth: CHECK_STROKE,
    transform: [{ rotate: '-45deg' }, { translateY: -1 }],

    variants: {
      error: {
        true: {
          borderColor: theme.scheme.onError,
        },
        false: {
          borderColor: theme.scheme.onPrimary,
        },
      },
      disabled: {
        true: {
          borderColor: theme.scheme.surface,
        },
        false: {},
      },
    },
  },
  dash: {
    width: DASH_WIDTH,
    height: DASH_HEIGHT,
    borderRadius: 1,

    variants: {
      error: {
        true: {
          backgroundColor: theme.scheme.onError,
        },
        false: {
          backgroundColor: theme.scheme.onPrimary,
        },
      },
      disabled: {
        true: {
          backgroundColor: theme.scheme.surface,
        },
        false: {},
      },
    },
  },
}));

// =============================================================================
// Exports
// =============================================================================

Checkbox.displayName = 'Checkbox';
CheckboxToggle.displayName = 'CheckboxToggle';

export type { CheckboxProps, CheckboxToggleProps, CheckboxValue };
export { Checkbox, CheckboxToggle };
