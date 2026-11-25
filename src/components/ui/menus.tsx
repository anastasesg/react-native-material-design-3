/// Material Design Menus
/// Overview: https://m3.material.io/components/menus/overview
/// Specs: https://m3.material.io/components/menus/specs
/// Guidelines: https://m3.material.io/components/menus/guidelines
/// Accessibility: https://m3.material.io/components/menus/accessibility

import React, { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  type LayoutChangeEvent,
  Platform,
  ScrollView,
  type StyleProp,
  useWindowDimensions,
  View,
  type ViewProps,
  type ViewStyle,
} from 'react-native';
import Animated, { Extrapolation, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import { StyleSheet, UnistylesRuntime } from 'react-native-unistyles';

import { Overlay, useOverlay } from '@/components/custom/overlay';
import { Pressable, type PressableProps, type TapEvent } from '@/components/custom/pressable';
import { StateLayer } from '@/components/custom/state-layer';
import { type FocusRing, type ShapeSpec, Surface } from '@/components/custom/surface';
import { PressTrigger } from '@/components/custom/trigger';
import { Divider } from '@/components/ui/divider';
import { Icon, type IconProps, type MaterialSymbol } from '@/components/ui/icon';
import { Text, type TextProps } from '@/components/ui/text';
import { useControllableState } from '@/hooks/use-controllable-state';
import type { Scheme } from '@/theme/scheme';
import { createComponentContext, createOptionalComponentContext } from '@/utilities/create-component-context';
import { createScope, type ScopePosition } from '@/utilities/create-scope';
import { applySeam, type Edges, EdgesAmbient } from '@/utilities/edges';
import { SeamScopeReset } from '@/utilities/seam-scope';
import {
  SelectionAmbient,
  type SelectionGroup,
  type SelectionGroupInput,
  useSelectionGroup,
} from '@/utilities/selection';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** `'vertical'` is the M3 Expressive menu. `'baseline'` is the square-cornered M3 menu. */
type MenuVariant = 'baseline' | 'vertical';

/** Color mapping of a vertical menu: surface based, or tertiary based. */
type MenuColorStyle = 'standard' | 'vibrant';

/** One container, or one container per `MenuGroup` with a gap between them. */
type MenuLayout = 'standard' | 'grouped';

type MenuProps = SelectionGroupInput & {
  /**
   * `'vertical'` is the M3 Expressive menu, with rounded shapes and selection states. `'baseline'` is the
   * square-cornered M3 menu.
   * @default 'vertical'
   */
  variant?: MenuVariant;

  /**
   * Color mapping of a vertical menu. A baseline menu has only the standard one.
   * @default 'standard'
   */
  colorStyle?: MenuColorStyle;

  /** Controlled open state. When provided, the consumer owns it and updates it through `onOpenChange`. */
  open?: boolean;

  /**
   * Initial open state when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean;

  /** Called when the menu opens or closes, controlled or not. */
  onOpenChange?: (open: boolean) => void;

  /** A `MenuTrigger` and a `MenuView`. */
  children?: React.ReactNode;
};

type MenuTriggerProps = PressableProps & {
  /**
   * Renders the one child as the trigger, with the press, `aria-expanded` and the ref the menu is placed
   * against merged into it, instead of a `Pressable` around the children.
   * @default false
   */
  asChild?: boolean;
};

type MenuViewProps = {
  /**
   * `'grouped'` draws one container per `MenuGroup`, 2dp apart, and none around them. It is a vertical menu
   * layout, and it does not scroll.
   * @default 'standard'
   */
  layout?: MenuLayout;

  /**
   * Scrolls the content when the window is too short for it. Pass `false` when the content brings its own
   * scroll area. A grouped menu never scrolls.
   * @default true
   */
  scrollable?: boolean;

  /** Style applied to the container, for width and height limits, padding and layout. Its corners follow the variant. */
  style?: StyleProp<ViewStyle>;

  /** Style applied to the dismiss layer behind the menu, which is transparent by default. */
  scrimStyle?: StyleProp<ViewStyle>;

  /**
   * Accessibility label of the dismiss layer behind the menu, which is a button that closes it.
   * @default 'Close menu'
   */
  scrimLabel?: string;

  /** Menu items, groups, dividers, section labels, or anything else the menu should hold. */
  children?: React.ReactNode;
};

type MenuGroupProps = Omit<ViewProps, 'style'> & {
  /** Style applied to the group's container. */
  style?: StyleProp<ViewStyle>;
};

type MenuItemProps = Omit<PressableProps, 'disabled' | 'style'> & {
  /**
   * Identifies the item in the menu's selection. Unique within the menu. It does nothing without a
   * `selectionMode` on `Menu`.
   */
  value?: string;

  /** Whether the item is selected. It wins over what the menu's selection says about the item. */
  selected?: boolean;

  /**
   * Disables the item. M3 shows an unavailable action as disabled instead of removing it.
   * @default false
   */
  disabled?: boolean;

  /**
   * Whether a press closes the menu.
   * @default true, or false in a menu with `selectionMode="multi"`
   */
  closeOnPress?: boolean;

  /** Called when the item is pressed, after the selection has been asked to change. */
  onPress?: (e: TapEvent) => void;

  /** Style applied to the root Pressable. */
  style?: StyleProp<ViewStyle>;

  /** Style applied to the item's container, for background, padding and layout. */
  containerStyle?: StyleProp<ViewStyle>;

  /** The item's parts, rendered in the order written. */
  children?: React.ReactNode;
};

type MenuItemContentProps = ViewProps;

type MenuItemLeadingIconProps = Omit<IconProps, 'size' | 'color'>;

type MenuItemTrailingIconProps = Omit<IconProps, 'size' | 'color'>;

type MenuItemCheckProps = Omit<IconProps, 'size' | 'color' | 'name'> & {
  /**
   * The symbol shown while the item is selected.
   * @default 'check'
   */
  name?: MaterialSymbol;
};

type MenuItemLabelProps = Omit<TextProps, 'variant' | 'size'>;

type MenuItemSupportingTextProps = Omit<TextProps, 'variant' | 'size'>;

type MenuItemTrailingTextProps = Omit<TextProps, 'variant' | 'size'>;

type MenuSectionLabelProps = Omit<TextProps, 'variant' | 'size'>;

type MenuDividerProps = {
  /** Style applied to the divider. */
  style?: StyleProp<ViewStyle>;
};

/** The color mapping a menu draws with: a baseline menu has its own, whatever the color style. */
type MenuColorSet = 'baseline' | MenuColorStyle;

/** A color set and whether the item is selected. */
type MenuTone = MenuColorSet | `${MenuColorSet}Selected`;

/** The trigger's position and size in the window. */
type MenuRect = { x: number; y: number; width: number; height: number };

type MenuSize = { width: number; height: number };

/** Narrower than `ViewStyle`: spreading that into a unistyle breaks the stylesheet's type inference. */
type MenuPlacement = { top: number; start: number; transformOrigin?: string };

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

/** What `Menu` shares with the trigger, the view and the items. */
type MenuContextValue = {
  variant: MenuVariant;
  colorSet: MenuColorSet;
  open: boolean;
  setOpen: (open: boolean) => void;
  /** The trigger hands the menu the node it is placed against. */
  setTrigger: (node: React.ComponentRef<typeof View> | null) => void;
  /** `undefined` while the trigger is being measured, `null` when there is nothing to measure. */
  anchor: MenuRect | null | undefined;
  /** `null` without a `selectionMode`. */
  selection: SelectionGroup | null;
  /** A multi-select menu stays open on an item press. */
  multiple: boolean;
};

const [MenuProvider, useMenu] = createComponentContext<MenuContextValue>('Menu');

/** What `MenuView` shares with the groups and the items. */
type MenuViewContextValue = { layout: MenuLayout };

const [MenuViewProvider, useMenuView] = createComponentContext<MenuViewContextValue>('MenuView');

/** Set below a `MenuGroup`, so an item in a grouped menu can tell it is outside every group. */
const [MenuGroupProvider, useMenuGroup] = createOptionalComponentContext<true>('MenuGroup');

/** What `MenuItem` shares with its parts. */
type MenuItemContextValue = {
  selected: boolean;
  disabled: boolean;
};

const [MenuItemProvider, useMenuItem] = createComponentContext<MenuItemContextValue>('MenuItem');

/** The scopes only tell an item or a group where it sits, so they share nothing. */
type MenuScopeShared = Record<string, never>;

const [MenuItemScope, useMenuItemSlot] = createScope<MenuScopeShared>('MenuItem');
const [MenuGroupScope, useMenuGroupSlot] = createScope<MenuScopeShared>('MenuGroup');

const SCOPE_SHARED: MenuScopeShared = {};

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

/**
 * md.comp.menus.menu-item.height: 44dp. A minimum, so supporting text can grow the item. It is 4dp under the
 * 48dp touch target, as the token sets it, with no `hitSlop`: the items touch, so slop would overlap a neighbour.
 */
const VERTICAL_ITEM_HEIGHT = 44;
/** md.comp.menu.list-item.container.height: 48dp. */
const BASELINE_ITEM_HEIGHT = 48;
/** md.comp.menus.menu-item.top-space and .bottom-space: md.sys.measurement.space100. */
const ITEM_BLOCK_SPACE = 8;
/** md.comp.menus.menu-item.leading-space and .trailing-space: md.sys.measurement.space200. */
const VERTICAL_ITEM_SIDE_SPACE = 16;
/** Baseline menu: 12dp on each side of an item. */
const BASELINE_ITEM_SIDE_SPACE = 12;
/** md.comp.menus.menu-item.between-space: md.sys.measurement.space150. The baseline menu uses 12dp too. */
const ITEM_BETWEEN_SPACE = 12;
/** md.comp.menus.menu-item.leading-icon.size and .trailing-icon.size: 20dp. Baseline: 24dp. */
const ICON_SIZE: Record<MenuVariant, number> = { vertical: 20, baseline: 24 };
/** md.comp.menus.group.padding: md.sys.measurement.space25. */
const GROUP_PADDING = 2;
/** md.comp.menus.gap: md.sys.measurement.space25. */
const GROUP_GAP = 2;
/** Baseline menu: 8dp above and below the items, and around a divider. */
const BASELINE_BLOCK_SPACE = 8;
/** The vertical spec gives no width, so both variants keep the baseline limits. */
const MIN_WIDTH = 112;
const MAX_WIDTH = 280;

/** md.comp.menus.container.elevation and md.comp.menu.container.elevation: md.sys.elevation.level2. */
const CONTAINER_ELEVATION = 2;
/** md.comp.menus.container.shape: large. md.comp.menu.container.shape: extra-small. */
const CONTAINER_SHAPE: Record<MenuVariant, ShapeSpec> = { vertical: 'large', baseline: 'xsmall' };

/** The distance the menu keeps from the safe area's edges. */
const WINDOW_MARGIN = 8;
/** The least height the menu is limited to, however little room the trigger leaves: two items. */
const MIN_HEIGHT = 96;
/** The menu starts at this scale and grows from the trigger's side to 1. */
const START_SCALE = 0.9;

/**
 * md.comp.menus.menu-item.focus.indicator: `secondary`, with md.sys.state.focus-indicator.inner-offset.
 * Inward, because the menu's container clips an outward ring.
 */
const ITEM_FOCUS: FocusRing = { color: 'secondary', width: 3, offset: -3 };

/**
 * Corners of the items of a vertical menu, by position. md.comp.menus.menu-item.shape is extra-small, the
 * first and last child round their outer side to medium, and a selected item is medium all around.
 */
const ITEM_EDGES: Record<ScopePosition, Edges> = {
  only: { axis: 'vertical', outer: { rest: 'medium', selected: 'medium' } },
  first: {
    axis: 'vertical',
    seam: { end: true },
    inner: { rest: 'xsmall', selected: 'medium' },
    outer: { rest: 'medium', selected: 'medium' },
  },
  middle: {
    axis: 'vertical',
    seam: { start: true, end: true },
    inner: { rest: 'xsmall', selected: 'medium' },
  },
  last: {
    axis: 'vertical',
    seam: { start: true },
    inner: { rest: 'xsmall', selected: 'medium' },
    outer: { rest: 'medium', selected: 'medium' },
  },
};

/** md.comp.menus.group.shape: small on the sides that face another group. The outer sides keep the container shape. */
const GROUP_EDGES: Record<ScopePosition, Edges> = {
  only: { axis: 'vertical' },
  first: { axis: 'vertical', seam: { end: true }, inner: { rest: 'small' } },
  middle: { axis: 'vertical', seam: { start: true, end: true }, inner: { rest: 'small' } },
  last: { axis: 'vertical', seam: { start: true }, inner: { rest: 'small' } },
};

/** State layer color per tone: md.comp.menus.*.menu-item.*.state-layer.color. */
const STATE_LAYER_COLOR: Record<MenuTone, keyof Scheme> = {
  baseline: 'onSurface',
  baselineSelected: 'onSurface',
  standard: 'onSurface',
  standardSelected: 'onTertiaryContainer',
  vibrant: 'onTertiaryContainer',
  vibrantSelected: 'onTertiary',
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function getTone(colorSet: MenuColorSet, selected: boolean): MenuTone {
  return selected ? `${colorSet}Selected` : colorSet;
}

function sameRect(a: MenuRect | null | undefined, b: MenuRect): boolean {
  return !!a && a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

type WindowFrame = {
  screen: { width: number; height: number };
  insets: { top: number; bottom: number; left: number; right: number };
  rtl: boolean;
};

/** The room above and below the trigger, and the highest and lowest the menu may reach. */
function verticalRoom(anchor: MenuRect | null | undefined, { screen, insets }: Pick<WindowFrame, 'screen' | 'insets'>) {
  const minTop = insets.top + WINDOW_MARGIN;
  const maxBottom = screen.height - insets.bottom - WINDOW_MARGIN;
  const above = anchor ? anchor.y - minTop : 0;
  const below = anchor ? maxBottom - (anchor.y + anchor.height) : maxBottom - minTop;
  return { minTop, maxBottom, above, below };
}

/** Whether the menu goes above the trigger: it does not fit below, and there is more room above. */
function opensAbove(anchor: MenuRect | null, height: number, frame: Pick<WindowFrame, 'screen' | 'insets'>): boolean {
  if (anchor === null) return false;
  const { above, below } = verticalRoom(anchor, frame);
  return height > below && above > below;
}

/**
 * The room on the side the menu is on, so a long menu scrolls beside the trigger instead of covering it. Before
 * a side is chosen (`isAbove` is `null`) it is the larger of the two.
 */
function menuMaxHeight(anchor: MenuRect | null | undefined, isAbove: boolean | null, frame: WindowFrame): number {
  const { above, below } = verticalRoom(anchor, frame);
  if (isAbove === null) return Math.max(above, below, MIN_HEIGHT);
  return Math.max(isAbove ? above : below, MIN_HEIGHT);
}

/**
 * Where the menu goes: below the trigger with their start edges aligned, or above it when `isAbove`. It aligns
 * the other edge when it would leave the window, and is clamped inside the safe area. It scales from the corner
 * nearest the trigger.
 *
 * `limited` says whether the menu's height is limited, so a size measured before the limit applied is cut to it.
 * Until the menu has a side it sits at the window's origin, hidden, where nothing squeezes its width.
 */
function placeMenu(
  anchor: MenuRect | null | undefined,
  size: MenuSize | null,
  isAbove: boolean | null,
  limited: boolean,
  frame: WindowFrame,
): MenuPlacement {
  if (anchor === undefined || size === null || isAbove === null) return { top: 0, start: 0 };

  const { screen, insets, rtl } = frame;
  const { minTop, maxBottom } = verticalRoom(anchor, frame);
  const height = limited ? Math.min(size.height, menuMaxHeight(anchor, isAbove, frame)) : size.height;
  const rect = anchor ?? { x: rtl ? screen.width - WINDOW_MARGIN : WINDOW_MARGIN, y: minTop, width: 0, height: 0 };

  const top = clamp(isAbove ? rect.y - height : rect.y + rect.height, minTop, maxBottom - height);

  const minLeft = insets.left + WINDOW_MARGIN;
  const maxLeft = screen.width - insets.right - WINDOW_MARGIN - size.width;
  const fromLeft = rect.x;
  const fromRight = rect.x + rect.width - size.width;
  const preferred = rtl ? fromRight : fromLeft;
  const fallback = rtl ? fromLeft : fromRight;
  const fits = (left: number) => left >= minLeft && left <= maxLeft;
  const chosen = fits(preferred) || !fits(fallback) ? preferred : fallback;
  const left = clamp(chosen, minLeft, maxLeft);
  // `transformOrigin` is physical, so it follows the edge that was aligned, in RTL too.
  const originX = chosen === fromLeft ? 'left' : 'right';

  return {
    top,
    // `start` counts from the right in RTL.
    start: rtl ? screen.width - left - size.width : left,
    transformOrigin: `${originX} ${isAbove ? 'bottom' : 'top'}`,
  };
}

// ---------------------------------------------------------------------------
// Menu
// ---------------------------------------------------------------------------

/**
 * **M3 menu.** A list of choices on a temporary surface, placed against the element that opens it.
 *
 * `Menu` owns the open state and the selection, and draws nothing. A `MenuTrigger` wraps what opens the menu,
 * and a `MenuView` holds the content, which `MenuView` places below or above the trigger.
 *
 * With a `selectionMode`, items that have a `value` are selected through it. A press closes the menu, except
 * in a multi-select menu.
 *
 * ## Layer stack
 *
 * ```
 * MenuView
 *   └─ Overlay                  ← Modal, transparent dismiss layer, presence
 *       └─ frame                ← placement, fade and scale
 *           └─ Surface          ← container shape and elevation
 *               └─ MenuItem
 *                   └─ Pressable → Surface → StateLayer + parts
 * ```
 *
 * @example
 * ```tsx
 * <Menu>
 *   <MenuTrigger asChild>
 *     <IconButton accessibilityLabel="More options">
 *       <IconButtonIcon name="more_vert" />
 *     </IconButton>
 *   </MenuTrigger>
 *   <MenuView>
 *     <MenuItem onPress={cut}>
 *       <MenuItemLeadingIcon name="content_cut" />
 *       <MenuItemLabel>Cut</MenuItemLabel>
 *       <MenuItemTrailingText>Ctrl+X</MenuItemTrailingText>
 *     </MenuItem>
 *   </MenuView>
 * </Menu>
 * ```
 */
function Menu(props: MenuProps) {
  const {
    variant = 'vertical',
    colorStyle = 'standard',
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    children,
  } = props;

  if (__DEV__ && variant === 'baseline' && colorStyle === 'vibrant') {
    console.warn('Menu: a baseline menu has no vibrant color style. "colorStyle" is ignored.');
  }

  const [open, setOpen] = useControllableState({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange });
  const selection = useSelectionGroup(props);
  const multiple = props.selectionMode === 'multi';
  const colorSet: MenuColorSet = variant === 'baseline' ? 'baseline' : colorStyle;

  const triggerRef = useRef<React.ComponentRef<typeof View> | null>(null);
  const setTrigger = useCallback((node: React.ComponentRef<typeof View> | null) => {
    triggerRef.current = node;
  }, []);
  const [anchor, setAnchor] = useState<MenuRect | null | undefined>(undefined);
  // A new open measures afresh, so the menu never shows where the trigger was last time. A close keeps the
  // anchor, which the exit still draws at.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setAnchor(undefined);
  }
  // A rotation or a resized window moves the trigger, so an open menu measures it again.
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();

  // A layout effect, so on native the menu is placed before its first visible frame.
  useLayoutEffect(() => {
    if (!open) return undefined;

    const measure = () => {
      const node = triggerRef.current;
      if (node === null) {
        if (__DEV__) {
          console.warn('Menu: there is no MenuTrigger to place the menu against, so it opens in the window corner.');
        }
        setAnchor(null);
        return;
      }
      node.measureInWindow((x, y, width, height) => {
        const next = { x, y, width, height };
        setAnchor((prev) => (sameRect(prev, next) ? prev : next));
      });
    };

    if (triggerRef.current !== null) {
      measure();
      return undefined;
    }
    // A trigger in a button group mounts one commit late, so a menu that starts open waits a frame for it.
    const frame = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(frame);
  }, [open, windowWidth, windowHeight]);

  const ctx = useMemo<MenuContextValue>(
    () => ({ variant, colorSet, open, setOpen, setTrigger, anchor, selection, multiple }),
    [variant, colorSet, open, setOpen, setTrigger, anchor, selection, multiple],
  );

  return <MenuProvider value={ctx}>{children}</MenuProvider>;
}

// ---------------------------------------------------------------------------
// MenuTrigger
// ---------------------------------------------------------------------------

/**
 * Toggles the menu, and is what the menu is placed against. With `asChild` the child is the trigger: it must
 * take `ref` and spread its unknown props onto its root, as `Button` and `IconButton` do.
 */
function MenuTrigger({ ref, children, ...props }: MenuTriggerProps) {
  const { open, setOpen, setTrigger } = useMenu();

  const setRef = useCallback(
    (node: React.ComponentRef<typeof View> | null) => {
      setTrigger(node);
      if (typeof ref !== 'function') {
        if (ref) ref.current = node;
        return undefined;
      }
      // A callback ref may return a cleanup, which React then runs instead of passing `null`.
      const cleanup = ref(node);
      if (typeof cleanup !== 'function') return undefined;
      return () => {
        setTrigger(null);
        cleanup();
      };
    },
    [ref, setTrigger],
  );

  return (
    <PressTrigger aria-expanded={open} {...props} ref={setRef} action={() => setOpen(!open)}>
      {children}
    </PressTrigger>
  );
}

// ---------------------------------------------------------------------------
// MenuView
// ---------------------------------------------------------------------------

type MenuPopupProps = Required<Pick<MenuViewProps, 'layout' | 'scrollable'>> &
  Pick<MenuViewProps, 'style' | 'children'>;

/** The open menu inside the overlay: placed against the trigger, faded and scaled with the overlay's presence. */
function MenuPopup({ layout, scrollable, style, children }: MenuPopupProps) {
  const { variant, colorSet, anchor } = useMenu();
  const { progress, fade } = useOverlay();
  const [size, setSize] = useState<MenuSize | null>(null);

  const handleLayout = useCallback((event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    setSize((prev) => (prev && prev.width === width && prev.height === height ? prev : { width, height }));
  }, []);

  // The side is chosen once per measure of the trigger, so a menu whose content changes (a filtered list) never
  // jumps from one side to the other.
  const [side, setSide] = useState<{ anchor: MenuRect | null; above: boolean } | null>(null);
  if (anchor !== undefined && size !== null && side?.anchor !== anchor) {
    const frame = { screen: UnistylesRuntime.screen, insets: UnistylesRuntime.insets };
    setSide({ anchor, above: opensAbove(anchor, size.height, frame) });
  }
  const isAbove = side !== null && side.anchor === anchor ? side.above : null;
  // A grouped menu does not scroll, so nothing limits its height.
  const limited = layout === 'standard';

  // Hidden until the menu has a place, so it never shows at one it then leaves.
  const ready = isAbove !== null;

  const presenceStyle = useAnimatedStyle(() => ({
    opacity: ready ? interpolate(fade.value, [0, 1], [0, 1], Extrapolation.CLAMP) : 0,
    transform: [{ scale: START_SCALE + (1 - START_SCALE) * progress.value }],
  }));

  styles.useVariants({ variant, colorSet });

  const viewCtx = useMemo<MenuViewContextValue>(() => ({ layout }), [layout]);

  const content = (
    // The menu's content stands alone: it takes no seam, selection or slot from a group around the menu.
    <EdgesAmbient reset value={{}}>
      <SelectionAmbient reset value={{}}>
        <SeamScopeReset>
          <MenuViewProvider value={viewCtx}>
            <MenuGroupScope axis="vertical" shared={SCOPE_SHARED}>
              <MenuItemScope axis="vertical" shared={SCOPE_SHARED}>
                {children}
              </MenuItemScope>
            </MenuGroupScope>
          </MenuViewProvider>
        </SeamScopeReset>
      </SelectionAmbient>
    </EdgesAmbient>
  );

  return (
    <Animated.View
      onLayout={handleLayout}
      style={[styles.frame(anchor, size, isAbove, limited), presenceStyle]}
      role="menu"
      accessibilityViewIsModal
    >
      {layout === 'grouped' ? (
        // No container of its own: the gaps between the groups must show what is behind the menu.
        <View style={[styles.groups, style]}>{content}</View>
      ) : (
        // Static container: no Pressable above it, so Surface draws its rest shape and elevation, and takes no focus ring.
        <Surface
          shape={CONTAINER_SHAPE[variant]}
          elevation={CONTAINER_ELEVATION}
          focus={false}
          style={[styles.container, styles.bounds(anchor, isAbove), style]}
        >
          {scrollable ? (
            <ScrollView
              style={styles.scrollArea}
              contentContainerStyle={styles.content}
              keyboardShouldPersistTaps="handled"
              bounces={false}
            >
              {content}
            </ScrollView>
          ) : (
            <View style={[styles.content, styles.staticContent]}>{content}</View>
          )}
        </Surface>
      )}
    </Animated.View>
  );
}

/**
 * The open menu, in the shared `Overlay`: a transparent layer that closes the menu on press, the hardware back
 * button, and the exit fade. It renders nothing while the menu is closed.
 */
function MenuView({
  layout = 'standard',
  scrollable: scrollableProp,
  style,
  scrimStyle,
  scrimLabel = 'Close menu',
  children,
}: MenuViewProps) {
  const { variant, open, setOpen } = useMenu();
  const grouped = layout === 'grouped' && variant === 'vertical';

  if (__DEV__ && layout === 'grouped' && variant === 'baseline') {
    console.warn('MenuView: a baseline menu has no grouped layout. "layout" is ignored.');
  }
  if (__DEV__ && grouped && scrollableProp === true) {
    console.warn('MenuView: a grouped menu does not scroll. M3 omits gaps in a menu that scrolls.');
  }

  return (
    <Overlay
      open={open}
      onDismiss={() => setOpen(false)}
      scrimLabel={scrimLabel}
      scrimStyle={[styles.scrim, scrimStyle]}
    >
      <MenuPopup layout={grouped ? 'grouped' : 'standard'} scrollable={scrollableProp ?? true} style={style}>
        {children}
      </MenuPopup>
    </Overlay>
  );
}

// ---------------------------------------------------------------------------
// MenuGroup
// ---------------------------------------------------------------------------

/**
 * A cluster of related items. Its items take their corners from their place in the group.
 *
 * In a grouped `MenuView` each group is a container of its own, 2dp from the next. In a standard menu it draws
 * nothing, and only restarts the item corners, which suits the sections on either side of a `MenuDivider`.
 */
function MenuGroup({ style, onLayout: onLayoutProp, children, ...props }: MenuGroupProps) {
  const { variant, colorSet } = useMenu();
  const { layout } = useMenuView();
  const { position, registered, onLayout } = useMenuGroupSlot();
  const shape = useMemo(() => applySeam(CONTAINER_SHAPE.vertical, GROUP_EDGES[position], 'rest'), [position]);

  styles.useVariants({ variant, colorSet });

  const handleLayout = useCallback(
    (event: LayoutChangeEvent) => {
      onLayout(event);
      onLayoutProp?.(event);
    },
    [onLayout, onLayoutProp],
  );

  const items = (
    <MenuGroupProvider value>
      <MenuItemScope axis="vertical" shared={SCOPE_SHARED}>
        {children}
      </MenuItemScope>
    </MenuGroupProvider>
  );

  return (
    <View role="group" {...props} onLayout={handleLayout}>
      {layout === 'standard' ? (
        <View style={style}>{items}</View>
      ) : // Mounted once registered, so the corners never start from the wrong position.
      registered ? (
        <Surface
          shape={shape}
          elevation={CONTAINER_ELEVATION}
          focus={false}
          style={[styles.container, styles.group, style]}
        >
          {items}
        </Surface>
      ) : null}
    </View>
  );
}

// ---------------------------------------------------------------------------
// MenuItem
// ---------------------------------------------------------------------------

/** One choice of the menu. Must be inside a `MenuView`. */
function MenuItem({
  value,
  selected: selectedProp,
  disabled = false,
  closeOnPress,
  onPress,
  style,
  containerStyle,
  children,
  ...props
}: MenuItemProps) {
  const { variant, colorSet, setOpen, selection, multiple } = useMenu();
  const { layout } = useMenuView();
  const inGroup = useMenuGroup() === true;
  const { position, registered, onLayout } = useMenuItemSlot();

  const inSelection = selection !== null && value !== undefined;
  const selectedInMenu = inSelection && selection.selected.includes(value);
  const selected = selectedProp ?? selectedInMenu;
  const selectable = inSelection || selectedProp !== undefined;

  if (__DEV__ && selection !== null && value === undefined) {
    console.warn('MenuItem: an item in a menu that manages selection needs a "value" to take part in it.');
  }
  if (__DEV__ && selection === null && value !== undefined) {
    console.warn('MenuItem: "value" has no effect in a menu without a "selectionMode".');
  }
  if (__DEV__ && inSelection && selectedProp !== undefined) {
    console.warn('MenuItem: "selected" overrides what the menu\'s selection says about this item.');
  }
  if (__DEV__ && layout === 'grouped' && !inGroup) {
    console.warn('MenuItem: in a grouped menu every item belongs in a MenuGroup, or it has no container.');
  }

  const tone = getTone(colorSet, selected);
  // A selected, disabled item draws its container color at 38% on a fill of its own: dimming the container
  // would dim the content a second time.
  const dimmedFill = selected && disabled;
  styles.useVariants({ variant, tone, dimmedFill });

  // Memoized: Surface keys its shape effects on the identity of `shape`.
  const shape: ShapeSpec = useMemo(() => {
    if (variant === 'baseline') return 'none';
    return applySeam(selected ? 'medium' : 'xsmall', ITEM_EDGES[position], selected ? 'selected' : 'rest');
  }, [variant, selected, position]);

  const handlePress = useCallback(
    (e: TapEvent) => {
      if (disabled) return;
      // It asks to flip what the menu holds, whatever a `selected` prop shows.
      if (selection !== null && value !== undefined) selection.select(value, !selectedInMenu);
      onPress?.(e);
      if (closeOnPress ?? !multiple) setOpen(false);
    },
    [disabled, selection, value, selectedInMenu, onPress, closeOnPress, multiple, setOpen],
  );

  const ctx = useMemo<MenuItemContextValue>(() => ({ selected, disabled }), [selected, disabled]);

  // As a button does: `checked` on native, and ARIA on web.
  const accessibilityState = useMemo(
    () => ({ disabled, ...(selectable && Platform.OS !== 'web' && { checked: selected }) }),
    [disabled, selectable, selected],
  );

  return (
    <View onLayout={onLayout}>
      {/* Mounted once registered, so the corners never spring from the wrong position. */}
      {registered ? (
        <Pressable
          style={style}
          onPress={handlePress}
          disabled={disabled}
          speed="fast"
          accessibilityRole="menuitem"
          accessibilityState={accessibilityState}
          {...(selectable && Platform.OS === 'web' && { 'aria-checked': selected })}
          {...props}
        >
          <Surface shape={shape} focus={ITEM_FOCUS} style={[styles.item, containerStyle]}>
            {dimmedFill && <View pointerEvents="none" style={styles.dimmedFill} />}
            <StateLayer color={STATE_LAYER_COLOR[tone]} />
            <MenuItemProvider value={ctx}>{children}</MenuItemProvider>
          </Surface>
        </Pressable>
      ) : null}
    </View>
  );
}

// ---------------------------------------------------------------------------
// Item parts
// ---------------------------------------------------------------------------

/** The style of an item's content, by the menu's color set and the item's state. */
function useItemContentVariants() {
  const { variant, colorSet } = useMenu();
  const { selected, disabled } = useMenuItem();
  return { variant, tone: getTone(colorSet, selected), disabled };
}

/** The column for an item's label and supporting text. It takes the room the icons and trailing text leave. */
function MenuItemContent({ style, ...props }: MenuItemContentProps) {
  return <View style={[styles.itemColumn, style]} {...props} />;
}

type MenuItemGlyphProps = Omit<IconProps, 'size' | 'color'>;

/** An item's icon, in the size of the variant. */
function MenuItemGlyph({ style, ...props }: MenuItemGlyphProps) {
  const { variant, tone, disabled } = useItemContentVariants();
  styles.useVariants({ tone, disabled });

  return (
    // The label names the item, so the glyph is hidden from screen readers. On a view, because `Icon` passes no
    // accessibility props on.
    <View aria-hidden accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Icon size={ICON_SIZE[variant]} style={[styles.supportContent, style]} {...props} />
    </View>
  );
}

/** The icon before the label. */
function MenuItemLeadingIcon(props: MenuItemLeadingIconProps) {
  return <MenuItemGlyph {...props} />;
}

/** The icon at the item's end. */
function MenuItemTrailingIcon(props: MenuItemTrailingIconProps) {
  return <MenuItemGlyph {...props} />;
}

/** A checkmark shown only while the item is selected: the second signal M3 advises beside color and shape. */
function MenuItemCheck({ name = 'check', ...props }: MenuItemCheckProps) {
  const { selected } = useMenuItem();
  return selected ? <MenuItemGlyph name={name} {...props} /> : null;
}

/** The item's text, `label-large`. */
function MenuItemLabel({ style, ...props }: MenuItemLabelProps) {
  const { tone, disabled } = useItemContentVariants();
  styles.useVariants({ tone, disabled });

  return <Text variant="label" size="large" style={[styles.labelContent, styles.itemLabel, style]} {...props} />;
}

/** A second line under the label, `body-small`. Put both in a `MenuItemContent`. */
function MenuItemSupportingText({ style, ...props }: MenuItemSupportingTextProps) {
  const { tone, disabled } = useItemContentVariants();
  styles.useVariants({ tone, disabled });

  return <Text variant="body" size="small" style={[styles.supportContent, style]} {...props} />;
}

/** Text at the item's end, such as a keyboard shortcut, `label-large`. */
function MenuItemTrailingText({ style, ...props }: MenuItemTrailingTextProps) {
  const { tone, disabled } = useItemContentVariants();
  styles.useVariants({ tone, disabled });

  return <Text variant="label" size="large" style={[styles.supportContent, style]} {...props} />;
}

// ---------------------------------------------------------------------------
// MenuSectionLabel and MenuDivider
// ---------------------------------------------------------------------------

/** A heading over a cluster of items. M3 gives it only a color, so it takes the item's `label-large`. */
function MenuSectionLabel({ style, ...props }: MenuSectionLabelProps) {
  const { variant, colorSet } = useMenu();
  styles.useVariants({ variant, colorSet });

  return <Text variant="label" size="large" style={[styles.sectionLabel, style]} {...props} />;
}

/** A line between items, for a menu that scrolls or one that needs a quieter split than a gap. */
function MenuDivider({ style }: MenuDividerProps) {
  const { variant } = useMenu();
  styles.useVariants({ variant });

  return <Divider style={[styles.divider, style]} />;
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create((theme, rt) => ({
  // The dismiss layer of a menu draws nothing.
  scrim: {
    backgroundColor: 'transparent',
  },
  frame: (anchor: MenuRect | null | undefined, size: MenuSize | null, isAbove: boolean | null, limited: boolean) => ({
    position: 'absolute' as const,
    ...placeMenu(anchor, size, isAbove, limited, { screen: rt.screen, insets: rt.insets, rtl: rt.rtl }),
  }),
  // On the Surface's inner view: its outer view has no height for a limit to resolve against.
  bounds: (anchor: MenuRect | null | undefined, isAbove: boolean | null) => ({
    maxHeight: menuMaxHeight(anchor, isAbove, { screen: rt.screen, insets: rt.insets, rtl: rt.rtl }),
  }),
  container: {
    minWidth: MIN_WIDTH,
    maxWidth: MAX_WIDTH,

    variants: {
      colorSet: {
        baseline: { backgroundColor: theme.scheme.surfaceContainer },
        standard: { backgroundColor: theme.scheme.surfaceContainerLow },
        vibrant: { backgroundColor: theme.scheme.tertiaryContainer },
      },
    },
  },
  groups: {
    minWidth: MIN_WIDTH,
    maxWidth: MAX_WIDTH,
    gap: GROUP_GAP,
  },
  group: {
    padding: GROUP_PADDING,
  },
  // Only as tall as its content, up to the container's limit.
  scrollArea: {
    flexGrow: 0,
    flexShrink: 1,
  },
  // Content that does not scroll still shrinks to the limit, so a scroll area of its own gets a bounded height.
  staticContent: {
    flexShrink: 1,
  },
  content: {
    variants: {
      variant: {
        baseline: { paddingVertical: BASELINE_BLOCK_SPACE },
        vertical: { padding: GROUP_PADDING },
      },
    },
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ITEM_BETWEEN_SPACE,
    paddingVertical: ITEM_BLOCK_SPACE,

    variants: {
      variant: {
        baseline: { minHeight: BASELINE_ITEM_HEIGHT, paddingHorizontal: BASELINE_ITEM_SIDE_SPACE },
        vertical: { minHeight: VERTICAL_ITEM_HEIGHT, paddingHorizontal: VERTICAL_ITEM_SIDE_SPACE },
      },
      // An unselected item shows the container through it.
      tone: {
        baseline: {},
        baselineSelected: { backgroundColor: theme.scheme.secondaryContainer },
        standard: {},
        standardSelected: { backgroundColor: theme.scheme.tertiaryContainer },
        vibrant: {},
        vibrantSelected: { backgroundColor: theme.scheme.tertiary },
      },
      dimmedFill: {
        true: {},
        false: {},
      },
    },
    compoundVariants: [
      { dimmedFill: true, tone: 'baselineSelected', styles: { backgroundColor: 'transparent' } },
      { dimmedFill: true, tone: 'standardSelected', styles: { backgroundColor: 'transparent' } },
      { dimmedFill: true, tone: 'vibrantSelected', styles: { backgroundColor: 'transparent' } },
    ],
  },
  // md.comp.menus.*.menu-item.selected.disabled.container.color and .opacity.
  dimmedFill: {
    ...StyleSheet.absoluteFillObject,
    opacity: theme.state.disabledContent,

    variants: {
      tone: {
        baseline: {},
        baselineSelected: { backgroundColor: theme.scheme.secondaryContainer },
        standard: {},
        standardSelected: { backgroundColor: theme.scheme.tertiaryContainer },
        vibrant: {},
        vibrantSelected: { backgroundColor: theme.scheme.tertiary },
      },
    },
  },
  itemColumn: {
    flexGrow: 1,
    flexShrink: 1,
  },
  // The label pushes what follows it to the item's end.
  itemLabel: {
    flexGrow: 1,
    flexShrink: 1,
  },
  labelContent: {
    variants: {
      tone: {
        baseline: { color: theme.scheme.onSurface },
        baselineSelected: { color: theme.scheme.onSecondaryContainer },
        standard: { color: theme.scheme.onSurface },
        standardSelected: { color: theme.scheme.onTertiaryContainer },
        vibrant: { color: theme.scheme.onTertiaryContainer },
        vibrantSelected: { color: theme.scheme.onTertiary },
      },
      disabled: {
        true: { opacity: theme.state.disabledContent },
        false: {},
      },
    },
    compoundVariants: [{ disabled: true, tone: 'baselineSelected', styles: { color: theme.scheme.onSurface } }],
  },
  // Icons, trailing text and supporting text.
  supportContent: {
    variants: {
      tone: {
        baseline: { color: theme.scheme.onSurfaceVariant },
        baselineSelected: { color: theme.scheme.onSecondaryContainer },
        standard: { color: theme.scheme.onSurfaceVariant },
        standardSelected: { color: theme.scheme.onTertiaryContainer },
        vibrant: { color: theme.scheme.onTertiaryContainer },
        vibrantSelected: { color: theme.scheme.onTertiary },
      },
      disabled: {
        true: { opacity: theme.state.disabledContent },
        false: {},
      },
    },
    // A disabled item's content is `onSurface` unless its color set or selection has its own.
    compoundVariants: [
      { disabled: true, tone: 'baseline', styles: { color: theme.scheme.onSurface } },
      { disabled: true, tone: 'baselineSelected', styles: { color: theme.scheme.onSurface } },
      { disabled: true, tone: 'standard', styles: { color: theme.scheme.onSurface } },
    ],
  },
  sectionLabel: {
    paddingVertical: ITEM_BLOCK_SPACE,

    variants: {
      variant: {
        baseline: { paddingHorizontal: BASELINE_ITEM_SIDE_SPACE },
        vertical: { paddingHorizontal: VERTICAL_ITEM_SIDE_SPACE },
      },
      colorSet: {
        baseline: { color: theme.scheme.onSurfaceVariant },
        standard: { color: theme.scheme.onSurfaceVariant },
        vibrant: { color: theme.scheme.onTertiaryContainer },
      },
    },
  },
  divider: {
    variants: {
      variant: {
        // md.comp.menu.divider.color is `surface-variant`. The vertical spec has no divider token.
        baseline: { marginVertical: BASELINE_BLOCK_SPACE, backgroundColor: theme.scheme.surfaceVariant },
        vertical: { marginVertical: ITEM_BLOCK_SPACE },
      },
    },
  },
}));

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

Menu.displayName = 'Menu';
MenuTrigger.displayName = 'MenuTrigger';
MenuPopup.displayName = 'MenuPopup';
MenuView.displayName = 'MenuView';
MenuGroup.displayName = 'MenuGroup';
MenuItem.displayName = 'MenuItem';
MenuItemContent.displayName = 'MenuItemContent';
MenuItemGlyph.displayName = 'MenuItemGlyph';
MenuItemLeadingIcon.displayName = 'MenuItemLeadingIcon';
MenuItemTrailingIcon.displayName = 'MenuItemTrailingIcon';
MenuItemCheck.displayName = 'MenuItemCheck';
MenuItemLabel.displayName = 'MenuItemLabel';
MenuItemSupportingText.displayName = 'MenuItemSupportingText';
MenuItemTrailingText.displayName = 'MenuItemTrailingText';
MenuSectionLabel.displayName = 'MenuSectionLabel';
MenuDivider.displayName = 'MenuDivider';

export type {
  MenuColorStyle,
  MenuDividerProps,
  MenuGroupProps,
  MenuItemCheckProps,
  MenuItemContentProps,
  MenuItemLabelProps,
  MenuItemLeadingIconProps,
  MenuItemProps,
  MenuItemSupportingTextProps,
  MenuItemTrailingIconProps,
  MenuItemTrailingTextProps,
  MenuLayout,
  MenuProps,
  MenuSectionLabelProps,
  MenuTriggerProps,
  MenuVariant,
  MenuViewProps,
};
export {
  Menu,
  MenuDivider,
  MenuGroup,
  MenuItem,
  MenuItemCheck,
  MenuItemContent,
  MenuItemLabel,
  MenuItemLeadingIcon,
  MenuItemSupportingText,
  MenuItemTrailingIcon,
  MenuItemTrailingText,
  MenuSectionLabel,
  MenuTrigger,
  MenuView,
  useMenu,
  useMenuItem,
};
