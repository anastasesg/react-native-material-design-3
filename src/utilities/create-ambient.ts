import { createContext, createElement, type ReactNode, useContext, useRef } from 'react';

/** Combines the parent ambient value with a provider's own value. Must skip `undefined` entries. */
type AmbientMerge<T> = (parent: Partial<T>, value: Partial<T>) => Partial<T>;

type AmbientProps<T> = {
  /** Values this provider sets. `undefined` entries are skipped, so a parent's value survives. */
  value: Partial<T>;
  /** Ignore the parent's value and start from an empty ambient. Components use this to keep their own ambient from leaking into their content. */
  reset?: boolean;
  children?: ReactNode;
};

// ---------------------------------------------------------------------------
// Merge strategies
// ---------------------------------------------------------------------------

/** Copies the entries of `value` that are not `undefined`. */
function definedEntries(value: object): object {
  return Object.fromEntries(Object.entries(value).filter(([, entry]) => entry !== undefined));
}

/** One level: a field in `value` replaces the same field in `parent`. The default for an ambient. */
function shallowMerge<T extends object>(parent: Partial<T>, value: Partial<T>): Partial<T> {
  return Object.assign({}, parent, definedEntries(value));
}

/**
 * Two levels: `parent` and `value` are keyed by component, and each key merges field by field.
 * `{ button: { size } }` over `{ button: { variant } }` keeps both fields.
 */
function mergePerKey<T extends object>(parent: Partial<T>, value: Partial<T>): Partial<T> {
  const merged: Partial<T> = Object.assign({}, parent);
  for (const [key, entry] of Object.entries(value)) {
    if (typeof entry !== 'object' || entry === null) continue;
    Object.assign(merged, { [key]: Object.assign({}, Reflect.get(parent, key), definedEntries(entry)) });
  }
  return merged;
}

// ---------------------------------------------------------------------------
// Stability
// ---------------------------------------------------------------------------

/** True for object literals and `Object.create(null)`, so a shared value or a class instance is compared by identity. */
function isPlainObject(value: unknown): value is object {
  if (typeof value !== 'object' || value === null) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

/** Equal entries, comparing nested plain objects `depth` more levels deep. */
function sameEntries(a: object, b: object, depth: number): boolean {
  const aKeys = Object.keys(a);
  if (aKeys.length !== Object.keys(b).length) return false;
  for (const key of aKeys) {
    if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
    const x: unknown = Reflect.get(a, key);
    const y: unknown = Reflect.get(b, key);
    if (Object.is(x, y)) continue;
    if (depth > 0 && isPlainObject(x) && isPlainObject(y) && sameEntries(x, y, depth - 1)) continue;
    return false;
  }
  return true;
}

/**
 * Returns the previous value while the new one has equal entries, two levels deep.
 * An inline `value={{ button: { size } }}` is a new object on every render; without this the whole subtree
 * would re-render with it. The ref write is idempotent, so a discarded render cannot corrupt it.
 */
function useStableValue<V extends object>(next: V): V {
  const ref = useRef(next);
  if (ref.current !== next && !sameEntries(ref.current, next, 1)) ref.current = next;
  return ref.current;
}

// ---------------------------------------------------------------------------
// Resolution
// ---------------------------------------------------------------------------

/**
 * Returns the first value that is not `undefined`. The last value is the built-in default, so the result
 * is never `undefined`. Only `undefined` falls through: `0`, `''` and `false` are set values, as with `??`.
 *
 * A component resolves a field as prop, then ambient, then default.
 *
 * @example
 * ```tsx
 * const size = firstDefined(sizeProp, defaults?.size, 'small');
 * ```
 */
// The constraint names the primitives so that a literal default (`'small'`) keeps its literal type
// and joins the other candidates, instead of widening the result to `string`.
function firstDefined<T extends string | number | boolean | object>(...values: [...(T | undefined)[], T]): T {
  for (const value of values) {
    if (value !== undefined) return value;
  }
  // Unreachable while the final `T` is a real value. It is only `undefined` when a caller widens `T` to include it.
  throw new Error('firstDefined: every value, including the default, was undefined.');
}

// ---------------------------------------------------------------------------
// Factory
// ---------------------------------------------------------------------------

/**
 * Creates an ambient: a context that configures the components below it rather than passing them state.
 *
 * The provider merges its `value` over the parent's, skips `undefined` entries, and keeps the merged
 * value stable while its entries stay equal. The hook returns the merged value, or an empty object
 * outside any provider. A consumer resolves a field with {@link firstDefined}:
 * `firstDefined(props.size, defaults.button?.size, 'small')`.
 *
 * Name an ambient for what it configures, never for who provides it. `createComponentContext` is the
 * tool for state that one component shares with its own parts; an ambient is for state that crosses
 * component boundaries.
 *
 * @example
 * ```tsx
 * const [DensityAmbient, useDensity] = createAmbient<{ compact?: boolean }>('Density');
 * ```
 */
function createAmbient<T extends object>(name: string, merge: AmbientMerge<T> = shallowMerge) {
  const empty: Partial<T> = {};
  const Context = createContext<Partial<T>>(empty);
  Context.displayName = name;

  function Ambient({ value, reset = false, children }: AmbientProps<T>) {
    const parent = useContext(Context);
    const merged = useStableValue(merge(reset ? empty : parent, value));
    return createElement(Context.Provider, { value: merged }, children);
  }
  Ambient.displayName = `${name}Ambient`;

  function useAmbient(): Partial<T> {
    return useContext(Context);
  }

  return [Ambient, useAmbient] as const;
}

export type { AmbientMerge, AmbientProps };
export { createAmbient, firstDefined, mergePerKey, shallowMerge, useStableValue };
