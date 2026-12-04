# Menu — Implementation Reference

> A menu shows a list of choices on a temporary surface. This document describes the library's `Menu`, its API, its motion, and how it maps to the M3 Expressive spec.

Source: [`src/components/ui/menus.tsx`](../../src/components/ui/menus.tsx) · Example screen: [`example/app/(main)/components/menus.tsx`](../../example/app/(main)/components/menus.tsx) · Local spec: [`docs/spec/components/menus.md`](../spec/components/menus.md)

Building blocks: [`Overlay`](../building-blocks/overlay.md), [`Pressable`](../building-blocks/pressable.md), [`Surface`](../building-blocks/surface.md), [`StateLayer`](../building-blocks/state-layer.md), [`slot`](../building-blocks/slot.md), [`ambients`](../building-blocks/ambients.md), [`scope`](../building-blocks/scope.md).

M3 Spec: [Overview](https://m3.material.io/components/menus/overview) · [Specs](https://m3.material.io/components/menus/specs) · [Guidelines](https://m3.material.io/components/menus/guidelines) · [Accessibility](https://m3.material.io/components/menus/accessibility)

---

## Composition Pattern

`Menu` holds the open state and the selection, and draws nothing. A `MenuTrigger` wraps what opens the menu, and a `MenuView` holds the content.

```tsx
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';
import {
  Menu,
  MenuItem,
  MenuItemLabel,
  MenuItemTrailingText,
  MenuTrigger,
  MenuView,
} from 'react-native-material-design-3/ui/menus';

<Menu>
  <MenuTrigger asChild>
    <IconButton accessibilityLabel="More options">
      <Icon name="more_vert" />
    </IconButton>
  </MenuTrigger>
  <MenuView>
    <MenuItem onPress={cut}>
      <Icon name="content_cut" />
      <MenuItemLabel>Cut</MenuItemLabel>
      <MenuItemTrailingText>Ctrl+X</MenuItemTrailingText>
    </MenuItem>
  </MenuView>
</Menu>;
```

An item's icons are bare `Icon`s, which take the item's icon color and size from the item's [`HostFrame`](../building-blocks/ambients.md). Its text comes in the item's text parts, because an item has several text styles.

Nothing scans `children`. A part renders where it is written, so an item's parts appear in the order you write them, and an item or a menu can also hold views of your own (an image, a progress indicator, a color swatch). M3 asks that a menu item keep a single action, so do not put a switch or a button inside one.

### Sub-components

| Component                | Purpose                                                                 |
| ------------------------ | ----------------------------------------------------------------------- |
| `Menu`                   | Open state, selection, variant and color style                          |
| `MenuTrigger`            | Toggles the menu and is what it is placed against                       |
| `MenuView`               | The open menu: overlay, placement, container and scroll area            |
| `MenuGroup`              | A cluster of items, and its own container in a grouped menu             |
| `MenuItem`               | One choice: `Pressable`, `Surface`, `StateLayer`                        |
| `MenuItemContent`        | The column for a label and its supporting text                          |
| `MenuItemLabel`          | The item's `label-large` text                                           |
| `MenuItemSupportingText` | A `body-small` line under the label                                     |
| `MenuItemTrailingText`   | Text at the item's end, such as a shortcut                              |
| `MenuItemCheck`          | A checkmark shown while the item is selected                            |
| `MenuSectionLabel`       | A heading over a cluster of items                                       |
| `MenuDivider`            | A line between items                                                    |

Every part except `MenuItemContent`, a plain `View`, must be inside a `Menu` and throws otherwise. `MenuItem` and `MenuGroup` must also be inside a `MenuView`, and the other item parts inside a `MenuItem`.

---

## Props

### MenuProps

| Prop            | Type                         | Default      | Description                                                  |
| --------------- | ---------------------------- | ------------ | ------------------------------------------------------------ |
| `variant`       | `'vertical' \| 'baseline'`   | `'vertical'` | The M3 Expressive menu, or the square-cornered M3 menu       |
| `colorStyle`    | `'standard' \| 'vibrant'`    | `'standard'` | Surface or tertiary colors. Ignored by a baseline menu       |
| `open`          | `boolean`                    | —            | Controlled open state                                        |
| `defaultOpen`   | `boolean`                    | `false`      | Initial open state when uncontrolled                         |
| `onOpenChange`  | `(open: boolean) => void`    | —            | Called when the menu opens or closes                         |
| `selectionMode` | `'single' \| 'multi'`        | —            | Turns on the menu's selection                                |
| `required`      | `boolean`                    | `false`      | Keeps at least one item selected                             |
| `value`         | `string \| null`, `string[]` | —            | Controlled selection: a string in single mode, else an array |
| `defaultValue`  | `string \| null`, `string[]` | —            | Initial selection when uncontrolled                          |
| `onValueChange` | `(value) => void`            | —            | Called with the new selection                                |

The selection props are the ones of a [selection group](../building-blocks/ambients.md#selection-groups). In controlled multi mode, pass a stable `value` array.

### MenuTriggerProps

`PressableProps` plus `asChild` (default `false`). With `asChild` the one child receives the press, `aria-expanded` and a `ref` through [`Slot`](../building-blocks/slot.md). It must take `ref` as a prop and spread its unknown props onto its root, as `Button`, `IconButton` and React Native's `Pressable` do. Without `asChild` the trigger is a `Pressable` around its children. A press toggles the menu.

### MenuViewProps

| Prop         | Type                      | Default        | Description                                                        |
| ------------ | ------------------------- | -------------- | ------------------------------------------------------------------ |
| `layout`     | `'standard' \| 'grouped'` | `'standard'`   | One container, or one per `MenuGroup`. Vertical menus only         |
| `scrollable` | `boolean`                 | `true`         | Scrolls content that does not fit. A grouped menu never scrolls    |
| `style`      | `StyleProp<ViewStyle>`    | —              | The container: width and height limits, padding, layout            |
| `scrimStyle` | `StyleProp<ViewStyle>`    | —              | The dismiss layer behind the menu, transparent by default          |
| `scrimLabel` | `string`                  | `'Close menu'` | Accessibility label of that layer                                  |

Pass `scrollable={false}` when the content brings its own scroll area, such as a search field above a list.

### MenuItemProps

| Prop             | Type                   | Default              | Description                                                |
| ---------------- | ---------------------- | -------------------- | ---------------------------------------------------------- |
| `value`          | `string`               | —                    | Identifies the item in the menu's selection                |
| `selected`       | `boolean`              | —                    | Selected state. Wins over the menu's selection             |
| `disabled`       | `boolean`              | `false`              | Disables the item                                          |
| `closeOnPress`   | `boolean`              | `true`, multi: `false` | Whether a press closes the menu                          |
| `onPress`        | `(e: TapEvent) => void` | —                   | Called after the selection has been asked to change        |
| `style`          | `StyleProp<ViewStyle>` | —                    | The root `Pressable`                                       |
| `containerStyle` | `StyleProp<ViewStyle>` | —                    | The item's `Surface`                                       |

The rest of `PressableProps` passes through.

### Other parts

- `MenuGroup` takes `ViewProps`. `style` applies to the group's container.
- `MenuItemContent` takes `ViewProps`.
- `MenuItemCheck` takes `IconProps` without `size` and `color`; change the color through `style`. Its `name` defaults to `'check'`.
- `MenuItemLabel`, `MenuItemSupportingText`, `MenuItemTrailingText` and `MenuSectionLabel` take `TextProps` without `variant` and `size`.
- `MenuDivider` takes `style`.

---

## Selection

```tsx
<Menu selectionMode="single" defaultValue="comfortable">
  <MenuTrigger asChild>
    <Button>
      <Text>Density</Text>
    </Button>
  </MenuTrigger>
  <MenuView>
    <MenuItem value="comfortable">
      <MenuItemLabel>Comfortable</MenuItemLabel>
      <MenuItemCheck />
    </MenuItem>
    <MenuItem value="compact">
      <MenuItemLabel>Compact</MenuItemLabel>
      <MenuItemCheck />
    </MenuItem>
  </MenuView>
</Menu>
```

An item with a `value` reads its state from the menu, and a press asks to flip it. A `selected` prop on such an item changes only what it shows, and warns in `__DEV__`. In single mode, pressing the selected item deselects it unless `required` is set. A single-select menu closes on a press and a multi-select menu stays open. For a selection you hold yourself, skip `selectionMode` and pass `selected` to each item.

A selected item changes color and shape. M3 advises a second signal as well, which is what `MenuItemCheck` is for. A bare `Icon` with a `selectedName` swaps its glyph while the item is selected.

---

## Groups and Dividers

A vertical menu splits its items with gaps or with dividers.

```tsx
<MenuView layout="grouped">
  <MenuGroup>
    <MenuSectionLabel>Edit</MenuSectionLabel>
    <MenuItem>…</MenuItem>
  </MenuGroup>
  <MenuGroup>
    <MenuItem>…</MenuItem>
  </MenuGroup>
</MenuView>
```

- In a grouped menu each `MenuGroup` is a container of its own, 2dp from the next, and there is no container around them. Put every item in a group; one outside has no container and warns in `__DEV__`. M3 asks for one or two gaps, and for none in a menu that scrolls, so a grouped menu does not scroll.
- In a standard menu a `MenuGroup` draws nothing. It only restarts the item corners, so the sections on either side of a `MenuDivider` each get rounded ends.
- The `layout` is a prop because `MenuView` does not look at its children to find groups.

---

## Placement

When the menu opens, the trigger is measured in the window. The menu goes below it, start edges aligned. It goes above when it does not fit below and there is more room above. The side is chosen once per measurement of the trigger, so content that changes while the menu is open, such as a filtered list, does not move it to the other side. When the aligned edge would take it out of the window it aligns the other edge, and it is then clamped 8dp inside the safe area. Its height is limited to the room on its side, and never less than 96dp, so a long menu scrolls beside the trigger. It stays hidden until it has a place.

A `maxHeight` in `MenuView`'s `style` replaces that limit, so keep it smaller than the room the menu has. A grouped menu has no height limit: it does not scroll, so keep it short.

Without a `MenuTrigger` there is nothing to place it against: it opens in the window's top start corner and warns in `__DEV__`.

---

## Colors

| Role                       | Baseline              | Vertical standard     | Vertical vibrant      |
| -------------------------- | --------------------- | --------------------- | --------------------- |
| Container                  | `surfaceContainer`    | `surfaceContainerLow` | `tertiaryContainer`   |
| Label                      | `onSurface`           | `onSurface`           | `onTertiaryContainer` |
| Icons, trailing and support | `onSurfaceVariant`   | `onSurfaceVariant`    | `onTertiaryContainer` |
| Selected container         | `secondaryContainer`  | `tertiaryContainer`   | `tertiary`            |
| Selected content           | `onSecondaryContainer` | `onTertiaryContainer` | `onTertiary`         |

The icons of an unselected vibrant item fade to `tertiary` while the item is hovered, focused or pressed. The other items keep their color in every state.

A disabled item's content is at 38% opacity. When it is also selected, its container color is drawn at 38% too, on a fill of its own so the content is not dimmed twice.

---

## Measurements

| Part                       | Vertical                                            | Baseline          |
| -------------------------- | --------------------------------------------------- | ----------------- |
| Container shape            | large                                               | extra-small       |
| Container padding          | 2dp                                                 | 8dp top and bottom |
| Item minimum height        | 44dp                                                | 48dp              |
| Item side padding          | 16dp                                                | 12dp              |
| Between item parts         | 12dp                                                | 12dp              |
| Icon size                  | 20dp                                                | 24dp              |
| Width                      | 112 to 280dp                                        | 112 to 280dp      |

Vertical item corners are extra-small. The first and last item of a group round their outer side to medium, and a selected item is medium all around. In a grouped menu the sides that face another group are small. The container's elevation is level 2. The vertical spec gives no width, so it uses the baseline limits.

To change a width, set both ends, since the container has a maximum: `style={{ width: 320, maxWidth: 320 }}`.

---

## Motion

- The [`Overlay`](../building-blocks/overlay.md) owns when the menu mounts. It fades on the fast effects spring and scales from 0.9 on the fast spatial spring, from the corner nearest the trigger. Reduced motion applies.
- Press, hover and focus come from the item's `Pressable`: `StateLayer` tints it and `Surface` draws its focus ring.
- A change of selection morphs the item's corners on `Surface`'s rest-shape spring. The color changes at once.
- No layout property is animated.

---

## Closing

The menu closes on an item press (not in multi mode, and not with `closeOnPress={false}`), on a press outside it and on the hardware back button. Each calls `onOpenChange(false)`.

---

## Accessibility

- The trigger announces `aria-expanded`. Name an icon-only trigger with `accessibilityLabel`.
- The container has the `menu` role and each item the `menuitem` role, named by its text. A selectable item reports `checked` on native and `aria-checked` on web.
- An `Icon` in an item is hidden from the accessibility tree.
- The dismiss layer is a button named `'Close menu'`.
- The focus ring is drawn inside the item, in `secondary`.

None of this has been checked with a screen reader.

---

## Ambients

`MenuView` publishes an empty `HostFrame` for its content, which replaces the frame above it, so a menu opened from inside a button group or a button stands alone. `Defaults` is not reset. Each `MenuItem` publishes one `HostFrame` with `content` for its icons and `selection` set to its own state (`{ selected }` on a selectable item, empty otherwise). An item does not read the `edges` field of the host frame: it builds its own `Edges`, on the vertical axis, from its position in the group's [scope](../building-blocks/scope.md).

---

## Known Limits

- A vertical item is 44dp tall, as the token sets it, which is under the 48dp touch target. It has no `hitSlop`, because the items touch.
- A tall grouped menu can reach past the window, since it does not scroll.
- Submenus, the keys that open them, their shape morph and the active state are not implemented.
- There is no arrow-key navigation, letter typeahead or initial focus on the first item.
- Horizontal menu tokens, web density and the bottom sheet M3 suggests for compact windows are not implemented.
- A context menu, anchored to something that is not a trigger, is not supported.
- The trigger does not hold a pressed state while the menu is open.
- Items do not glide to their new places when a list is filtered.
- In a standard menu, item corners follow position among items, so a `MenuDivider` does not round the items beside it. Wrap each side in a `MenuGroup` for that.
- The overlay is an RN `Modal`. A handler that opens another `Modal` from an item does so while the menu is still fading out.
- The menu does not move for the on-screen keyboard.
- The trigger is measured when the menu opens and when the window changes size. If only an ancestor moves while the menu is open, the menu stays where it was.
- Placement, shadows and the grouped layout have not been run on a device, in RTL or on web.

---

## Exports

```tsx
export {
  Menu,
  MenuDivider,
  MenuGroup,
  MenuItem,
  MenuItemCheck,
  MenuItemContent,
  MenuItemLabel,
  MenuItemSupportingText,
  MenuItemTrailingText,
  MenuSectionLabel,
  MenuTrigger,
  MenuView,
  useMenu, // { variant, colorSet, open, setOpen, setTrigger, anchor, selection, multiple }
  useMenuItem, // { selected, disabled }
};
```

<!-- docs-sync: 4e06bb1b5bdc -->
