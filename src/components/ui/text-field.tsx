/// Material Design TextField
/// Overview: https://m3.material.io/components/text-fields/overview
/// Specs: https://m3.material.io/components/text-fields/specs
/// Guidelines: https://m3.material.io/components/text-fields/guidelines
/// Accessibility: https://m3.material.io/components/text-fields/accessibility

import React from 'react';
import {
  type FocusEvent,
  type StyleProp,
  TextInput as NativeTextInput,
  type TextInputProps,
  type TextStyle,
  View,
  type ViewStyle,
} from 'react-native';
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

import { Pressable, type PressableProps, useInteraction } from '@/components/custom/pressable';
import { Text } from '@/components/ui/text';
import { useMotionConfig } from '@/hooks/use-motion-config';
import type { Scheme } from '@/theme/scheme';
import { createComponentContext } from '@/utilities/create-component-context';
import { type ComponentDefaults, Defaults } from '@/utilities/defaults';
import { HostFrame } from '@/utilities/host-frame';

// Themed TextInput: cursor, selection and placeholder colors follow theme changes without a re-render.
const UniTextInput = withUnistyles(NativeTextInput);

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type TextFieldVariant = 'filled' | 'outlined';

type TextFieldProps = {
  /**
   * Visual variant.
   * @default 'filled'
   */
  variant?: TextFieldVariant;
  /**
   * Whether the field is in the error state.
   * @default false
   */
  error?: boolean;
  /**
   * Whether the field is disabled.
   * @default false
   */
  disabled?: boolean;
  /** Style applied to the wrapper around the container and the supporting text. */
  style?: StyleProp<ViewStyle>;
  /** `TextFieldContainer` and `TextFieldSupportingText`. */
  children: React.ReactNode;
};

type TextFieldContainerProps = Omit<PressableProps, 'disabled' | 'style' | 'onPress' | 'children'> & {
  /**
   * Style applied to the container. A `backgroundColor` here also becomes the color behind the floating
   * label of the outlined variant, which has to cover the outline.
   */
  style?: StyleProp<ViewStyle>;
  /** `TextFieldLeading`, `TextFieldPrefix`, `TextFieldInput`, `TextFieldSuffix`, `TextFieldTrailing` and `TextFieldLabel`. */
  children: React.ReactNode;
};

type TextFieldLabelProps = {
  /** The label text. It floats above the text once the field is focused or has a value. */
  children: React.ReactNode;
  /** Style applied to the label text. Animated properties (color, opacity) are set by the field. */
  style?: StyleProp<TextStyle>;
};

type TextFieldLeadingProps = {
  /** Style applied to the slot's container, for margins and layout. */
  style?: StyleProp<ViewStyle>;
  /** A bare `Icon`. */
  children: React.ReactNode;
};

type TextFieldTrailingProps = {
  /** Style applied to the slot's container, for margins and layout. */
  style?: StyleProp<ViewStyle>;
  /** A bare `Icon`. For a pressable trailing icon, place an `IconButton` in the container instead. */
  children: React.ReactNode;
};

type TextFieldAffixProps = {
  /** The text, such as a currency symbol or a unit. Shown while the field is focused or has a value. */
  children: React.ReactNode;
};

type TextFieldInputProps = Omit<TextInputProps, 'style' | 'editable'> & {
  /** Style applied to the text input. */
  style?: StyleProp<TextStyle>;
};

type TextFieldSupportingTextProps = {
  /** Supporting text content. */
  children: React.ReactNode;
};

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

type TextFieldContextValue = {
  variant: TextFieldVariant;
  error: boolean;
  disabled: boolean;
  /** Whether the text input has focus. */
  focused: boolean;
  /** Whether the input holds text. */
  hasValue: boolean;
  setHasValue: (hasValue: boolean) => void;
  setFocused: (focused: boolean) => void;
  /** The label's text when it is a string, which the input uses as its accessible name. Set by `TextFieldLabel`. */
  labelText: string | undefined;
  setLabelText: (labelText: string | undefined) => void;
  inputRef: React.RefObject<React.ComponentRef<typeof NativeTextInput> | null>;
  /** 0 with the label resting in the middle, 1 with it floating. */
  progress: SharedValue<number>;
  /** 0 unfocused, 1 focused. Drives the indicator thickness and the focus colors. */
  focusProgress: SharedValue<number>;
  /** How far the leading slot pushes the label and the text to the end, set by `TextFieldLeading`. */
  leadingInset: SharedValue<number>;
  /** The container's `backgroundColor`, or an empty string for the variant's own. Set by `TextFieldContainer`. */
  containerColor: SharedValue<string>;
};

const [TextFieldProvider, useTextField] = createComponentContext<TextFieldContextValue>('TextField');

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

// md.comp.filled-text-field.container.height, md.comp.outlined-text-field.container.height
const CONTAINER_HEIGHT = 56;
const ICON_SIZE = 24;
const PADDING_HORIZONTAL = 16;
const ICON_TEXT_GAP = 16;
// An icon sits 12dp from the edge, not 16, so it pulls 4dp out of the container padding.
const ICON_PULL = 4;
// What a leading icon adds in front of the text: its box and gap, less the pull.
const LEADING_INSET = ICON_SIZE + ICON_TEXT_GAP - ICON_PULL;
const SUPPORTING_TEXT_TOP_PADDING = 4;
// Space on each side of the floating label in the outline's notch.
const LABEL_NOTCH_PADDING = 4;
// A filled label floats with a 16dp line height 8dp from the top.
const FILLED_FLOAT_CENTER = 16;
// md.comp.filled-text-field.focus.active-indicator.height, md.comp.outlined-text-field.focus.outline.width
const FILLED_FOCUS_INDICATOR = 2;
const OUTLINED_FOCUS_OUTLINE = 3;
const REST_INDICATOR = 1;
// A filled text sits 8dp above the bottom of the container, under the floating label.
const FILLED_TEXT_BOTTOM = 8;
// md.comp.outlined-text-field.disabled.outline.opacity
const OUTLINED_DISABLED_OUTLINE_OPACITY = 0.12;

// The icon buttons a container places: small and standard, pulled to the end edge like the decorative trailing
// icon. Only the end side, because an icon button is a trailing action; a leading icon goes in `TextFieldLeading`.
// Module-level so the provider's value keeps its identity. Scoped to the container row, so the
// supporting text and anything the consumer puts around the field keep their own look.
const CONTAINER_ICON_BUTTON_STYLE: ViewStyle = { marginEnd: -ICON_PULL };
const CONTAINER_DEFAULTS: Partial<ComponentDefaults> = {
  iconButton: { size: 'small', variant: 'standard', style: CONTAINER_ICON_BUTTON_STYLE },
};
const CONTAINER_DEFAULTS_DISABLED: Partial<ComponentDefaults> = {
  iconButton: { size: 'small', variant: 'standard', style: CONTAINER_ICON_BUTTON_STYLE, disabled: true },
};

// ---------------------------------------------------------------------------
// Color helpers (worklets)
// ---------------------------------------------------------------------------

type StateColors = { rest: string; hover: string; focus: string };

/** Label color per state: md.comp.{filled,outlined}-text-field.{,hover.,focus.,error.,error.hover.}label-text.color */
function getLabelColors(scheme: Scheme, variant: TextFieldVariant, error: boolean): StateColors {
  'worklet';
  if (error) return { rest: scheme.error, hover: scheme.onErrorContainer, focus: scheme.error };
  return {
    rest: scheme.onSurfaceVariant,
    hover: variant === 'outlined' ? scheme.onSurface : scheme.onSurfaceVariant,
    focus: scheme.primary,
  };
}

/** Active indicator (filled) and outline (outlined) color per state. */
function getIndicatorColors(scheme: Scheme, variant: TextFieldVariant, error: boolean): StateColors {
  'worklet';
  if (error) return { rest: scheme.error, hover: scheme.onErrorContainer, focus: scheme.error };
  return {
    rest: variant === 'filled' ? scheme.onSurfaceVariant : scheme.outline,
    hover: scheme.onSurface,
    focus: scheme.primary,
  };
}

/** The trailing icon's color. Disabled wins over error. */
function getTrailingIconColor(error: boolean, disabled: boolean): keyof Scheme {
  if (disabled) return 'onSurface';
  return error ? 'error' : 'onSurfaceVariant';
}

/** Focus wins over hover, and both fade in with their own progress. */
function mixColors(colors: StateColors, hover: number, focus: number): string {
  'worklet';
  const base = interpolateColor(hover, [0, 1], [colors.rest, colors.hover]);
  return interpolateColor(focus, [0, 1], [base, colors.focus]);
}

// ---------------------------------------------------------------------------
// TextField (root)
// ---------------------------------------------------------------------------

/**
 * **M3 Text field.** Owns the focus and value state and the label animation, and shares them with its parts.
 *
 * Put a `TextFieldContainer` (the box) and an optional `TextFieldSupportingText` inside it.
 *
 * @example
 * ```tsx
 * <TextField variant="outlined">
 *   <TextFieldContainer>
 *     <TextFieldLeading>
 *       <Icon name="search" />
 *     </TextFieldLeading>
 *     <TextFieldInput value={query} onChangeText={setQuery} />
 *     <TextFieldLabel>Search</TextFieldLabel>
 *   </TextFieldContainer>
 *   <TextFieldSupportingText>Type a name</TextFieldSupportingText>
 * </TextField>
 * ```
 */
function TextField({ variant = 'filled', error = false, disabled = false, style, children }: TextFieldProps) {
  const inputRef = React.useRef<React.ComponentRef<typeof NativeTextInput>>(null);
  const [focused, setFocused] = React.useState(false);
  const [hasValue, setHasValue] = React.useState(false);
  const [labelText, setLabelText] = React.useState<string | undefined>(undefined);

  const progress = useSharedValue(0);
  const focusProgress = useSharedValue(0);
  const leadingInset = useSharedValue(0);
  const containerColor = useSharedValue('');
  const motion = useMotionConfig('fast');

  // The label floats while the field is focused or holds text. Spatial for the move, effects for the colors.
  React.useEffect(() => {
    progress.value = withSpring(focused || hasValue ? 1 : 0, motion.spatial.value);
  }, [focused, hasValue, progress, motion.spatial]);

  React.useEffect(() => {
    focusProgress.value = withSpring(focused ? 1 : 0, motion.effects.value);
  }, [focused, focusProgress, motion.effects]);

  const ctx = React.useMemo<TextFieldContextValue>(
    () => ({
      variant,
      error,
      disabled,
      focused,
      hasValue,
      setHasValue,
      setFocused,
      labelText,
      setLabelText,
      inputRef,
      progress,
      focusProgress,
      leadingInset,
      containerColor,
    }),
    [variant, error, disabled, focused, hasValue, labelText, progress, focusProgress, leadingInset, containerColor],
  );

  return (
    <TextFieldProvider value={ctx}>
      <View style={[styles.wrapper, style]}>{children}</View>
    </TextFieldProvider>
  );
}

// ---------------------------------------------------------------------------
// TextFieldContainer
// ---------------------------------------------------------------------------

/**
 * The box of the text field: the container color, the active indicator or outline, and the row that holds
 * the icons, the text and the label. A press focuses the input.
 *
 * It does not use `Surface`. The outlined label floats over the top edge, and `Surface` clips its content.
 * A text field also has none of what `Surface` adds: no shape morph, no elevation, and its focus indicator
 * is the active indicator, not a focus ring. The corner radius is static.
 */
function TextFieldContainer({ style, children, ...props }: TextFieldContainerProps) {
  const { variant, disabled, inputRef, containerColor } = useTextField();
  styles.useVariants({ variant, disabled });

  // The outlined label's notch has to match what is behind it.
  const flattened = React.useMemo(() => StyleSheet.flatten(style), [style]);
  const background = flattened?.backgroundColor ? String(flattened.backgroundColor) : '';
  React.useLayoutEffect(() => {
    containerColor.value = background;
  }, [containerColor, background]);

  return (
    <Pressable speed="fast" disabled={disabled} onPress={() => inputRef.current?.focus()} accessible={false} {...props}>
      <View style={[styles.container, style]}>
        {variant === 'filled' && !disabled && <HoverLayer />}
        <Indicator />
        {variant === 'filled' && disabled && <View style={styles.filledDisabledOverlay} pointerEvents="none" />}
        <Defaults value={disabled ? CONTAINER_DEFAULTS_DISABLED : CONTAINER_DEFAULTS}>
          <View style={styles.row}>{children}</View>
        </Defaults>
      </View>
    </Pressable>
  );
}

// -- Hover state layer (filled only) ------------------------------------------

// `StateLayer` also tints on press, and a press on a text field is the start of typing, so only hover is drawn.
function HoverLayer() {
  const interaction = useInteraction();
  const theme = useAnimatedTheme();
  const animatedStyle = useAnimatedStyle(() => {
    const t = theme.value;
    const hover = interaction ? interaction.effects.hover.value : 0;
    return { backgroundColor: t.scheme.onSurface, opacity: hover * t.state.hover };
  });
  return <Animated.View pointerEvents="none" style={[styles.hoverLayer, animatedStyle]} />;
}

// -- Active indicator (filled) and outline (outlined) --------------------------

function Indicator() {
  const { variant, error, disabled, focusProgress } = useTextField();
  const interaction = useInteraction();
  const theme = useAnimatedTheme();

  const animatedStyle = useAnimatedStyle(() => {
    const scheme = theme.value.scheme;
    const hover = interaction ? interaction.effects.hover.value : 0;
    const focus = focusProgress.value;
    const color = disabled ? scheme.onSurface : mixColors(getIndicatorColors(scheme, variant, error), hover, focus);

    // A border width is a layout property. It is on an absolute view that nothing flows around, so only
    // this view is laid out again.
    if (variant === 'filled') {
      return {
        borderBottomColor: color,
        borderBottomWidth: interpolate(focus, [0, 1], [REST_INDICATOR, FILLED_FOCUS_INDICATOR], Extrapolation.CLAMP),
        opacity: disabled ? theme.value.state.disabledContent : 1,
      };
    }
    return {
      borderColor: color,
      borderWidth: interpolate(focus, [0, 1], [REST_INDICATOR, OUTLINED_FOCUS_OUTLINE], Extrapolation.CLAMP),
      opacity: disabled ? OUTLINED_DISABLED_OUTLINE_OPACITY : 1,
    };
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[variant === 'filled' ? styles.underline : styles.outline, animatedStyle]}
    />
  );
}

// ---------------------------------------------------------------------------
// TextFieldLabel
// ---------------------------------------------------------------------------

/**
 * The label. It rests in the middle of the container and floats up when the field is focused or has text.
 * It is absolutely positioned, so it can sit anywhere in the container; put it last to draw it on top.
 */
function TextFieldLabel({ children, style }: TextFieldLabelProps) {
  const { variant, error, disabled, progress, focusProgress, leadingInset, containerColor, setLabelText } =
    useTextField();
  const interaction = useInteraction();

  // The label is not tied to the input by the platform, so the input takes its name from the label's text.
  const text = typeof children === 'string' ? children : undefined;
  React.useEffect(() => {
    setLabelText(text);
    return () => setLabelText(undefined);
  }, [text, setLabelText]);
  const theme = useAnimatedTheme();

  // Transforms and opacity only: the label scales from its resting size (body large) to its floating
  // size (body small) instead of animating a font size, which would lay the text out on every frame.
  const moveStyle = useAnimatedStyle(() => {
    const t = theme.value;
    const p = progress.value;
    const restX = PADDING_HORIZONTAL + leadingInset.value;
    const floatX = variant === 'filled' ? restX : PADDING_HORIZONTAL + LABEL_NOTCH_PADDING;
    const floatY = variant === 'filled' ? FILLED_FLOAT_CENTER - CONTAINER_HEIGHT / 2 : -CONTAINER_HEIGHT / 2;
    const floatScale = t.typography.body.small.fontSize / t.typography.body.large.fontSize;
    return {
      transform: [
        { translateX: interpolate(p, [0, 1], [restX, floatX]) },
        { translateY: interpolate(p, [0, 1], [0, floatY]) },
        { scale: interpolate(p, [0, 1], [1, floatScale], Extrapolation.CLAMP) },
      ],
    };
  });

  // The outlined label covers the outline behind it once it floats.
  const notchStyle = useAnimatedStyle(() => {
    if (variant !== 'outlined') return { backgroundColor: 'transparent' };
    const t = theme.value;
    const container = containerColor.value || t.scheme.surface;
    return {
      backgroundColor: interpolateColor(progress.value, [0, 1], ['#00000000', container]),
    };
  });

  const textStyle = useAnimatedStyle(() => {
    const t = theme.value;
    const hover = interaction ? interaction.effects.hover.value : 0;
    const color = disabled
      ? t.scheme.onSurface
      : mixColors(getLabelColors(t.scheme, variant, error), hover, focusProgress.value);
    return { color, opacity: disabled ? t.state.disabledContent : 1 };
  });

  return (
    <Animated.View style={[styles.labelWrapper, moveStyle]} pointerEvents="none">
      <Animated.View style={[styles.labelNotch, notchStyle]}>
        <Animated.Text style={[styles.labelText, style, textStyle]} numberOfLines={1}>
          {children}
        </Animated.Text>
      </Animated.View>
    </Animated.View>
  );
}

// ---------------------------------------------------------------------------
// Leading and trailing slots
// ---------------------------------------------------------------------------

/**
 * The decorative leading slot: an `Icon` in it takes the field's icon size and color, and is hidden from
 * screen readers. A pressable action belongs at the end of the row, as an `IconButton`.
 *
 * @example
 * ```tsx
 * <TextFieldLeading>
 *   <Icon name="search" />
 * </TextFieldLeading>
 * ```
 */
function TextFieldLeading({ style, children }: TextFieldLeadingProps) {
  const { disabled, leadingInset } = useTextField();

  // The label and the text start after the slot, which only the slot knows is there.
  React.useLayoutEffect(() => {
    leadingInset.value = LEADING_INSET;
    return () => {
      leadingInset.value = 0;
    };
  }, [leadingInset]);

  const frame = React.useMemo<HostFrame>(
    () => ({
      content: { icon: { color: disabled ? 'onSurface' : 'onSurfaceVariant', size: ICON_SIZE }, dimmed: disabled },
    }),
    [disabled],
  );

  return (
    <View style={[styles.leading, style]}>
      <HostFrame value={frame}>{children}</HostFrame>
    </View>
  );
}

/**
 * The decorative trailing slot: an `Icon` in it takes the field's icon size and color, the error color while
 * the field is in error, and is hidden from screen readers.
 *
 * @example
 * ```tsx
 * <TextFieldTrailing>
 *   <Icon name="error" />
 * </TextFieldTrailing>
 * ```
 */
function TextFieldTrailing({ style, children }: TextFieldTrailingProps) {
  const { disabled, error } = useTextField();

  const frame = React.useMemo<HostFrame>(
    () => ({ content: { icon: { color: getTrailingIconColor(error, disabled), size: ICON_SIZE }, dimmed: disabled } }),
    [error, disabled],
  );

  return (
    <View style={[styles.trailing, style]}>
      <HostFrame value={frame}>{children}</HostFrame>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Prefix, input and suffix
// ---------------------------------------------------------------------------

/** Text before the input, such as a currency symbol. */
function TextFieldPrefix({ children }: TextFieldAffixProps) {
  const { variant, disabled, focused, hasValue } = useTextField();
  styles.useVariants({ variant, disabled });
  if (!focused && !hasValue) return null;
  return (
    <Text variant="body" size="large" style={styles.affix}>
      {children}
    </Text>
  );
}

/** Text after the input, such as a unit or an email domain. */
function TextFieldSuffix({ children }: TextFieldAffixProps) {
  const { variant, disabled, focused, hasValue } = useTextField();
  styles.useVariants({ variant, disabled });
  if (!focused && !hasValue) return null;
  return (
    <Text variant="body" size="large" style={styles.affix}>
      {children}
    </Text>
  );
}

/**
 * The text input. Takes the props of a `TextInput`, and tells the field when it is focused and whether it
 * holds text, so the label knows when to float.
 */
function TextFieldInput({
  value,
  defaultValue,
  onChangeText,
  onFocus,
  onBlur,
  placeholder,
  style,
  ...props
}: TextFieldInputProps) {
  const { variant, error, disabled, focused, setFocused, setHasValue, labelText, progress, inputRef } = useTextField();
  styles.useVariants({ variant, disabled });

  // A controlled value or a `defaultValue` is text the user did not type, so the label has to know about it.
  const initial = value ?? defaultValue;
  // A field that starts with text is drawn with its label already floating, not springing up on mount.
  React.useLayoutEffect(() => {
    if (initial) progress.value = 1;
    // Mount only: later changes of the value move the label through the spring.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  React.useEffect(() => {
    if (initial !== undefined) setHasValue(initial.length > 0);
  }, [initial, setHasValue]);

  const handleChangeText = React.useCallback((text: string) => {
    setHasValue(text.length > 0);
    onChangeText?.(text);
  }, [onChangeText, setHasValue]);
  const handleFocus = React.useCallback((e: FocusEvent) => {
    setFocused(true);
    onFocus?.(e);
  }, [onFocus, setFocused]);
  const handleBlur = React.useCallback((e: FocusEvent) => {
    setFocused(false);
    onBlur?.(e);
  }, [onBlur, setFocused]);

  return (
    <UniTextInput
      ref={inputRef}
      value={value}
      defaultValue={defaultValue}
      onChangeText={handleChangeText}
      onFocus={handleFocus}
      onBlur={handleBlur}
      accessibilityLabel={labelText}
      // The placeholder would sit on top of the resting label, so it waits for the label to float.
      placeholder={focused ? placeholder : undefined}
      editable={!disabled}
      style={[styles.textInput, style]}
      uniProps={(theme) => ({
        cursorColor: error ? theme.scheme.error : theme.scheme.primary,
        selectionColor: error ? theme.scheme.error : theme.scheme.primary,
        placeholderTextColor: theme.scheme.onSurfaceVariant,
      })}
      {...props}
    />
  );
}

// ---------------------------------------------------------------------------
// TextFieldSupportingText
// ---------------------------------------------------------------------------

/** Text under the container: a hint, or the message that goes with the error state. */
function TextFieldSupportingText({ children }: TextFieldSupportingTextProps) {
  const { disabled, error } = useTextField();
  styles.useVariants({ disabled, error });

  return (
    <Text variant="body" size="small" style={styles.supportingText}>
      {children}
    </Text>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create((theme) => ({
  wrapper: {
    width: '100%',
  },

  // -- Container --
  container: {
    minHeight: CONTAINER_HEIGHT,
    position: 'relative',

    variants: {
      variant: {
        // md.comp.filled-text-field.container.shape: extra-small, top corners
        filled: {
          backgroundColor: theme.scheme.surfaceContainerHighest,
          borderTopLeftRadius: theme.shape.xsmall,
          borderTopRightRadius: theme.shape.xsmall,
        },
        outlined: {
          borderRadius: theme.shape.xsmall,
        },
      },
    },
  },

  // md.comp.filled-text-field.hover.state-layer
  hoverLayer: {
    ...StyleSheet.absoluteFillObject,
    borderTopLeftRadius: theme.shape.xsmall,
    borderTopRightRadius: theme.shape.xsmall,
  },

  // -- Active indicator (filled) and outline (outlined) --
  underline: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },

  outline: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: theme.shape.xsmall,
  },

  // md.comp.filled-text-field.disabled.container: on-surface at 0.04
  filledDisabledOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.scheme.onSurface,
    opacity: 0.04,
    borderTopLeftRadius: theme.shape.xsmall,
    borderTopRightRadius: theme.shape.xsmall,
  },

  // -- Content row --
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: CONTAINER_HEIGHT,
    paddingHorizontal: PADDING_HORIZONTAL,
  },

  // -- Label --
  // Fills the container height, so a centered label rests in the middle and scales from its start edge.
  labelWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: CONTAINER_HEIGHT,
    justifyContent: 'center',
    alignItems: 'flex-start',
    transformOrigin: 'left center',
  },

  // Space around the text for the outline's notch, taken back by the negative margin so the text stays put.
  labelNotch: {
    paddingHorizontal: LABEL_NOTCH_PADDING,
    marginStart: -LABEL_NOTCH_PADDING,
  },

  // The resting size. The move style scales it down to body small.
  labelText: {
    ...theme.typography.body.large,
    lineHeight: undefined,
  },

  // -- Input and affixes --
  // A filled field puts its text at the bottom, under the floating label. An outlined one centers it.
  textInput: {
    flex: 1,
    color: theme.scheme.onSurface,
    ...theme.typography.body.large,
    lineHeight: undefined,
    minHeight: 24,
    paddingVertical: 0,
    margin: 0,

    variants: {
      variant: {
        filled: { alignSelf: 'flex-end', marginBottom: FILLED_TEXT_BOTTOM },
        outlined: { alignSelf: 'center' },
      },
      disabled: {
        true: { color: theme.scheme.onSurface, opacity: theme.state.disabledContent },
        false: {},
      },
    },
  },

  // md.comp.filled-text-field.input-text.prefix.color
  affix: {
    color: theme.scheme.onSurfaceVariant,

    variants: {
      variant: {
        filled: { alignSelf: 'flex-end', marginBottom: FILLED_TEXT_BOTTOM },
        outlined: { alignSelf: 'center' },
      },
      disabled: {
        true: { color: theme.scheme.onSurface, opacity: theme.state.disabledContent },
        false: {},
      },
    },
  },

  // -- Leading and trailing slots --
  leading: {
    alignSelf: 'center',
    marginStart: -ICON_PULL,
    marginEnd: ICON_TEXT_GAP,
  },

  trailing: {
    alignSelf: 'center',
    marginStart: ICON_TEXT_GAP,
    marginEnd: -ICON_PULL,
  },

  // -- Supporting text --
  supportingText: {
    paddingTop: SUPPORTING_TEXT_TOP_PADDING,
    paddingHorizontal: PADDING_HORIZONTAL,
    color: theme.scheme.onSurfaceVariant,

    variants: {
      error: {
        true: { color: theme.scheme.error },
        false: {},
      },
      disabled: {
        true: { color: theme.scheme.onSurface, opacity: theme.state.disabledContent },
        false: {},
      },
    },
  },
}));

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

TextField.displayName = 'TextField';
TextFieldContainer.displayName = 'TextFieldContainer';
TextFieldLabel.displayName = 'TextFieldLabel';
TextFieldLeading.displayName = 'TextFieldLeading';
TextFieldTrailing.displayName = 'TextFieldTrailing';
TextFieldPrefix.displayName = 'TextFieldPrefix';
TextFieldSuffix.displayName = 'TextFieldSuffix';
TextFieldInput.displayName = 'TextFieldInput';
TextFieldSupportingText.displayName = 'TextFieldSupportingText';

export type {
  TextFieldAffixProps,
  TextFieldContainerProps,
  TextFieldInputProps,
  TextFieldLabelProps,
  TextFieldLeadingProps,
  TextFieldProps,
  TextFieldSupportingTextProps,
  TextFieldTrailingProps,
  TextFieldVariant,
};
export {
  TextField,
  TextFieldContainer,
  TextFieldInput,
  TextFieldLabel,
  TextFieldLeading,
  TextFieldPrefix,
  TextFieldSuffix,
  TextFieldSupportingText,
  TextFieldTrailing,
  useTextField,
};
