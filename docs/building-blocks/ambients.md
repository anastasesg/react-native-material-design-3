# Ambients

> Context that configures the components below it, so a container never needs to know its children and a child never needs to know its host.

Source: [`src/utilities/create-ambient.ts`](../../src/utilities/create-ambient.ts) · [`src/utilities/defaults.ts`](../../src/utilities/defaults.ts) · [`src/utilities/edges.ts`](../../src/utilities/edges.ts)

---

## Purpose

Some combinations are the consumer's to make: a button inside a toolbar, two buttons forming a split button, an icon button inside a text field. Without a shared mechanism each combination needs code in the library, and each host ends up restyling the components it embeds one call site at a time.

An ambient is a context a component reads to resolve its own configuration. The provider says what to aim at, and the component and its building blocks do the animating. Nothing knows who provided the value, so a consumer's own container is built from the same public pieces as the library's.

Three rules hold for every ambient:

- An explicit prop wins over an ambient, and an ambient wins over the component's default.
- The library never blocks an unusual combination. It only warns in `__DEV__`.
- An ambient is named for what it configures, never for who provides it. The set stays small.

Use `createComponentContext` for state a component shares with its own parts (`useButton`). Use an ambient for configuration that crosses component boundaries.

---

## createAmbient

```tsx
import { createAmbient } from '@/utilities/create-ambient';

const [EdgesAmbient, useEdges] = createAmbient<Edges>('Edges');
```

`createAmbient<T>(name, merge?)` returns a provider and a hook. The hook returns `Partial<T>`, an empty object outside any provider. A component resolves a field with `firstDefined`, which returns the first argument that is not `undefined`:

```tsx
import { firstDefined } from '@/utilities/create-ambient';

const size = firstDefined(props.size, defaults?.size, 'small');
```

The last argument is the built-in default and the type requires it, so the result is never `undefined`. Only `undefined` falls through: `0`, `''` and `false` are set values, as with `??`.

The provider takes three props:

- `value` is what this provider sets. Entries that are `undefined` are skipped, so the parent's value survives.
- `reset` ignores the parent and starts from an empty ambient. A component uses it to keep its own ambient out of its content.
- `children`.

The provider merges `value` over the parent's with `merge`. The default merge is one level (`shallowMerge`): a field replaces the same field in the parent. `mergePerKey` is two levels, for an ambient keyed by component.

### Stability

The merged value keeps its identity while its entries stay equal, compared two levels deep. An inline `value={{ button: { size } }}` is a new object on every render, and without this the whole subtree would re-render with it. Values that are not plain objects, such as a shared value, are compared by identity. The hook behind this, `useStableValue`, is exported so that [a scope](./scope.md) can keep its `shared` object stable the same way.

---

## Defaults

```tsx
import { Defaults } from '@/utilities/defaults';

<Defaults value={{ button: { size: 'large' } }}>
  <Button>…</Button>
  <Button size="small">…</Button>
</Defaults>;
```

Subtree defaults keyed by component, then by field. The first button is large. The second is small, because the prop wins. Two nested providers merge field by field, so the inner one can set `variant` while the outer one sets `size`.

`Defaults` is consumer-facing as well as library-facing: a consumer sets defaults for a subtree, and a host sets the defaults for the components it embeds. Components never reset it, because subtree-wide is the point. A `Defaults` set by a dialog also reaches a button inside a card inside that dialog.

Only `button` is registered, with `size`, `variant` and `shape`. A component's key is added when its first consumer is migrated. The registry imports component types with `import type`, so it creates no runtime cycle.

---

## Edges

Describes which sides of a component touch a sibling and what the corner is there.

```ts
type Edges = {
  seam?: { start?: boolean; end?: boolean };
  inner?: Partial<Record<'rest' | 'press' | 'hover' | 'focus', ShapeCorner>>;
};
```

Sides are logical, so RTL works with no component knowing the direction. `inner` is the corner on a seam side per state, each a shape token or a number. A state left out keeps the component's own corner.

```tsx
// A container the library never shipped, built from the public pieces.
function PillPair({ children }: { children: ReactNode }) {
  const edges = useMemo(() => ({ seam: { end: true }, inner: { rest: 'xsmall', press: 'medium' } }), []);
  return <EdgesAmbient value={edges}>{children}</EdgesAmbient>;
}
```

### Pure helpers

`applySeam(shape, edges, state)` replaces the corners on the seam sides with the inner corner for `state`. With no seam, or no inner corner for that state, it returns `shape` itself, so a standalone component keeps its object identity.

`seamInteractions(rest, press, edges)` builds the `Surface` interaction shapes: `press` is the component's press shape with the seam applied, and `hover` and `focus` exist only when `edges.inner` names them, morphing from `rest`. With no seam the result is `{ press }`, which is what a standalone component passes.

Memoize the result of both. `Surface` keys its shape effects on the identity of `shape` and of each `interactions.shapes` entry, so a fresh object on every render restarts them.

### Resetting

A component that reads `Edges` also resets it for its children:

```tsx
<EdgesAmbient reset value={{}}>
  {children}
</EdgesAmbient>
```

A button's seam is not its label's, and a button nested inside another component must stand alone. `Button` does this.

---

## How Button uses them

`Button` resolves `size`, `shape` and `variant` as prop, then `Defaults`, then its built-in default. Its rest shape is the size, shape and selection token passed through `applySeam(…, 'rest')`, and its interaction shapes come from `seamInteractions`. A button with no `Edges` above it behaves exactly as it did before. An explicit `restShape` or `interactionShapes` is used as given and ignores `Edges`.

See [Button](../components/button.md#ambients).

<!-- docs-sync: 7fd2f79011bc -->
