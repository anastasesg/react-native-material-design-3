/// Material Design Navigation Drawer
/// Overview: https://m3.material.io/components/navigation-drawer/overview
/// Specs: https://m3.material.io/components/navigation-drawer/specs
/// Guidelines: https://m3.material.io/components/navigation-drawer/guidelines
/// Accessibility: https://m3.material.io/components/navigation-drawer/accessibility

import React from 'react';
import {
  Platform,
  ScrollView,
  type StyleProp,
  StyleSheet as NativeStyleSheet,
  View,
  type ViewProps,
  type ViewStyle,
} from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';

import { ModalEdgeSheet, StandardEdgeSheet } from '@/components/custom/edge-sheet';
import { Overlay } from '@/components/custom/overlay';
import { Pressable, type PressableProps, type TapEvent } from '@/components/custom/pressable';
import { StateLayer } from '@/components/custom/state-layer';
import { type FocusRing, type ShapeSpec, Surface } from '@/components/custom/surface';
import { PressTrigger } from '@/components/custom/trigger';
import { Text, type TextProps } from '@/components/ui/text';
import { useControllableState } from '@/hooks/use-controllable-state';
import { useMotionConfig } from '@/hooks/use-motion-config';
import type { ElevationLevel } from '@/theme/elevation';
import type { Scheme } from '@/theme/scheme';
import { childGuard } from '@/utilities/children';
import type { Content } from '@/utilities/content';
import { createComponentContext } from '@/utilities/create-component-context';
import { EMPTY_FRAME, HostFrame } from '@/utilities/host-frame';
import { type SelectionGroup, useSelectionGroup, useSelectionItem } from '@/utilities/selection';
import { focusFirstTab, moveTabFocus, type TabListKeyEvent } from '@/utilities/tab-list-focus';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** A standard drawer sits beside the page's content. A modal drawer floats above it on a scrim. */
type NavigationDrawerVariant = 'standard' | 'modal';

type NavigationDrawerProps = {
  /**
   * Controlled open state. When provided, the consumer owns it and updates it through `onOpenChange`.
   * Omit it to leave the drawer uncontrolled, opened by a `NavigationDrawerTrigger`.
   */
  open?: boolean;

  /**
   * Initial open state of an uncontrolled drawer.
   * @default false
   */
  defaultOpen?: boolean;

  /** Called with the next open state: a trigger, an item, the scrim and the hardware back button all use it. */
  onOpenChange?: (open: boolean) => void;

  /** Value of the active destination (controlled). A value that matches no item shows no active item. */
  value?: string;

  /** Value of the destination that is active at first (uncontrolled). */
  defaultValue?: string;

  /** Called when another destination becomes active. */
  onValueChange?: (value: string) => void;

  /** A `NavigationDrawerTrigger` (anywhere under the drawer) and a `NavigationDrawerView`. */
  children?: React.ReactNode;
};

type NavigationDrawerTriggerProps = PressableProps & {
  /**
   * Renders the one child as the trigger, with the toggle and `aria-expanded` merged into it, instead of a
   * `Pressable` around the children. The child must spread its unknown props onto its root, as `Button`
   * and `IconButton` do.
   * @default false
   */
  asChild?: boolean;
};

type NavigationDrawerViewProps = Omit<ViewProps, 'style' | 'children'> & {
  /**
   * A modal drawer floats on a scrim at the start edge of the window. A standard drawer renders where the view
   * is written and takes width from the row it sits in.
   * @default 'modal'
   */
  variant?: NavigationDrawerVariant;

  /**
   * Whether pressing an item closes a modal drawer. A standard drawer stays open either way.
   * @default true
   */
  dismissOnSelect?: boolean;

  /**
   * Names the drawer for a screen reader.
   * @default 'Navigation drawer'
   */
  accessibilityLabel?: string;

  /** Style applied to the container for size, background, padding and layout. Its corners are fixed. */
  style?: StyleProp<ViewStyle>;

  /** Style applied to the scrim after its own. Modal variant only. */
  scrimStyle?: StyleProp<ViewStyle>;

  /**
   * Accessibility label of the scrim, which is a button that closes the drawer. Modal variant only.
   * @default 'Close navigation drawer'
   */
  scrimLabel?: string;

  /** Sections, items and dividers, rendered in the order written. They scroll together. */
  children?: React.ReactNode;
};

type NavigationDrawerItemProps = Omit<PressableProps, 'disabled' | 'style'> & {
  /** Identifies the destination. Unique within the drawer. */
  value: string;

  /** Style applied to the root Pressable. */
  style?: StyleProp<ViewStyle>;

  /** Style applied to the active indicator. */
  indicatorStyle?: StyleProp<ViewStyle>;

  /** An `Icon` (optional), a `Text` with the destination's name, and a `NavigationDrawerBadge` (optional). */
  children?: React.ReactNode;
};

type NavigationDrawerBadgeProps = Omit<TextProps, 'variant' | 'size'>;

type NavigationDrawerSectionProps = ViewProps & {
  /** A `Text` as the section's title (optional), then its items. */
  children?: React.ReactNode;
};

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

/** What `NavigationDrawer` shares with the trigger, the view and the items. */
type NavigationDrawerContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  selection: SelectionGroup | null;
};

const [NavigationDrawerProvider, useNavigationDrawer] =
  createComponentContext<NavigationDrawerContextValue>('NavigationDrawer');

/** What `NavigationDrawerView` shares with its items. */
type NavigationDrawerViewContextValue = {
  /** Whether pressing an item closes the drawer. */
  closeOnPress: boolean;
};

const [NavigationDrawerViewProvider, useNavigationDrawerView] =
  createComponentContext<NavigationDrawerViewContextValue>('NavigationDrawerView');

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

/** md.comp.navigation-drawer.container.width. */
const CONTAINER_WIDTH = 360;
/** The scrim a modal drawer leaves beside it on a narrow window, so it can still be pressed. No token. */
const MIN_SCRIM_WIDTH = 56;
/** md.comp.navigation-drawer.active-indicator.height. */
const INDICATOR_HEIGHT = 56;
/** md.comp.navigation-drawer.icon.size. */
const ICON_SIZE = 24;
/** From the container's edge to an item's content, and to a section title (M3 measurements). */
const CONTENT_PADDING = 28;
/** From the container's edge to the active indicator (M3 measurements). */
const INDICATOR_PADDING = 12;
/** Between an item's icon and its label (M3 measurements). */
const ITEM_GAP = 12;
const SECTION_TITLE_PADDING_TOP = 16;
const SECTION_TITLE_PADDING_BOTTOM = 8;

/** md.comp.navigation-drawer.container.shape: md.sys.shape.corner.large.end. */
const CONTAINER_SHAPE: ShapeSpec = { topStart: 'none', bottomStart: 'none', topEnd: 'large', bottomEnd: 'large' };

/** md.comp.navigation-drawer.standard.container.elevation and .modal.container.elevation. */
const CONTAINER_ELEVATION: Record<NavigationDrawerVariant, ElevationLevel> = { standard: 0, modal: 1 };

/**
 * md.comp.navigation-drawer.focus.indicator: `secondary`, with md.sys.state.focus-indicator.inner-offset.
 * Inward, because the next item touches this one.
 */
const ITEM_FOCUS: FocusRing = { color: 'secondary', width: 3, offset: -3 };

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * The drawer's width: a numeric `style` width, else the spec's. A standard drawer's frame grows to it, and a
 * modal one moves by it until it is measured.
 */
function expectedWidth(style: StyleProp<ViewStyle>): number {
  const width = NativeStyleSheet.flatten(style)?.width;
  return typeof width === 'number' ? width : CONTAINER_WIDTH;
}

// ---------------------------------------------------------------------------
// NavigationDrawer
// ---------------------------------------------------------------------------

/**
 * **M3 Navigation drawer.** Owns the open state and the active destination, and shares them with its parts.
 * It renders no UI itself.
 *
 * M3 Expressive no longer recommends the navigation drawer. It recommends the expanded navigation rail.
 *
 * Put a `NavigationDrawerTrigger` (optional) and a `NavigationDrawerView` under it. Without a trigger, control
 * it with `open` and `onOpenChange`.
 *
 * @example
 * ```tsx
 * <NavigationDrawer defaultValue="inbox">
 *   <NavigationDrawerTrigger asChild>
 *     <IconButton accessibilityLabel="Menu"><Icon name="menu" /></IconButton>
 *   </NavigationDrawerTrigger>
 *   <NavigationDrawerView>
 *     <NavigationDrawerSection>
 *       <Text accessibilityRole="header">Mail</Text>
 *       <NavigationDrawerItem value="inbox">
 *         <Icon name="inbox" />
 *         <Text>Inbox</Text>
 *         <NavigationDrawerBadge>24</NavigationDrawerBadge>
 *       </NavigationDrawerItem>
 *     </NavigationDrawerSection>
 *   </NavigationDrawerView>
 * </NavigationDrawer>
 * ```
 */
function NavigationDrawer({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  value,
  defaultValue,
  onValueChange,
  children,
}: NavigationDrawerProps) {
  const [open, setOpen] = useControllableState({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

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

  const ctx = React.useMemo<NavigationDrawerContextValue>(
    () => ({ open, setOpen, selection }),
    [open, setOpen, selection],
  );

  return <NavigationDrawerProvider value={ctx}>{children}</NavigationDrawerProvider>;
}

// ---------------------------------------------------------------------------
// NavigationDrawerTrigger
// ---------------------------------------------------------------------------

/**
 * Opens and closes the drawer. With `asChild`, wrap the button that should do it; the child keeps its own
 * `accessibilityLabel`, and an `onPress` on it runs before the drawer toggles.
 *
 * @example
 * ```tsx
 * <NavigationDrawerTrigger asChild>
 *   <IconButton accessibilityLabel="Menu"><Icon name="menu" /></IconButton>
 * </NavigationDrawerTrigger>
 * ```
 */
function NavigationDrawerTrigger({ children, ...props }: NavigationDrawerTriggerProps) {
  const { open, setOpen } = useNavigationDrawer();

  return (
    <PressTrigger aria-expanded={open} action={() => setOpen(!open)} {...props}>
      {children}
    </PressTrigger>
  );
}

// ---------------------------------------------------------------------------
// NavigationDrawerView
// ---------------------------------------------------------------------------

/**
 * The drawer that opens. It renders nothing while the drawer is closed, and stays until the close animation ends.
 *
 * A modal drawer floats above the app, so where the view is written does not matter. A standard drawer renders
 * where the view is written: make it the first child of a row, beside the content it narrows.
 */
function NavigationDrawerView({
  variant = 'modal',
  dismissOnSelect = true,
  accessibilityLabel = 'Navigation drawer',
  style,
  scrimStyle,
  scrimLabel,
  children,
  ...props
}: NavigationDrawerViewProps) {
  if (__DEV__ && variant === 'standard' && (scrimStyle !== undefined || scrimLabel !== undefined)) {
    console.warn(
      'NavigationDrawerView: a standard drawer has no scrim, so "scrimStyle" and "scrimLabel" have no effect.',
    );
  }

  const { open, setOpen } = useNavigationDrawer();
  const dismiss = React.useCallback(() => setOpen(false), [setOpen]);
  const width = expectedWidth(style);
  const closeOnPress = variant === 'modal' && dismissOnSelect;
  const viewContext = React.useMemo<NavigationDrawerViewContextValue>(() => ({ closeOnPress }), [closeOnPress]);

  const body = (
    <NavigationDrawerViewProvider value={viewContext}>
      <NavigationDrawerSheet variant={variant} accessibilityLabel={accessibilityLabel} style={style} {...props}>
        {children}
      </NavigationDrawerSheet>
    </NavigationDrawerViewProvider>
  );

  if (variant === 'standard') {
    return (
      <StandardEdgeSheet open={open} edge="start" width={width}>
        {body}
      </StandardEdgeSheet>
    );
  }

  return (
    <Overlay
      open={open}
      onDismiss={dismiss}
      scrimStyle={scrimStyle}
      scrimLabel={scrimLabel ?? 'Close navigation drawer'}
    >
      <ModalEdgeSheet edge="start" initialWidth={width}>
        {body}
      </ModalEdgeSheet>
    </Overlay>
  );
}

// ---------------------------------------------------------------------------
// NavigationDrawerSheet (internal): the named container, shared by both variants
// ---------------------------------------------------------------------------

type NavigationDrawerSheetProps = Omit<NavigationDrawerViewProps, 'dismissOnSelect' | 'scrimStyle' | 'scrimLabel'> & {
  variant: NavigationDrawerVariant;
};

function NavigationDrawerSheet({ variant, style, children, ...props }: NavigationDrawerSheetProps) {
  const { open } = useNavigationDrawer();
  const listRef = React.useRef<React.ComponentRef<typeof View>>(null);
  const isModal = variant === 'modal';
  styles.useVariants({ variant });

  // Web: a modal drawer starts with the focus on its first destination. It waits a frame, so react-native-web's
  // focus trap has first noted the element to give the focus back to, and has made its own first move.
  React.useEffect(() => {
    if (Platform.OS !== 'web' || !isModal || !open) return undefined;
    const frame = requestAnimationFrame(() => focusFirstTab(listRef.current));
    return () => cancelAnimationFrame(frame);
  }, [isModal, open]);

  const handleKeyDown = React.useCallback((event: TabListKeyEvent) => moveTabFocus(event, 'vertical'), []);

  return (
    // A row, so the Surface's outer view stretches to the drawer's height.
    <View style={styles.row} role="navigation" accessibilityViewIsModal={isModal} {...props}>
      {/* Static container: no Pressable above it, so Surface draws its rest shape and elevation, and takes no focus ring. */}
      <Surface
        shape={CONTAINER_SHAPE}
        elevation={CONTAINER_ELEVATION[variant]}
        focus={false}
        style={[styles.container, style]}
      >
        {/* The drawer's frame replaces a host's, so the drawer stands alone. */}
        <HostFrame value={EMPTY_FRAME}>
          <ScrollView
            style={styles.scrollContent}
            contentContainerStyle={styles.scrollContentContainer}
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            <View
              ref={listRef}
              accessibilityRole="tablist"
              // A tab list is horizontal unless it says otherwise.
              aria-orientation="vertical"
              onKeyDown={Platform.OS === 'web' ? handleKeyDown : undefined}
            >
              {children}
            </View>
          </ScrollView>
        </HostFrame>
      </Surface>
    </View>
  );
}

// ---------------------------------------------------------------------------
// NavigationDrawerItem
// ---------------------------------------------------------------------------

/**
 * One destination: an optional `Icon`, a `Text` and an optional `NavigationDrawerBadge`, in the order written.
 * The icon and text take the item's size, color and typography, and `selectedName` on the icon follows the
 * active state.
 */
function NavigationDrawerItem({
  value,
  style,
  indicatorStyle,
  onPress,
  accessibilityLabel,
  children,
  ...props
}: NavigationDrawerItemProps) {
  const { selection, setOpen } = useNavigationDrawer();
  const { closeOnPress } = useNavigationDrawerView();
  const item = useSelectionItem(selection, value);
  const active = item.selected ?? false;
  const motion = useMotionConfig('fast');

  // Two values, so the indicator's size can overshoot on the spatial spring while its opacity does not.
  const scale = useSharedValue(active ? 1 : 0);
  const opacity = useSharedValue(active ? 1 : 0);

  React.useEffect(() => {
    scale.value = withSpring(active ? 1 : 0, motion.spatial.value);
    opacity.value = withSpring(active ? 1 : 0, motion.effects.value);
  }, [active, scale, opacity, motion.spatial, motion.effects]);

  const indicatorAnimatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(opacity.value, [0, 1], [0, 1], Extrapolation.CLAMP),
    transform: [{ scaleX: interpolate(scale.value, [0, 1], [0.5, 1]) }],
  }));

  const select = item.onSelectedChange;
  const handlePress = React.useCallback((e: TapEvent) => {
    select?.(true);
    onPress?.(e);
    if (closeOnPress) setOpen(false);
  }, [select, onPress, closeOnPress, setOpen]);

  // An enabled item's state layer matches its content, except that every item presses in the active color.
  const stateLayerColor: keyof Scheme = active ? 'onSecondaryContainer' : 'onSurface';
  const contentColor: keyof Scheme = active ? 'onSecondaryContainer' : 'onSurfaceVariant';
  // An inactive item turns `onSurface` on hover, focus and press (md.comp.navigation-drawer.inactive.hover.*).
  const interactionColor: keyof Scheme | undefined = active ? undefined : 'onSurface';
  // One frame for the item's content: its text and icon styles and its own selected state.
  const frame = React.useMemo<HostFrame>(() => {
    const content: Content = {
      icon: { color: contentColor, interactionColor, size: ICON_SIZE },
      // md.sys.typescale.label-large, on one line, with the prominent weight when active.
      text: {
        color: contentColor,
        interactionColor,
        variant: 'label',
        size: 'large',
        numberOfLines: 1,
        style: [styles.label, active && styles.activeLabel],
      },
    };
    return { content, selection: { selected: active } };
  }, [active, contentColor, interactionColor]);

  if (__DEV__ && !accessibilityLabel && !props['aria-label']) {
    const isLabel = childGuard<TextProps>('Text');
    if (!React.Children.toArray(children).some((child) => React.isValidElement(child) && isLabel(child))) {
      console.warn('NavigationDrawerItem: an item without a Text requires an accessibilityLabel prop.');
    }
  }

  return (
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
      <Surface shape="full" focus={ITEM_FOCUS} style={styles.surface}>
        <Animated.View pointerEvents="none" style={[styles.indicator, indicatorAnimatedStyle, indicatorStyle]} />
        <StateLayer color={stateLayerColor} pressedColor="onSecondaryContainer" />
        <View style={styles.content}>
          <HostFrame value={frame}>{children}</HostFrame>
        </View>
      </Surface>
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// NavigationDrawerBadge
// ---------------------------------------------------------------------------

/** A count or short status at the end of an item. */
function NavigationDrawerBadge({ style, ...props }: NavigationDrawerBadgeProps) {
  return (
    // The badge has its own color and layout, so it takes none of the item's text style.
    <HostFrame value={EMPTY_FRAME}>
      <Text variant="label" size="large" style={[styles.badge, style]} numberOfLines={1} {...props} />
    </HostFrame>
  );
}

// ---------------------------------------------------------------------------
// NavigationDrawerSection
// ---------------------------------------------------------------------------

/**
 * A group of destinations. A bare `Text` placed in it is the section's title and takes the title's color,
 * typography and padding. Give that `Text` `accessibilityRole="header"`. A drawer's headline is the title of
 * its first section. Put a `Divider` between sections yourself.
 *
 * @example
 * ```tsx
 * <NavigationDrawerSection>
 *   <Text accessibilityRole="header">Mail</Text>
 *   <NavigationDrawerItem value="inbox">
 *     <Text>Inbox</Text>
 *   </NavigationDrawerItem>
 * </NavigationDrawerSection>
 * ```
 */
function NavigationDrawerSection({ children, ...props }: NavigationDrawerSectionProps) {
  // md.comp.navigation-drawer.headline: `title-small` in `onSurfaceVariant`, on one line.
  const frame = React.useMemo<HostFrame>(
    () => ({
      content: {
        text: {
          color: 'onSurfaceVariant',
          variant: 'title',
          size: 'small',
          numberOfLines: 1,
          style: styles.sectionTitle,
        },
      },
    }),
    [],
  );

  return (
    <View {...props}>
      <HostFrame value={frame}>{children}</HostFrame>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create((theme, rt) => ({
  row: {
    flexDirection: 'row',
  },

  // Applied to the Surface's inner view, which fills the height. Surface owns the corners.
  container: {
    flex: 1,
    width: CONTAINER_WIDTH,
    paddingTop: rt.insets.top,
    paddingBottom: rt.insets.bottom,
    // The start edge is the window's edge, which a landscape notch can cover.
    paddingStart: rt.rtl ? rt.insets.right : rt.insets.left,

    variants: {
      variant: {
        // md.comp.navigation-drawer.standard.container.color.
        standard: {
          backgroundColor: theme.scheme.surface,
        },
        // md.comp.navigation-drawer.modal.container.color.
        modal: {
          backgroundColor: theme.scheme.surfaceContainerLow,
          maxWidth: rt.screen.width - MIN_SCRIM_WIDTH,
        },
      },
    },
  },

  scrollContent: {
    flex: 1,
  },

  scrollContentContainer: {
    paddingBottom: 8,
  },

  item: {
    paddingHorizontal: INDICATOR_PADDING,
  },

  surface: {
    height: INDICATOR_HEIGHT,
    justifyContent: 'center',
  },

  // md.comp.navigation-drawer.active-indicator.color and .shape.
  indicator: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.scheme.secondaryContainer,
    borderRadius: theme.shape.full,
  },

  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: CONTENT_PADDING - INDICATOR_PADDING,
    gap: ITEM_GAP,
  },

  label: {
    flex: 1,
  },

  // md.comp.navigation-drawer.active.label-text.weight. The weight alone, so a `variant` or `size` on the
  // consumer's `Text` still applies to an active item.
  activeLabel: {
    fontWeight: theme.typography.label.largeProminent.fontWeight,
  },

  // md.comp.navigation-drawer.large-badge-label.color.
  badge: {
    color: theme.scheme.onSurfaceVariant,
    // Stays at the end in an item with no text to push it there.
    marginStart: 'auto',
  },

  sectionTitle: {
    paddingHorizontal: CONTENT_PADDING,
    paddingTop: SECTION_TITLE_PADDING_TOP,
    paddingBottom: SECTION_TITLE_PADDING_BOTTOM,
  },
}));

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

NavigationDrawer.displayName = 'NavigationDrawer';
NavigationDrawerTrigger.displayName = 'NavigationDrawerTrigger';
NavigationDrawerView.displayName = 'NavigationDrawerView';
NavigationDrawerSheet.displayName = 'NavigationDrawerSheet';
NavigationDrawerItem.displayName = 'NavigationDrawerItem';
NavigationDrawerBadge.displayName = 'NavigationDrawerBadge';
NavigationDrawerSection.displayName = 'NavigationDrawerSection';

export type {
  NavigationDrawerBadgeProps,
  NavigationDrawerItemProps,
  NavigationDrawerProps,
  NavigationDrawerSectionProps,
  NavigationDrawerTriggerProps,
  NavigationDrawerVariant,
  NavigationDrawerViewProps,
};
export {
  NavigationDrawer,
  NavigationDrawerBadge,
  NavigationDrawerItem,
  NavigationDrawerSection,
  NavigationDrawerTrigger,
  NavigationDrawerView,
  useNavigationDrawer,
};
