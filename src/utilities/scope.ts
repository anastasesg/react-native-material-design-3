import type { ReactNode } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';

/** Where an item sits among its siblings, in logical order (RTL aware). */
type ScopePosition = 'only' | 'first' | 'middle' | 'last';

/** The direction siblings are laid out in. Wrapping rows are not supported. */
type ScopeAxis = 'horizontal' | 'vertical';

type ScopeProps<S> = {
  /** Group state that items read, such as shared values for a pressed index. Create it in the caller; the scope only passes it along. */
  shared: S;
  /** @default 'horizontal' */
  axis?: ScopeAxis;
  children?: ReactNode;
};

type ScopeItem<S> = {
  /**
   * `only`, `first`, `middle` or `last`. A plain string, because corner shapes are computed in render and must be memoized.
   * It is `only` until the item has registered, so render nothing that depends on it while `registered` is `false`.
   */
  position: ScopePosition;
  /**
   * `false` on the item's first render, before its layout effect has registered it, and `true` from the
   * re-render that follows, which runs before the first paint. An item that builds shapes from `position`
   * renders its content only once this is `true`, so a shape never starts from the wrong position and
   * springs to the right one.
   */
  registered: boolean;
  /** This item's index among its siblings, for worklets. It follows reordering, so a worklet never captures a stale number. */
  index: SharedValue<number>;
  /** How many items the scope has, for worklets. */
  count: SharedValue<number>;
  /** Wire this to the `onLayout` of the view that holds the item. The scope orders items by where they end up on screen. */
  onLayout: (event: LayoutChangeEvent) => void;
  /** The `shared` the scope was given. */
  shared: S;
};

/**
 * What a scope's items register with. It has a stable identity for as long as the scope's `axis` holds, and
 * keeps the order of the items outside React: an item is told its position only when that changed, and the
 * `index` and `count` shared values are written here, so a registration re-renders no sibling.
 */
type ScopeStore = {
  /** How many items the scope has, for worklets. */
  count: SharedValue<number>;
  /**
   * Adds an item and returns the function that removes it. `onPosition` is called with the item's position
   * when it is first known and each time it changes, never otherwise.
   */
  register: (id: string, index: SharedValue<number>, onPosition: (position: ScopePosition) => void) => () => void;
  reportLayout: (id: string, layout: { x: number; y: number }) => void;
};

/** What a scope hands its items: the store, and the group state. It changes only when the state does. */
type ScopeValue<S> = {
  store: ScopeStore;
  shared: S;
};

export type { ScopeAxis, ScopeItem, ScopePosition, ScopeProps, ScopeStore, ScopeValue };
