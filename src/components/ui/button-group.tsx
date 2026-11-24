/// Material Design Button Group
/// Overview: https://m3.material.io/components/button-groups/overview
/// Specs: https://m3.material.io/components/button-groups/specs
/// Guidelines: https://m3.material.io/components/button-groups/guidelines
/// Accessibility: https://m3.material.io/components/button-groups/accessibility

import React, { useCallback, useLayoutEffect, useMemo } from 'react';
import type { Insets, LayoutChangeEvent, StyleProp, ViewStyle } from 'react-native';
import { StyleSheet as NativeStyleSheet, View } from 'react-native';
import Animated, {
  type SharedValue,
  useAnimatedReaction,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
} from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';

import { HoistInteraction, useInteractionProgress } from '@/components/custom/pressable';
import type { ShapeCorner, ShapeToken } from '@/components/custom/surface';
import { useControllableState } from '@/hooks/use-controllable-state';
import { createScope, type ScopePosition } from '@/utilities/create-scope';
import { Defaults } from '@/utilities/defaults';
import { type Edges, EdgesAmbient } from '@/utilities/edges';
import { SelectionAmbient } from '@/utilities/selection';

// =============================================================================
// Types
// =============================================================================

type ButtonGroupSize = 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge';
type ButtonGroupVariant = 'standard' | 'connected';
type ButtonGroupShape = 'rounded' | 'square';
type ButtonGroupSelectionMode = 'single' | 'multi';

/**
 * Group-managed selection. Absent, each button owns its own `toggle` state, or none. With a mode, the
 * group owns the selection and every item is a toggle, so a button inside it needs no `toggle` prop.
 */
type ButtonGroupSelectionProps =

    | {
        selectionMode?: undefined;
        required?: undefined;
        value?: undefined;
        defaultValue?: undefined;
        onValueChange?: undefined;
      }
    | {
        /** One item selected at a time. */
        selectionMode: 'single';
        /** Keep one item selected: pressing the selected item does nothing. @default false */
        required?: boolean;
        /** Controlled selected item, `null` for none. */
        value?: string | null;
        /** Initial selected item for uncontrolled usage. */
        defaultValue?: string | null;
        /** Called with the selected item, `null` when it was deselected. */
        onValueChange?: (value: string | null) => void;
      }
    | {
        /** Any number of items selected. */
        selectionMode: 'multi';
        /** Keep at least one item selected: pressing the last selected item does nothing. @default false */
        required?: boolean;
        /** Controlled selected items. */
        value?: string[];
        /** Initial selected items for uncontrolled usage. */
        defaultValue?: string[];
        /** Called with every selected item, in selection order. */
        onValueChange?: (value: string[]) => void;
      };

type ButtonGroupProps = ButtonGroupSelectionProps & {
  /**
   * `'standard'` spaces its buttons by size. `'connected'` joins them 2dp apart and shapes the corners
   * that touch.
   * @default 'standard'
   */
  variant?: ButtonGroupVariant;
  /**
   * Size of every `Button` and `IconButton` inside, through `Defaults`. A prop on a button wins.
   * @default 'medium'
   */
  size?: ButtonGroupSize;
  /**
   * Shape of every button inside, through `Defaults`. In a connected group it is also the outer corner.
   * @default 'rounded'
   */
  shape?: ButtonGroupShape;
  /** Disables every button inside, through `Defaults`. @default false */
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  /** `ButtonGroupItem`s, each holding one `Button` or `IconButton`. */
  children?: React.ReactNode;
};

type ButtonGroupItemProps = {
  /** Identifies the item in the group's selection. Unique within the group. */
  value: string;
  /** Style for the view that holds the button, for margins or a fixed width. */
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
};

// =============================================================================
// M3 spec token tables
// =============================================================================

/** Standard variant: gap between buttons. */
const STANDARD_GAP: Record<ButtonGroupSize, number> = {
  xsmall: 18,
  small: 12,
  medium: 8,
  large: 8,
  xlarge: 8,
};

/** Connected variant gap is always 2dp. */
const CONNECTED_GAP = 2;

/**
 * Standard variant: how much a pressed item widens, as a share of its own width, at full press.
 * `md.comp.button-group.standard.<size>.pressed.item.width.multiplier`, 15% at every size. The spring is
 * the fast spatial one the spec names, which the pressed `Button`'s `Pressable` already drives.
 */
const PRESSED_WIDTH_MULTIPLIER = 0.15;

/**
 * Standard variant: the most width a neighbour gives up, which is what its padding can lose before the
 * content would be narrower than itself. A `Button` has `2 × paddingHorizontal` of it (24, 32, 48, 96 and
 * 128dp by size) and an `IconButton` `2 ×` the padding of its `narrow` width (8, 8, 24, 32 and 64dp). The
 * group cannot tell which a child is, so it takes the smaller.
 */
const NEIGHBOUR_SLACK: Record<ButtonGroupSize, number> = {
  xsmall: 8,
  small: 8,
  medium: 24,
  large: 32,
  xlarge: 64,
};

/**
 * An `IconButton` reaches its 48dp target at `xsmall` and `small` with a root box around a smaller
 * container, which would keep neighbours 10 to 18dp apart. In a connected group the target comes from
 * `hitSlop` instead, as it does for a `Button`, and only vertically, so it never covers a neighbour.
 */
const CONNECTED_ICON_BUTTON_HIT_SLOP: Partial<Record<ButtonGroupSize, Insets>> = {
  xsmall: { top: 8, bottom: 8 },
  small: { top: 4, bottom: 4 },
};

/**
 * Standard variant: the 48dp target of an `IconButton` at `xsmall` and `small`, on every side. The spec's
 * gap (18 and 12dp) is wide enough that neighbouring targets do not overlap. Larger sizes are 48dp or more.
 */
const STANDARD_ICON_BUTTON_HIT_SLOP: Partial<Record<ButtonGroupSize, number>> = {
  xsmall: 8,
  small: 4,
};

/** Connected inner corner at rest: `md.comp.button-group.connected` corner radius, 4 / 8 / 8 / 16 / 20dp. */
const CONNECTED_INNER_REST: Record<ButtonGroupSize, ShapeToken> = {
  xsmall: 'xsmall',
  small: 'small',
  medium: 'small',
  large: 'large',
  xlarge: 'largeIncreased',
};

/** Connected inner corner while pressed. */
const CONNECTED_INNER_PRESS: Record<ButtonGroupSize, ShapeToken> = {
  xsmall: 'xsmall',
  small: 'xsmall',
  medium: 'xsmall',
  large: 'medium',
  xlarge: 'large',
};

// =============================================================================
// Group state
// =============================================================================

/** What an item reads about the group's selection. */
type GroupSelection = {
  selected: readonly string[];
  select: (value: string, selected: boolean) => void;
};

/** What the scope hands every item. */
type GroupShared = {
  variant: ButtonGroupVariant;
  size: ButtonGroupSize;
  shape: ButtonGroupShape;
  /** `null` when the group does not manage selection. */
  selection: GroupSelection | null;
  /**
   * Standard variant: how many dp each item is widening by right now, by index. An item writes its own
   * slot and reads its neighbours', so every width comes from the same numbers and neighbours agree.
   */
  grow: SharedValue<number[]>;
};

const [GroupScope, useGroupItem] = createScope<GroupShared>('ButtonGroup');

// =============================================================================
// Helpers
// =============================================================================

function toList(value: string | readonly string[] | null): readonly string[] {
  if (value === null) return [];
  return typeof value === 'string' ? [value] : value;
}

/**
 * The selection after item `value` became `selected`. Returns `prev` itself when nothing changes, so a
 * controlled group sees no change to report.
 */
function nextSelection(
  prev: readonly string[],
  value: string,
  selected: boolean,
  mode: ButtonGroupSelectionMode,
  required: boolean,
): readonly string[] {
  const isSelected = prev.includes(value);
  if (mode === 'multi') {
    if (selected) return isSelected ? prev : [...prev, value];
    if (!isSelected) return prev;
    const rest = prev.filter((other) => other !== value);
    return required && rest.length === 0 ? prev : rest;
  }
  if (selected) return prev.length === 1 && isSelected ? prev : [value];
  return required || !isSelected ? prev : prev.filter((other) => other !== value);
}

/**
 * Corners of one item in a connected group. Pure, so the caller can memoize it.
 *
 * Inner corners are the group's own per size: small at rest, smaller while pressed, and a pill while
 * selected. The outer corners are a pill in a rounded group and the inner rest corner in a square one,
 * in every state, so only the seams morph on press. An item alone has no seam and takes the outer corner
 * everywhere.
 */
function connectedEdges(position: ScopePosition, size: ButtonGroupSize, shape: ButtonGroupShape): Edges {
  const innerRest = CONNECTED_INNER_REST[size];
  const outer: ShapeCorner = shape === 'rounded' ? 'full' : innerRest;
  return {
    seam: {
      start: position === 'middle' || position === 'last',
      end: position === 'first' || position === 'middle',
    },
    inner: { rest: innerRest, selected: 'full', press: CONNECTED_INNER_PRESS[size] },
    outer: { rest: outer, selected: outer, press: outer },
  };
}

/** Selection state of the group, or `null` when it manages none. */
function useGroupSelection(props: ButtonGroupSelectionProps): GroupSelection | null {
  const mode = props.selectionMode;
  const required = props.required ?? false;
  const { value, defaultValue } = props;

  const controlled = useMemo(() => (value === undefined ? undefined : toList(value)), [value]);
  const [selected, setSelected] = useControllableState<readonly string[]>({
    value: controlled,
    defaultValue: defaultValue === undefined ? [] : toList(defaultValue),
    onChange: (next) => {
      if (props.selectionMode === 'single') props.onValueChange?.(next[0] ?? null);
      else if (props.selectionMode === 'multi') props.onValueChange?.([...next]);
    },
  });

  const select = useCallback(
    (item: string, isSelected: boolean) => {
      if (mode === undefined) return;
      setSelected((prev) => nextSelection(prev, item, isSelected, mode, required));
    },
    [mode, required, setSelected],
  );

  return useMemo(() => (mode === undefined ? null : { selected, select }), [mode, selected, select]);
}

// =============================================================================
// ButtonGroup (root container)
// =============================================================================

/**
 * M3 Button Group — buttons that sit together and share corners, spacing and, optionally, selection.
 *
 * The group never reads its children. It sets what the buttons aim at through ambients, and each item
 * says where it sits through a scope, so a `Button` or `IconButton` inside knows nothing of the group.
 *
 * ```
 * ButtonGroup                       ← size, shape, disabled as `Defaults`; selection state
 *   └─ ButtonGroupScope             ← items register, so each knows its position
 *       └─ View (toolbar)
 *           └─ ButtonGroupItem      ← `Edges` for its corners, `Selection` for its state
 *               └─ Button          ← unchanged: reads both ambients
 * ```
 *
 * ## Variants
 *
 * `connected` joins the buttons 2dp apart. A press only changes the pressed button's corners, which
 * `Surface` animates. `standard` spaces buttons by size, and a press widens the pressed button while its
 * neighbours give up the width, from shared values the group owns.
 *
 * ## Selection
 *
 * Set `selectionMode` and the group owns which items are selected, by `value`. Every item becomes a
 * toggle without a `toggle` prop. Use `required` for a pattern where one item must stay selected.
 *
 * @example
 * ```tsx
 * <ButtonGroup variant="connected" selectionMode="single" value={view} onValueChange={setView}>
 *   <ButtonGroupItem value="day"><Button variant="outlined"><ButtonLabel>Day</ButtonLabel></Button></ButtonGroupItem>
 *   <ButtonGroupItem value="week"><Button variant="outlined"><ButtonLabel>Week</ButtonLabel></Button></ButtonGroupItem>
 * </ButtonGroup>
 * ```
 */
function ButtonGroup({
  variant = 'standard',
  size = 'medium',
  shape = 'rounded',
  disabled = false,
  style,
  children,
  ...selectionProps
}: ButtonGroupProps) {
  const selection = useGroupSelection(selectionProps);
  const grow = useSharedValue<number[]>([]);

  // `undefined` leaves a parent `Defaults` alone; `false` would override its `disabled`.
  const defaults = useMemo(() => {
    const entry = { size, shape, disabled: disabled ? true : undefined };
    // Standard: a neighbour of a pressed button gets narrower, and its padding takes the loss, not its
    // content. A `Button` gets that from the `holdWidth` its item provides, and an icon button has no
    // label to squeeze. An icon button drops its 48dp root box, so its container is the item and follows the item's width,
    // and gets the target back from `hitSlop`: the gap between buttons is the spec's, wide enough for it.
    if (variant === 'standard') {
      const iconButton = {
        ...entry,
        style: groupStyles.standardIconButton,
        hitSlop: STANDARD_ICON_BUTTON_HIT_SLOP[size],
      };
      return { button: entry, iconButton };
    }
    // Connected: the icon button's root drops its 48dp minimum and stretches its container to the item.
    const iconButton = {
      ...entry,
      style: groupStyles.connectedIconButton,
      hitSlop: CONNECTED_ICON_BUTTON_HIT_SLOP[size],
    };
    return { button: entry, iconButton };
  }, [variant, size, shape, disabled]);
  const shared = useMemo<GroupShared>(
    () => ({ variant, size, shape, selection, grow }),
    [variant, size, shape, selection, grow],
  );
  const gap = variant === 'connected' ? CONNECTED_GAP : STANDARD_GAP[size];

  return (
    <GroupScope shared={shared}>
      <Defaults value={defaults}>
        <View
          style={[
            groupStyles.root,
            variant === 'connected' ? groupStyles.connectedRoot : groupStyles.standardRoot,
            { gap },
            style,
          ]}
          accessibilityRole="toolbar"
        >
          {children}
        </View>
      </Defaults>
    </GroupScope>
  );
}

// =============================================================================
// ButtonGroupItem
// =============================================================================

/**
 * One slot of a {@link ButtonGroup}. Wrap a single `Button` or `IconButton` in it.
 *
 * It registers with the group, so it knows whether it is first, middle, last or alone, and provides the
 * corners that follow (`Edges`) and, when the group manages selection, the item's state (`Selection`).
 * Both are reset first, so a group nested in a button never inherits its parent's.
 *
 * The button mounts only once the item has registered. Until then the position is `only`, and a button
 * that started with all-pill corners would spring to the real ones as the group appears.
 */
function ButtonGroupItem({ value, style, children }: ButtonGroupItemProps) {
  const { position, registered, index, count, onLayout, shared } = useGroupItem();
  const { variant, size, shape, selection, grow } = shared;

  const edges = useMemo<Edges>(
    () => (variant === 'connected' ? connectedEdges(position, size, shape) : {}),
    [variant, position, size, shape],
  );

  const isSelected = selection?.selected.includes(value);
  const select = selection?.select;
  const selectionValue = useMemo(
    () =>
      isSelected === undefined || select === undefined
        ? {}
        : { selected: isSelected, onSelectedChange: (next: boolean) => select(value, next) },
    [isSelected, select, value],
  );

  const content = (
    <EdgesAmbient reset value={edges}>
      <SelectionAmbient reset value={selectionValue}>
        {registered ? children : null}
      </SelectionAmbient>
    </EdgesAmbient>
  );

  if (variant === 'standard') {
    return (
      <StandardItem
        index={index}
        count={count}
        onLayout={onLayout}
        grow={grow}
        slack={NEIGHBOUR_SLACK[size]}
        style={style}
      >
        {content}
      </StandardItem>
    );
  }

  return (
    <View onLayout={onLayout} style={[groupStyles.connectedItem, style]}>
      {content}
    </View>
  );
}

// =============================================================================
// StandardItem (neighbour geometry)
// =============================================================================

/**
 * Whether any of the first `items` slots of `grow` is non-zero. Slots at or beyond `items` belong to items
 * that are gone, so a stale entry there cannot hold the group in motion.
 */
function isGrowing(list: readonly number[], items: number): boolean {
  'worklet';
  for (let slot = 0; slot < items && slot < list.length; slot++) {
    if (list[slot] !== 0) return true;
  }
  return false;
}

type StandardItemProps = {
  index: SharedValue<number>;
  count: SharedValue<number>;
  onLayout: (event: LayoutChangeEvent) => void;
  grow: SharedValue<number[]>;
  /** The most width this item gives up when a neighbour is pressed. */
  slack: number;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
};

/**
 * The slot of one item in a standard group. It animates its own width from one list the group owns, so
 * neighbours always agree, and the `Button` inside knows nothing of it.
 *
 * It hoists the interaction progress of the button inside (`HoistInteraction`), so it can read the press
 * without reaching into the button. It publishes how many dp its own press widens it by
 * ({@link PRESSED_WIDTH_MULTIPLIER} of its width at full press) into its slot of the group's `grow` list.
 * Its width is then its natural width, plus its own growth, minus what its neighbours take: a pressed
 * item in the middle takes half its growth from each side, and a pressed first or last item takes all of
 * it from its one neighbour, so the row keeps its width. A neighbour never gives up more than `slack`, so
 * the loss comes out of its padding and the content keeps its width.
 *
 * Every press adds to the same list, so a second press blends in with a release still running, with no
 * owner to hand over and no jump.
 */
function StandardItem({ index, count, onLayout, grow, slack, style, children }: StandardItemProps) {
  const interaction = useInteractionProgress();
  const press = interaction.spatial.press;
  // The width this item has at rest, from layout. Zero until measured, so the width stays `auto`.
  const natural = useSharedValue(0);
  // A consumer width is the item's own: it neither widens nor gives up width.
  const fixedWidth = NativeStyleSheet.flatten(style)?.width !== undefined;

  // While any item is widening, widths are the animated ones, so a layout event would read back as natural.
  const handleLayout = useCallback(
    (event: LayoutChangeEvent) => {
      if (isGrowing(grow.value, count.value)) return;
      onLayout(event);
      if (!fixedWidth) natural.value = event.nativeEvent.layout.width;
    },
    [onLayout, grow, count, natural, fixedWidth],
  );

  // The width a `Button` inside must hold: the natural one while any item is widening, `0` at rest.
  // A button reads it as a minimum for its content row, and at rest the minimum must be off, or the width
  // recorded above would grow with it.
  const holdWidth = useDerivedValue(() => (isGrowing(grow.value, count.value) ? natural.value : 0));
  const holdDefaults = useMemo(() => ({ button: { holdWidth } }), [holdWidth]);

  // False once the item is unmounting, so a reaction still queued cannot write into the list again.
  const mounted = useSharedValue(true);

  useAnimatedReaction(
    () => ({ amount: Math.max(0, press.value) * PRESSED_WIDTH_MULTIPLIER * natural.value, slot: index.value }),
    (current, previous) => {
      // An item that has not registered has no slot yet (`-1`), and a removed one must not write.
      if (!mounted.value || current.slot < 0) return;
      grow.modify((list) => {
        'worklet';
        // The slot moves when items are added, removed or reordered: clear the one this item left, unless
        // another item has since taken it over and written its own amount there.
        if (previous && previous.slot !== current.slot && list[previous.slot] === previous.amount) {
          list[previous.slot] = 0;
        }
        while (list.length <= current.slot) list.push(0);
        list[current.slot] = current.amount;
        return list;
      });
    },
  );

  // A removed item leaves nothing behind, or a neighbour would stay narrow for a press that is gone.
  useLayoutEffect(() => {
    mounted.value = true;
    return () => {
      mounted.value = false;
      // `modify` runs its function on the UI runtime even when called from here, so it must be a worklet.
      grow.modify((list) => {
        'worklet';
        const slot = index.value;
        if (slot >= 0 && slot < list.length) list[slot] = 0;
        return list;
      });
    };
  }, [grow, index, mounted]);

  // Animating `width` is deliberate: the neighbours must reflow as this item grows or shrinks, which no
  // transform does. At rest it is `auto`, so the item hugs its content and a changed label still fits.
  const animatedStyle = useAnimatedStyle(() => {
    const items = count.value;
    const base = natural.value;
    if (fixedWidth) return {};
    if (base <= 0 || items < 2) return { width: 'auto' };
    const list = grow.value;
    const me = index.value;
    // What an item at `slot` takes from its neighbour: all of its growth at an end, half in the middle.
    const share = (slot: number) => {
      if (slot < 0 || slot >= items) return 0;
      const amount = list[slot] ?? 0;
      return slot === 0 || slot === items - 1 ? amount : amount / 2;
    };
    // While anything is widening every item has an explicit width, a still one included: its content row
    // holds a minimum then, and an `auto` width would let that minimum make it wider than it is at rest.
    if (!isGrowing(list, items)) return { width: 'auto' };
    const delta = (list[me] ?? 0) - Math.min(share(me - 1) + share(me + 1), slack);
    return { width: base + delta };
  });

  return (
    <Animated.View onLayout={handleLayout} style={[style, animatedStyle]}>
      <HoistInteraction value={interaction}>
        <Defaults value={holdDefaults}>{children}</Defaults>
      </HoistInteraction>
    </Animated.View>
  );
}

// =============================================================================
// Styles
// =============================================================================

const groupStyles = StyleSheet.create({
  root: {
    flexDirection: 'row',
  },
  // No alignSelf, like Button: the parent decides placement, so a centered parent centers the group.
  standardRoot: {
    alignItems: 'center',
  },
  // A connected group spans its container, and every item grows to share the width.
  connectedRoot: {
    alignItems: 'stretch',
  },
  connectedItem: {
    flex: 1,
  },
  // Set as an `IconButton` default in a standard group: no minimum box, and the container fills the item.
  standardIconButton: {
    minWidth: 0,
    minHeight: 0,
    alignItems: 'stretch',
  },
  // Set as an `IconButton` default in a connected group: no minimum box, and the container fills it.
  connectedIconButton: {
    minWidth: 0,
    minHeight: 0,
    alignItems: 'stretch',
  },
});

// =============================================================================
// Exports
// =============================================================================

ButtonGroup.displayName = 'ButtonGroup';
ButtonGroupItem.displayName = 'ButtonGroupItem';
StandardItem.displayName = 'ButtonGroupStandardItem';

export type {
  ButtonGroupItemProps,
  ButtonGroupProps,
  ButtonGroupSelectionMode,
  ButtonGroupShape,
  ButtonGroupSize,
  ButtonGroupVariant,
};
export { ButtonGroup, ButtonGroupItem };
