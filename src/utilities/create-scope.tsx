import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { I18nManager, type LayoutChangeEvent } from 'react-native';
import { type SharedValue, useSharedValue } from 'react-native-reanimated';

import { useStableValue } from '@/utilities/create-ambient';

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

type ScopeContextValue<S> = {
  order: readonly string[];
  register: (id: string) => () => void;
  reportLayout: (id: string, layout: { x: number; y: number }) => void;
  shared: S;
};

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
 * Creates a scope: siblings that register themselves, so a container can tell each one where it sits
 * without scanning `children`.
 *
 * Items register by id in a layout effect, which puts the initial order in tree order before the first
 * paint. `onLayout` then refines it, so an insert, a remove or a reorder later on is picked up. Each item
 * reads its `position` as data and its `index` and `count` as shared values, so a reorder cannot freeze a
 * number a worklet captured.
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
 *   return <View onLayout={onLayout}><EdgesAmbient value={edges}>{children}</EdgesAmbient></View>;
 * }
 * ```
 */
function createScope<S extends object>(name: string) {
  const Context = createContext<ScopeContextValue<S> | null>(null);
  Context.displayName = name;

  function Scope({ shared, axis = 'horizontal', children }: ScopeProps<S>) {
    const [order, setOrder] = useState<readonly string[]>([]);
    const starts = useRef(new Map<string, number>());
    const stableShared = useStableValue(shared);

    const register = useCallback((id: string) => {
      setOrder((prev) => (prev.includes(id) ? prev : [...prev, id]));
      return () => {
        starts.current.delete(id);
        setOrder((prev) => prev.filter((other) => other !== id));
      };
    }, []);

    const reportLayout = useCallback(
      (id: string, layout: { x: number; y: number }) => {
        starts.current.set(id, axis === 'horizontal' ? layout.x : layout.y);
        // In RTL a row runs right to left, and `x` is measured from the left, so logical order is descending.
        const descending = axis === 'horizontal' && I18nManager.getConstants().isRTL;
        setOrder((prev) => sortByStart(prev, starts.current, descending));
      },
      [axis],
    );

    const value = useMemo<ScopeContextValue<S>>(
      () => ({ order, register, reportLayout, shared: stableShared }),
      [order, register, reportLayout, stableShared],
    );

    return <Context.Provider value={value}>{children}</Context.Provider>;
  }
  Scope.displayName = `${name}Scope`;

  function useScopeItem(): ScopeItem<S> {
    const scope = useContext(Context);
    if (scope === null) {
      throw new Error(`${name} item used outside of its <${name}Scope>.`);
    }
    const { order, register, reportLayout, shared } = scope;
    const id = useId();

    useLayoutEffect(() => register(id), [register, id]);

    // -1 until the layout effect has registered this item; the re-render it causes runs before the first paint.
    const slot = order.indexOf(id);
    const count = order.length;
    const index = useSharedValue(slot);
    const countValue = useSharedValue(count);
    useLayoutEffect(() => {
      index.value = slot;
      countValue.value = count;
    }, [index, countValue, slot, count]);

    const onLayout = useCallback(
      (event: LayoutChangeEvent) => {
        const { x, y } = event.nativeEvent.layout;
        reportLayout(id, { x, y });
      },
      [reportLayout, id],
    );

    // An unregistered item is not in `order`, so its slot says nothing about where it sits: report `only`.
    const registered = slot >= 0;
    return {
      position: registered ? getPosition(slot, count) : 'only',
      registered,
      index,
      count: countValue,
      onLayout,
      shared,
    };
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

export type { ScopeAxis, ScopeItem, ScopePosition, ScopeProps };
export { createScope };
