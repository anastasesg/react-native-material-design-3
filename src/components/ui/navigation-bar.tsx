/// Material Design Navigation Bar
/// Overview: https://m3.material.io/components/navigation-bar/overview
/// Specs: https://m3.material.io/components/navigation-bar/specs
/// Guidelines: https://m3.material.io/components/navigation-bar/guidelines
/// Accessibility: https://m3.material.io/components/navigation-bar/accessibility

import React, { useCallback, useEffect, useMemo } from 'react';
import { Platform, type StyleProp, View, type ViewProps, type ViewStyle } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';

import { Pressable, type PressableProps, type TapEvent } from '@/components/custom/pressable';
import { StateLayer } from '@/components/custom/state-layer';
import { type FocusRing, Surface } from '@/components/custom/surface';
import type { IconProps } from '@/components/ui/icon';
import type { TextProps } from '@/components/ui/text';
import { useMotionConfig } from '@/hooks/use-motion-config';
import type { ElevationLevel } from '@/theme/elevation';
import type { Scheme } from '@/theme/scheme';
import { childGuard } from '@/utilities/children';
import type { Content } from '@/utilities/content';
import { createComponentContext } from '@/utilities/create-component-context';
import { HostFrame } from '@/utilities/host-frame';
import { type SelectionGroup, useSelectionGroup, useSelectionItem } from '@/utilities/selection';
import { moveTabFocus, type TabListKeyEvent } from '@/utilities/tab-list-focus';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** Item layout — an icon over its text, or the two side by side. */
type NavigationBarItemLayout = 'vertical' | 'horizontal';

type NavigationBarProps = Omit<ViewProps, 'style'> & {
  ref?: React.Ref<React.ComponentRef<typeof View>>;

  /** Value of the active item (controlled). A value that matches no item shows none as active. */
  value?: string;

  /** Value of the item that is active at first (uncontrolled). Without it and `value`, none is. */
  defaultValue?: string;

  /** Called when another item becomes active. */
  onValueChange?: (value: string) => void;

  /**
   * `'vertical'` puts an item's icon over its text, for compact windows. `'horizontal'` puts them side by
   * side, for medium windows.
   * @default 'vertical'
   */
  itemLayout?: NavigationBarItemLayout;

  /** Style applied to the root view: margin and position. */
  style?: StyleProp<ViewStyle>;

  /** Style applied to the visible bar (the Surface): its background and padding. */
  containerStyle?: StyleProp<ViewStyle>;
};

type NavigationBarItemProps = Omit<PressableProps, 'disabled' | 'style'> & {
  /** Identifies the item within its `NavigationBar`. Unique among its siblings. */
  value: string;

  /** Style applied to the root Pressable. */
  style?: StyleProp<ViewStyle>;

  /** Style applied to the active indicator. */
  indicatorStyle?: StyleProp<ViewStyle>;
};

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

type NavigationBarContextValue = {
  selection: SelectionGroup | null;
  itemLayout: NavigationBarItemLayout;
};

const [NavigationBarProvider, useNavigationBar] = createComponentContext<NavigationBarContextValue>('NavigationBar');

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

/** md.comp.nav-bar.container.height. Larger text grows the bar. */
const CONTAINER_MIN_HEIGHT = 64;

/** md.comp.nav-bar.container.elevation */
const CONTAINER_ELEVATION: ElevationLevel = 2;

/** md.comp.nav-bar.item.icon.size */
const ICON_SIZE = 24;

/** md.comp.nav-bar.item.vertical.active-indicator.width and .height */
const VERTICAL_INDICATOR_WIDTH = 56;
const VERTICAL_INDICATOR_HEIGHT = 32;

/** md.comp.nav-bar.item.vertical.container.between-space: above the indicator and below the text. */
const VERTICAL_ITEM_SPACE = 6;

/** md.comp.nav-bar.item.vertical.active-indicator.icon-label-space: between the indicator and the text. */
const VERTICAL_INDICATOR_LABEL_SPACE = 4;

/** Space inside the vertical indicator above and below the icon. */
const VERTICAL_ICON_INSET = (VERTICAL_INDICATOR_HEIGHT - ICON_SIZE) / 2;

/** md.comp.nav-bar.item.horizontal.active-indicator.height */
const HORIZONTAL_INDICATOR_HEIGHT = 40;

/** md.comp.nav-bar.item.horizontal.active-indicator.leading-space and .trailing-space */
const HORIZONTAL_INDICATOR_PADDING = 16;

/** md.comp.nav-bar.item.horizontal.active-indicator.icon-label-space */
const HORIZONTAL_ICON_LABEL_SPACE = 4;

/**
 * Horizontal items share one width up to this one, and keep this margin at each edge of the bar. M3 asks for
 * a constant width and padding at the edges and gives neither number, so both are this library's.
 */
const HORIZONTAL_ITEM_MAX_WIDTH = 168;
const HORIZONTAL_EDGE_MARGIN = 24;

/** M3 spec: three to five destinations. */
const MIN_ITEMS = 3;
const MAX_ITEMS = 5;

/**
 * md.comp.navigation-bar.focus.indicator: `secondary`, with md.sys.state.focus-indicator.inner-offset.
 * The ring is drawn inside the indicator.
 */
const ITEM_FOCUS: FocusRing = { color: 'secondary', width: 3, offset: -3 };

// ---------------------------------------------------------------------------
// NavigationBar
// ---------------------------------------------------------------------------

/**
 * M3 Navigation bar — three to five destinations at the bottom of the window, one of them active.
 *
 * The active item is controlled (`value` with `onValueChange`) or uncontrolled (`defaultValue`). The bar
 * adds the bottom and side safe-area insets itself.
 *
 * @example
 * ```tsx
 * <NavigationBar defaultValue="home">
 *   <NavigationBarItem value="home">
 *     <Icon name="home" />
 *     <Text>Home</Text>
 *   </NavigationBarItem>
 *   <NavigationBarItem value="saved">
 *     <Badge size="large" count={3}>
 *       <Icon name="bookmark" selectedName="bookmark_added" />
 *     </Badge>
 *     <Text>Saved</Text>
 *   </NavigationBarItem>
 *   …
 * </NavigationBar>
 * ```
 */
function NavigationBar({
  ref,
  value,
  defaultValue,
  onValueChange,
  itemLayout = 'vertical',
  style,
  containerStyle,
  children,
  ...props
}: NavigationBarProps) {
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

  styles.useVariants({ itemLayout });

  const contextValue = useMemo<NavigationBarContextValue>(() => ({ selection, itemLayout }), [selection, itemLayout]);

  // Key events bubble from the items to the tab list.
  const handleKeyDown = useCallback((event: TabListKeyEvent) => moveTabFocus(event, 'horizontal'), []);

  if (__DEV__) {
    const isItem = childGuard<NavigationBarItemProps>('NavigationBarItem');
    const all = React.Children.toArray(children);
    const count = all.filter((child) => React.isValidElement(child) && isItem(child)).length;
    // Too few is certain only when every child is an item: a wrapper can hold more.
    if (count > MAX_ITEMS || (count === all.length && count < MIN_ITEMS)) {
      console.warn(`NavigationBar: M3 spec asks for ${MIN_ITEMS} to ${MAX_ITEMS} destinations, not ${count}.`);
    }
  }

  return (
    <NavigationBarProvider value={contextValue}>
      <View ref={ref} role="navigation" style={style} {...props}>
        <Surface shape="none" elevation={CONTAINER_ELEVATION} focus={false} style={[styles.container, containerStyle]}>
          <View
            accessibilityRole="tablist"
            style={styles.list}
            onKeyDown={Platform.OS === 'web' ? handleKeyDown : undefined}
          >
            {children}
          </View>
        </Surface>
      </View>
    </NavigationBarProvider>
  );
}

// ---------------------------------------------------------------------------
// NavigationBarItem
// ---------------------------------------------------------------------------

/**
 * One destination of a {@link NavigationBar}. Place a bare `Icon`, then a `Text`, as children: they take
 * their size, color and typography from the `Content` ambient the item publishes. A vertical item needs the
 * icon, with a `name`. `<Icon selectedName="…">` swaps its glyph while the item is active, and a `Badge` goes
 * around the `Icon`.
 *
 * `onPress` runs on every press, including a press on the active item.
 */
function NavigationBarItem({
  value,
  style,
  indicatorStyle,
  onPress,
  accessibilityLabel,
  children,
  ...props
}: NavigationBarItemProps) {
  const { selection, itemLayout } = useNavigationBar();
  const item = useSelectionItem(selection, value);
  const active = item.selected ?? false;
  const motion = useMotionConfig('fast');

  styles.useVariants({ itemLayout });

  // Two values, so the indicator's size can overshoot on the spatial spring while its opacity does not.
  const scale = useSharedValue(active ? 1 : 0);
  const opacity = useSharedValue(active ? 1 : 0);

  useEffect(() => {
    scale.value = withSpring(active ? 1 : 0, motion.spatial.value);
    opacity.value = withSpring(active ? 1 : 0, motion.effects.value);
  }, [active, scale, opacity, motion.spatial, motion.effects]);

  // M3: the indicator grows from its middle along one axis.
  const indicatorAnimatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(opacity.value, [0, 1], [0, 1], Extrapolation.CLAMP),
    transform: [{ scaleX: interpolate(scale.value, [0, 1], [0.5, 1]) }],
  }));

  const select = item.onSelectedChange;
  const handlePress = useCallback(
    (e: TapEvent) => {
      select?.(true);
      onPress?.(e);
    },
    [select, onPress],
  );

  const vertical = itemLayout === 'vertical';
  // An inactive item turns `onSurface` on hover, focus and press (md.comp.navigation-bar.inactive.hover.*).
  const interactionColor: keyof Scheme | undefined = active ? undefined : 'onSurface';
  // One frame for the item's content: its text and icon styles and its own selected state.
  const frame = useMemo<HostFrame>(() => {
    const content: Content = {
      icon: { color: active ? 'onSecondaryContainer' : 'onSurfaceVariant', interactionColor, size: ICON_SIZE },
      // md.sys.typescale.label-medium, with the prominent weight when active. Larger text wraps to two lines.
      text: {
        color: active ? 'secondary' : 'onSurfaceVariant',
        interactionColor,
        variant: 'label',
        size: 'medium',
        numberOfLines: 2,
        style: [vertical ? styles.verticalLabel : styles.horizontalLabel, active && styles.activeLabel],
      },
    };
    return { content, selection: { selected: active } };
  }, [active, interactionColor, vertical]);

  if (__DEV__ && !accessibilityLabel && !props['aria-label']) {
    const isLabel = childGuard<TextProps>('Text');
    if (!React.Children.toArray(children).some((child) => React.isValidElement(child) && isLabel(child))) {
      console.warn('NavigationBarItem: an item without a Text requires an accessibilityLabel prop.');
    }
  }

  // The vertical indicator and text are placed for an icon above them. A wrapper such as `Badge` counts as one.
  if (__DEV__ && vertical) {
    const isIcon = childGuard<IconProps>('Icon');
    const isLabel = childGuard<TextProps>('Text');
    const hasIcon = React.Children.toArray(children).some(
      (child) => React.isValidElement(child) && (isIcon(child) ? child.props.name !== undefined : !isLabel(child)),
    );
    if (!hasIcon) {
      console.warn('NavigationBarItem: a vertical item requires an Icon with a "name" before its Text.');
    }
  }

  // The indicator and the state layer, which the pill around them clips.
  const layers = (
    <>
      <Animated.View pointerEvents="none" style={[styles.indicator, indicatorAnimatedStyle, indicatorStyle]} />
      <StateLayer color="onSecondaryContainer" />
    </>
  );

  const parts = <HostFrame value={frame}>{children}</HostFrame>;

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
      {vertical ? (
        <View style={styles.verticalContent}>
          {/* Behind the icon rather than around it, so a badge that overhangs the pill is not clipped. */}
          <View pointerEvents="none" style={styles.verticalPillSlot}>
            <Surface shape="full" focus={ITEM_FOCUS} style={styles.verticalPill}>
              {layers}
            </Surface>
          </View>
          {parts}
        </View>
      ) : (
        <Surface shape="full" focus={ITEM_FOCUS} style={styles.horizontalPill}>
          {layers}
          {parts}
        </Surface>
      )}
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create((theme, rt) => ({
  // Applied to the Surface's inner view. Native swaps start and end in RTL, so each side picks its own inset.
  container: {
    backgroundColor: theme.scheme.surfaceContainer,
    paddingBottom: rt.insets.bottom,
    paddingStart: rt.rtl ? rt.insets.right : rt.insets.left,
    paddingEnd: rt.rtl ? rt.insets.left : rt.insets.right,
  },
  list: {
    flexDirection: 'row',
    minHeight: CONTAINER_MIN_HEIGHT,

    variants: {
      itemLayout: {
        vertical: {},
        horizontal: {
          justifyContent: 'center',
          paddingHorizontal: HORIZONTAL_EDGE_MARGIN,
        },
      },
    },
  },
  // md.comp.nav-bar.item.between-space is 0: the items share the row.
  item: {
    flex: 1,
    minHeight: CONTAINER_MIN_HEIGHT,

    variants: {
      itemLayout: {
        // Aligned to the top, so icons stay level when one label wraps.
        vertical: {},
        horizontal: {
          maxWidth: HORIZONTAL_ITEM_MAX_WIDTH,
          alignItems: 'center',
          justifyContent: 'center',
          paddingVertical: (CONTAINER_MIN_HEIGHT - HORIZONTAL_INDICATOR_HEIGHT) / 2,
        },
      },
    },
  },
  verticalContent: {
    alignItems: 'center',
    paddingTop: VERTICAL_ITEM_SPACE + VERTICAL_ICON_INSET,
    paddingBottom: VERTICAL_ITEM_SPACE,
  },
  verticalPillSlot: {
    position: 'absolute',
    top: VERTICAL_ITEM_SPACE,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  verticalPill: {
    width: VERTICAL_INDICATOR_WIDTH,
    height: VERTICAL_INDICATOR_HEIGHT,
  },
  horizontalPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: HORIZONTAL_INDICATOR_HEIGHT,
    paddingVertical: (HORIZONTAL_INDICATOR_HEIGHT - ICON_SIZE) / 2,
    paddingHorizontal: HORIZONTAL_INDICATOR_PADDING,
    gap: HORIZONTAL_ICON_LABEL_SPACE,
  },
  indicator: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.scheme.secondaryContainer,
    borderRadius: theme.shape.full,
  },
  verticalLabel: {
    textAlign: 'center',
    marginTop: VERTICAL_ICON_INSET + VERTICAL_INDICATOR_LABEL_SPACE,
  },
  // `flexShrink` lets a long label wrap beside the icon.
  horizontalLabel: {
    textAlign: 'center',
    flexShrink: 1,
  },
  activeLabel: {
    fontWeight: theme.typography.label.mediumProminent.fontWeight,
  },
}));

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

NavigationBar.displayName = 'NavigationBar';
NavigationBarItem.displayName = 'NavigationBarItem';

export type { NavigationBarItemLayout, NavigationBarItemProps, NavigationBarProps };
export { NavigationBar, NavigationBarItem, useNavigationBar };
