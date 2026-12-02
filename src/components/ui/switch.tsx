/// Material Design Switch
/// Overview: https://m3.material.io/components/switch/overview
/// Specs: https://m3.material.io/components/switch/specs
/// Guidelines: https://m3.material.io/components/switch/guidelines
/// Accessibility: https://m3.material.io/components/switch/accessibility

import React from 'react';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';
import { Platform, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  interpolateColor,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { StyleSheet, withUnistyles } from 'react-native-unistyles';
import { useAnimatedTheme } from 'react-native-unistyles/reanimated';

import { Pressable, useInteraction } from '@/components/custom/pressable';
import { Icon } from '@/components/ui/icon';
import { useControllableState } from '@/hooks/use-controllable-state';
import { useMotionConfig } from '@/hooks/use-motion-config';
import { type Content, ContentAmbient } from '@/utilities/content';
import { createComponentContext } from '@/utilities/create-component-context';
import { SelectionAmbient } from '@/utilities/selection';

const UniIcon = withUnistyles(Icon);

// =============================================================================
// Types
// =============================================================================

type SwitchIconMode = 'none' | 'selected' | 'both';

type SwitchProps = {
  /** Whether the switch is on (controlled). */
  selected?: boolean;
  /** Initial selected state (uncontrolled). Defaults to false. */
  defaultSelected?: boolean;
  /** Called when the user toggles the switch. */
  onSelectedChange?: (selected: boolean) => void;
  /** Icon configuration: 'none' (default), 'selected' (icon on selected only), 'both'. */
  icon?: SwitchIconMode;
  /** Disables the switch. */
  disabled?: boolean;
  /** Accessibility label for the touchable. */
  accessibilityLabel?: string;

  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
};

type SwitchToggleProps = {
  style?: StyleProp<ViewStyle>;
  /** Style applied to the track. */
  trackStyle?: StyleProp<ViewStyle>;
  /** Style applied to the handle (thumb). */
  handleStyle?: StyleProp<ViewStyle>;
};

// =============================================================================
// Context
// =============================================================================

type SwitchContextValue = {
  selected: boolean;
  iconMode: SwitchIconMode;
  disabled: boolean;
  selectProgress: SharedValue<number>;
};

const [SwitchProvider, useSwitch] = createComponentContext<SwitchContextValue>('Switch');

// =============================================================================
// Constants (M3 Specs)
// =============================================================================

const TRACK_WIDTH = 52;
const TRACK_HEIGHT = 32;
const TRACK_OUTLINE_WIDTH = 2;

const HANDLE_SIZE_UNSELECTED = 16;
const HANDLE_SIZE_WITH_ICON = 24;
const HANDLE_SIZE_SELECTED = 24;
const HANDLE_SIZE_PRESSED = 28;

const STATE_LAYER_SIZE = 40;
const TARGET_SIZE = 48;
const ICON_SIZE = 16;
/** The space between the toggle and a label after it, which every `Text` inside a switch takes. */
const LABEL_LAYOUT: TextStyle = { marginStart: 8 };

// Handle travel distance: from left edge to right edge within the track
// At unselected: handle center = TRACK_HEIGHT/2 (centered vertically = centered at left)
// At selected: handle center = TRACK_WIDTH - TRACK_HEIGHT/2
const HANDLE_TRAVEL = TRACK_WIDTH - TRACK_HEIGHT; // 20dp

// =============================================================================
// Switch (parent — touch target + state management)
// =============================================================================

/**
 * M3 switch: the touch target and the state. Place a `SwitchToggle` in it, and a `Text` for a label, which
 * takes the switch's text color, typography and start margin. Its content reads whether it is on through
 * `useSelection()`, which an `Icon` uses for `selectedName`.
 *
 * @example
 * ```tsx
 * <Switch defaultSelected>
 *   <SwitchToggle />
 *   <Text>Wi-Fi</Text>
 * </Switch>
 * ```
 */
function Switch({
  selected: selectedProp,
  defaultSelected = false,
  onSelectedChange,
  icon = 'none',
  disabled = false,
  accessibilityLabel,
  style,
  children,
}: SwitchProps) {
  const [selected, setSelected] = useControllableState({
    value: selectedProp,
    defaultValue: defaultSelected,
    onChange: onSelectedChange,
  });

  const selectProgress = useSharedValue(selected ? 1 : 0);
  const motion = useMotionConfig('fast');

  // Sync animation with value changes
  React.useEffect(() => {
    selectProgress.value = withSpring(selected ? 1 : 0, motion.effects.value);
  }, [selected, selectProgress, motion.effects]);

  const handlePress = React.useCallback(() => {
    if (disabled) return;
    setSelected((prev) => !prev);
  }, [disabled, setSelected]);

  const ctx = React.useMemo<SwitchContextValue>(
    () => ({
      selected,
      iconMode: icon,
      disabled,
      selectProgress,
    }),
    [selected, icon, disabled, selectProgress],
  );

  // What a bare `Text` inside the switch looks like.
  const content: Content = {
    text: { color: 'onSurface', variant: 'body', size: 'large', style: LABEL_LAYOUT },
    dimmed: disabled,
  };

  return (
    <Pressable
      style={[styles.root, style]}
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="switch"
      accessibilityState={{
        checked: selected,
        disabled,
      }}
      // RN Web does not read `accessibilityState`, so the web attribute is set by hand.
      {...(Platform.OS === 'web' && { 'aria-checked': selected })}
      accessibilityLabel={accessibilityLabel}
    >
      <SelectionAmbient reset value={{ selected }}>
        <ContentAmbient reset value={content}>
          <SwitchProvider value={ctx}>{children}</SwitchProvider>
        </ContentAmbient>
      </SelectionAmbient>
    </Pressable>
  );
}

// =============================================================================
// SwitchToggle (visual — track, handle, state layer, icon)
// =============================================================================

function SwitchToggle({ style, trackStyle, handleStyle }: SwitchToggleProps) {
  const { selected, iconMode, disabled, selectProgress } = useSwitch();
  const interaction = useInteraction();

  const showIcon = iconMode === 'both' || (iconMode === 'selected' && selected);
  const hasIcon = iconMode !== 'none';

  const animatedTheme = useAnimatedTheme();

  // Handle size animation:
  // Unselected without icon: 16, with icon: 24
  // Selected: 24
  // Pressed: 28 (regardless of state)
  const unselectedSize = hasIcon ? HANDLE_SIZE_WITH_ICON : HANDLE_SIZE_UNSELECTED;
  const selectedSize = HANDLE_SIZE_SELECTED;

  // Animated handle position + size
  const animatedHandleStyle = useAnimatedStyle(() => {
    const sel = selectProgress.value;
    const press = interaction?.effects.press.value ?? 0;

    // Base size interpolates between unselected and selected
    const baseSize = interpolate(sel, [0, 1], [unselectedSize, selectedSize], Extrapolation.CLAMP);

    // Pressed adds extra size
    const size = interpolate(press, [0, 1], [baseSize, HANDLE_SIZE_PRESSED], Extrapolation.CLAMP);

    // Position: handle center moves from left to right
    // At unselected, center is at TRACK_HEIGHT/2; at selected, center is at TRACK_WIDTH - TRACK_HEIGHT/2
    const centerX = interpolate(sel, [0, 1], [0, HANDLE_TRAVEL], Extrapolation.CLAMP);

    // Offset so the handle doesn't overflow beyond track edges
    // left = centerX + (TRACK_HEIGHT - size) / 2
    const left = centerX + (TRACK_HEIGHT - size) / 2;

    return {
      width: size,
      height: size,
      borderRadius: size / 2,
      left,
      top: (TRACK_HEIGHT - size) / 2,
    };
  });

  // Handle color animation
  // M3 spec: handle color changes on hover/focus/press
  // Selected: onPrimary (resting) -> primaryContainer (hover/focus/pressed)
  // Unselected: outline (resting) -> onSurfaceVariant (hover/focus/pressed)
  const animatedHandleColor = useAnimatedStyle(() => {
    const t = animatedTheme.value;
    const sel = selectProgress.value;

    if (disabled) {
      const color = interpolateColor(sel, [0, 1], [t.scheme.onSurface, t.scheme.surface]);
      const opacity = interpolate(sel, [0, 1], [t.state.disabledContent, 1], Extrapolation.CLAMP);
      return { backgroundColor: color, opacity };
    }

    const interacting = Math.max(
      interaction?.effects.press.value ?? 0,
      interaction?.effects.hover.value ?? 0,
      interaction?.effects.focus.value ?? 0,
    );

    // Interpolate resting color across selection
    const restColor = interpolateColor(sel, [0, 1], [t.scheme.outline, t.scheme.onPrimary]);
    // Interpolate interacting color across selection
    const activeColor = interpolateColor(sel, [0, 1], [t.scheme.onSurfaceVariant, t.scheme.primaryContainer]);
    // Blend between resting and interacting
    const color = interpolateColor(interacting, [0, 1], [restColor, activeColor]);

    return { backgroundColor: color };
  });

  // Track color animation
  const animatedTrackColor = useAnimatedStyle(() => {
    const t = animatedTheme.value;
    const sel = selectProgress.value;

    if (disabled) {
      const color = interpolateColor(sel, [0, 1], [t.scheme.surfaceContainerHighest, t.scheme.onSurface]);
      return { backgroundColor: color, opacity: t.state.disabledContainer };
    }

    const color = interpolateColor(sel, [0, 1], [t.scheme.surfaceContainerHighest, t.scheme.primary]);
    return { backgroundColor: color, opacity: 1 };
  });

  // Track outline (only visible when unselected)
  const animatedOutlineStyle = useAnimatedStyle(() => {
    const sel = selectProgress.value;
    const t = animatedTheme.value;

    if (disabled) {
      return {
        borderColor: t.scheme.onSurface,
        opacity: interpolate(
          sel,
          [0, 0.5, 1],
          [t.state.disabledContainer, t.state.disabledContainer, 0],
          Extrapolation.CLAMP,
        ),
      };
    }

    return {
      borderColor: t.scheme.outline,
      opacity: interpolate(sel, [0, 0.5, 1], [1, 1, 0], Extrapolation.CLAMP),
    };
  });

  // State layer (follows handle position)
  // M3 spec: hover = 0.08, focus = 0.1, pressed = 0.1 (with distinct state-layer colors)
  const animatedStateLayerStyle = useAnimatedStyle(() => {
    const t = animatedTheme.value;
    const sel = selectProgress.value;
    const press = interaction?.effects.press.value ?? 0;
    const hover = interaction?.effects.hover.value ?? 0;
    const focus = interaction?.effects.focus.value ?? 0;

    const centerX = interpolate(sel, [0, 1], [0, HANDLE_TRAVEL], Extrapolation.CLAMP);
    const left = centerX + (TRACK_HEIGHT - STATE_LAYER_SIZE) / 2;
    const top = (TARGET_SIZE - STATE_LAYER_SIZE) / 2;

    const hoverOpacity = interpolate(hover, [0, 1], [0, t.state.hover], Extrapolation.CLAMP);
    const focusOpacity = interpolate(focus, [0, 1], [0, t.state.focus], Extrapolation.CLAMP);
    const pressOpacity = interpolate(press, [0, 1], [0, t.state.pressed], Extrapolation.CLAMP);

    return {
      left,
      top,
      opacity: Math.max(hoverOpacity, focusOpacity, pressOpacity),
      backgroundColor: interpolateColor(sel, [0, 1], [t.scheme.onSurface, t.scheme.primary]),
    };
  });

  // Focus indicator (M3: secondary color, 3dp thickness, 2dp offset around the track)
  const animatedFocusIndicatorStyle = useAnimatedStyle(() => {
    const t = animatedTheme.value;
    const focus = interaction?.effects.focus.value ?? 0;

    return {
      opacity: interpolate(focus, [0, 1], [0, 1], Extrapolation.CLAMP),
      borderColor: t.scheme.secondary,
    };
  });

  // Icon opacity (visibility by icon mode + disabled dimming)
  const animatedIconStyle = useAnimatedStyle(() => {
    'worklet';
    const sel = selectProgress.value;
    const disabledOpacity = disabled ? animatedTheme.value.state.disabledContent : 1;

    if (iconMode === 'both') {
      return { opacity: disabledOpacity };
    }
    if (iconMode === 'selected') {
      return {
        opacity: interpolate(sel, [0.3, 0.7], [0, disabledOpacity], Extrapolation.CLAMP),
      };
    }
    return { opacity: 0 };
  });

  return (
    <View style={[styles.toggleRoot, style]}>
      {/* Focus indicator */}
      <Animated.View style={[styles.focusIndicator, animatedFocusIndicatorStyle]} />

      {/* State layer */}
      <Animated.View style={[styles.stateLayer, animatedStateLayerStyle]} />

      {/* Track */}
      <Animated.View style={[styles.track, animatedTrackColor, trackStyle]}>
        {/* Track outline */}
        <Animated.View style={[styles.trackOutline, animatedOutlineStyle]} />

        {/* Handle */}
        <Animated.View style={[styles.handle, animatedHandleStyle, animatedHandleColor, handleStyle]}>
          {/* Icon — uses withUnistyles for theme-reactive color prop */}
          {iconMode !== 'none' && (
            <Animated.View style={[styles.iconContainer, animatedIconStyle]}>
              {/* The thumb icon is the switch's own: it takes nothing from the label's `Content`, which would dim it twice. */}
              <ContentAmbient reset value={{}}>
                <UniIcon
                  name={showIcon && selected ? 'check' : 'close'}
                  size={ICON_SIZE}
                  uniProps={(theme) => ({
                    color: disabled
                      ? selected
                        ? theme.scheme.onSurface
                        : theme.scheme.surfaceContainerHighest
                      : selected
                        ? theme.scheme.onPrimaryContainer
                        : theme.scheme.surfaceContainerHighest,
                  })}
                />
              </ContentAmbient>
            </Animated.View>
          )}
        </Animated.View>
      </Animated.View>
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
    width: TRACK_WIDTH,
    height: TARGET_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  focusIndicator: {
    position: 'absolute',
    // 2dp offset from track edges, so expand by offset on each side
    width: TRACK_WIDTH + 2 * 2 + 2 * 3, // track + 2*offset + 2*thickness
    height: TRACK_HEIGHT + 2 * 2 + 2 * 3, // track + 2*offset + 2*thickness
    borderRadius: theme.shape.full,
    borderWidth: 3,
    alignSelf: 'center',
  },
  stateLayer: {
    position: 'absolute',
    width: STATE_LAYER_SIZE,
    height: STATE_LAYER_SIZE,
    borderRadius: theme.shape.full,
  },
  track: {
    width: TRACK_WIDTH,
    height: TRACK_HEIGHT,
    borderRadius: theme.shape.full,
    overflow: 'visible',
  },
  trackOutline: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: theme.shape.full,
    borderWidth: TRACK_OUTLINE_WIDTH,
  },
  handle: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
}));

// =============================================================================
// Exports
// =============================================================================

Switch.displayName = 'Switch';
SwitchToggle.displayName = 'SwitchToggle';

export type { SwitchIconMode, SwitchProps, SwitchToggleProps };
export { Switch, SwitchToggle };
