import { useControllableState } from '@/hooks/use-controllable-state';
import { createAmbient, firstDefined } from '@/utilities/create-ambient';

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

/**
 * Selection of the component below. A component that reads it must also reset it for its own children
 * (`<SelectionAmbient reset value={{}}>`), because a button's selection is not its label's.
 */
const [SelectionAmbient, useSelection] = createAmbient<Selection>('Selection');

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
 * Resolves a toggle's state from its own props and the `Selection` ambient above it.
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

export type { Selection, ToggleState, ToggleStateInput };
export { SelectionAmbient, useSelection, useToggleState };
