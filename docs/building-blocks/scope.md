# Scope

> Siblings that register themselves, so a container can tell each one where it sits without scanning its `children`.

Source: [`src/utilities/create-scope.tsx`](../../src/utilities/create-scope.tsx)

---

## Purpose

A button group needs each button to know whether it is first, last or in the middle, so the corners that touch a neighbour can change. Reading that from `Children.toArray` and `cloneElement` ties the container to the exact children it is given. A scope inverts it: each item registers with the scope above it, and reads its own place as data.

A scope pairs with [ambients](./ambients.md). The scope says where an item is, an ambient such as `Edges` says what to aim at, and `Surface` and `Pressable` do the animating.

Use `createComponentContext` for state a component shares with its own parts. Use a scope when siblings that the container does not render itself need to know about each other.

---

## createScope

```tsx
import { createScope } from '@/utilities/create-scope';

const [GroupScope, useGroupItem] = createScope<{ size: ButtonSize }>('ButtonGroup');
```

`createScope<S>(name)` returns a provider and a hook. `S` is the group state the scope passes along to its items.

### The provider

```tsx
<GroupScope shared={{ size }} axis="horizontal">
  <View style={styles.row}>{children}</View>
</GroupScope>
```

- `shared` is group state for the items, such as shared values for a pressed index. The caller creates it and the scope only passes it along. An inline object is fine: the scope keeps it stable while its entries stay equal, the same way an ambient does.
- `axis` is the direction siblings are laid out in, `'horizontal'` (default) or `'vertical'`. Wrapping rows are not supported.

### The item hook

```tsx
function GroupItem({ children }: { children: ReactNode }) {
  const { position, onLayout } = useGroupItem();
  const edges = useMemo(() => connectedEdges(position), [position]);
  return (
    <View onLayout={onLayout}>
      <EdgesAmbient value={edges}>{children}</EdgesAmbient>
    </View>
  );
}
```

`useScopeItem` returns:

- `position`: `'only'`, `'first'`, `'middle'` or `'last'`, in logical order. A plain string, because corner shapes are computed in render and must be memoized. It is `'only'` until the item has registered.
- `registered`: `false` on the item's first render and `true` from the re-render its layout effect causes, which runs before the first paint. An item that builds shapes from `position` renders its content only once this is `true`, so a shape never starts from the wrong position and springs to the right one.
- `index` and `count`: shared values, for worklets. They follow reordering, so a worklet never captures a number that goes stale. `split-button.tsx` hit this and works around it with a shared value of its own.
- `onLayout`: wire it to the `onLayout` of the view that holds the item.
- `shared`: what the provider was given.

The hook throws outside the provider, like `createComponentContext`.

---

## Ordering

An item registers by id in a layout effect, so the first order is tree order and is right before the first paint. `onLayout` then refines it: once every item has reported a layout, the scope sorts them by where they sit on the main axis. An insert, a remove or a reorder later on is picked up the same way, because the item that moved reports a new position.

A layout event that changes nothing causes no render. An item added after the first layout is placed last until its own `onLayout` arrives, so it can sit in the wrong place for one frame.

In RTL a horizontal row runs right to left, and `x` is measured from the left, so the scope sorts descending to keep `first` at the start side. This has not been run on a device.

---

## Used by

[`ButtonGroup`](../components/button-group.md) is the first consumer. Each `ButtonGroupItem` reads its `position` to build the `Edges` for its corners, and the group passes its size, shape and selection as `shared`. The standard group reads `index` and `count` in its neighbour geometry, in a worklet that finds the pressed item's neighbours without capturing a number that reordering could leave stale.

<!-- docs-sync: 629ada6125ef -->
