# Scope

> Siblings that register themselves, so a container can tell each one where it sits without scanning its `children`.

Source: [`src/components/custom/create-scope.tsx`](../../src/components/custom/create-scope.tsx), its types in [`src/utilities/scope.ts`](../../src/utilities/scope.ts) · The button scope: [`src/components/custom/seam-scope.tsx`](../../src/components/custom/seam-scope.tsx) and its types in [`src/utilities/seam.ts`](../../src/utilities/seam.ts)

---

## Purpose

A button group needs each button to know whether it is first, last or in the middle, so the corners that touch a neighbour can change. Reading that from `Children.toArray` and `cloneElement` ties the container to the exact children it is given. A scope inverts it: each item registers with the scope above it, and reads its own place as data.

A scope pairs with [ambients](./ambients.md). The scope says where an item is, a field of the host frame such as `edges` says what to aim at, and `Surface` and `Pressable` do the animating.

Use `createComponentContext` for state a component shares with its own parts. Use a scope when siblings that the container does not render itself need to know about each other.

---

## createScope

```tsx
import { createScope } from '@/components/custom/create-scope';

const [GroupScope, useGroupItem, useInGroup] = createScope<{ size: ButtonSize }>('ButtonGroup');
```

`createScope<S>(name)` returns a provider, an item hook, `useInScope` and `ScopeReset`. `S` is the group state the scope passes along to its items. The provider keeps its items' order in a store with a stable identity and puts `{ store, shared }` in a context. `useScopeValue` and `useScopeItemIn` are the two halves of that, exported for a scope whose value travels somewhere other than its own context, as the seam scope's does.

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
      <HostFrame extend value={{ edges }}>
        {children}
      </HostFrame>
    </View>
  );
}
```

`useScopeItem` returns:

- `position`: `'only'`, `'first'`, `'middle'` or `'last'`, in logical order. A plain string, because corner shapes are computed in render and must be memoized. It is `'only'` until the item has registered.
- `registered`: `false` on the item's first render and `true` from the re-render its layout effect causes, which runs before the first paint. An item that builds shapes from `position` renders its content only once this is `true`, so a shape never starts from the wrong position and springs to the right one.
- `index` and `count`: shared values, for worklets. They follow reordering, so a worklet never captures a number that goes stale. The store writes them, without React, whenever the order changes. `index` is the item's own, and `count` is one shared value for the whole scope. `split-button.tsx` hit this and works around it with a shared value of its own.
- `onLayout`: wire it to the `onLayout` of the view that holds the item.
- `shared`: what the provider was given.

The hook throws outside the provider, like `createComponentContext`.

`useInScope()` returns whether a provider is above, without registering anything. A component that is an item only inside a group reads it, then renders a child that calls the item hook, so a standalone component allocates nothing.

`ScopeReset` is the fourth return value: a component that clears the scope for its children. A component that is an item and also holds content of its own (a FAB menu item) wraps that content in it, so a nested item never registers with the scope the outer one is in.

An item re-renders when its own `position` changes or when `shared` does, and for no other sibling's registration, removal or reorder. The store tells each item its position through a listener, only when that item's position changed, and the item keeps it in state. A list of fifty items that gains one at the end re-renders the item that was last and the new one, not the other forty-eight.

---

## Ordering

An item registers by id in a layout effect, so the first order is tree order and is right before the first paint. `onLayout` then refines it: once every item has reported a layout, the scope sorts them by where they sit on the main axis. An insert, a remove or a reorder later on is picked up the same way, because the item that moved reports a new position.

A layout event that changes nothing causes no render, and one that reorders re-renders only the items whose position changed. An item added after the first layout is placed last until its own `onLayout` arrives, so it can sit in the wrong place for one frame.

In RTL a horizontal row runs right to left, and `x` is measured from the left, so the scope sorts descending to keep `first` at the start side. This has not been run on a device.

---

## Used by

`seam-scope.tsx` makes the one scope that buttons register in, `SeamScope`. It is built from `useScopeValue` and puts its value in the [host frame](./ambients.md) as `seam`, keeping the rest of the frame, so a button finds it with `useInSeamScope()` and a host's own frame, which replaces the one above it, clears it. A container that is not a host and must cut a group off publishes `EMPTY_FRAME`. Its `shared` is a `SeamShared`, declared in `src/utilities/seam.ts` so the host frame can name it without importing a component, `{ layout, edges, slot, selection }`: the layout (`connected`, `standard` with its `grow` list and slack, or `plain`), the `Edges` per position, an optional `slot` map (the `containerStyle` and `hitSlop` of the button in that position only, which the split button uses for the paddings of each half), and the group's selection. `Button` and `IconButton` read `useInSeamScope()` and, inside a scope, wrap their body in a `SeamSlot`, which registers, publishes one host frame with `edges`, `selection` and `slot` for the button, and in a standard group adds `holdWidth` and animates the item's width. The containers never read their children, and the buttons never import a container.

[`ButtonGroup`](../components/button-group.md) and [`SplitButton`](../components/split-button.md) provide it. The group passes the corners per position. The split button gives its first position the leading half's corners and paddings and its last position the trailing half's, and its trailing corner follows `open`. The standard group's slot reads `index` and `count` in its neighbour geometry, in a worklet that finds the pressed item's neighbours without capturing a number that reordering could leave stale.

[`FABMenuItems`](../components/fab-menu.md) creates a vertical scope of its own, with the stagger delay as `shared`. Each `FABMenuItem` registers in it and reads `index` and `count` in a worklet to decide how long to wait before it enters.

[`MenuView`](../components/menus.md) creates two vertical scopes, one for items and one for groups, and each `MenuGroup` creates an item scope of its own. Neither shares anything: a `MenuItem` and a `MenuGroup` read only their `position`, and turn it into the `Edges` for their corners.

[`List`](../components/lists.md) creates a vertical scope of its own with nothing shared. Each `ListItem` registers in it, reads its `position`, and in a segmented list turns it into the `Edges` for its corners. A `ListItem` outside a `List` finds no scope through `useInScope()` and stands alone.

<!-- docs-sync: 84f5552e18a2 -->
