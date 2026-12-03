import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react';
import { I18nManager, type LayoutChangeEvent } from 'react-native';
import { type SharedValue, useSharedValue } from 'react-native-reanimated';

import { useStableValue } from '@/utilities/create-ambient';
import type { ScopeAxis, ScopeItem, ScopePosition, ScopeProps, ScopeStore, ScopeValue } from '@/utilities/scope';

function getPosition(index: number, count: number): ScopePosition {
  if (count <= 1) return 'only';
  if (index === 0) return 'first';
  if (index === count - 1) return 'last';
  return 'middle';
}

/**
 * Orders ids by where they sit on the main axis. Returns `order` itself, not a copy, when it is already
 * right, so a layout event that changes nothing causes no render. Waits until every id has reported a
 * layout, because an item that has not been laid out yet has no place to sort by. Ties keep their
 * registration order (the sort is stable).
 */
function sortByStart(
  order: readonly string[],
  starts: ReadonlyMap<string, number>,
  descending: boolean,
): readonly string[] {
  if (order.some((id) => !starts.has(id))) return order;
  const sorted = [...order].sort((a, b) => {
    const delta = (starts.get(a) ?? 0) - (starts.get(b) ?? 0);
    return descending ? -delta : delta;
  });
  return sorted.every((id, i) => id === order[i]) ? order : sorted;
}

/**
 * Makes the store a scope's items register with. The order lives here, in plain variables; React sees it
 * only through the position each item is told.
 */
function createScopeStore(axis: ScopeAxis, count: SharedValue<number>): ScopeStore {
  let order: readonly string[] = [];
  let lastCount: number | null = null;
  const starts = new Map<string, number>();
  const items = new Map<
    string,
    {
      index: SharedValue<number>;
      onPosition: (position: ScopePosition) => void;
      /** What the item was last told and last given, so nothing is written or called twice. */
      position: ScopePosition | null;
      slot: number | null;
    }
  >();

  /** Writes the shared values and tells the items whose position is not the one they were told. */
  function apply() {
    const total = order.length;
    if (lastCount !== total) {
      lastCount = total;
      count.value = total;
    }
    order.forEach((id, slot) => {
      const item = items.get(id);
      if (item === undefined) return;
      if (item.slot !== slot) {
        item.slot = slot;
        item.index.value = slot;
      }
      const position = getPosition(slot, total);
      if (item.position !== position) {
        item.position = position;
        item.onPosition(position);
      }
    });
  }

  return {
    count,
    register(id, index, onPosition) {
      items.set(id, { index, onPosition, position: null, slot: null });
      if (!order.includes(id)) order = [...order, id];
      apply();
      return () => {
        items.delete(id);
        starts.delete(id);
        order = order.filter((other) => other !== id);
        apply();
      };
    },
    reportLayout(id, layout) {
      starts.set(id, axis === 'horizontal' ? layout.x : layout.y);
      // In RTL a row runs right to left, and `x` is measured from the left, so logical order is descending.
      const descending = axis === 'horizontal' && I18nManager.getConstants().isRTL;
      const sorted = sortByStart(order, starts, descending);
      if (sorted === order) return;
      order = sorted;
      apply();
    },
  };
}

/**
 * The value a scope provides: its store and the group state, memoized so it changes only when `shared` does
 * (compared entry by entry) or the `axis` does. A scope calls this and hands the result to its items through
 * a context, or, for the seam scope, through the host frame.
 */
function useScopeValue<S extends object>(shared: S, axis: ScopeAxis): ScopeValue<S> {
  const count = useSharedValue(0);
  const store = useMemo(() => createScopeStore(axis, count), [axis, count]);
  const stableShared = useStableValue(shared);
  return useMemo(() => ({ store, shared: stableShared }), [store, stableShared]);
}

/** The item hook behind `createScope`, for a scope whose value does not travel in a context of its own. */
function useScopeItemIn<S>({ store, shared }: ScopeValue<S>): ScopeItem<S> {
  const id = useId();
  const index = useSharedValue(-1);
  // `null` until the layout effect below has registered this item; the re-render it causes runs before the first paint.
  const [position, setPosition] = useState<ScopePosition | null>(null);
  useLayoutEffect(() => store.register(id, index, setPosition), [store, id, index]);

  const onLayout = useCallback(
    (event: LayoutChangeEvent) => {
      const { x, y } = event.nativeEvent.layout;
      store.reportLayout(id, { x, y });
    },
    [store, id],
  );

  // An unregistered item is not in the order, so it says nothing about where it sits: report `only`.
  return {
    position: position ?? 'only',
    registered: position !== null,
    index,
    count: store.count,
    onLayout,
    shared,
  };
}

/**
 * Creates a scope: siblings that register themselves, so a container can tell each one where it sits
 * without scanning `children`.
 *
 * Items register by id in a layout effect, which puts the initial order in tree order before the first
 * paint. `onLayout` then refines it, so an insert, a remove or a reorder later on is picked up. Each item
 * reads its `position` as data and its `index` and `count` as shared values, so a reorder cannot freeze a
 * number a worklet captured. An item re-renders when its own `position` changes, or the scope's `shared`
 * does, and for no other sibling's registration.
 *
 * `useScopeItem` throws outside the scope's provider, like `createComponentContext`.
 *
 * @example
 * ```tsx
 * const [GroupScope, useGroupItem] = createScope<{ size: ButtonSize }>('ButtonGroup');
 *
 * function GroupItem({ children }: { children: ReactNode }) {
 *   const { position, onLayout } = useGroupItem();
 *   const edges = useMemo(() => connectedEdges(position), [position]);
 *   return <View onLayout={onLayout}><HostFrame extend value={{ edges }}>{children}</HostFrame></View>;
 * }
 * ```
 */
function createScope<S extends object>(name: string) {
  const Context = createContext<ScopeValue<S> | null>(null);
  Context.displayName = name;

  function Scope({ shared, axis = 'horizontal', children }: ScopeProps<S>) {
    const value = useScopeValue(shared, axis);
    return <Context.Provider value={value}>{children}</Context.Provider>;
  }
  Scope.displayName = `${name}Scope`;

  function useScopeItem(): ScopeItem<S> {
    const scope = useContext(Context);
    if (scope === null) {
      throw new Error(`${name} item used outside of its <${name}Scope>.`);
    }
    return useScopeItemIn(scope);
  }

  /**
   * Whether a scope provider is above. A component that is an item only inside a group reads this, then
   * renders a child that calls `useScopeItem`, so a standalone component allocates nothing.
   */
  function useInScope(): boolean {
    return useContext(Context) !== null;
  }

  /**
   * Clears the scope for its children. A component that is an item and also holds content of its own (a
   * button) wraps that content in it, so a nested item never registers with the scope the outer one is in.
   */
  function ScopeReset({ children }: { children?: ReactNode }) {
    return <Context.Provider value={null}>{children}</Context.Provider>;
  }
  ScopeReset.displayName = `${name}ScopeReset`;

  return [Scope, useScopeItem, useInScope, ScopeReset] as const;
}

export { createScope, useScopeItemIn, useScopeValue };
