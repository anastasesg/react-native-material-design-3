import { useCallback, useMemo } from 'react';

import { useControllableState } from '@/hooks/use-controllable-state';
import { firstDefined } from '@/utilities/create-ambient';
import { useHostFrame } from '@/utilities/host-frame';

/**
 * What a group tells the toggle below it. Setting `selected` makes the component a toggle in that state,
 * so a button inside a group needs no `toggle` prop of its own.
 */
type Selection = {
  /** `true` or `false` makes the component below a toggle, in that state. `undefined` leaves it alone. */
  selected?: boolean;
  /** Called with the next state when the component below is pressed. */
  onSelectedChange?: (selected: boolean) => void;
};

const EMPTY_SELECTION: Partial<Selection> = Object.freeze({});

/**
 * The selection the group gave the component below, from the `selection` field of its `HostFrame`. A
 * component that reads it publishes a frame of its own for its children without `selection`, because a
 * button's selection is not its label's.
 */
function useSelection(): Partial<Selection> {
  return useHostFrame().selection ?? EMPTY_SELECTION;
}

type SelectionMode = 'single' | 'multi';

/** What {@link useSelectionGroup} takes. Without a `selectionMode` the group manages no selection. */
type SelectionGroupInput =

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

/** The selection a group manages. A group shares it with its items through its own context or scope. */
type SelectionGroup = {
  /** The selected items' values, in selection order. */
  selected: readonly string[];
  /** Asks for item `value` to be selected or deselected, within the group's mode and `required`. */
  select: (value: string, selected: boolean) => void;
};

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
  mode: SelectionMode,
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
 * The group half of a selection group: which items are selected, by their `value`, controlled or
 * uncontrolled. Returns `null` without a `selectionMode`. The result keeps its identity until the
 * selection, the mode or `required` changes, so it can go into a memoized context value. In controlled
 * multi mode a new `value` array counts as a new selection, so pass a stable one.
 *
 * Each item reads its own state from it with {@link useSelectionItem}.
 *
 * @example
 * ```tsx
 * const selection = useSelectionGroup({ selectionMode: 'single', required: true, defaultValue: 'day' });
 * ```
 */
function useSelectionGroup(input: SelectionGroupInput): SelectionGroup | null {
  const mode = input.selectionMode;
  const required = input.required ?? false;
  const { value, defaultValue } = input;

  const controlled = useMemo(() => (value === undefined ? undefined : toList(value)), [value]);
  const [selected, setSelected] = useControllableState<readonly string[]>({
    value: controlled,
    defaultValue: defaultValue === undefined ? [] : toList(defaultValue),
    onChange: (next) => {
      if (input.selectionMode === 'single') input.onValueChange?.(next[0] ?? null);
      else if (input.selectionMode === 'multi') input.onValueChange?.([...next]);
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

/**
 * The item half of a selection group: what `group` says about item `value`, in the shape of a
 * {@link Selection}, so it feeds the `selection` field of a `HostFrame` or a component's own toggle state. It is empty
 * without a group or without a `value`.
 */
function useSelectionItem(group: SelectionGroup | null, value: string | undefined): Selection {
  const selected = group === null || value === undefined ? undefined : group.selected.includes(value);
  const select = group?.select;

  return useMemo(
    () =>
      selected === undefined || select === undefined || value === undefined
        ? {}
        : { selected, onSelectedChange: (next: boolean) => select(value, next) },
    [selected, select, value],
  );
}

type ToggleStateInput = {
  /** The component's own `toggle` prop. It wins over the ambient, in both directions. */
  toggle: boolean | undefined;
  /** The component's own `selected` prop. It wins over the ambient's. */
  selected: boolean | undefined;
  defaultSelected: boolean | undefined;
  /** The component's own handler. It runs in addition to the ambient's. */
  onSelectedChange: ((selected: boolean) => void) | undefined;
  /** False when the component cannot toggle at all, as a text button cannot. @default true */
  supported?: boolean;
};

type ToggleState = {
  /** Whether a toggle was asked for, by the prop or by the ambient, before `supported` is considered. */
  requested: boolean;
  /** Whether the component toggles: `requested` and `supported`. */
  toggle: boolean;
  /** Always `false` when `toggle` is `false`. */
  selected: boolean;
  /** Flips or sets the state and calls the handlers. A no-op for a value equal to the current one. */
  setSelected: (next: boolean | ((prev: boolean) => boolean)) => void;
};

/**
 * Resolves a toggle's state from its own props and the `selection` of the frame above it.
 *
 * `toggle` and `selected` resolve as prop, then ambient, then default. Both handlers run on a change,
 * the component's first, so a consumer can listen to one button inside a group. With no ambient and no
 * prop the result is exactly what `useControllableState` over the props gave before.
 */
function useToggleState({
  toggle: toggleProp,
  selected: selectedProp,
  defaultSelected,
  onSelectedChange,
  supported = true,
}: ToggleStateInput): ToggleState {
  const ambient = useSelection();
  const requested = firstDefined(toggleProp, ambient.selected !== undefined, false);
  const toggle = requested && supported;

  const [selected, setSelected] = useControllableState({
    value: toggle ? (selectedProp ?? ambient.selected) : undefined,
    // Not gated on `toggle`: a button that starts as a non-toggle and becomes one keeps its `defaultSelected`.
    defaultValue: defaultSelected ?? false,
    onChange: toggle
      ? (next: boolean) => {
          onSelectedChange?.(next);
          ambient.onSelectedChange?.(next);
        }
      : undefined,
  });

  // The internal state can be `true` while `toggle` is `false`, so the result is gated here.
  return { requested, toggle, selected: toggle && selected, setSelected };
}

export type { Selection, SelectionGroup, SelectionGroupInput, SelectionMode, ToggleState, ToggleStateInput };
export { useSelection, useSelectionGroup, useSelectionItem, useToggleState };
