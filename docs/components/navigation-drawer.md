# Navigation drawer

> An M3 navigation drawer lists an app's destinations in a sheet at the start edge of the window.

M3 Expressive no longer recommends the navigation drawer. It recommends the expanded [navigation rail](https://m3.material.io/components/navigation-rail/overview).

Source: [`src/components/ui/navigation-drawer.tsx`](../../src/components/ui/navigation-drawer.tsx) · Example screen: [`example/app/(main)/components/navigation-drawer.tsx`](../../example/app/(main)/components/navigation-drawer.tsx)

M3 Spec: [Overview](https://m3.material.io/components/navigation-drawer/overview) · [Specs](https://m3.material.io/components/navigation-drawer/specs) · [Guidelines](https://m3.material.io/components/navigation-drawer/guidelines) · [Accessibility](https://m3.material.io/components/navigation-drawer/accessibility)

---

## Composition

`NavigationDrawer` holds the open state and the active destination, and draws nothing. A `NavigationDrawerTrigger` and a `NavigationDrawerView` go under it: the trigger stays in the page, and the view is the drawer that opens. Sections, items and dividers go inside the view, in the order they should appear.

```tsx
import { Divider } from 'react-native-material-design-3/ui/divider';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';
import {
  NavigationDrawer,
  NavigationDrawerBadge,
  NavigationDrawerItem,
  NavigationDrawerSection,
  NavigationDrawerTrigger,
  NavigationDrawerView,
} from 'react-native-material-design-3/ui/navigation-drawer';
import { Text } from 'react-native-material-design-3/ui/text';

<NavigationDrawer value={folder} onValueChange={setFolder}>
  <NavigationDrawerTrigger asChild>
    <IconButton accessibilityLabel="Menu">
      <Icon name="menu" />
    </IconButton>
  </NavigationDrawerTrigger>
  <NavigationDrawerView accessibilityLabel="Mail">
    <NavigationDrawerSection>
      <Text accessibilityRole="header">Mail</Text>
      <NavigationDrawerItem value="inbox">
        <Icon name="inbox" />
        <Text>Inbox</Text>
        <NavigationDrawerBadge>24</NavigationDrawerBadge>
      </NavigationDrawerItem>
    </NavigationDrawerSection>
    <Divider />
    <NavigationDrawerSection>
      <Text accessibilityRole="header">Folders</Text>
      <NavigationDrawerItem value="trash">
        <Icon name="delete" />
        <Text>Trash</Text>
      </NavigationDrawerItem>
    </NavigationDrawerSection>
  </NavigationDrawerView>
</NavigationDrawer>;
```

### Sub-components

- `NavigationDrawer` is the root. It shares its state through `useNavigationDrawer()`, which returns `{ open, setOpen, selection }` and throws outside the drawer.
- `NavigationDrawerTrigger` opens and closes the drawer and sets `aria-expanded` on what it wraps.
- `NavigationDrawerView` is the drawer. It renders nothing while closed.
- `NavigationDrawerItem` is one destination: an `Icon` (optional), a `Text` and a `NavigationDrawerBadge` (optional), in the order written. It must be inside a `NavigationDrawerView`.
- `NavigationDrawerBadge` is a count or short status at the end of an item.
- `NavigationDrawerSection` groups destinations: an optional `Text` as its title, then its items. A drawer's headline is the title of its first section.

An item publishes one [`HostFrame`](../building-blocks/ambients.md), so its icon is 24dp, its text is `label-large` on one line, and both take the item's color. A prop on the `Icon` or `Text` wins. The frame replaces its parent's, so nothing a parent set reaches the item's children, and it carries the item's own selected state, so `<Icon selectedName="…">` swaps the glyph while the item is active, and a component of your own can read the state through `useSelection()`.

A section publishes a `HostFrame` with `Content`, so a bare `Text` placed in it is its title: `title-small` in `onSurfaceVariant`, on one line. Any other bare `Text` placed directly in a section takes the same style. The items keep their own.

The view publishes an empty `HostFrame` for the drawer, which replaces the frame above it, so a drawer written inside a button or a button group stands alone. `Defaults` is not reset.

---

## Props

### NavigationDrawerProps

| Prop            | Type                      | Default | Description                                                              |
| --------------- | ------------------------- | ------- | ------------------------------------------------------------------------ |
| `open`          | `boolean`                 | —       | Whether the drawer is open (controlled)                                  |
| `defaultOpen`   | `boolean`                 | `false` | Whether it is open at first (uncontrolled)                               |
| `onOpenChange`  | `(open: boolean) => void` | —       | Called with the next open state                                          |
| `value`         | `string`                  | —       | Active destination (controlled). A value that matches no item shows none |
| `defaultValue`  | `string`                  | —       | Destination that is active at first (uncontrolled)                       |
| `onValueChange` | `(value: string) => void` | —       | Called when another destination becomes active                           |

### NavigationDrawerTriggerProps

[`Pressable`](../building-blocks/pressable.md) props, plus `asChild` (default `false`). With `asChild` the one child is the button, and the press is merged into it through [`Slot`](../building-blocks/slot.md). The child must spread its unknown props onto its root, as `Button` and `IconButton` do. Without it, a plain `Pressable` with `accessibilityRole="button"` wraps the children. An `onPress` on the child or on the trigger runs before the drawer toggles.

### NavigationDrawerViewProps

`View` props, which go to the container, and:

| Prop                 | Type                    | Default                     | Description                                             |
| -------------------- | ----------------------- | --------------------------- | ------------------------------------------------------- |
| `variant`            | `'modal' \| 'standard'` | `'modal'`                   | Floats on a scrim, or sits beside the page              |
| `dismissOnSelect`    | `boolean`               | `true`                      | Whether pressing an item closes a modal drawer          |
| `accessibilityLabel` | `string`                | `'Navigation drawer'`       | Names the drawer for a screen reader                    |
| `style`              | `StyleProp<ViewStyle>`  | —                           | Style for the container: size, background and padding   |
| `scrimStyle`         | `StyleProp<ViewStyle>`  | —                           | Style for the scrim, after its own. Modal only          |
| `scrimLabel`         | `string`                | `'Close navigation drawer'` | Label of the scrim, which is a button. Modal only       |

In `__DEV__` mode, `scrimStyle` or `scrimLabel` on a standard drawer logs a warning.

### NavigationDrawerItemProps

The item takes the [`Pressable`](../building-blocks/pressable.md) props, such as `onPress`, `onLongPress`, `testID` and `ref`, apart from `disabled`, and:

| Prop             | Type                   | Default  | Description                                      |
| ---------------- | ---------------------- | -------- | ------------------------------------------------ |
| `value`          | `string`               | required | Identifies the destination. Unique in the drawer |
| `style`          | `StyleProp<ViewStyle>` | —        | Style for the item's pressable                   |
| `indicatorStyle` | `StyleProp<ViewStyle>` | —        | Style for the active indicator                   |

### Badge and section

- `NavigationDrawerBadge` takes the `Text` props apart from `variant` and `size`.
- `NavigationDrawerSection` takes the `View` props.

---

## Variants and behavior

| Variant    | Where it sits                       | Container             | Elevation |
| ---------- | ----------------------------------- | --------------------- | --------- |
| `modal`    | On a scrim, above the app           | `surfaceContainerLow` | 1         |
| `standard` | In a row, beside the page's content | `surface`             | 0         |

The start edge of the window is the right edge in right-to-left layouts. The drawer's end corners are rounded at 16dp.

A modal drawer floats above the app, so where its view is written does not matter. A standard drawer renders where its view is written and takes width from the row it sits in. Make the view the first child of that row. A drawer starts closed, so give a permanent standard drawer `open` or `defaultOpen`:

```tsx
<NavigationDrawer open defaultValue="inbox">
  <View style={{ flex: 1, flexDirection: 'row' }}>
    <NavigationDrawerView variant="standard">{/* items */}</NavigationDrawerView>
    <Page />
  </View>
</NavigationDrawer>
```

`Page` stands for your own component.

### Opening and closing

- A `NavigationDrawerTrigger` toggles either variant.
- A modal drawer also closes through the scrim, the hardware back button and a press on any item, the active one included. `dismissOnSelect={false}` keeps it open on an item press.
- A standard drawer stays open when an item is pressed.
- Each of these reports through `onOpenChange`.

### Destinations

Pressing an item makes it active. Pressing the active item keeps it active. `onPress` runs on every press, and `onValueChange` only when the active destination changes. With neither `value` nor `defaultValue`, none is active until one is pressed.

The active item has a full-round `secondaryContainer` indicator, `onSecondaryContainer` content and the prominent label weight. Inactive content is `onSurfaceVariant`, and fades to `onSurface` while the item is hovered, focused or pressed. The state layer is `onSurface` on an inactive item when hovered or focused, and `onSecondaryContainer` when pressed and on the active item.

### Size

The drawer is 360dp wide and fills the height. A modal drawer is at most the window's width less 56dp, so part of the scrim can always be pressed. The container keeps clear of the top, bottom and start safe area insets.

An item is 56dp tall, with its indicator 12dp from each side and its content 28dp from each side. The icon is 12dp before the text. A section title is 28dp from each side, with 16dp above it and 8dp below. Everything in the view scrolls together.

### Motion

A modal drawer slides in from the start edge. A standard drawer grows from nothing to its width, and the content beside it reflows. A standard drawer moves more slowly than a modal one. Closing is faster than opening and does not overshoot. The active indicator springs open from its center. Under reduced motion the drawer takes its place at once and fades.

### Drawer navigator

`react-native-material-design-3/navigation/drawer` (React Navigation) and `react-native-material-design-3/navigation/expo/drawer` (Expo Router) draw this drawer from the navigator's routes, with a `variant` of `'modal'` (default) or `'standard'`. Each screen takes `drawerLabel`, `drawerIcon` and `drawerSection` options, and consecutive screens with the same `drawerSection` share one section and its title.

- Every press on an item emits `drawerItemPress`, a press on the focused one included. Calling `preventDefault()` on the event stops the navigation and leaves the drawer open. Otherwise a press on another screen's item goes to that screen and closes the drawer, in both variants. A press on the focused screen's item does not navigate, so the screen keeps its params: it closes a modal drawer and leaves a standard one open.
- `drawerOpen` and `drawerClose` fire when the drawer opens and closes.
- A screen mounts the first time its item is chosen and stays mounted, so its state and scroll position survive a switch. Switching fades the old screen out and then the new one in, as the M3 top-level transition does. A screen that is not focused is hidden from touch and from screen readers, but it stays laid out and its effects keep running. Work that should happen whenever the screen is shown belongs in `useFocusEffect` or behind `useIsFocused`, not in a mount effect.
- `useDrawer()` returns `{ open, close, toggle, isOpen, focusedLabel }` to a component under the navigator, a screen included, and throws outside it. `focusedLabel` is the focused screen's label.
- `DrawerTrigger`, `DrawerAppbar` and `DrawerAppbarTitle` are described in [App bar](./app-bar.md).

---

## Customization

- `style` on the view styles the container. A `width` in dp changes the drawer's width. The corners cannot be changed.
- `scrimStyle` changes the scrim's color or opacity.
- `style` on an item styles its pressable, and `indicatorStyle` the active indicator.
- Props on an `Icon` or `Text` override the size, color or typography the item gives it.
- `style` on a section styles the view around it, and `style` on its title `Text` the title.
- `style` on a badge styles its text.

---

## Accessibility

- The drawer is a `navigation` landmark named by `accessibilityLabel`. A modal drawer also sets `accessibilityViewIsModal`.
- The items sit in a vertical `tablist`, each with the `tab` role and its selected state.
- Give a section's title `accessibilityRole="header"`. The section does not set it.
- Icons are hidden from screen readers, so the text names the item. Give an item without a `Text` an `accessibilityLabel`; a `__DEV__` warning says so. Give an item whose text is unclear a longer `accessibilityLabel`.
- The scrim of a modal drawer is a button labelled `scrimLabel`.
- On web, a modal drawer moves the focus to its first destination when it opens. Tab moves through the items, Up and Down move to the neighbouring item without wrapping around, and Enter or Space selects. A focused item shows an inward focus ring.
- An item is 56dp tall.

---

## Known limits

- No swipe to open or close the drawer.
- Icons have no filled form. `selectedName` swaps the active item to a different glyph.
- A `Divider` in the drawer is `outlineVariant`, where the drawer's M3 token is `outline`. A `style` on the divider changes it.
- A drawer that is open on its first render animates in.
- The scroll position resets each time the drawer opens.
- An item cannot be disabled.
- A standard drawer takes its width only from a numeric `width` in `style`, read when it renders: a percentage, `minWidth` or `maxWidth` does not resize it.
- On web, the dialog around a modal drawer has no accessible name. The name is on the landmark inside it.
- In the drawer navigator, two `useDrawer().open()` or `close()` calls before a re-render emit `drawerOpen` or `drawerClose` twice.

---

## Examples

### Icons that change when active

```tsx
<NavigationDrawerItem value="saved">
  <Icon name="bookmark" selectedName="bookmark_added" />
  <Text>Saved</Text>
</NavigationDrawerItem>
```

### Controlled without a trigger

```tsx
<NavigationDrawer open={open} onOpenChange={setOpen} defaultValue="home">
  <NavigationDrawerView>
    <NavigationDrawerItem value="home">
      <Text>Home</Text>
    </NavigationDrawerItem>
  </NavigationDrawerView>
</NavigationDrawer>
```

---

## Exports

```tsx
export type {
  NavigationDrawerBadgeProps,
  NavigationDrawerItemProps,
  NavigationDrawerProps,
  NavigationDrawerSectionProps,
  NavigationDrawerTriggerProps,
  NavigationDrawerVariant,
  NavigationDrawerViewProps,
};
export {
  NavigationDrawer,
  NavigationDrawerBadge,
  NavigationDrawerItem,
  NavigationDrawerSection,
  NavigationDrawerTrigger,
  NavigationDrawerView,
  useNavigationDrawer,
};
```

<!-- docs-sync: 403e68f5cae7 -->
