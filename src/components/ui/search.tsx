/// Material Design Search
/// Overview: https://m3.material.io/components/search/overview
/// Specs: https://m3.material.io/components/search/specs
/// Guidelines: https://m3.material.io/components/search/guidelines
/// Accessibility: https://m3.material.io/components/search/accessibility

import React from 'react';
import {
  Modal,
  Platform,
  type StyleProp,
  TextInput as NativeTextInput,
  type TextInputProps,
  type TextStyle,
  useWindowDimensions,
  View,
  type ViewStyle,
} from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { StyleSheet, UnistylesRuntime, withUnistyles } from 'react-native-unistyles';
import { scheduleOnRN } from 'react-native-worklets';

import { Pressable, type PressableProps, type TapEvent } from '@/components/custom/pressable';
import { StateLayer } from '@/components/custom/state-layer';
import { Surface } from '@/components/custom/surface';
import { Icon } from '@/components/ui/icon';
import { IconButton, type IconButtonProps } from '@/components/ui/icon-button';
import { Text } from '@/components/ui/text';
import { useControllableState } from '@/hooks/use-controllable-state';
import { useMotionConfig } from '@/hooks/use-motion-config';
import { createComponentContext } from '@/utilities/create-component-context';
import { type ComponentDefaults, Defaults } from '@/utilities/defaults';
import { HostFrame } from '@/utilities/host-frame';

// Themed TextInput: cursor, selection and placeholder colors follow theme changes without a re-render.
const UniTextInput = withUnistyles(NativeTextInput);

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** Where the expanded search shows its results: over the whole screen, or in a dropdown under the bar. */
type SearchLayout = 'full-screen' | 'docked';

type SearchProps = {
  /**
   * Whether the search view is open (expanded). Pass it with `onOpenChange` to control the state.
   */
  open?: boolean;
  /**
   * Initial open state when `open` is not passed.
   * @default false
   */
  defaultOpen?: boolean;
  /** Called when the view opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /**
   * Layout of the expanded view.
   * @default 'full-screen'
   */
  layout?: SearchLayout;
  /**
   * Whether the search bar is disabled. A disabled bar cannot open, and the icon buttons in it are disabled.
   * @default false
   */
  disabled?: boolean;
  /**
   * Style applied to the wrapper around the bar. It applies after the animated horizontal margin
   * (24dp collapsed, 12dp expanded), so a `marginHorizontal` here replaces the animation.
   */
  style?: StyleProp<ViewStyle>;
  /** `SearchBar` and `SearchView`. */
  children: React.ReactNode;
};

type SearchBarProps = Omit<PressableProps, 'disabled' | 'style' | 'children'> & {
  /** Style applied to the bar container (background, padding and layout overrides). */
  style?: StyleProp<ViewStyle>;
  /**
   * Label announced for the bar. Use the placeholder text.
   * @default 'Search'
   */
  accessibilityLabel?: string;
  /** `SearchLeading`, `SearchInput` and icon buttons. */
  children: React.ReactNode;
};

type SearchViewProps = {
  /** `SearchHeader` and `SearchContent`. */
  children: React.ReactNode;
};

type SearchHeaderProps = {
  /** Style applied to the header row. */
  style?: StyleProp<ViewStyle>;
  /** `SearchBack`, `SearchInput` and icon buttons. */
  children: React.ReactNode;
};

type SearchBackProps = Omit<IconButtonProps, 'children'> & {
  /**
   * Label announced for the back button.
   * @default 'Back'
   */
  accessibilityLabel?: string;
};

type SearchLeadingProps = {
  /** Style applied to the slot's container, for size and layout. */
  style?: StyleProp<ViewStyle>;
  /** A bare `Icon`. */
  children: React.ReactNode;
};

// `placeholder` is the `TextInput` prop, defaulting to 'Search'. In the bar it is the text of the collapsed search,
// shown when there is no `value`.
type SearchInputProps = Omit<TextInputProps, 'style' | 'editable'> & {
  /**
   * Focus the input when the view opens. Only applies inside a `SearchHeader`.
   * @default true
   */
  autoFocus?: boolean;
  /** Style applied to the text input. */
  style?: StyleProp<TextStyle>;
};

type SearchContentProps = {
  /** Suggestions or results. */
  children: React.ReactNode;
  /** Style applied to the content container. */
  style?: StyleProp<ViewStyle>;
};

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

type SearchContextValue = {
  /** Whether the view is open. */
  open: boolean;
  /** Whether the overlay is mounted: true while open and until the close animation ends. */
  mounted: boolean;
  disabled: boolean;
  layout: SearchLayout;
  /** Measures the bar, then opens the view. */
  expand: () => void;
  collapse: () => void;
  /** 0 collapsed, 1 expanded. Drives the margin, the header translation and the fades. */
  progress: SharedValue<number>;
  /** Distance from the expanded position of the header down to the bar, set when the view opens. */
  offsetY: SharedValue<number>;
};

const [SearchProvider, useSearch] = createComponentContext<SearchContextValue>('Search');

// What a bar row or a header row tells the parts inside it.
type SearchRowContextValue = {
  /** True inside the header, where the input is editable. */
  expanded: boolean;
  /** Whether a `SearchLeading` or back button is present, which changes where the text starts. */
  hasLeading: boolean;
  /** Counts one more leading part, and returns the function that takes it back. */
  registerLeading: () => () => void;
};

const [SearchRowProvider, useSearchRow] = createComponentContext<SearchRowContextValue>('SearchRow');

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

// md.comp.search-view.contained.full-screen.bar.container.height
const BAR_HEIGHT = 56;
const ICON_SIZE = 24;
// md.comp.search-bar.contained.leading-space and .trailing-space (space50)
const BAR_PADDING = 4;
// md.comp.search-bar.contained.icon-label.gap (space50)
const ICON_LABEL_GAP = 4;
// md.comp.search-bar.contained.no-actions.leading-space (space200) less BAR_PADDING
const NO_LEADING_INSET = 12;
// md.comp.search-bar.contained.leading-margin (space300), and the view's (space150) when expanded
const COLLAPSED_MARGIN = 24;
const EXPANDED_MARGIN = 12;
const BAR_ELEVATION = 3;
const SCRIM_OPACITY = 0.32;
// md.comp.search-view.contained.docked.bar-results.gap (space25)
const DOCKED_BAR_RESULTS_GAP = 2;
const DOCKED_MIN_WIDTH = 360;
const DOCKED_MAX_WIDTH = 720;
const DOCKED_MIN_HEIGHT = 240;
const EXPANDED_TOP_INSET = 4;

// The icon buttons the bar and the header place: small and standard, as the spec draws them. Module-level so the
// provider's value keeps its identity. Scoped to the two rows, so a button in the results keeps its own look.
const ROW_DEFAULTS: Partial<ComponentDefaults> = { iconButton: { size: 'small', variant: 'standard' } };
const ROW_DEFAULTS_DISABLED: Partial<ComponentDefaults> = {
  iconButton: { size: 'small', variant: 'standard', disabled: true },
};

// The leading icon button is `on-surface`, where the trailing ones keep the `on-surface-variant` of a standard
// icon button. So the color is set by the two leading parts and not by the rows.
// md.comp.search-bar.leading-icon.color, md.comp.search-view.header.leading-icon.color
const LEADING_DEFAULTS: Partial<ComponentDefaults> = { iconButton: { standardColor: 'onSurface' } };

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Horizontal margin of the bar and the header, 24dp collapsed and 12dp expanded.
 * A layout property on purpose: the bar grows, so its neighbours must reflow.
 */
function useMarginStyle(progress: SharedValue<number>) {
  return useAnimatedStyle(() => ({
    marginHorizontal: interpolate(progress.value, [0, 1], [COLLAPSED_MARGIN, EXPANDED_MARGIN], Extrapolation.CLAMP),
  }));
}

/** Tells the row that a leading slot or back button is there, so the input does not add its own inset. */
function useLeadingRegistration() {
  const { registerLeading } = useSearchRow();
  React.useLayoutEffect(() => registerLeading(), [registerLeading]);
}

// ---------------------------------------------------------------------------
// Search (root)
// ---------------------------------------------------------------------------

/**
 * **M3 Search.** Owns the open state and the expand and collapse motion, and shares them with its parts.
 *
 * Put a `SearchBar` (the collapsed pill) and a `SearchView` (the expanded overlay) inside it.
 * The bar and the view's header each hold their own `SearchInput`, because the bar shows a
 * placeholder and the header holds the text field.
 *
 * @example
 * ```tsx
 * <Search open={open} onOpenChange={setOpen}>
 *   <SearchBar>
 *     <SearchLeading>
 *       <Icon name="search" />
 *     </SearchLeading>
 *     <SearchInput placeholder="Search" />
 *   </SearchBar>
 *   <SearchView>
 *     <SearchHeader>
 *       <SearchBack />
 *       <SearchInput value={query} onChangeText={setQuery} />
 *     </SearchHeader>
 *     <SearchContent>…</SearchContent>
 *   </SearchView>
 * </Search>
 * ```
 */
function Search({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  layout = 'full-screen',
  disabled = false,
  style,
  children,
}: SearchProps) {
  const [open, setOpen] = useControllableState({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  const [mounted, setMounted] = React.useState(open);
  const barRef = React.useRef<React.ComponentRef<typeof View>>(null);
  // Set when a press measured the bar before opening, so the effect does not measure a second time.
  const measuredByPress = React.useRef(false);

  // M3 Expressive: the contained search bar moves on the fast spatial spring (md.comp.search-bar.contained.motion.spring).
  const motion = useMotionConfig('fast');
  const progress = useSharedValue(open ? 1 : 0);
  const offsetY = useSharedValue(0);

  // The header starts over the bar and moves up to its place under the status bar.
  const measureBar = React.useCallback((onMeasured?: () => void) => {
    barRef.current?.measure((_x, _y, _width, _height, _pageX, pageY) => {
      offsetY.value = pageY - (UnistylesRuntime.insets.top + EXPANDED_TOP_INSET);
      onMeasured?.();
    });
  }, [offsetY]);

  React.useEffect(() => {
    if (open) {
      setMounted(true);
      // Opened from outside (`open` or `defaultOpen`): no press measured the bar, so measure it here.
      if (!measuredByPress.current) measureBar();
      measuredByPress.current = false;
      progress.value = withSpring(1, motion.spatial.value);
    } else {
      progress.value = withSpring(0, motion.spatial.value, (finished) => {
        'worklet';
        if (finished) scheduleOnRN(setMounted, false);
      });
    }
  }, [open, progress, motion.spatial, measureBar]);

  const collapse = React.useCallback(() => setOpen(false), [setOpen]);

  const expand = React.useCallback(() => {
    if (disabled) return;
    measuredByPress.current = true;
    measureBar(() => setOpen(true));
  }, [disabled, measureBar, setOpen]);

  const ctx = React.useMemo<SearchContextValue>(
    () => ({ open, mounted, disabled, layout, expand, collapse, progress, offsetY }),
    [open, mounted, disabled, layout, expand, collapse, progress, offsetY],
  );

  const marginStyle = useMarginStyle(progress);

  return (
    <SearchProvider value={ctx}>
      <View ref={barRef} collapsable={false}>
        <Animated.View style={[marginStyle, style]}>{children}</Animated.View>
      </View>
    </SearchProvider>
  );
}

// ---------------------------------------------------------------------------
// SearchRowScope (internal): what the bar and the header share for their parts
// ---------------------------------------------------------------------------

function SearchRowScope({ expanded, children }: { expanded: boolean; children: React.ReactNode }) {
  const { disabled } = useSearch();
  // A count, not a flag, so the row still knows about one leading part when another unmounts.
  const [leadingCount, setLeadingCount] = React.useState(0);
  const registerLeading = React.useCallback(() => {
    setLeadingCount((count) => count + 1);
    return () => setLeadingCount((count) => count - 1);
  }, []);
  const ctx = React.useMemo<SearchRowContextValue>(
    () => ({ expanded, hasLeading: leadingCount > 0, registerLeading }),
    [expanded, leadingCount, registerLeading],
  );
  return (
    <Defaults value={disabled ? ROW_DEFAULTS_DISABLED : ROW_DEFAULTS}>
      <SearchRowProvider value={ctx}>{children}</SearchRowProvider>
    </Defaults>
  );
}

// ---------------------------------------------------------------------------
// SearchBar
// ---------------------------------------------------------------------------

/**
 * The collapsed search bar. A press opens the view.
 *
 * Holds `SearchLeading`, `SearchInput` (shown as the placeholder) and any trailing icon buttons.
 */
function SearchBar({ style, children, accessibilityLabel = 'Search', onPress, ...props }: SearchBarProps) {
  const { open, disabled, expand } = useSearch();

  const handlePress = React.useCallback((e: TapEvent) => {
    expand();
    onPress?.(e);
  }, [expand, onPress]);

  return (
    <Pressable
      speed="fast"
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="search"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled, expanded: open }}
      // RN Web does not read `accessibilityState`, so the web attribute is set by hand.
      {...(Platform.OS === 'web' && { 'aria-expanded': open })}
      {...props}
    >
      <Surface shape="full" elevation={disabled ? 0 : BAR_ELEVATION} style={[searchStyles.bar, style]}>
        <StateLayer color="onSurface" disabled={disabled} />
        <SearchRowScope expanded={false}>{children}</SearchRowScope>
      </Surface>
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// SearchView
// ---------------------------------------------------------------------------

/**
 * The expanded view: the overlay with the header and the results. It renders nothing while the search is
 * closed, and stays until the close animation ends.
 */
function SearchView({ children }: SearchViewProps) {
  const { mounted, layout } = useSearch();
  if (!mounted) return null;
  return layout === 'full-screen' ? <FullScreenView>{children}</FullScreenView> : <DockedView>{children}</DockedView>;
}

function FullScreenView({ children }: SearchViewProps) {
  const { progress, collapse } = useSearch();
  const fadeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [0, 1], Extrapolation.CLAMP),
  }));
  return (
    // RN Modal for the overlay, as the other overlays here do: the library has no portal host yet.
    <Modal transparent visible onRequestClose={collapse} statusBarTranslucent>
      <Animated.View style={[searchStyles.fullScreen, fadeStyle]}>{children}</Animated.View>
    </Modal>
  );
}

function DockedView({ children }: SearchViewProps) {
  const { progress, collapse } = useSearch();
  const scrimStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [0, SCRIM_OPACITY], Extrapolation.CLAMP),
  }));
  return (
    <Modal transparent visible onRequestClose={collapse} statusBarTranslucent>
      <Pressable
        style={StyleSheet.absoluteFillObject}
        onPress={collapse}
        accessibilityRole="button"
        accessibilityLabel="Close search"
      >
        <Animated.View style={[searchStyles.scrim, scrimStyle]} />
      </Pressable>
      <View style={searchStyles.dockedAnchor} pointerEvents="box-none">
        {children}
      </View>
    </Modal>
  );
}

// ---------------------------------------------------------------------------
// SearchHeader
// ---------------------------------------------------------------------------

/**
 * The pill at the top of the expanded view. It starts over the collapsed bar and moves up to its place.
 *
 * Holds `SearchBack`, `SearchInput` (the text field) and any trailing icon buttons.
 */
function SearchHeader({ style, children }: SearchHeaderProps) {
  const { progress, offsetY } = useSearch();
  const marginStyle = useMarginStyle(progress);
  const translateStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (1 - progress.value) * offsetY.value }],
  }));
  return (
    <Animated.View style={[marginStyle, translateStyle]}>
      <SearchRowScope expanded>
        <View style={[searchStyles.header, style]}>{children}</View>
      </SearchRowScope>
    </Animated.View>
  );
}

// ---------------------------------------------------------------------------
// SearchBack
// ---------------------------------------------------------------------------

/** The back button of the header. It closes the view. */
function SearchBack({ accessibilityLabel = 'Back', onPress, ...props }: SearchBackProps) {
  const { collapse } = useSearch();
  useLeadingRegistration();

  const handlePress = React.useCallback((e: TapEvent) => {
    collapse();
    onPress?.(e);
  }, [collapse, onPress]);

  return (
    <Defaults value={LEADING_DEFAULTS}>
      <IconButton accessibilityLabel={accessibilityLabel} onPress={handlePress} {...props}>
        <Icon name="arrow_back" />
      </IconButton>
    </Defaults>
  );
}

// ---------------------------------------------------------------------------
// SearchLeading
// ---------------------------------------------------------------------------

/**
 * The leading slot of the bar: an `Icon` in it takes the leading icon size and color, and is hidden from
 * screen readers. For a pressable leading icon, put an `IconButton` in the slot: it takes the leading color.
 *
 * @example
 * ```tsx
 * <SearchLeading>
 *   <Icon name="search" />
 * </SearchLeading>
 * ```
 */
function SearchLeading({ style, children }: SearchLeadingProps) {
  const { disabled } = useSearch();
  useLeadingRegistration();

  // md.comp.search-bar.leading-icon.color
  const frame = React.useMemo<HostFrame>(
    () => ({ content: { icon: { color: 'onSurface', size: ICON_SIZE }, dimmed: disabled } }),
    [disabled],
  );

  return (
    <View style={[searchStyles.leading, style]}>
      <Defaults value={LEADING_DEFAULTS}>
        <HostFrame value={frame}>{children}</HostFrame>
      </Defaults>
    </View>
  );
}

// ---------------------------------------------------------------------------
// SearchInput
// ---------------------------------------------------------------------------

/**
 * In the bar it is the placeholder text (or the current `value`). In the header it is the text input.
 * Takes the props of a `TextInput`.
 */
function SearchInput({ placeholder = 'Search', value, autoFocus = true, style, ...props }: SearchInputProps) {
  const { disabled } = useSearch();
  const { expanded, hasLeading } = useSearchRow();
  const inputRef = React.useRef<React.ComponentRef<typeof NativeTextInput>>(null);

  // The view's modal needs a moment before it can take focus.
  React.useEffect(() => {
    if (expanded && autoFocus) {
      const timer = setTimeout(() => inputRef.current?.focus(), 100);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [expanded, autoFocus]);

  // The text starts 16dp from the edge without a leading icon, and one gap after it with one.
  const inset = hasLeading ? undefined : searchStyles.noLeadingInset;

  if (!expanded) {
    return (
      <View style={[searchStyles.input, inset]}>
        <Text
          variant="body"
          size="large"
          style={[searchStyles.placeholderText, disabled && searchStyles.disabledContent]}
          numberOfLines={1}
        >
          {value ? value : placeholder}
        </Text>
      </View>
    );
  }

  return (
    <View style={[searchStyles.input, inset]}>
      <UniTextInput
        ref={inputRef}
        value={value}
        placeholder={placeholder}
        editable={!disabled}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
        style={[searchStyles.textInput, style]}
        uniProps={(theme) => ({
          placeholderTextColor: theme.scheme.onSurfaceVariant,
          cursorColor: theme.scheme.primary,
          selectionColor: theme.scheme.primary,
        })}
        {...props}
      />
    </View>
  );
}

// ---------------------------------------------------------------------------
// SearchContent
// ---------------------------------------------------------------------------

/**
 * The results area of the expanded view. Full screen it fills the rest of the screen,
 * and docked it is a dropdown under the header.
 */
function SearchContent({ children, style }: SearchContentProps) {
  const { layout } = useSearch();
  if (layout === 'docked') return <DockedContent style={style}>{children}</DockedContent>;
  return <View style={[searchStyles.content, style]}>{children}</View>;
}

function DockedContent({ children, style }: SearchContentProps) {
  const { progress } = useSearch();
  // Called here and not in `SearchContent`, which has no use for the window height in a full-screen layout.
  const { height: screenHeight } = useWindowDimensions();
  const marginStyle = useMarginStyle(progress);
  const fadeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [0, 1], Extrapolation.CLAMP),
  }));
  // md.comp.search-view: docked height is at most 2/3 of the screen, bar included.
  const maxHeight = Math.floor((screenHeight * 2) / 3) - BAR_HEIGHT - DOCKED_BAR_RESULTS_GAP;

  return (
    <Animated.View style={[searchStyles.dockedDropdown, fadeStyle, { maxHeight }]}>
      <Animated.View style={[searchStyles.dockedDropdownInner, marginStyle, style]}>{children}</Animated.View>
    </Animated.View>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const searchStyles = StyleSheet.create((theme, rt) => ({
  // -- Collapsed bar --
  bar: {
    height: BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: ICON_LABEL_GAP,
    paddingHorizontal: BAR_PADDING,
    backgroundColor: theme.scheme.surfaceContainerHigh,
  },

  leading: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },

  disabledContent: {
    color: theme.scheme.onSurface,
    opacity: theme.state.disabledContent,
  },

  // -- Input --
  input: {
    flex: 1,
    justifyContent: 'center',
  },

  noLeadingInset: {
    marginStart: NO_LEADING_INSET,
  },

  // md.comp.search-bar.supporting-text.color
  placeholderText: {
    color: theme.scheme.onSurfaceVariant,
  },

  // md.comp.search-view.header.input-text.color
  textInput: {
    flex: 1,
    height: '100%',
    color: theme.scheme.onSurface,
    ...theme.typography.body.large,
    lineHeight: undefined,
    padding: 0,
  },

  // -- Expanded header: a plain pill, nothing in it presses --
  header: {
    height: BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: ICON_LABEL_GAP,
    paddingHorizontal: BAR_PADDING,
    backgroundColor: theme.scheme.surfaceContainerHigh,
    borderRadius: theme.shape.full,
  },

  // -- Full-screen layout --
  fullScreen: {
    ...StyleSheet.absoluteFillObject,
    // md.comp.search-view.contained.background.color
    backgroundColor: theme.scheme.surfaceContainerLow,
    paddingTop: rt.insets.top + EXPANDED_TOP_INSET,
  },

  content: {
    flex: 1,
  },

  // -- Docked layout --
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.scheme.scrim,
  },

  dockedAnchor: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-start',
    paddingTop: rt.insets.top + EXPANDED_TOP_INSET,
  },

  dockedDropdown: {
    marginTop: DOCKED_BAR_RESULTS_GAP,
  },

  dockedDropdownInner: {
    backgroundColor: theme.scheme.surfaceContainerHigh,
    // md.comp.search-view.contained.docked.results.shape
    borderRadius: theme.shape.medium,
    minWidth: DOCKED_MIN_WIDTH,
    maxWidth: DOCKED_MAX_WIDTH,
    minHeight: DOCKED_MIN_HEIGHT,
    overflow: 'hidden',
  },
}));

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

Search.displayName = 'Search';
SearchRowScope.displayName = 'SearchRowScope';
FullScreenView.displayName = 'SearchFullScreenView';
DockedView.displayName = 'SearchDockedView';
DockedContent.displayName = 'SearchDockedContent';
SearchBar.displayName = 'SearchBar';
SearchView.displayName = 'SearchView';
SearchHeader.displayName = 'SearchHeader';
SearchBack.displayName = 'SearchBack';
SearchLeading.displayName = 'SearchLeading';
SearchInput.displayName = 'SearchInput';
SearchContent.displayName = 'SearchContent';

export type {
  SearchBackProps,
  SearchBarProps,
  SearchContentProps,
  SearchHeaderProps,
  SearchInputProps,
  SearchLayout,
  SearchLeadingProps,
  SearchProps,
  SearchViewProps,
};
export {
  Search,
  SearchBack,
  SearchBar,
  SearchContent,
  SearchHeader,
  SearchInput,
  SearchLeading,
  SearchView,
  useSearch,
};
