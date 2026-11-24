/// Material Design Button Group
/// Overview: https://m3.material.io/components/button-groups/overview
/// Specs: https://m3.material.io/components/button-groups/specs
/// Guidelines: https://m3.material.io/components/button-groups/guidelines
/// Accessibility: https://m3.material.io/components/button-groups/accessibility

import React, { useCallback, useMemo } from 'react';
import type { Insets, StyleProp, ViewStyle } from 'react-native';
import { View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';

import type { ShapeCorner, ShapeToken } from '@/components/custom/surface';
import { useControllableState } from '@/hooks/use-controllable-state';
import type { ScopePosition } from '@/utilities/create-scope';
import { Defaults } from '@/utilities/defaults';
import type { Edges } from '@/utilities/edges';
import { SeamScope, type SeamSelection, type SeamShared } from '@/utilities/seam-scope';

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
  /** `Button`s and `IconButton`s. Give each a `value` when the group manages selection. */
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

/** The corners of every position of a connected group. Memoize it: it is the scope's `edges`. */
function connectedEdgesByPosition(size: ButtonGroupSize, shape: ButtonGroupShape): SeamShared['edges'] {
  return {
    only: connectedEdges('only', size, shape),
    first: connectedEdges('first', size, shape),
    middle: connectedEdges('middle', size, shape),
    last: connectedEdges('last', size, shape),
  };
}

/** Selection state of the group, or `null` when it manages none. */
function useGroupSelection(props: ButtonGroupSelectionProps): SeamSelection | null {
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
 * The group never reads its children, and its children never read the group. It puts what the buttons
 * aim at in a scope, and each `Button` or `IconButton` inside registers itself there, so it knows where
 * it sits without knowing a group exists.
 *
 * ```
 * ButtonGroup                       ← size, shape, disabled as `Defaults`; selection state
 *   └─ SeamScope                    ← buttons register, so each knows its position
 *       └─ View (toolbar)
 *           └─ Button               ← wraps itself in a slot: `Edges` for its corners, `Selection` for its state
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
 * Set `selectionMode` and the group owns which buttons are selected, by their `value`. Every button
 * becomes a toggle without a `toggle` prop. Use `required` for a pattern where one button must stay
 * selected.
 *
 * @example
 * ```tsx
 * <ButtonGroup variant="connected" selectionMode="single" value={view} onValueChange={setView}>
 *   <Button value="day" variant="outlined"><ButtonLabel>Day</ButtonLabel></Button>
 *   <Button value="week" variant="outlined"><ButtonLabel>Week</ButtonLabel></Button>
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
    // content. A `Button` gets that from the `holdWidth` its slot provides, and an icon button has no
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

  // Memoized: the scope hands every slot this object, and `Surface` keys its effects on the identity of
  // the `Edges` inside it.
  const shared = useMemo<SeamShared>(
    () =>
      variant === 'connected'
        ? { layout: { kind: 'connected' }, edges: connectedEdgesByPosition(size, shape), selection }
        : { layout: { kind: 'standard', slack: NEIGHBOUR_SLACK[size], grow }, edges: {}, selection },
    [variant, size, shape, selection, grow],
  );
  const gap = variant === 'connected' ? CONNECTED_GAP : STANDARD_GAP[size];

  return (
    <SeamScope shared={shared}>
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
    </SeamScope>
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

export type { ButtonGroupProps, ButtonGroupSelectionMode, ButtonGroupShape, ButtonGroupSize, ButtonGroupVariant };
export { ButtonGroup };
