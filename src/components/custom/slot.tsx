import { cloneElement, Fragment, isValidElement, type ReactNode, type Ref } from 'react';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type SlotProps = Record<string, unknown> & {
  /** The one element that receives the slot's props. */
  children?: ReactNode;
};

type AnyFunction = (...args: unknown[]) => unknown;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function isFunction(value: unknown): value is AnyFunction {
  return typeof value === 'function';
}

/** `onPress`, `onLongPress`, `onHoverIn`: a prop that names an event. */
function isHandlerName(key: string): boolean {
  return /^on[A-Z]/.test(key);
}

/** Sets a ref and returns what undoes it, so one callback ref can drive several. */
function assignRef<T>(ref: Ref<T> | undefined, node: T | null): () => void {
  if (typeof ref === 'function') {
    const cleanup: unknown = ref(node);
    return () => {
      if (isFunction(cleanup)) cleanup();
      else ref(null);
    };
  }
  if (ref) {
    ref.current = node;
    return () => {
      ref.current = null;
    };
  }
  return () => {};
}

function composeRefs<T>(first: Ref<T> | undefined, second: Ref<T> | undefined): Ref<T> {
  return (node: T | null) => {
    const undoFirst = assignRef(first, node);
    const undoSecond = assignRef(second, node);
    return () => {
      undoFirst();
      undoSecond();
    };
  };
}

/**
 * Merges the slot's props into the child's.
 *
 * - An event handler on both runs the child's first, then the slot's.
 * - `style` on both becomes an array with the slot's first, so the child's wins.
 * - `ref` on both is composed.
 * - Any other prop is the child's when it has one, and the slot's otherwise.
 */
function mergeProps(slotProps: Record<string, unknown>, childProps: Record<string, unknown>): Record<string, unknown> {
  const merged: Record<string, unknown> = { ...childProps };

  for (const key of Object.keys(slotProps)) {
    const slotValue = slotProps[key];
    const childValue = childProps[key];

    if (childValue === undefined) {
      merged[key] = slotValue;
    } else if (isHandlerName(key) && isFunction(slotValue) && isFunction(childValue)) {
      merged[key] = (...args: unknown[]) => {
        childValue(...args);
        slotValue(...args);
      };
    } else if (key === 'style') {
      merged[key] = [slotValue, childValue];
    } else if (key === 'ref') {
      // React 19 passes `ref` as a prop, so both refs arrive here as values.
      merged[key] = composeRefs(slotValue as Ref<unknown> | undefined, childValue as Ref<unknown> | undefined);
    }
  }

  return merged;
}

// ---------------------------------------------------------------------------
// Slot
// ---------------------------------------------------------------------------

/**
 * Renders its one child with the slot's props merged in, so a host decides what a part does and the
 * consumer decides what it is. A trigger uses it for `asChild`:
 *
 * ```tsx
 * <Slot onPress={toggle} aria-expanded={open}>
 *   <IconButton accessibilityLabel="Menu">…</IconButton>
 * </Slot>
 * ```
 *
 * The child must spread the props it does not know onto its root, as `Button` and `IconButton` do.
 * Give it `aria-expanded` and similar ARIA props, not `accessibilityState`: a component that spreads
 * `accessibilityState` after its own would lose its `disabled` and `checked`. Never give it an
 * `accessibilityLabel` either, because a text button is named by its text.
 *
 * This is the one place the library clones an element. Everything else passes state through context
 * or an ambient (see `.claude/rules/components.md`).
 */
function Slot({ children, ...slotProps }: SlotProps) {
  if (!isValidElement<Record<string, unknown>>(children) || children.type === Fragment) {
    if (__DEV__) {
      console.warn('Slot: asChild needs exactly one element as its child, and a fragment does not count.');
    }
    return children;
  }

  return cloneElement(children, mergeProps(slotProps, children.props));
}
Slot.displayName = 'Slot';

export type { SlotProps };
export { Slot };
