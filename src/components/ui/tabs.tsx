/// Material Design Tabs
/// Overview: https://m3.material.io/components/tabs/overview
/// Specs: https://m3.material.io/components/tabs/specs
/// Guidelines: https://m3.material.io/components/tabs/guidelines
/// Accessibility: https://m3.material.io/components/tabs/accessibility

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import {
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  Platform,
  ScrollView,
  type StyleProp,
  View,
  type ViewProps,
  type ViewStyle,
} from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { StyleSheet, UnistylesRuntime } from 'react-native-unistyles';

import { Pressable, type PressableProps, type TapEvent } from '@/components/custom/pressable';
import { StateLayer } from '@/components/custom/state-layer';
import { type FocusRing, Surface } from '@/components/custom/surface';
import { Divider } from '@/components/ui/divider';
import type { TextProps } from '@/components/ui/text';
import { useMotionConfig } from '@/hooks/use-motion-config';
import type { Scheme } from '@/theme/scheme';
import { childGuard } from '@/utilities/children';
import { ContentAmbient } from '@/utilities/content';
import { createComponentContext } from '@/utilities/create-component-context';
import { EdgesAmbient } from '@/utilities/edges';
import { SelectionAmbient, type SelectionGroup, useSelectionGroup, useSelectionItem } from '@/utilities/selection';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** Tab bar variant — determines the content layout, the colors and the active indicator. */
type TabVariant = 'primary' | 'secondary';

type TabsProps = Omit<ViewProps, 'style'> & {
  ref?: React.Ref<React.ComponentRef<typeof View>>;

  /** Value of the active tab (controlled). A value that matches no tab shows no indicator. */
  value?: string;

  /** Value of the tab that is active at first (uncontrolled). */
  defaultValue?: string;

  /** Called when another tab becomes active. */
  onValueChange?: (value: string) => void;

  /**
   * `'primary'` stacks a tab's icon over its text, and its indicator is as wide as the content.
   * `'secondary'` puts them in a row, and its indicator is as wide as the tab.
   * @default 'primary'
   */
  variant?: TabVariant;

  /**
   * Tabs take the width of their content and the row scrolls. Without it they share the width equally.
   * @default false
   */
  scrollable?: boolean;

  /** Style applied to the container around the tabs and the divider. */
  style?: StyleProp<ViewStyle>;

  /** Style applied to the active indicator. */
  indicatorStyle?: StyleProp<ViewStyle>;

  /** Style applied to the divider under the tabs. */
  dividerStyle?: StyleProp<ViewStyle>;
};

type TabProps = Omit<PressableProps, 'disabled' | 'style'> & {
  /** Identifies the tab within its `Tabs`. Unique among its siblings. */
  value: string;

  /** Style applied to the root Pressable. */
  style?: StyleProp<ViewStyle>;

  /** Style applied to the visible tab (the Surface): its height, padding and background. */
  containerStyle?: StyleProp<ViewStyle>;
};

type TabLayout = { x: number; width: number };

/** What a tab reports about itself. The tab owns the object and writes its measurements into it. */
type TabMeasure = {
  /** The view around the pressable, which is what sits in the row. */
  node: React.ComponentRef<typeof View> | null;
  /** Where that view sits in the row. */
  layout?: TabLayout;
  /** Width of the icon and text. */
  contentWidth?: number;
};

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

type TabsContextValue = {
  selection: SelectionGroup | null;
  variant: TabVariant;
  scrollable: boolean;
  /** Adds a tab's measurements under its value. Returns the function that removes them. */
  register: (value: string, tab: TabMeasure) => () => void;
  /** Called by a tab after it wrote a new measurement. */
  syncIndicator: () => void;
};

const [TabsProvider, useTabs] = createComponentContext<TabsContextValue>('Tabs');

// ---------------------------------------------------------------------------
// Constants and helpers
// ---------------------------------------------------------------------------

/** md.comp.primary-navigation-tab.container.height. A taller content, such as an icon over text, grows the tab. */
const CONTAINER_MIN_HEIGHT = 48;

/**
 * Brings a primary tab with a 24dp icon over a 20dp label line to 64dp
 * (md.comp.primary-navigation-tab.with-icon-and-label-text.container.height).
 */
const PRIMARY_PADDING_VERTICAL = 10;

/** md.comp.*-navigation-tab.with-icon.icon.size */
const ICON_SIZE = 24;

/** Gap between an inline icon and its text (secondary). */
const INLINE_ICON_TEXT_GAP = 8;

/** Padding on each side of a scrollable tab. */
const SCROLLABLE_PADDING_HORIZONTAL = 24;

/** Space before the first scrollable tab, which shows that the row scrolls. */
const SCROLLABLE_START_OFFSET = 52;

/** md.comp.primary-navigation-tab.active-indicator.height */
const PRIMARY_INDICATOR_HEIGHT = 3;

/** md.comp.secondary-navigation-tab.active-indicator.height */
const SECONDARY_INDICATOR_HEIGHT = 2;

/** The primary indicator stops this far inside each side of the tab's content. */
const PRIMARY_INDICATOR_INSET = 2;

/** Shortest primary indicator. */
const PRIMARY_INDICATOR_MIN_WIDTH = 24;

/** Radius of the indicator's top corners. */
const INDICATOR_CORNER_RADIUS = 3;

/** M3 spec: more fixed tabs than this are too tight. */
const MAX_FIXED_TABS = 4;

/**
 * md.comp.*-navigation-tab.focus.indicator: `secondary`, with md.sys.state.focus-indicator.inner-offset.
 * Inward, because the tab's surface sits against its neighbours.
 */
const TAB_FOCUS: FocusRing = { color: 'secondary', width: 3, offset: -3 };

/** Icon and text color of the active tab. An inactive tab is `onSurfaceVariant` in both variants. */
const ACTIVE_CONTENT_COLOR: Record<TabVariant, keyof Scheme> = {
  primary: 'primary',
  secondary: 'onSurface',
};

/** Where the indicator goes for a tab, or `undefined` while the tab is not measured yet. */
function getIndicatorTarget({ layout, contentWidth }: TabMeasure, variant: TabVariant): TabLayout | undefined {
  if (layout === undefined) return undefined;
  if (variant === 'secondary') return layout;
  if (contentWidth === undefined) return undefined;
  const width = Math.max(PRIMARY_INDICATOR_MIN_WIDTH, contentWidth - 2 * PRIMARY_INDICATOR_INSET);
  return { x: layout.x + (layout.width - width) / 2, width };
}

type TabListKeyEvent = Parameters<NonNullable<ViewProps['onKeyDown']>>[0];

/** What the tab list's DOM element offers on web. */
type TabListElement = { querySelectorAll: (selector: string) => ArrayLike<{ focus: () => void }> };

function isTabListElement(node: unknown): node is TabListElement {
  return typeof node === 'object' && node !== null && 'querySelectorAll' in node;
}

/** Web: the arrow keys move focus to the neighbouring tab, without wrapping around. */
function moveTabFocus(event: TabListKeyEvent) {
  const { key } = event.nativeEvent;
  if (key !== 'ArrowLeft' && key !== 'ArrowRight') return;
  const list: unknown = event.currentTarget;
  if (!isTabListElement(list)) return;
  const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
  const index = tabs.findIndex((tab: unknown) => tab === event.target);
  if (index === -1) return;
  event.preventDefault();
  const forward = (key === 'ArrowRight') !== UnistylesRuntime.rtl;
  tabs[index + (forward ? 1 : -1)]?.focus();
}

// ---------------------------------------------------------------------------
// Tabs
// ---------------------------------------------------------------------------

/**
 * M3 Tabs — a row of `Tab`s that organizes content, with an indicator that slides to the active one.
 *
 * The active tab is controlled (`value` with `onValueChange`) or uncontrolled (`defaultValue`). A
 * `scrollable` row also scrolls the active tab into view.
 *
 * @example
 * ```tsx
 * <Tabs defaultValue="photos">
 *   <Tab value="photos">
 *     <Icon name="photo" />
 *     <Text>Photos</Text>
 *   </Tab>
 *   <Tab value="videos">
 *     <Icon name="movie" />
 *     <Text>Videos</Text>
 *   </Tab>
 * </Tabs>
 * ```
 */
function Tabs({
  ref,
  value,
  defaultValue,
  onValueChange,
  variant = 'primary',
  scrollable = false,
  style,
  indicatorStyle,
  dividerStyle,
  children,
  onKeyDown,
  ...props
}: TabsProps) {
  // `required`: pressing the active tab keeps it active, so the change is never `null`.
  const selection = useSelectionGroup({
    selectionMode: 'single',
    required: true,
    value,
    defaultValue,
    onValueChange: (next) => {
      if (next !== null) onValueChange?.(next);
    },
  });
  const activeValue = selection?.selected[0];
  const { spatial, reducedMotion } = useMotionConfig('fast');

  styles.useVariants({ variant, scrollable });

  // Measurements arrive from layout events, so they live in refs and move the indicator without a render.
  const tabsRef = useRef(new Map<string, TabMeasure>());
  const stateRef = useRef({ activeValue, variant, reducedMotion });
  const rowRef = useRef<React.ComponentRef<typeof View>>(null);
  const rowLayoutRef = useRef<TabLayout>(undefined);
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const scrollXRef = useRef(0);
  const viewportWidthRef = useRef(0);
  /** The indicator is on a tab, so the next move animates. */
  const placedRef = useRef(false);
  /**
   * The active tab once it has been scrolled into view, so a later layout does not undo the user's own
   * scrolling. Cleared when the active tab changes or leaves.
   */
  const revealedRef = useRef<string>(undefined);
  /** The scroll view has shown an active tab before, so the next scroll to one animates. */
  const hasRevealedRef = useRef(false);

  const indicatorX = useSharedValue(0);
  const indicatorWidth = useSharedValue(0);
  const indicatorOpacity = useSharedValue(0);

  /** The one place that positions the indicator. It snaps when it appears and springs after that. */
  const placeIndicator = useCallback(() => {
    const state = stateRef.current;
    const tab = state.activeValue === undefined ? undefined : tabsRef.current.get(state.activeValue);
    const target = tab && getIndicatorTarget(tab, state.variant);
    // Native swaps `left` for `right` in RTL but leaves `translateX` alone, so the offset is from the right there.
    const mirrored = Platform.OS !== 'web' && UnistylesRuntime.rtl;
    const rowWidth = rowLayoutRef.current?.width;

    if (target === undefined || (mirrored && rowWidth === undefined)) {
      placedRef.current = false;
      indicatorOpacity.value = 0;
      return;
    }

    const x = mirrored ? target.x + target.width - (rowWidth ?? 0) : target.x;
    if (placedRef.current) {
      indicatorX.value = withSpring(x, spatial.value);
      indicatorWidth.value = withSpring(target.width, spatial.value);
    } else {
      indicatorX.value = x;
      indicatorWidth.value = target.width;
    }
    indicatorOpacity.value = 1;
    placedRef.current = true;
  }, [indicatorX, indicatorWidth, indicatorOpacity, spatial]);

  /** Scrolls a newly active tab into view. Does nothing for fixed tabs. */
  const revealActiveTab = useCallback(() => {
    const { activeValue: active, reducedMotion: still } = stateRef.current;
    if (active === undefined || active === revealedRef.current) return;
    const layout = tabsRef.current.get(active)?.layout;
    const row = rowLayoutRef.current;
    const viewport = viewportWidthRef.current;
    if (!scrollRef.current || !layout || !row || viewport === 0) return;

    const left = row.x + layout.x;
    const right = left + layout.width;
    let x: number | undefined;
    if (left < scrollXRef.current) x = left - SCROLLABLE_START_OFFSET;
    else if (right > scrollXRef.current + viewport) x = Math.min(right - viewport, left);

    const animated = hasRevealedRef.current && !still;
    revealedRef.current = active;
    hasRevealedRef.current = true;
    if (x !== undefined) scrollRef.current.scrollTo({ x: Math.max(0, x), animated });
  }, []);

  /** Brings the indicator, and a scrollable row, up to date with what has been measured. */
  const syncIndicator = useCallback(() => {
    placeIndicator();
    if (Platform.OS !== 'web') {
      revealActiveTab();
      return;
    }

    // react-native-web reports `onLayout` for size changes only, so an active tab that moved is measured here,
    // and scrolled to only once its position is current.
    const active = stateRef.current.activeValue;
    const tab = active === undefined ? undefined : tabsRef.current.get(active);
    const row = rowRef.current;
    if (!tab?.node || !row) return;
    tab.node.measureLayout(row, (x, _y, width) => {
      tab.layout = { x, width };
      placeIndicator();
      // The active tab can change before this runs, and the new one's position may not be measured yet.
      if (stateRef.current.activeValue === active) revealActiveTab();
    });
  }, [placeIndicator, revealActiveTab]);

  const register = useCallback(
    (tabValue: string, tab: TabMeasure) => {
      tabsRef.current.set(tabValue, tab);
      syncIndicator();
      return () => {
        if (tabsRef.current.get(tabValue) === tab) tabsRef.current.delete(tabValue);
        if (revealedRef.current === tabValue) revealedRef.current = undefined;
        syncIndicator();
      };
    },
    [syncIndicator],
  );

  // A new scroll view starts at 0, is not measured yet and has not shown the active tab.
  useLayoutEffect(() => {
    scrollXRef.current = 0;
    viewportWidthRef.current = 0;
    revealedRef.current = undefined;
    hasRevealedRef.current = false;
  }, [scrollable]);

  useLayoutEffect(() => {
    if (stateRef.current.activeValue !== activeValue) revealedRef.current = undefined;
    stateRef.current = { activeValue, variant, reducedMotion };
    syncIndicator();
  }, [activeValue, variant, reducedMotion, syncIndicator]);

  // Web: tabs that only changed order fire no layout event at all.
  useEffect(() => {
    if (Platform.OS === 'web') syncIndicator();
  }, [children, syncIndicator]);

  const handleRowLayout = useCallback(
    (e: LayoutChangeEvent) => {
      const { x, width } = e.nativeEvent.layout;
      rowLayoutRef.current = { x, width };
      syncIndicator();
    },
    [syncIndicator],
  );

  const handleViewportLayout = useCallback(
    (e: LayoutChangeEvent) => {
      viewportWidthRef.current = e.nativeEvent.layout.width;
      syncIndicator();
    },
    [syncIndicator],
  );

  const handleScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    scrollXRef.current = e.nativeEvent.contentOffset.x;
  }, []);

  // Key events bubble from the tabs to the tab list.
  const handleKeyDown = useCallback(
    (event: TabListKeyEvent) => {
      onKeyDown?.(event);
      moveTabFocus(event);
    },
    [onKeyDown],
  );

  // `width` is animated rather than `scaleX`, which would distort the indicator's rounded corners.
  const indicatorAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: indicatorX.value }],
    width: indicatorWidth.value,
    opacity: indicatorOpacity.value,
  }));

  const contextValue = useMemo<TabsContextValue>(
    () => ({ selection, variant, scrollable, register, syncIndicator }),
    [selection, variant, scrollable, register, syncIndicator],
  );

  if (__DEV__ && !scrollable) {
    const isTab = childGuard<TabProps>('Tab');
    const count = React.Children.toArray(children).filter(
      (child) => React.isValidElement(child) && isTab(child),
    ).length;
    if (count > MAX_FIXED_TABS) {
      console.warn(`Tabs: M3 spec allows at most ${MAX_FIXED_TABS} fixed tabs. Use "scrollable" for ${count} tabs.`);
    }
  }

  const row = (
    <View ref={rowRef} style={styles.row} onLayout={handleRowLayout}>
      {children}
      <Animated.View pointerEvents="none" style={[styles.indicator, indicatorAnimatedStyle, indicatorStyle]} />
    </View>
  );

  return (
    <TabsProvider value={contextValue}>
      <View
        ref={ref}
        accessibilityRole="tablist"
        style={[styles.container, style]}
        onKeyDown={Platform.OS === 'web' ? handleKeyDown : onKeyDown}
        {...props}
      >
        {/* Before the row, so the indicator draws over it. Outside the scroll view, so it spans the width. */}
        <Divider style={[styles.divider, dividerStyle]} />
        {scrollable ? (
          <ScrollView
            ref={scrollRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            onLayout={handleViewportLayout}
            onScroll={handleScroll}
            scrollEventThrottle={16}
          >
            {row}
          </ScrollView>
        ) : (
          row
        )}
      </View>
    </TabsProvider>
  );
}

// ---------------------------------------------------------------------------
// Tab
// ---------------------------------------------------------------------------

/**
 * One tab of a {@link Tabs}. Place a bare `Icon`, a `Text`, or both as children: they take their size,
 * color and typography from the `Content` ambient the tab publishes. `<Icon selectedName="…">` swaps its
 * glyph while the tab is active. A tab with no `Text` needs an `accessibilityLabel`.
 *
 * `onPress` runs on every press, including a press on the active tab.
 */
function Tab({ value, style, containerStyle, onPress, accessibilityLabel, children, ...props }: TabProps) {
  const { selection, variant, scrollable, register, syncIndicator } = useTabs();
  const item = useSelectionItem(selection, value);
  const active = item.selected ?? false;
  const measureRef = useRef<TabMeasure>({ node: null });

  styles.useVariants({ variant, scrollable });

  useLayoutEffect(() => register(value, measureRef.current), [register, value]);

  const setNode = useCallback((node: React.ComponentRef<typeof View> | null) => {
    measureRef.current.node = node;
  }, []);

  const handleSlotLayout = useCallback(
    (e: LayoutChangeEvent) => {
      const { x, width } = e.nativeEvent.layout;
      measureRef.current.layout = { x, width };
      syncIndicator();
    },
    [syncIndicator],
  );

  const handleContentLayout = useCallback(
    (e: LayoutChangeEvent) => {
      measureRef.current.contentWidth = e.nativeEvent.layout.width;
      syncIndicator();
    },
    [syncIndicator],
  );

  const select = item.onSelectedChange;
  const handlePress = useCallback(
    (e: TapEvent) => {
      select?.(true);
      onPress?.(e);
    },
    [select, onPress],
  );

  // M3: the state layer follows the content color, and a primary tab presses in `primary` even when inactive.
  const stateLayerColor: keyof Scheme = variant === 'primary' && active ? 'primary' : 'onSurface';
  const pressedColor: keyof Scheme | undefined = variant === 'primary' ? 'primary' : undefined;

  const contentColor: keyof Scheme = active ? ACTIVE_CONTENT_COLOR[variant] : 'onSurfaceVariant';
  const content = {
    icon: { color: contentColor, size: ICON_SIZE },
    // md.sys.typescale.title-small, on one line.
    text: {
      color: contentColor,
      variant: 'title' as const,
      size: 'small' as const,
      numberOfLines: 1,
      style: styles.label,
    },
  };

  if (__DEV__ && !accessibilityLabel && !props['aria-label']) {
    const isLabel = childGuard<TextProps>('Text');
    if (!React.Children.toArray(children).some((child) => React.isValidElement(child) && isLabel(child))) {
      console.warn('Tab: icon-only tabs require an accessibilityLabel prop for screen readers.');
    }
  }

  return (
    // This view is measured, not the `Pressable`: on native its gesture detector reports the pressable at x = 0.
    <View ref={setNode} style={styles.slot} onLayout={handleSlotLayout}>
      <Pressable
        style={style}
        onPress={handlePress}
        accessibilityRole="tab"
        accessibilityState={{ selected: active }}
        // react-native-web does not forward `accessibilityState`.
        aria-selected={active}
        accessibilityLabel={accessibilityLabel}
        {...props}
      >
        <Surface shape="none" focus={TAB_FOCUS} style={[styles.surface, containerStyle]}>
          <StateLayer color={stateLayerColor} pressedColor={pressedColor} />
          <View style={styles.content} onLayout={handleContentLayout}>
            <EdgesAmbient reset value={{}}>
              <SelectionAmbient reset value={{ selected: active }}>
                <ContentAmbient reset value={content}>
                  {children}
                </ContentAmbient>
              </SelectionAmbient>
            </EdgesAmbient>
          </View>
        </Surface>
      </Pressable>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create((theme) => ({
  container: {
    backgroundColor: theme.scheme.surface,
  },
  // In a container taller than the tabs, a fixed row fills it, so the indicator stays on the divider.
  row: {
    flexDirection: 'row',

    variants: {
      scrollable: {
        true: {},
        false: { flexGrow: 1 },
      },
    },
  },
  scrollContent: {
    paddingStart: SCROLLABLE_START_OFFSET,
  },
  indicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    zIndex: 1,
    backgroundColor: theme.scheme.primary,
    borderTopLeftRadius: INDICATOR_CORNER_RADIUS,
    borderTopRightRadius: INDICATOR_CORNER_RADIUS,

    variants: {
      variant: {
        primary: { height: PRIMARY_INDICATOR_HEIGHT },
        secondary: { height: SECONDARY_INDICATOR_HEIGHT },
      },
    },
  },
  // Part of the container's height. md.comp.*-navigation-tab.divider.color is `surface-variant`.
  divider: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: theme.scheme.surfaceVariant,
  },
  // The tab's share of the row: equal shares when fixed, its content's width when scrollable.
  slot: {
    variants: {
      scrollable: {
        true: {},
        false: { flex: 1 },
      },
    },
  },
  // The visible tab, inside `Surface`, which draws the focus ring and clips the state layer.
  surface: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: CONTAINER_MIN_HEIGHT,

    variants: {
      variant: {
        primary: { paddingVertical: PRIMARY_PADDING_VERTICAL },
        secondary: {},
      },
      scrollable: {
        true: { paddingHorizontal: SCROLLABLE_PADDING_HORIZONTAL },
        false: {},
      },
    },
  },
  // The icon and text. Measured, because the primary indicator is as wide as they are.
  content: {
    alignItems: 'center',
    justifyContent: 'center',

    variants: {
      variant: {
        primary: { flexDirection: 'column' },
        secondary: { flexDirection: 'row', gap: INLINE_ICON_TEXT_GAP },
      },
    },
  },
  // `flexShrink` lets a long label truncate beside an inline icon.
  label: {
    textAlign: 'center',
    flexShrink: 1,
  },
}));

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

Tabs.displayName = 'Tabs';
Tab.displayName = 'Tab';

export type { TabProps, TabsProps, TabVariant };
export { Tab, Tabs, useTabs };
