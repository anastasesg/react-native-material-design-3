# FAB Menu — Implementation Reference

> A FAB menu opens two to six related actions from a floating action button. This document describes the library's `FABMenu`, its API, its motion, and how it maps to the M3 Expressive spec.

Source: [`src/components/ui/fab-menu.tsx`](../../src/components/ui/fab-menu.tsx) · Example screen: [`example/app/(main)/components/fab-menu.tsx`](../../example/app/(main)/components/fab-menu.tsx) · Local spec: [`docs/spec/components/fab-menu.md`](../spec/components/fab-menu.md)

Building blocks: [`Overlay`](../building-blocks/overlay.md), [`Pressable`](../building-blocks/pressable.md), [`Surface`](../building-blocks/surface.md), [`StateLayer`](../building-blocks/state-layer.md), [`slot`](../building-blocks/slot.md), [`ambients`](../building-blocks/ambients.md), [`scope`](../building-blocks/scope.md). The trigger and the close button are the library's [`FAB`](./fab.md).

M3 Spec: [Overview](https://m3.material.io/components/fab-menu/overview) · [Specs](https://m3.material.io/components/fab-menu/specs) · [Guidelines](https://m3.material.io/components/fab-menu/guidelines) · [Accessibility](https://m3.material.io/components/fab-menu/accessibility)

---

## Composition Pattern

`FABMenu` holds the state and the trigger's place in the page. A `FABMenuTrigger` and a `FABMenuView` sit side by side inside it: the trigger stays in the page, and the view is the overlay that opens, with the items and the close button.

```tsx
import { FAB } from 'react-native-material-design-3/ui/fab';
import { FABMenu, FABMenuClose, FABMenuItem, FABMenuItems, FABMenuTrigger, FABMenuView } from 'react-native-material-design-3/ui/fab-menu';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { Text } from 'react-native-material-design-3/ui/text';

<FABMenu style={styles.corner}>
  <FABMenuTrigger asChild>
    <FAB accessibilityLabel="Open share menu">
      <Icon name="add" />
    </FAB>
  </FABMenuTrigger>
  <FABMenuView>
    <FABMenuItems>
      <FABMenuItem onPress={reply}>
        <Icon name="reply" />
        <Text>Reply</Text>
      </FABMenuItem>
      <FABMenuItem onPress={forward}>
        <Icon name="forward" />
        <Text>Forward</Text>
      </FABMenuItem>
    </FABMenuItems>
    <FABMenuClose />
  </FABMenuView>
</FABMenu>;
```

Nothing scans `children`. Each part renders where it is written. M3 asks for two to six items; the library does not enforce it.

### Sub-components

| Component          | Purpose                                                                      |
| ------------------ | ---------------------------------------------------------------------------- |
| `FABMenu`          | State, color set, and the view that holds the trigger                        |
| `FABMenuTrigger`   | Opens the menu. With `asChild`, the child is the trigger                     |
| `FABMenuView`      | The open menu: overlay, scrim, placement and fade                            |
| `FABMenuItems`     | The scrolling list of items, which staggers their entry                      |
| `FABMenuItem`      | One action: `Pressable`, `Surface`, `StateLayer`                             |
| `FABMenuClose`     | The 56dp round close button, a `FAB`                                         |

Every part but `FABMenuItems` must be inside a `FABMenu` and throws otherwise. `FABMenuClose` must also be inside a `FABMenuView`, and `FABMenuItem` inside `FABMenuItems`.

---

## Props

### FABMenuProps

| Prop           | Type                                       | Default     | Description                                                       |
| -------------- | ------------------------------------------ | ----------- | ----------------------------------------------------------------- |
| `color`        | `'primary' \| 'secondary' \| 'tertiary'`   | `'primary'` | Color set of the items, the trigger and the close button          |
| `open`         | `boolean`                                  | —           | Controlled open state                                             |
| `defaultOpen`  | `boolean`                                  | `false`     | Initial open state when uncontrolled                              |
| `onOpenChange` | `(open: boolean) => void`                  | —           | Called when the menu opens or closes                              |
| `style`        | `StyleProp<ViewStyle>`                     | —           | Style of the view that holds the trigger. Position the menu here  |

### FABMenuTriggerProps

`PressableProps` plus `asChild` (default `false`). With `asChild` the one child receives the press and `aria-expanded` through [`Slot`](../building-blocks/slot.md). Without it the trigger is a plain `Pressable` around its children. The trigger is invisible while the menu is open.

### FABMenuViewProps and FABMenuItemsProps

Each takes `style` and `children`. On the view, `style` applies to the column that holds the items and the close button. On the items, it applies to the scroll area.

### FABMenuItemProps

`PressableProps` without `disabled`, plus `containerStyle` for the item's `Surface`. `onPress` runs, then the menu closes. `style` applies to the root `Pressable`.

### Item content

An item holds a bare `Icon` and `Text`. `FABMenuItem` publishes one [`HostFrame`](../building-blocks/ambients.md) with its `Content`: the `Icon` is 24dp, the `Text` is `title-medium` and wraps, and both take the set's content color. The `Icon` is hidden from screen readers. A prop on either one wins, including `variant` and `size` on the `Text`, and a `style` applies last.

### FABMenuCloseProps

`FABProps` without `size` and the toggle props. `colorStyle` defaults to the menu's solid color. `accessibilityLabel` defaults to `'Toggle menu'`, and the children to a `close` icon; pass `<Icon name="…" />` to change it. The button draws its `Icon` at 20dp, and a `size` on the `Icon` wins. `onPress` runs, then the menu closes.

---

## Placement

When the menu opens, the view that holds the trigger is measured in the window. The close button's top trailing corner is put on that view's top trailing corner, and the items stack above it, up to 16dp below the top safe-area inset. A larger FAB therefore places the close button higher, as M3 draws it.

Position the menu with `FABMenu`'s `style`, and keep that view the size of the FAB:

```tsx
const styles = StyleSheet.create((theme, rt) => ({
  corner: { position: 'absolute', bottom: rt.insets.bottom + 16, end: rt.insets.right + 16 },
}));
```

A position set on the `FAB` itself leaves the view empty, and the menu then opens in the window's bottom trailing corner, with a warning in `__DEV__`. A view stretched wider than the FAB (a column with the default `alignItems: 'stretch'`) puts the menu on the stretched view's edge.

---

## Color Sets

| Set         | Trigger `FAB` default | Close button | Items and their content                     |
| ----------- | --------------------- | ------------ | ------------------------------------------- |
| `primary`   | `primaryContainer`    | `primary`    | `primaryContainer` / `onPrimaryContainer`   |
| `secondary` | `secondaryContainer`  | `secondary`  | `secondaryContainer` / `onSecondaryContainer` |
| `tertiary`  | `tertiaryContainer`   | `tertiary`   | `tertiaryContainer` / `onTertiaryContainer` |

The trigger and the close button get theirs through [`Defaults`](../building-blocks/ambients.md): `FABMenuTrigger` sets `fab.colorStyle`, and `FABMenuClose` sets `fab.colorStyle`, `fab.iconSize` (20) and `fab.disabled` (`false`, so a subtree default cannot disable the way out) for its own `FAB`, which is always `'regular'`. A prop wins:

```tsx
<FABMenuTrigger asChild>
  <FAB colorStyle="primary" size="large" accessibilityLabel="Open menu">
    <Icon name="add" />
  </FAB>
</FABMenuTrigger>
```

The trigger's size is the `FAB`'s own default (`'medium'`) unless you set it. The menu is one size whatever the FAB's size.

---

## Measurements and States

| Part         | Value                                                                                              |
| ------------ | -------------------------------------------------------------------------------------------------- |
| Close button | 56×56dp, full shape with no press morph, 20dp icon, elevation 3 (hover 4), 8dp from the last item  |
| Item         | 56dp minimum height, full shape, 24dp side padding, 8dp icon to label, 4dp between items           |
| Item states  | Elevation 0 at rest, hover 4, focus and press 3, state layer in the content color                  |

A long label wraps and the item grows. When the items do not fit, they scroll and the close button stays below them.

---

## Motion

- The overlay fades the column in and out on the fast effects spring (see [`Overlay`](../building-blocks/overlay.md)).
- The close button scales in on the overlay's spatial `progress`.
- Each item scales in on the fast spatial spring and fades in on the fast effects spring, 30ms after the one below it, starting with the item nearest the close button. The spec says to start at the FAB's top trailing corner; the order is this library's reading of that line. With reduced motion there is no delay.
- `FABMenuItems` is a vertical [scope](../building-blocks/scope.md): each item reads its `index` and the `count` in a worklet, so no container counts `children`.

---

## Closing

The menu closes on an item press, on the close button, on a scrim press and on the hardware back button. Each calls `onOpenChange(false)`.

---

## Accessibility

- The trigger announces `aria-expanded`. Name an icon-only `FAB` with `accessibilityLabel`.
- The close button is a button named `'Toggle menu'` with `aria-expanded`.
- Items are buttons named by their label. An `Icon` in an item is hidden from the accessibility tree. This has not been checked with a screen reader.
- The scrim is a button named `'Close menu'`.

---

## Ambients

`FABMenuView` publishes an empty `HostFrame` for its content, which replaces the frame above it, so a menu opened from inside a button group or a button stands alone. `FABMenuItem` resets the menu's own scope for its content and publishes one `HostFrame` with its own `Content`, which replaces the frame above it. `Defaults` is not reset.

---

## Known Limits

- The container transforms (the FAB into the close button, an item into a surface) are not implemented.
- The web variant, which M3 draws as a menu, is not implemented.
- Focus order follows the tree: items first, then the close button. M3 starts on the close button.
- The overlay is an RN `Modal`. A handler that opens another `Modal` from an item does so while the menu is still fading out.
- The trigger reappears as the close button starts to fade out.
- The trigger is measured when the menu opens and when its view's layout changes. If only an ancestor moves while the menu is open, the menu stays where it was.
- The scroll area clips, so the soft edge of a raised item's shadow can be cut.
- A menu opened while its trigger is not measured yet can appear in the bottom trailing corner for one frame on web.
- Placement on Android with a translucent status bar, and in RTL, has not been run on a device.

---

## Exports

```tsx
export {
  FABMenu,
  FABMenuClose,
  FABMenuItem,
  FABMenuItems,
  FABMenuTrigger,
  FABMenuView,
  useFABMenu, // { color, open, setOpen, anchor }
};
```

<!-- docs-sync: b69b2c2dec27 -->
