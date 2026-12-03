/// Material Design Navigation Rail
/// Overview: https://m3.material.io/components/navigation-rail/overview
/// Specs: https://m3.material.io/components/navigation-rail/specs
/// Guidelines: https://m3.material.io/components/navigation-rail/guidelines
/// Accessibility: https://m3.material.io/components/navigation-rail/accessibility

import React, { useCallback, useEffect, useMemo } from 'react';
import {
  type LayoutChangeEvent,
  Platform,
  ScrollView,
  type StyleProp,
  type TextStyle,
  View,
  type ViewProps,
  type ViewStyle,
} from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  LinearTransition,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { StyleSheet, UnistylesRuntime, withUnistyles } from 'react-native-unistyles';

import { ModalEdgeSheet, StandardEdgeSheet } from '@/components/custom/edge-sheet';
import { Overlay, useOverlay } from '@/components/custom/overlay';
import { Pressable, type PressableProps, type TapEvent } from '@/components/custom/pressable';
import { StateLayer } from '@/components/custom/state-layer';
import { type FocusRing, type ShapeSpec, Surface } from '@/components/custom/surface';
import { PressTrigger } from '@/components/custom/trigger';
import { Badge } from '@/components/ui/badge';
import { Text, type TextProps } from '@/components/ui/text';
import { useControllableState } from '@/hooks/use-controllable-state';
import { resolveSpring, useMotionConfig } from '@/hooks/use-motion-config';
import type { ElevationLevel } from '@/theme/elevation';
import type { Scheme } from '@/theme/scheme';
import { childGuard } from '@/utilities/children';
import { type Content, ContentAmbient } from '@/utilities/content';
import { ContentReset } from '@/utilities/content-reset';
import { createComponentContext } from '@/utilities/create-component-context';
import { type ComponentDefaults, Defaults } from '@/utilities/defaults';
import { EdgesAmbient } from '@/utilities/edges';
import { LayoutMotionAmbient, useLayoutMotion } from '@/utilities/layout-motion';
import { SelectionAmbient, type SelectionGroup, useSelectionGroup, useSelectionItem } from '@/utilities/selection';
import { moveTabFocus, type TabListKeyEvent } from '@/utilities/tab-list-focus';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** A standard rail sits beside the page's content. A modal one expands above it, on a scrim. */
type NavigationRailMode = 'standard' | 'modal';

/** Where the items sit in the room under the header. */
type NavigationRailAlignment = 'top' | 'center';

/** The width of an expanded item's active indicator: around its content, or across the rail. */
type NavigationRailIndicator = 'hug' | 'full';

type NavigationRailProps = Omit<ViewProps, 'style' | 'children'> & {
  /** The root view of the rail. A hidden modal rail has no inline rail, so its sheet takes it. */
  ref?: React.Ref<React.ComponentRef<typeof View>>;

  /**
   * How the expanded rail behaves.
   * @default 'standard'
   */
  mode?: NavigationRailMode;

  /**
   * Controlled expanded state. When provided, the consumer owns it and updates it through `onOpenChange`.
   * Omit it to leave the rail uncontrolled, expanded by a `NavigationRailTrigger`.
   */
  open?: boolean;

  /**
   * Whether an uncontrolled rail starts expanded.
   * @default false
   */
  defaultOpen?: boolean;

  /** Called with the next expanded state: a trigger, an item, the scrim and the hardware back button use it. */
  onOpenChange?: (open: boolean) => void;

  /** Value of the active destination (controlled). A value that matches no item shows no active item. */
  value?: string;

  /** Value of the destination that is active at first (uncontrolled). */
  defaultValue?: string;

  /** Called when another destination becomes active. */
  onValueChange?: (value: string) => void;

  /**
   * Shows nothing while collapsed, instead of the collapsed rail. Open it from a button of your own through
   * `open`.
   * @default false
   */
  hideWhenCollapsed?: boolean;

  /**
   * Uses the 80dp collapsed rail instead of the 96dp one.
   * @default false
   */
  narrow?: boolean;

  /**
   * Width of the expanded rail in dp, kept between 220 and 360.
   * @default 280
   */
  expandedWidth?: number;

  /**
   * Width of the active indicator in the expanded rail.
   * @default 'hug'
   */
  expandedIndicator?: NavigationRailIndicator;

  /**
   * Whether pressing an item closes a modal rail. A standard rail stays expanded either way.
   * @default true
   */
  dismissOnSelect?: boolean;

  /**
   * Names the rail for a screen reader.
   * @default 'Navigation rail'
   */
  accessibilityLabel?: string;

  /** Style applied to the inline rail's container: its background and padding. The widths are props. */
  style?: StyleProp<ViewStyle>;

  /** Style applied to the expanded modal rail's container, after its own. Modal mode only. */
  modalStyle?: StyleProp<ViewStyle>;

  /** Style applied to the scrim after its own. Modal mode only. */
  scrimStyle?: StyleProp<ViewStyle>;

  /**
   * Accessibility label of the scrim, which is a button that closes the rail. Modal mode only.
   * @default 'Close navigation rail'
   */
  scrimLabel?: string;

  /** A `NavigationRailHeader` (optional) and a `NavigationRailItems`. */
  children?: React.ReactNode;
};

type NavigationRailHeaderProps = ViewProps & {
  /** A `NavigationRailTrigger`, then a `FAB` or `ExtendedFAB`, or content of your own. */
  children?: React.ReactNode;
};

type NavigationRailTriggerProps = PressableProps & {
  /**
   * Renders the one child as the trigger, with the toggle and `aria-expanded` merged into it, instead of a
   * `Pressable` around the children. The child must spread its unknown props onto its root, as `Button`
   * and `IconButton` do.
   * @default false
   */
  asChild?: boolean;
};

type NavigationRailItemsProps = Omit<ViewProps, 'style'> & {
  /**
   * Where the items sit in the room under the header.
   * @default 'top'
   */
  alignItems?: NavigationRailAlignment;

  /** Style applied to the scrolling area. */
  style?: StyleProp<ViewStyle>;

  /** `NavigationRailItem`s, with `NavigationRailSectionLabel`s and `Divider`s between them (optional). */
  children?: React.ReactNode;
};

type NavigationRailItemProps = Omit<PressableProps, 'disabled' | 'style'> & {
  /** Identifies the destination. Unique within the rail. */
  value: string;

  /** Style applied to the root Pressable. */
  style?: StyleProp<ViewStyle>;

  /** Style applied to the active indicator. */
  indicatorStyle?: StyleProp<ViewStyle>;

  /** An `Icon`, a `Text` with the destination's name, and a `NavigationRailBadge` (optional). */
  children?: React.ReactNode;
};

type NavigationRailBadgeProps = {
  /** A count or short status of up to four characters. Without it, or when empty, the badge is a dot. */
  children?: string;

  /** Style applied to the badge. */
  style?: StyleProp<TextStyle>;

  /** Identifies the badge in tests. */
  testID?: string;

  /** Replaces the label a screen reader reads, which is the count, the status or "New notification". */
  accessibilityLabel?: string;
};

type NavigationRailSectionLabelProps = Omit<TextProps, 'variant' | 'size' | 'style'> & {
  /** Style applied to the view around the text. */
  style?: StyleProp<ViewStyle>;
};

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

/** What `useNavigationRail` returns to a component placed inside the rail. */
type NavigationRailContextValue = {
  /** Whether the rail is open: expanded, or on its way there. */
  open: boolean;
  setOpen: (open: boolean) => void;
  /**
   * Whether the rail around this component shows its expanded layout. It differs from `open` in the collapsed
   * rail that stays behind an open modal one.
   */
  expanded: boolean;
};

const [NavigationRailProvider, useNavigationRail] =
  createComponentContext<NavigationRailContextValue>('NavigationRail');

/** What one drawn rail shares with its items. */
type NavigationRailFrameContextValue = {
  selection: SelectionGroup | null;
  collapsedWidth: number;
  expandedIndicator: NavigationRailIndicator;
  /** Whether pressing an item closes the rail. */
  closeOnPress: boolean;
  /** `0` collapsed to `1` expanded, while the rail moves between them. A rail that never does has none. */
  progress: SharedValue<number> | undefined;
};

const [NavigationRailFrameProvider, useNavigationRailFrame] =
  createComponentContext<NavigationRailFrameContextValue>('NavigationRailFrame');

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

/** md.comp.nav-rail.collapsed.container.width and .collapsed.narrow.container.width. */
const COLLAPSED_WIDTH = 96;
const NARROW_WIDTH = 80;

/** md.comp.nav-rail.expanded.container.width.minimum and .maximum. The default between them is this library's. */
const EXPANDED_WIDTH_MIN = 220;
const EXPANDED_WIDTH_MAX = 360;
const EXPANDED_WIDTH_DEFAULT = 280;

/** md.comp.nav-rail.collapsed.top-space and .expanded.top-space. */
const TOP_SPACE = 44;
/** md.comp.nav-rail.item.header-space-minimum: between the header and the items. */
const HEADER_SPACE = 40;
/** Between the parts of a header. No token. */
const HEADER_GAP = 4;
/** Puts a 56dp FAB where it sits in the 96dp rail, and a 48dp icon button within 4dp of the item icons. */
const HEADER_EXPANDED_PADDING = 20;
const ITEMS_PADDING_BOTTOM = 8;

/** md.comp.nav-rail.collapsed.item.vertical-space. md.comp.nav-rail.expanded.between-item-space is 0. */
const COLLAPSED_ITEM_GAP = 4;

/** md.comp.nav-rail.item.container.height. Larger text grows an item. */
const ITEM_MIN_HEIGHT = 64;
/** md.comp.nav-rail.item.icon.size. */
const ICON_SIZE = 24;

/** md.comp.nav-rail.item.vertical.active-indicator.width and .height. */
const VERTICAL_INDICATOR_WIDTH = 56;
const VERTICAL_INDICATOR_HEIGHT = 32;
/** md.comp.nav-rail.item.container.vertical-space: above the indicator and below the text. */
const VERTICAL_ITEM_SPACE = 6;
/** md.comp.nav-rail.item.vertical.icon-label-space: between the indicator and the text. */
const VERTICAL_LABEL_SPACE = 4;
/** Space inside the vertical indicator above and below the icon. */
const VERTICAL_ICON_INSET = (VERTICAL_INDICATOR_HEIGHT - ICON_SIZE) / 2;

/** md.comp.nav-rail.item.horizontal.active-indicator.height. */
const HORIZONTAL_INDICATOR_HEIGHT = 56;
/** md.comp.nav-rail.item.horizontal.full-width.leading-space and .trailing-space: from the rail to the indicator. */
const HORIZONTAL_INDICATOR_INSET = 16;
/** md.comp.nav-rail.item.active-indicator.leading-space and .trailing-space: inside the indicator. */
const HORIZONTAL_INDICATOR_PADDING = 16;
/** md.comp.nav-rail.item.horizontal.icon-label-space. */
const HORIZONTAL_LABEL_SPACE = 8;

/** The icon's center from the start of an expanded indicator, which the indicator grows from. */
const ICON_CENTER_IN_INDICATOR = HORIZONTAL_INDICATOR_PADDING + ICON_SIZE / 2;
const COLLAPSED_ICON_CENTER_Y = VERTICAL_ITEM_SPACE + VERTICAL_ICON_INSET + ICON_SIZE / 2;
const EXPANDED_ICON_CENTER_Y = ITEM_MIN_HEIGHT / 2;

/** The slot of a collapsed badge: at the top end corner of an icon centered in the item. */
const COLLAPSED_BADGE_TOP = VERTICAL_ITEM_SPACE + VERTICAL_ICON_INSET;
/** `Badge` places a large badge 4dp above the icon and 12dp in from its end, and a 6dp dot inside its corner. */
const LARGE_BADGE_OVERHANG = 4;
const DOT_BADGE_START = ICON_SIZE / 2 - 6;

const SECTION_LABEL_PADDING_TOP = 16;
const SECTION_LABEL_PADDING_BOTTOM = 8;

/** M3 spec: three to seven destinations in a collapsed rail. */
const MIN_ITEMS = 3;
const MAX_ITEMS = 7;

/** md.comp.nav-rail.collapsed.container.shape and .expanded.container.shape are none. */
const STANDARD_SHAPE: ShapeSpec = 'none';
/** md.comp.nav-rail.expanded.modal.container.shape: large, on the side away from the window's edge. */
const MODAL_SHAPE: ShapeSpec = { topStart: 'none', bottomStart: 'none', topEnd: 'large', bottomEnd: 'large' };

/** md.comp.nav-rail.expanded.container.elevation and .expanded.modal.container.elevation. */
const CONTAINER_ELEVATION: Record<NavigationRailMode, ElevationLevel> = { standard: 0, modal: 2 };

/** `secondary`, with md.sys.state.focus-indicator.inner-offset. Inward, because items sit close together. */
const ITEM_FOCUS: FocusRing = { color: 'secondary', width: 3, offset: -3 };

/** A header's icon button is the rail's menu button, which M3 draws as a standard one. */
const HEADER_DEFAULTS: Partial<ComponentDefaults> = { iconButton: { variant: 'standard' } };

// ---------------------------------------------------------------------------
// NavigationRail
// ---------------------------------------------------------------------------

/** What every drawn rail takes from `NavigationRail`. */
type NavigationRailState = {
  open: boolean;
  setOpen: (open: boolean) => void;
  selection: SelectionGroup | null;
  collapsedWidth: number;
  expandedWidth: number;
  expandedIndicator: NavigationRailIndicator;
};

/** A standard sheet grows to a number, and the rail is wider than `expandedWidth` by the side inset. */
const InsetStandardEdgeSheet = withUnistyles(StandardEdgeSheet);

/**
 * **M3 Navigation rail** — three to seven destinations at the start edge of the window, collapsed to icons over
 * their names or expanded to icons beside them.
 *
 * Put a `NavigationRailHeader` (optional) and a `NavigationRailItems` inside it. A `NavigationRailTrigger` in
 * the header expands and collapses the rail. Make the rail the first child of a row, beside the content.
 *
 * A modal rail draws its children twice while it is open: in the collapsed rail that stays in place, and in
 * the expanded one above it.
 *
 * @example
 * ```tsx
 * <NavigationRail defaultValue="home">
 *   <NavigationRailHeader>
 *     <NavigationRailTrigger asChild>
 *       <IconButton accessibilityLabel="Menu"><Icon name="menu" /></IconButton>
 *     </NavigationRailTrigger>
 *   </NavigationRailHeader>
 *   <NavigationRailItems>
 *     <NavigationRailItem value="home">
 *       <Icon name="home" />
 *       <Text>Home</Text>
 *       <NavigationRailBadge>3</NavigationRailBadge>
 *     </NavigationRailItem>
 *   </NavigationRailItems>
 * </NavigationRail>
 * ```
 */
function NavigationRail({
  mode = 'standard',
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  value,
  defaultValue,
  onValueChange,
  hideWhenCollapsed = false,
  narrow = false,
  expandedWidth = EXPANDED_WIDTH_DEFAULT,
  expandedIndicator = 'hug',
  dismissOnSelect = true,
  accessibilityLabel = 'Navigation rail',
  style,
  modalStyle,
  scrimStyle,
  scrimLabel = 'Close navigation rail',
  children,
  ...props
}: NavigationRailProps) {
  const [open, setOpen] = useControllableState({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange });

  // `required`: pressing the active item keeps it active, so the change is never `null`.
  const selection = useSelectionGroup({
    selectionMode: 'single',
    required: true,
    value,
    defaultValue,
    onValueChange: (next) => {
      if (next !== null) onValueChange?.(next);
    },
  });

  const width = Math.max(EXPANDED_WIDTH_MIN, Math.min(EXPANDED_WIDTH_MAX, expandedWidth));
  const collapsedWidth = narrow ? NARROW_WIDTH : COLLAPSED_WIDTH;
  const dismiss = useCallback(() => setOpen(false), [setOpen]);

  const state = useMemo<NavigationRailState>(
    () => ({ open, setOpen, selection, collapsedWidth, expandedWidth: width, expandedIndicator }),
    [open, setOpen, selection, collapsedWidth, width, expandedIndicator],
  );

  if (mode === 'standard') {
    if (!hideWhenCollapsed) {
      return (
        <StandardRail state={state} accessibilityLabel={accessibilityLabel} surfaceStyle={style} {...props}>
          {children}
        </StandardRail>
      );
    }

    return (
      // `width` comes from `uniProps` alone: an explicit prop would win over it.
      <InsetStandardEdgeSheet
        open={open}
        edge="start"
        uniProps={(_theme, rt) => ({ width: width + (rt.rtl ? rt.insets.right : rt.insets.left) })}
      >
        <NavigationRailFrame
          state={state}
          variant="standard"
          expanded
          accessibilityLabel={accessibilityLabel}
          surfaceStyle={style}
          {...props}
        >
          {children}
        </NavigationRailFrame>
      </InsetStandardEdgeSheet>
    );
  }

  const modalProps = {
    state,
    variant: 'modal',
    expanded: true,
    closeOnPress: dismissOnSelect,
    accessibilityLabel,
    accessibilityViewIsModal: true,
    'aria-modal': true,
    surfaceStyle: modalStyle,
  } as const;

  return (
    <>
      {!hideWhenCollapsed && (
        <NavigationRailFrame
          state={state}
          variant="standard"
          expanded={false}
          accessibilityLabel={accessibilityLabel}
          surfaceStyle={style}
          {...props}
        >
          {children}
        </NavigationRailFrame>
      )}
      <Overlay open={open} onDismiss={dismiss} scrimStyle={scrimStyle} scrimLabel={scrimLabel}>
        {hideWhenCollapsed ? (
          <ModalEdgeSheet edge="start" initialWidth={width}>
            <NavigationRailFrame {...modalProps} {...props}>
              {children}
            </NavigationRailFrame>
          </ModalEdgeSheet>
        ) : (
          <ExpandingRail {...modalProps}>{children}</ExpandingRail>
        )}
      </Overlay>
    </>
  );
}

// ---------------------------------------------------------------------------
// StandardRail (internal): the inline rail that widens and narrows
// ---------------------------------------------------------------------------

type StandardRailProps = Omit<NavigationRailFrameProps, 'variant' | 'expanded' | 'progress'>;

function StandardRail({ state, ...props }: StandardRailProps) {
  const motion = useMotionConfig('default');
  const progress = useSharedValue(state.open ? 1 : 0);

  useEffect(() => {
    progress.value = withSpring(state.open ? 1 : 0, motion.spatial.value);
  }, [state.open, progress, motion.spatial]);

  return <NavigationRailFrame state={state} variant="standard" expanded={state.open} progress={progress} {...props} />;
}

// ---------------------------------------------------------------------------
// ExpandingRail (internal): the modal rail that widens out of the collapsed one
// ---------------------------------------------------------------------------

type ExpandingRailProps = Omit<NavigationRailFrameProps, 'progress'>;

function ExpandingRail(props: ExpandingRailProps) {
  const { progress, fade } = useOverlay();

  const fadeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(fade.value, [0, 1], [0, 1], Extrapolation.CLAMP),
  }));

  return (
    <View style={styles.modalAnchor} pointerEvents="box-none">
      <Animated.View style={[styles.modalFrame, fadeStyle]}>
        <NavigationRailFrame progress={progress} {...props} />
      </Animated.View>
    </View>
  );
}

// ---------------------------------------------------------------------------
// NavigationRailFrame (internal): one drawn rail
// ---------------------------------------------------------------------------

type NavigationRailFrameProps = Omit<ViewProps, 'style'> & {
  ref?: React.Ref<React.ComponentRef<typeof View>>;
  state: NavigationRailState;
  variant: NavigationRailMode;
  expanded: boolean;
  progress?: SharedValue<number>;
  closeOnPress?: boolean;
  surfaceStyle?: StyleProp<ViewStyle>;
};

function NavigationRailFrame({
  state,
  variant,
  expanded,
  progress,
  closeOnPress = false,
  surfaceStyle,
  children,
  ...props
}: NavigationRailFrameProps) {
  const { open, setOpen, selection, collapsedWidth, expandedWidth, expandedIndicator } = state;
  const { reducedMotion } = useMotionConfig('fast');
  styles.useVariants({ variant });

  // Moves the items that an expanding or collapsing rail pushes up or down. A builder takes plain numbers.
  const layoutTransition = useMemo(() => {
    if (reducedMotion) return undefined;
    const spring = resolveSpring(UnistylesRuntime.getTheme().motion, 'fast', 'spatial', false);
    return LinearTransition.springify().stiffness(spring.stiffness).damping(spring.damping).mass(spring.mass);
  }, [reducedMotion]);

  // `width` is a layout property on purpose: the content beside the rail has to reflow around it.
  const widthStyle = useAnimatedStyle(() => ({
    width: interpolate(progress ? progress.value : expanded ? 1 : 0, [0, 1], [collapsedWidth, expandedWidth]),
  }));

  const context = useMemo<NavigationRailContextValue>(() => ({ open, setOpen, expanded }), [open, setOpen, expanded]);
  const frameContext = useMemo<NavigationRailFrameContextValue>(
    () => ({ selection, collapsedWidth, expandedIndicator, closeOnPress, progress }),
    [selection, collapsedWidth, expandedIndicator, closeOnPress, progress],
  );
  // Memoized by identity: the ambient keeps its value while the transition is the same object.
  const layoutMotion = useMemo(() => (layoutTransition ? { transition: layoutTransition } : {}), [layoutTransition]);

  return (
    <NavigationRailProvider value={context}>
      <NavigationRailFrameProvider value={frameContext}>
        {/* A row, so the Surface's outer view stretches to the rail's height. */}
        <View style={styles.root} role="navigation" {...props}>
          {/* Static container: no Pressable above it, so Surface draws its rest shape and elevation, and takes no focus ring. */}
          <Surface
            shape={variant === 'modal' ? MODAL_SHAPE : STANDARD_SHAPE}
            elevation={CONTAINER_ELEVATION[variant]}
            focus={false}
            style={[styles.container, surfaceStyle]}
          >
            <Animated.View style={[styles.clip, widthStyle]}>
              {/* The layout has its final width at once, and the view above uncovers it. */}
              <View style={styles.layout(expanded ? expandedWidth : collapsedWidth)}>
                {/* A host's seam, selection and content styles are not the rail's: reset so the rail stands alone. */}
                <ContentReset>
                  {/* Published after the reset, which clears it, and with `reset` so reduced motion clears an outer one. */}
                  <LayoutMotionAmbient reset value={layoutMotion}>
                    {children}
                  </LayoutMotionAmbient>
                </ContentReset>
              </View>
            </Animated.View>
          </Surface>
        </View>
      </NavigationRailFrameProvider>
    </NavigationRailProvider>
  );
}

// ---------------------------------------------------------------------------
// NavigationRailHeader
// ---------------------------------------------------------------------------

/**
 * The top of the rail, which stays put while the items scroll: the menu button, then a `FAB`. An `IconButton`
 * in it is a standard one unless it says otherwise. M3 asks for a `FAB` here at `elevation={0}`.
 */
function NavigationRailHeader({ style, ...props }: NavigationRailHeaderProps) {
  const { expanded } = useNavigationRail();
  styles.useVariants({ expanded });

  return (
    <Defaults value={HEADER_DEFAULTS}>
      <View style={[styles.header, style]} {...props} />
    </Defaults>
  );
}

// ---------------------------------------------------------------------------
// NavigationRailTrigger
// ---------------------------------------------------------------------------

/**
 * Expands and collapses the rail. With `asChild`, wrap the button that should do it; the child keeps its own
 * `accessibilityLabel`, and an `onPress` on it runs before the rail toggles.
 *
 * @example
 * ```tsx
 * <NavigationRailTrigger asChild>
 *   <IconButton accessibilityLabel="Menu"><Icon name="menu" /></IconButton>
 * </NavigationRailTrigger>
 * ```
 */
function NavigationRailTrigger({ children, ...props }: NavigationRailTriggerProps) {
  const { open, setOpen } = useNavigationRail();

  return (
    <PressTrigger aria-expanded={open} action={() => setOpen(!open)} {...props}>
      {children}
    </PressTrigger>
  );
}

// ---------------------------------------------------------------------------
// NavigationRailItems
// ---------------------------------------------------------------------------

/** The destinations, in a list that scrolls when they do not fit. */
function NavigationRailItems({ alignItems = 'top', style, children, ...props }: NavigationRailItemsProps) {
  const { expanded } = useNavigationRail();
  styles.useVariants({ expanded });

  // Key events bubble from the items to the tab list.
  const handleKeyDown = useCallback((event: TabListKeyEvent) => moveTabFocus(event, 'vertical'), []);

  // An expanded rail can hold more destinations, so only a collapsed one is counted.
  if (__DEV__ && !expanded) {
    const isItem = childGuard<NavigationRailItemProps>('NavigationRailItem');
    const all = React.Children.toArray(children);
    const count = all.filter((child) => React.isValidElement(child) && isItem(child)).length;
    // Too few is certain only when every child is an item: a wrapper can hold more.
    if (count > MAX_ITEMS || (count === all.length && count < MIN_ITEMS)) {
      console.warn(`NavigationRail: M3 spec asks for ${MIN_ITEMS} to ${MAX_ITEMS} destinations, not ${count}.`);
    }
  }

  return (
    <ScrollView
      style={[styles.scroll, style]}
      contentContainerStyle={[styles.scrollContent, alignItems === 'center' && styles.scrollContentCenter]}
      showsVerticalScrollIndicator={false}
      bounces={false}
    >
      <View
        accessibilityRole="tablist"
        // A tab list is horizontal unless it says otherwise.
        aria-orientation="vertical"
        onKeyDown={Platform.OS === 'web' ? handleKeyDown : undefined}
        style={styles.list}
        {...props}
      >
        {children}
      </View>
    </ScrollView>
  );
}

// ---------------------------------------------------------------------------
// NavigationRailItem
// ---------------------------------------------------------------------------

/**
 * One destination: an `Icon`, a `Text` and an optional `NavigationRailBadge`, in the order written. The icon
 * and text take the item's size, color and typography, and `selectedName` on the icon follows the active state.
 *
 * `onPress` runs on every press, including a press on the active item.
 */
function NavigationRailItem({
  value,
  style,
  indicatorStyle,
  onPress,
  accessibilityLabel,
  children,
  ...props
}: NavigationRailItemProps) {
  const { setOpen, expanded } = useNavigationRail();
  const { selection, collapsedWidth, expandedIndicator, closeOnPress, progress } = useNavigationRailFrame();
  const { transition: layoutTransition } = useLayoutMotion();
  const item = useSelectionItem(selection, value);
  const active = item.selected ?? false;
  const motion = useMotionConfig('fast');
  const rtl = UnistylesRuntime.rtl;

  styles.useVariants({ expanded, expandedIndicator });

  // Two values, so the indicator's size can overshoot on the spatial spring while its opacity does not.
  const scale = useSharedValue(active ? 1 : 0);
  const opacity = useSharedValue(active ? 1 : 0);

  useEffect(() => {
    scale.value = withSpring(active ? 1 : 0, motion.spatial.value);
    opacity.value = withSpring(active ? 1 : 0, motion.effects.value);
  }, [active, scale, opacity, motion.spatial, motion.effects]);

  // The expanded indicator is as large as the content, which grows with the text.
  const indicatorWidth = useSharedValue(0);
  const indicatorHeight = useSharedValue(HORIZONTAL_INDICATOR_HEIGHT);

  const handleContentLayout = useCallback(
    (e: LayoutChangeEvent) => {
      if (!expanded) return;
      indicatorWidth.value = e.nativeEvent.layout.width;
      indicatorHeight.value = e.nativeEvent.layout.height;
    },
    [expanded, indicatorWidth, indicatorHeight],
  );

  // The icon's way from its collapsed place to its expanded one.
  const iconShiftX = HORIZONTAL_INDICATOR_INSET + ICON_CENTER_IN_INDICATOR - collapsedWidth / 2;
  const iconShiftY = EXPANDED_ICON_CENTER_Y - COLLAPSED_ICON_CENTER_Y;

  // The layout changes at once. This starts the content where the icon was and lets it travel with the rail.
  const glideStyle = useAnimatedStyle(() => {
    const p = progress ? progress.value : expanded ? 1 : 0;
    const remaining = expanded ? p - 1 : p;
    return {
      transform: [{ translateX: remaining * iconShiftX * (rtl ? -1 : 1) }, { translateY: remaining * iconShiftY }],
    };
  });

  // A height, because `Surface` takes no style for its outer view and so cannot stretch to the content.
  const pillStyle = useAnimatedStyle(() => ({
    height: expanded ? indicatorHeight.value : VERTICAL_INDICATOR_HEIGHT,
  }));

  // M3: the indicator grows along one axis from the icon, which is its middle only in a collapsed item.
  const indicatorAnimatedStyle = useAnimatedStyle(() => {
    const scaleX = interpolate(scale.value, [0, 1], [0.5, 1]);
    const fromIcon = expanded ? (ICON_CENTER_IN_INDICATOR - indicatorWidth.value / 2) * (1 - scaleX) : 0;
    return {
      opacity: interpolate(opacity.value, [0, 1], [0, 1], Extrapolation.CLAMP),
      transform: [{ translateX: fromIcon * (rtl ? -1 : 1) }, { scaleX }],
    };
  });

  const select = item.onSelectedChange;
  const handlePress = useCallback(
    (e: TapEvent) => {
      select?.(true);
      onPress?.(e);
      if (closeOnPress) setOpen(false);
    },
    [select, onPress, closeOnPress, setOpen],
  );

  // md.comp.nav-rail.item: the active text is `secondary` under the icon, and in the indicator's color beside it.
  // An inactive item turns `onSurface` on hover, focus and press (md.comp.navigation-rail.inactive.hover.*).
  const interactionColor: keyof Scheme | undefined = active ? undefined : 'onSurface';
  const content: Content = {
    icon: { color: active ? 'onSecondaryContainer' : 'onSurfaceVariant', interactionColor, size: ICON_SIZE },
    // `label-medium` under the icon and `label-large` beside it. Larger text wraps to two lines.
    text: {
      color: active ? (expanded ? 'onSecondaryContainer' : 'secondary') : 'onSurfaceVariant',
      interactionColor,
      variant: 'label',
      size: expanded ? 'large' : 'medium',
      numberOfLines: 2,
      style: expanded ? styles.expandedLabel : styles.collapsedLabel,
    },
  };

  if (__DEV__ && !accessibilityLabel && !props['aria-label']) {
    const isLabel = childGuard<TextProps>('Text');
    if (!React.Children.toArray(children).some((child) => React.isValidElement(child) && isLabel(child))) {
      console.warn('NavigationRailItem: an item without a Text requires an accessibilityLabel prop.');
    }
  }

  return (
    <Animated.View layout={layoutTransition}>
      <Pressable
        style={[styles.item, style]}
        onPress={handlePress}
        accessibilityRole="tab"
        accessibilityState={{ selected: active }}
        // react-native-web does not forward `accessibilityState`.
        aria-selected={active}
        accessibilityLabel={accessibilityLabel}
        {...props}
      >
        {/* One tree for both layouts, so the consumer's children are never remounted. */}
        <Animated.View onLayout={handleContentLayout} style={[styles.content, glideStyle]}>
          {/* Behind the content rather than around it, so a badge that overhangs the pill is not clipped. */}
          <View pointerEvents="none" style={styles.pillSlot}>
            <Surface shape="full" focus={ITEM_FOCUS} style={[styles.pill, pillStyle]}>
              <Animated.View pointerEvents="none" style={[styles.indicator, indicatorAnimatedStyle, indicatorStyle]} />
              <StateLayer color="onSecondaryContainer" />
            </Surface>
          </View>
          <EdgesAmbient reset value={{}}>
            <SelectionAmbient reset value={{ selected: active }}>
              <ContentAmbient reset value={content}>
                {children}
              </ContentAmbient>
            </SelectionAmbient>
          </EdgesAmbient>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

// ---------------------------------------------------------------------------
// NavigationRailBadge
// ---------------------------------------------------------------------------

/**
 * A dot, or a count with `children`. It sits at the icon's top end corner in a collapsed item, and after the
 * text in an expanded one, where it is written.
 */
function NavigationRailBadge({ children, style, testID, accessibilityLabel }: NavigationRailBadgeProps) {
  const { expanded } = useNavigationRail();
  // An empty string is what `count > 0 ? String(count) : ''` gives, and it is a dot like no children at all.
  const dot = children === undefined || children === '';
  styles.useVariants({ expanded, dot });

  return (
    <View pointerEvents="none" style={styles.badgeSlot}>
      <Badge
        size={dot ? 'small' : 'large'}
        label={children}
        badgeStyle={style}
        testID={testID}
        accessibilityLabel={accessibilityLabel}
      />
    </View>
  );
}

// ---------------------------------------------------------------------------
// NavigationRailSectionLabel
// ---------------------------------------------------------------------------

/** The name of a group of destinations. It shows in the expanded rail only, and moves with the items around it. */
function NavigationRailSectionLabel({ style, ...props }: NavigationRailSectionLabelProps) {
  const { expanded } = useNavigationRail();
  const { transition: layoutTransition } = useLayoutMotion();

  if (!expanded) return null;

  return (
    <Animated.View layout={layoutTransition}>
      <View style={[styles.sectionLabelContainer, style]}>
        <Text variant="title" size="small" style={styles.sectionLabel} numberOfLines={1} {...props} />
      </View>
    </Animated.View>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create((theme, rt) => ({
  root: {
    flexDirection: 'row',
    height: '100%',
  },

  // Applied to the Surface's inner view, which fills the height. Surface owns the corners.
  container: {
    flex: 1,
    paddingTop: rt.insets.top + TOP_SPACE,
    paddingBottom: rt.insets.bottom,
    // The start edge is the window's edge, which a landscape notch can cover.
    paddingStart: rt.rtl ? rt.insets.right : rt.insets.left,

    variants: {
      variant: {
        // md.comp.nav-rail.collapsed.container.color and .expanded.container.color.
        standard: {
          backgroundColor: theme.scheme.surface,
        },
        // md.comp.nav-rail.expanded.modal.container.color.
        modal: {
          backgroundColor: theme.scheme.surfaceContainer,
        },
      },
    },
  },
  clip: {
    flex: 1,
  },
  layout: (width: number) => ({
    flex: 1,
    width,
  }),

  modalAnchor: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
  },
  modalFrame: {
    flexDirection: 'row',
  },

  header: {
    gap: HEADER_GAP,
    marginBottom: HEADER_SPACE,

    variants: {
      expanded: {
        true: {
          alignItems: 'flex-start',
          paddingHorizontal: HEADER_EXPANDED_PADDING,
        },
        false: {
          alignItems: 'center',
        },
      },
    },
  },

  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: ITEMS_PADDING_BOTTOM,
  },
  scrollContentCenter: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  list: {
    variants: {
      expanded: {
        true: {
          gap: 0,
        },
        false: {
          gap: COLLAPSED_ITEM_GAP,
        },
      },
    },
  },

  item: {
    minHeight: ITEM_MIN_HEIGHT,
    justifyContent: 'center',
  },
  content: {
    variants: {
      expanded: {
        true: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: HORIZONTAL_LABEL_SPACE,
          minHeight: HORIZONTAL_INDICATOR_HEIGHT,
          marginHorizontal: HORIZONTAL_INDICATOR_INSET,
          marginVertical: (ITEM_MIN_HEIGHT - HORIZONTAL_INDICATOR_HEIGHT) / 2,
          paddingHorizontal: HORIZONTAL_INDICATOR_PADDING,
          paddingVertical: (HORIZONTAL_INDICATOR_HEIGHT - ICON_SIZE) / 2,
        },
        false: {
          alignItems: 'center',
          minHeight: ITEM_MIN_HEIGHT,
          paddingTop: VERTICAL_ITEM_SPACE + VERTICAL_ICON_INSET,
          paddingBottom: VERTICAL_ITEM_SPACE,
        },
      },
      expandedIndicator: {
        hug: {},
        full: {},
      },
    },
    compoundVariants: [
      { expanded: true, expandedIndicator: 'hug', styles: { alignSelf: 'flex-start' } },
      { expanded: true, expandedIndicator: 'full', styles: { alignSelf: 'stretch' } },
    ],
  },
  pillSlot: {
    position: 'absolute',
    left: 0,
    right: 0,

    variants: {
      expanded: {
        true: {
          top: 0,
        },
        false: {
          top: VERTICAL_ITEM_SPACE,
          alignItems: 'center',
        },
      },
    },
  },
  pill: {
    variants: {
      expanded: {
        true: {},
        false: {
          width: VERTICAL_INDICATOR_WIDTH,
        },
      },
    },
  },
  // md.comp.nav-rail.item.active.indicator.color and .active-indicator.shape.
  indicator: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.scheme.secondaryContainer,
    borderRadius: theme.shape.full,
  },
  // Lets a long label wrap beside the icon.
  expandedLabel: {
    flexShrink: 1,
  },
  collapsedLabel: {
    textAlign: 'center',
    marginTop: VERTICAL_ICON_INSET + VERTICAL_LABEL_SPACE,
  },

  badgeSlot: {
    variants: {
      expanded: {
        true: {},
        false: {
          position: 'absolute',
          start: '50%',
        },
      },
      dot: {
        true: {},
        false: {},
      },
    },
    compoundVariants: [
      // A slot as large as the dot or the badge, placed as `Badge` places one on a 24dp icon.
      { expanded: false, dot: true, styles: { top: COLLAPSED_BADGE_TOP, marginStart: DOT_BADGE_START } },
      { expanded: false, dot: false, styles: { top: COLLAPSED_BADGE_TOP - LARGE_BADGE_OVERHANG } },
    ],
  },

  sectionLabelContainer: {
    paddingHorizontal: HORIZONTAL_INDICATOR_INSET + HORIZONTAL_INDICATOR_PADDING,
    paddingTop: SECTION_LABEL_PADDING_TOP,
    paddingBottom: SECTION_LABEL_PADDING_BOTTOM,
  },
  sectionLabel: {
    color: theme.scheme.onSurfaceVariant,
  },
}));

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

NavigationRail.displayName = 'NavigationRail';
StandardRail.displayName = 'StandardRail';
ExpandingRail.displayName = 'ExpandingRail';
NavigationRailFrame.displayName = 'NavigationRailFrame';
NavigationRailHeader.displayName = 'NavigationRailHeader';
NavigationRailTrigger.displayName = 'NavigationRailTrigger';
NavigationRailItems.displayName = 'NavigationRailItems';
NavigationRailItem.displayName = 'NavigationRailItem';
NavigationRailBadge.displayName = 'NavigationRailBadge';
NavigationRailSectionLabel.displayName = 'NavigationRailSectionLabel';

export type {
  NavigationRailAlignment,
  NavigationRailBadgeProps,
  NavigationRailContextValue,
  NavigationRailHeaderProps,
  NavigationRailIndicator,
  NavigationRailItemProps,
  NavigationRailItemsProps,
  NavigationRailMode,
  NavigationRailProps,
  NavigationRailSectionLabelProps,
  NavigationRailTriggerProps,
};
export {
  NavigationRail,
  NavigationRailBadge,
  NavigationRailHeader,
  NavigationRailItem,
  NavigationRailItems,
  NavigationRailSectionLabel,
  NavigationRailTrigger,
  useNavigationRail,
};
