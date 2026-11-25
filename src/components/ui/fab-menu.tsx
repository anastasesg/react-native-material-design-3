/// Material Design FAB Menu
/// Overview: https://m3.material.io/components/fab-menu/overview
/// Specs: https://m3.material.io/components/fab-menu/specs
/// Guidelines: https://m3.material.io/components/fab-menu/guidelines
/// Accessibility: https://m3.material.io/components/fab-menu/accessibility

import React, { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, type StyleProp, View, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
} from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';

import { Overlay, useOverlay } from '@/components/custom/overlay';
import { Pressable, type PressableProps, type TapEvent } from '@/components/custom/pressable';
import { StateLayer } from '@/components/custom/state-layer';
import { Surface, type SurfaceInteractions } from '@/components/custom/surface';
import { PressTrigger } from '@/components/custom/trigger';
import { FAB, type FABColorStyle, FABIcon, type FABProps } from '@/components/ui/fab';
import { Icon, type IconProps } from '@/components/ui/icon';
import { Text, type TextProps } from '@/components/ui/text';
import { useControllableState } from '@/hooks/use-controllable-state';
import { useMotionConfig } from '@/hooks/use-motion-config';
import type { Scheme } from '@/theme/scheme';
import { createComponentContext } from '@/utilities/create-component-context';
import { createScope } from '@/utilities/create-scope';
import { type ComponentDefaults, Defaults } from '@/utilities/defaults';
import { EdgesAmbient } from '@/utilities/edges';
import { SeamScopeReset } from '@/utilities/seam-scope';
import { SelectionAmbient } from '@/utilities/selection';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** Color set of the menu: the close button takes the solid color and the items its container color. */
type FABMenuColor = 'primary' | 'secondary' | 'tertiary';

/** The window position of the view that holds the trigger. */
type FABMenuAnchor = { x: number; y: number; width: number };

type FABMenuProps = {
  /**
   * Color set of the menu. It also sets the default `colorStyle` of the trigger `FAB` (the container color)
   * and of the close button (the solid color).
   * @default 'primary'
   */
  color?: FABMenuColor;

  /** Controlled open state. When provided, the consumer owns it and updates it through `onOpenChange`. */
  open?: boolean;

  /**
   * Initial open state when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean;

  /** Called when the menu opens or closes, controlled or not. */
  onOpenChange?: (open: boolean) => void;

  /**
   * Style of the view that holds the trigger. Position the menu with it: the close button is anchored to this
   * view's top trailing corner, so a position set on the `FAB` itself leaves the view empty.
   */
  style?: StyleProp<ViewStyle>;

  /** A `FABMenuTrigger` and a `FABMenuView`. */
  children?: React.ReactNode;
};

type FABMenuTriggerProps = PressableProps & {
  /**
   * Renders the one child as the trigger, with the press and `aria-expanded` merged into it, instead of a
   * `Pressable` around the children. M3 opens a FAB menu from a `FAB`, so pass one.
   * @default false
   */
  asChild?: boolean;
};

type FABMenuViewProps = {
  /** Style applied to the column that holds the items and the close button. */
  style?: StyleProp<ViewStyle>;

  /** A `FABMenuItems` and a `FABMenuClose`. */
  children?: React.ReactNode;
};

type FABMenuItemsProps = {
  /** Style applied to the scroll area. */
  style?: StyleProp<ViewStyle>;

  /** Two to six `FABMenuItem`s. */
  children?: React.ReactNode;
};

/** No `disabled`: M3 gives a menu item no disabled state, so leave an unavailable action out. */
type FABMenuItemProps = Omit<PressableProps, 'disabled' | 'style'> & {
  /** Called when the item is pressed. The menu closes after it. */
  onPress?: (e: TapEvent) => void;

  /** Style applied to the root Pressable. */
  style?: StyleProp<ViewStyle>;

  /** Style applied to the item's container, for background, padding and layout. */
  containerStyle?: StyleProp<ViewStyle>;

  /** A `FABMenuItemIcon` and a `FABMenuItemLabel`. */
  children?: React.ReactNode;
};

type FABMenuItemIconProps = IconProps;

type FABMenuItemLabelProps = Omit<TextProps, 'variant' | 'size'>;

/**
 * The close button's `FAB` props. `colorStyle` defaults to the menu's solid color, whatever `FAB` says its own
 * default is. There is no `size`: the close button is 56dp (md.comp.fab-menu.close-button.container.height),
 * and the menu is placed on that.
 */
type FABMenuCloseProps = Omit<
  FABProps,
  | 'children'
  | 'accessibilityLabel'
  | 'size'
  | 'toggle'
  | 'selected'
  | 'defaultSelected'
  | 'onSelectedChange'
  | 'selectedAccessibilityLabel'
  | 'selectedTooltip'
> & {
  /**
   * Describes the button for screen readers.
   * @default 'Toggle menu'
   */
  accessibilityLabel?: string;

  /**
   * The button's content. Pass a `FABIcon` with `size={20}` to change the icon.
   * @default a 20dp `close` icon
   */
  children?: React.ReactNode;
};

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

type FABMenuCtx = {
  color: FABMenuColor;
  open: boolean;
  setOpen: (open: boolean) => void;
  /** `null` until the trigger's view has been measured, or when it has no size. */
  anchor: FABMenuAnchor | null;
};

const [FABMenuProvider, useFABMenu] = createComponentContext<FABMenuCtx>('FABMenu');

/** What `FABMenuItems` shares with its items: the pause between one item entering and the next. */
type FABMenuScopeShared = { delay: number };

const [FABMenuScope, useFABMenuSlot, , FABMenuScopeReset] = createScope<FABMenuScopeShared>('FABMenu');

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

/** md.comp.fab-menu.close-button.container.height and .width: 56dp. */
const CLOSE_SIZE = 56;
/** md.comp.fab-menu.close-button.icon.size: 20dp. */
const CLOSE_ICON_SIZE = 20;
/** md.comp.fab-menu.close-button.between-space: md.sys.measurement.space100. */
const CLOSE_BETWEEN_SPACE = 8;
/** md.comp.fab-menu.menu-item.container.height: 56dp. A minimum here, so a long label can wrap. */
const ITEM_HEIGHT = 56;
/** md.comp.fab-menu.menu-item.icon.size: 24dp. */
const ITEM_ICON_SIZE = 24;
/** md.comp.fab-menu.menu-item.leading-space and .trailing-space: md.sys.measurement.space300. */
const ITEM_SIDE_SPACE = 24;
/** md.comp.fab-menu.menu-item.icon-label-space: md.sys.measurement.space100. */
const ITEM_ICON_LABEL_SPACE = 8;
/** Keeps a label that wraps off the item's top and bottom edges. A one-line item stays at its minimum height. */
const ITEM_BLOCK_SPACE = 8;
/** md.comp.fab-menu.menu-item.between-space: md.sys.measurement.space50. */
const ITEM_BETWEEN_SPACE = 4;
/** The distance the menu keeps from the window edges. */
const MENU_MARGIN = 16;
/**
 * Room around the items inside the scroll area, which clips: enough for the focus ring, and for most of a raised
 * item's shadow. The soft edge of a shadow can still be cut.
 */
const SCROLL_BLEED = 8;
/** Pause between one item entering and the next, in ms. */
const STAGGER_DELAY = 30;

/** md.comp.fab-menu.menu-item.container.elevation: level 0 at rest. */
const ITEM_ELEVATION = 0;
/** md.comp.fab-menu.*.list-item.{hovered,focused,pressed}.container.elevation: levels 4, 3 and 3. */
const ITEM_INTERACTIONS: SurfaceInteractions = { elevations: { hover: 4, focus: 3, press: 3 } };

/** The close button has one shape, md.sys.shape.corner.full, so it does not morph. */
const NO_SHAPES: NonNullable<SurfaceInteractions['shapes']> = {};

/** The trigger's color per set: M3 pairs each set with its container color or its solid color FAB. */
const TRIGGER_COLOR: Record<FABMenuColor, FABColorStyle> = {
  primary: 'primaryContainer',
  secondary: 'secondaryContainer',
  tertiary: 'tertiaryContainer',
};

/** State layer color of an item: md.comp.fab-menu.*.list-item.*.state-layer.color. */
const ITEM_STATE_COLOR: Record<FABMenuColor, keyof Scheme> = {
  primary: 'onPrimaryContainer',
  secondary: 'onSecondaryContainer',
  tertiary: 'onTertiaryContainer',
};

function sameAnchor(a: FABMenuAnchor | null, b: FABMenuAnchor | null): boolean {
  if (a === null || b === null) return a === b;
  return a.x === b.x && a.y === b.y && a.width === b.width;
}

// ---------------------------------------------------------------------------
// FABMenu
// ---------------------------------------------------------------------------

/**
 * **M3 FAB menu.** Two to six related actions that open from a `FAB`. It owns the open state and holds the
 * trigger in the page; the menu itself is drawn by `FABMenuView`.
 *
 * The view that holds the trigger is measured when the menu opens, so the close button lands on the FAB's top
 * trailing corner. Position the menu through `style` on this component, not on the `FAB`.
 *
 * @example
 * ```tsx
 * <FABMenu style={styles.corner}>
 *   <FABMenuTrigger asChild>
 *     <FAB accessibilityLabel="Open menu">
 *       <FABIcon name="add" />
 *     </FAB>
 *   </FABMenuTrigger>
 *   <FABMenuView>
 *     <FABMenuItems>
 *       <FABMenuItem onPress={share}>
 *         <FABMenuItemIcon name="share" />
 *         <FABMenuItemLabel>Share</FABMenuItemLabel>
 *       </FABMenuItem>
 *     </FABMenuItems>
 *     <FABMenuClose />
 *   </FABMenuView>
 * </FABMenu>
 * ```
 */
function FABMenu({
  color = 'primary',
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  style,
  children,
}: FABMenuProps) {
  const [open, setOpen] = useControllableState({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  const anchorRef = useRef<React.ComponentRef<typeof View>>(null);
  const [anchor, setAnchor] = useState<FABMenuAnchor | null>(null);

  const measure = useCallback(() => {
    anchorRef.current?.measureInWindow((x, y, width, height) => {
      // An empty view has no corner to anchor to, so the menu falls back to the window's bottom corner.
      const next = width > 0 && height > 0 ? { x, y, width } : null;
      if (__DEV__ && next === null) {
        console.warn(
          'FABMenu: the view around the trigger has no size, so the menu opens in the window corner. ' +
            'Position the menu with the "style" prop of FABMenu, not on the FAB.',
        );
      }
      setAnchor((prev) => (sameAnchor(prev, next) ? prev : next));
    });
  }, []);

  // A layout effect, so on native the menu is placed before its first frame.
  useLayoutEffect(() => {
    if (open) measure();
  }, [open, measure]);

  const ctx = useMemo<FABMenuCtx>(() => ({ color, open, setOpen, anchor }), [color, open, setOpen, anchor]);

  return (
    <FABMenuProvider value={ctx}>
      {/* `collapsable={false}`: Android would otherwise flatten the view away, leaving nothing to measure. */}
      <View
        ref={anchorRef}
        collapsable={false}
        style={style}
        onLayout={() => {
          if (open) measure();
        }}
      >
        {children}
      </View>
    </FABMenuProvider>
  );
}

// ---------------------------------------------------------------------------
// FABMenuTrigger
// ---------------------------------------------------------------------------

/**
 * Opens the menu. It gives a `FAB` below it the container color of the menu's set, which a `colorStyle` prop on
 * the `FAB` overrides, and hides it while the menu is open, because the close button takes its place.
 */
function FABMenuTrigger({ style, children, ...props }: FABMenuTriggerProps) {
  const { color, open, setOpen } = useFABMenu();
  const defaults = useMemo<Partial<ComponentDefaults>>(() => ({ fab: { colorStyle: TRIGGER_COLOR[color] } }), [color]);

  return (
    <Defaults value={defaults}>
      <PressTrigger aria-expanded={open} {...props} style={[style, open && styles.hidden]} action={() => setOpen(true)}>
        {children}
      </PressTrigger>
    </Defaults>
  );
}

// ---------------------------------------------------------------------------
// FABMenuView
// ---------------------------------------------------------------------------

/** The column of the open menu: anchored to the trigger and faded with the overlay. */
function FABMenuColumn({ style, children }: FABMenuViewProps) {
  const { anchor } = useFABMenu();
  const { fade } = useOverlay();

  const fadeStyle = useAnimatedStyle(() => ({ opacity: Math.max(0, Math.min(1, fade.value)) }));

  return (
    <Animated.View
      pointerEvents="box-none"
      style={[
        styles.column,
        anchor ? styles.anchored(anchor.x, anchor.y, anchor.width) : styles.unanchored,
        style,
        fadeStyle,
      ]}
    >
      {/* A menu opened from inside a group stands alone: its buttons take no seam, selection or slot from it. */}
      <EdgesAmbient reset value={{}}>
        <SelectionAmbient reset value={{}}>
          <SeamScopeReset>{children}</SeamScopeReset>
        </SelectionAmbient>
      </EdgesAmbient>
    </Animated.View>
  );
}

/**
 * The open menu, in the shared `Overlay`: a scrim that closes the menu on press, the hardware back button, and
 * the exit fade. It renders nothing while the menu is closed.
 */
function FABMenuView({ style, children }: FABMenuViewProps) {
  const { open, setOpen } = useFABMenu();

  return (
    <Overlay open={open} onDismiss={() => setOpen(false)} scrimLabel="Close menu">
      <FABMenuColumn style={style}>{children}</FABMenuColumn>
    </Overlay>
  );
}

// ---------------------------------------------------------------------------
// FABMenuItems
// ---------------------------------------------------------------------------

/**
 * The list of items. It scrolls when the window is too short for them, and the close button stays below it.
 * Its items enter one after the other, starting with the one nearest the close button.
 */
function FABMenuItems({ style, children }: FABMenuItemsProps) {
  const { reducedMotion } = useMotionConfig('fast');
  const shared = useMemo<FABMenuScopeShared>(() => ({ delay: reducedMotion ? 0 : STAGGER_DELAY }), [reducedMotion]);

  return (
    <ScrollView
      style={[styles.scrollArea, style]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      bounces={false}
    >
      <FABMenuScope axis="vertical" shared={shared}>
        {children}
      </FABMenuScope>
    </ScrollView>
  );
}

// ---------------------------------------------------------------------------
// FABMenuItem
// ---------------------------------------------------------------------------

/** One action of the menu. A press runs `onPress` and closes the menu. Must be inside `FABMenuItems`. */
function FABMenuItem({ onPress, style, containerStyle, children, ...props }: FABMenuItemProps) {
  const { color, setOpen } = useFABMenu();
  const { index, count, onLayout, shared } = useFABMenuSlot();
  const motion = useMotionConfig('fast');
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);
  const entered = useSharedValue(false);
  const { delay } = shared;

  useAnimatedReaction(
    // How many items sit between this one and the close button. Negative until the scope has placed it.
    () => (index.value < 0 ? -1 : count.value - 1 - index.value),
    (fromClose) => {
      if (fromClose < 0 || entered.value) return;
      entered.value = true;
      const wait = (fromClose + 1) * delay;
      scale.value = withDelay(wait, withSpring(1, motion.spatial.value));
      opacity.value = withDelay(wait, withSpring(1, motion.effects.value));
    },
  );

  const enterStyle = useAnimatedStyle(() => ({ opacity: opacity.value, transform: [{ scale: scale.value }] }));

  styles.useVariants({ color });

  const handlePress = useCallback(
    (e: TapEvent) => {
      onPress?.(e);
      setOpen(false);
    },
    [onPress, setOpen],
  );

  return (
    <Animated.View onLayout={onLayout} style={enterStyle}>
      <Pressable style={style} onPress={handlePress} speed="fast" accessibilityRole="button" {...props}>
        <Surface
          shape="full"
          elevation={ITEM_ELEVATION}
          interactions={ITEM_INTERACTIONS}
          style={[styles.item, containerStyle]}
        >
          <StateLayer color={ITEM_STATE_COLOR[color]} />
          <FABMenuScopeReset>{children}</FABMenuScopeReset>
        </Surface>
      </Pressable>
    </Animated.View>
  );
}

// ---------------------------------------------------------------------------
// FABMenuItemIcon
// ---------------------------------------------------------------------------

/** The icon of an item, 24dp in the content color of the menu's set. */
function FABMenuItemIcon({ style, ...props }: FABMenuItemIconProps) {
  const { color } = useFABMenu();
  styles.useVariants({ color });

  return (
    // The label names the item, so the glyph is hidden from screen readers. On a view, because `Icon` passes no
    // accessibility props on.
    <View aria-hidden accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Icon size={ITEM_ICON_SIZE} style={[styles.itemContent, style]} {...props} />
    </View>
  );
}

// ---------------------------------------------------------------------------
// FABMenuItemLabel
// ---------------------------------------------------------------------------

/** The label of an item, `title-medium`. It wraps instead of truncating, as M3 asks. */
function FABMenuItemLabel({ style, ...props }: FABMenuItemLabelProps) {
  const { color } = useFABMenu();
  styles.useVariants({ color });

  return <Text variant="title" size="medium" style={[styles.itemContent, styles.itemLabel, style]} {...props} />;
}

// ---------------------------------------------------------------------------
// FABMenuClose
// ---------------------------------------------------------------------------

/**
 * The close button: a 56dp round `FAB` in the solid color of the menu's set, which scales in where the trigger
 * was. A prop overrides what the menu sets. It closes the menu after `onPress`.
 */
function FABMenuClose({ accessibilityLabel = 'Toggle menu', onPress, children, ...props }: FABMenuCloseProps) {
  const { color, open, setOpen } = useFABMenu();
  const { progress } = useOverlay();
  const defaults = useMemo<Partial<ComponentDefaults>>(
    // Never disabled by a subtree default: it is the visible way out of the menu.
    () => ({ fab: { colorStyle: color, disabled: false } }),
    [color],
  );

  // The spatial spring can overshoot below 0 on the way out, which would mirror the button.
  const scaleStyle = useAnimatedStyle(() => ({ transform: [{ scale: Math.max(0, progress.value) }] }));

  const handlePress = useCallback(
    (e: TapEvent) => {
      onPress?.(e);
      setOpen(false);
    },
    [onPress, setOpen],
  );

  return (
    <Animated.View style={scaleStyle}>
      <Defaults value={defaults}>
        <FAB
          restShape="full"
          interactionShapes={NO_SHAPES}
          aria-expanded={open}
          {...props}
          size="regular"
          accessibilityLabel={accessibilityLabel}
          onPress={handlePress}
        >
          {children ?? <FABIcon name="close" size={CLOSE_ICON_SIZE} />}
        </FAB>
      </Defaults>
    </Animated.View>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create((theme, rt) => ({
  // The trigger keeps its place while the menu is open, so the menu can be measured against it.
  hidden: {
    opacity: 0,
  },
  column: {
    position: 'absolute',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  // Ends at the trigger's trailing edge, with the close button's top on the trigger's top. `x` counts from the
  // left, so in RTL the trailing edge is `x` from the end side.
  anchored: (x: number, y: number, width: number) => ({
    top: rt.insets.top + MENU_MARGIN,
    height: Math.max(CLOSE_SIZE, y + CLOSE_SIZE - rt.insets.top - MENU_MARGIN),
    start: 0,
    paddingStart: (rt.rtl ? rt.insets.right : rt.insets.left) + MENU_MARGIN,
    ...(rt.rtl ? { end: x } : { width: x + width }),
  }),
  // No trigger to measure: the window's bottom trailing corner.
  unanchored: {
    top: rt.insets.top + MENU_MARGIN,
    bottom: rt.insets.bottom + MENU_MARGIN,
    start: (rt.rtl ? rt.insets.right : rt.insets.left) + MENU_MARGIN,
    end: (rt.rtl ? rt.insets.left : rt.insets.right) + MENU_MARGIN,
  },
  // Only as tall as the items, so a press above them reaches the scrim. The negative margin puts the items back
  // on the trailing edge, past the room the content keeps around them.
  scrollArea: {
    flexGrow: 0,
    flexShrink: 1,
    marginEnd: -SCROLL_BLEED,
  },
  scrollContent: {
    alignItems: 'flex-end',
    gap: ITEM_BETWEEN_SPACE,
    paddingHorizontal: SCROLL_BLEED,
    paddingTop: SCROLL_BLEED,
    paddingBottom: CLOSE_BETWEEN_SPACE,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: ITEM_HEIGHT,
    paddingHorizontal: ITEM_SIDE_SPACE,
    paddingVertical: ITEM_BLOCK_SPACE,
    gap: ITEM_ICON_LABEL_SPACE,

    variants: {
      color: {
        primary: { backgroundColor: theme.scheme.primaryContainer },
        secondary: { backgroundColor: theme.scheme.secondaryContainer },
        tertiary: { backgroundColor: theme.scheme.tertiaryContainer },
      },
    },
  },
  itemContent: {
    variants: {
      color: {
        primary: { color: theme.scheme.onPrimaryContainer },
        secondary: { color: theme.scheme.onSecondaryContainer },
        tertiary: { color: theme.scheme.onTertiaryContainer },
      },
    },
  },
  itemLabel: {
    flexShrink: 1,
  },
}));

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

FABMenu.displayName = 'FABMenu';
FABMenuTrigger.displayName = 'FABMenuTrigger';
FABMenuColumn.displayName = 'FABMenuColumn';
FABMenuView.displayName = 'FABMenuView';
FABMenuItems.displayName = 'FABMenuItems';
FABMenuItem.displayName = 'FABMenuItem';
FABMenuItemIcon.displayName = 'FABMenuItemIcon';
FABMenuItemLabel.displayName = 'FABMenuItemLabel';
FABMenuClose.displayName = 'FABMenuClose';

export type {
  FABMenuCloseProps,
  FABMenuColor,
  FABMenuItemIconProps,
  FABMenuItemLabelProps,
  FABMenuItemProps,
  FABMenuItemsProps,
  FABMenuProps,
  FABMenuTriggerProps,
  FABMenuViewProps,
};
export {
  FABMenu,
  FABMenuClose,
  FABMenuItem,
  FABMenuItemIcon,
  FABMenuItemLabel,
  FABMenuItems,
  FABMenuTrigger,
  FABMenuView,
  useFABMenu,
};
