# Navigation rail

> An M3 navigation rail stands at the start edge of the window and switches between destinations, collapsed to icons over their names or expanded to icons beside them.

Source: [`src/components/ui/navigation-rail.tsx`](../../src/components/ui/navigation-rail.tsx) · Example screen: [`example/app/(main)/components/navigation-rail.tsx`](../../example/app/(main)/components/navigation-rail.tsx)

M3 Spec: [Overview](https://m3.material.io/components/navigation-rail/overview) · [Specs](https://m3.material.io/components/navigation-rail/specs) · [Guidelines](https://m3.material.io/components/navigation-rail/guidelines) · [Accessibility](https://m3.material.io/components/navigation-rail/accessibility)

---

## Composition

`NavigationRail` holds the expanded state and the active destination. It takes an optional `NavigationRailHeader` and a `NavigationRailItems`. An item holds a bare `Icon`, then a `Text`, then an optional `NavigationRailBadge`. M3 asks for an icon on every item:

```tsx
import { FAB } from 'react-native-material-design-3/ui/fab';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';
import {
  NavigationRail,
  NavigationRailBadge,
  NavigationRailHeader,
  NavigationRailItem,
  NavigationRailItems,
  NavigationRailTrigger,
} from 'react-native-material-design-3/ui/navigation-rail';
import { Text } from 'react-native-material-design-3/ui/text';

<NavigationRail value={section} onValueChange={setSection}>
  <NavigationRailHeader>
    <NavigationRailTrigger asChild>
      <IconButton accessibilityLabel="Menu">
        <Icon name="menu" />
      </IconButton>
    </NavigationRailTrigger>
    <FAB elevation={0} accessibilityLabel="Compose">
      <Icon name="edit" />
    </FAB>
  </NavigationRailHeader>
  <NavigationRailItems>
    <NavigationRailItem value="home">
      <Icon name="home" />
      <Text>Home</Text>
    </NavigationRailItem>
    <NavigationRailItem value="saved">
      <Icon name="bookmark" selectedName="bookmark_added" />
      <Text>Saved</Text>
      <NavigationRailBadge>3</NavigationRailBadge>
    </NavigationRailItem>
    <NavigationRailItem value="profile">
      <Icon name="person" />
      <Text>Profile</Text>
    </NavigationRailItem>
  </NavigationRailItems>
</NavigationRail>;
```

An item publishes one [`HostFrame`](../building-blocks/ambients.md), so the icon is 24dp and both take the item's color. The text is `label-medium` under the icon and `label-large` beside it, on up to two lines. A prop on the `Icon` or `Text` wins. The frame replaces its parent's, so nothing a parent set reaches the item's children, and it carries the item's own selected state, so `<Icon selectedName="…">` swaps the glyph while the item is active, and a component of your own can read the state through `useSelection()`.

The rail draws itself only. Put it first in a row, beside the content, and render the active destination yourself, or use the [rail navigator](#rail-navigator).

`useNavigationRail()` returns `{ open, setOpen, expanded }` to a component placed inside the rail. It throws outside `NavigationRail`. `expanded` is the layout of the rail around the component. It differs from `open` in the collapsed rail that stays behind an open modal one.

The rail publishes one [`HostFrame`](../building-blocks/ambients.md) with `LayoutMotion` and nothing else, which replaces the frame above it, so a rail written inside a button or a button group stands alone. Its items, its section labels and a `Divider` placed between them move with the rail when it expands or collapses. A part of your own joins in with `useLayoutMotion().transition` as the `layout` of an `Animated.View`. Under reduced motion they move at once. A menu or dialog opened from inside the rail does not take the transition.

A modal rail draws its children twice while it is open, in the collapsed rail and in the expanded one above it. A child with state of its own has that state twice.

---

## Props

### NavigationRailProps

`NavigationRail` takes the `View` props, which go to the inline rail, or to the sheet of a modal rail that hides when collapsed, and:

| Prop                 | Type                      | Default                   | Description                                                      |
| -------------------- | ------------------------- | ------------------------- | ---------------------------------------------------------------- |
| `mode`               | `'standard' \| 'modal'`   | `'standard'`              | Expands beside the content, or above it on a scrim               |
| `open`               | `boolean`                 | —                         | Expanded state (controlled)                                      |
| `defaultOpen`        | `boolean`                 | `false`                   | Whether an uncontrolled rail starts expanded                     |
| `onOpenChange`       | `(open: boolean) => void` | —                         | Called with the next expanded state                              |
| `value`              | `string`                  | —                         | Active item (controlled). A value that matches no item shows none as active |
| `defaultValue`       | `string`                  | —                         | Item that is active at first (uncontrolled)                      |
| `onValueChange`      | `(value: string) => void` | —                         | Called when another item becomes active                          |
| `hideWhenCollapsed`  | `boolean`                 | `false`                   | Shows nothing while collapsed                                    |
| `narrow`             | `boolean`                 | `false`                   | Collapsed width of 80dp instead of 96dp                          |
| `expandedWidth`      | `number`                  | `280`                     | Expanded width, kept between 220 and 360                         |
| `expandedIndicator`  | `'hug' \| 'full'`         | `'hug'`                   | Active indicator around an expanded item's content, or across it |
| `dismissOnSelect`    | `boolean`                 | `true`                    | Whether pressing an item closes a modal rail                     |
| `accessibilityLabel` | `string`                  | `'Navigation rail'`       | Names the rail for a screen reader                               |
| `style`              | `StyleProp<ViewStyle>`    | —                         | Style for the inline rail's container                            |
| `modalStyle`         | `StyleProp<ViewStyle>`    | —                         | Style for the expanded modal rail's container                    |
| `scrimStyle`         | `StyleProp<ViewStyle>`    | —                         | Style for the modal rail's scrim                                 |
| `scrimLabel`         | `string`                  | `'Close navigation rail'` | Accessibility label of the scrim, which closes the rail          |

### NavigationRailHeaderProps

The `View` props.

### NavigationRailTriggerProps

The [`Pressable`](../building-blocks/pressable.md) props, and:

| Prop      | Type      | Default | Description                                                          |
| --------- | --------- | ------- | -------------------------------------------------------------------- |
| `asChild` | `boolean` | `false` | Uses the one child as the trigger. See [Slot](../building-blocks/slot.md) |

### NavigationRailItemsProps

The `View` props, which go to the tab list, and:

| Prop         | Type                   | Default | Description                                   |
| ------------ | ---------------------- | ------- | --------------------------------------------- |
| `alignItems` | `'top' \| 'center'`    | `'top'` | Where the items sit in the room under the header |
| `style`      | `StyleProp<ViewStyle>` | —       | Style for the scrolling area                  |

### NavigationRailItemProps

`NavigationRailItem` takes the [`Pressable`](../building-blocks/pressable.md) props, such as `onPress`, `onLongPress`, `testID` and `ref`, apart from `disabled`, and:

| Prop             | Type                   | Default  | Description                                 |
| ---------------- | ---------------------- | -------- | ------------------------------------------- |
| `value`          | `string`               | required | Identifies the item. Unique within its rail |
| `style`          | `StyleProp<ViewStyle>` | —        | Style for the item's pressable              |
| `indicatorStyle` | `StyleProp<ViewStyle>` | —        | Style for the active indicator              |

`onPress` runs on every press, a press on the active item included. `onValueChange` on `NavigationRail` runs only when the active item changes. An item with an `onLongPress` does not run `onPress` for a long press.

### NavigationRailBadgeProps

| Prop       | Type                   | Default | Description                                                     |
| ---------- | ---------------------- | ------- | --------------------------------------------------------------- |
| `children` | `string`               | —       | Count or short status, cut at four characters. Without it, or when empty, a dot |
| `style`    | `StyleProp<TextStyle>` | —       | Style for the badge                                             |
| `testID`             | `string` | — | Identifies the badge in tests |
| `accessibilityLabel` | `string` | — | Replaces what a screen reader reads: the count, the status or "New notification" |

### NavigationRailSectionLabelProps

The `Text` props apart from `variant` and `size`. `style` applies to the view around the text.

---

## Variants and behavior

| State     | Item                   | Active indicator                  | Width                       |
| --------- | ---------------------- | --------------------------------- | --------------------------- |
| Collapsed | Icon over text         | 56 × 32dp, behind the icon        | 96dp, or 80dp with `narrow` |
| Expanded  | Icon and text in a row | At least 56dp tall, around both   | 220 to 360dp                |

An item is at least 64dp tall and grows with larger text. Collapsed items are 4dp apart. The items scroll when they do not fit, and the header stays put. The rail also keeps clear of the top, bottom and start safe-area insets.

| Mode       | Expanded rail                                | Color              | Shadow  |
| ---------- | -------------------------------------------- | ------------------ | ------- |
| `standard` | Widens in place and narrows the content      | `surface`          | none    |
| `modal`    | Covers the window on a scrim                 | `surfaceContainer` | level 2 |

A modal rail closes through its trigger, the scrim, the hardware back button, and a press on an item unless `dismissOnSelect` is `false`.

With `hideWhenCollapsed`, a collapsed rail renders nothing, so its trigger goes with it. Open it from a button of your own through `open`. A trigger in its header still closes it.

The active icon is `onSecondaryContainer`. The active text is `secondary` under the icon and `onSecondaryContainer` beside it. Inactive content is `onSurfaceVariant`, which fades to `onSurface` while the item is hovered, focused or pressed, and the indicator is `secondaryContainer`.

Pressing an item makes it active, and pressing the active item keeps it active. The indicator grows from the icon and fades in. While the rail expands or collapses, the icons travel to their new places and the text and the indicator take their new shape at once. With reduced motion on, the movement is immediate.

`NavigationRailSectionLabel` shows in the expanded rail only. To show destinations only there, render them from a component that reads `expanded`.

### Rail navigator

`react-native-material-design-3/navigation/rail` (React Navigation) and `react-native-material-design-3/navigation/expo/rail` (Expo Router) draw this rail from the navigator's routes, with a menu button in its header. The navigator takes `mode` (`'standard'` by default), `header` (placed under the menu button), `alignItems`, `expandedWidth` and `appbar`. Each screen takes `railIcon`, `railLabel` (the route name when omitted) and `railSection`, which groups neighbouring screens under a label, with a divider between groups.

The navigator emits `railItemPress` on every press of an item, the focused one included, and navigates only to a screen that is not focused. Calling `preventDefault()` on the event stops the navigation and leaves a modal rail open. It emits `railOpen` and `railClose` when the rail changes.

`useRail()` returns `expand`, `collapse`, `toggle`, `isExpanded` and `focusedLabel` anywhere inside the navigator. `RailAppbar` and `RailAppbarTitle` build an app bar that shows the focused screen's label.

A screen mounts the first time its item is chosen and stays mounted, so its state and scroll position survive a switch. Switching fades the old screen out and then the new one in, as the M3 top-level transition does. A screen that is not focused is hidden from touch and from screen readers, but it stays laid out and its effects keep running. Work that should happen whenever the screen is shown belongs in `useFocusEffect` or behind `useIsFocused`, not in a mount effect.

---

## Customization

- `style` and `modalStyle` style the container, such as its `backgroundColor`. The widths come from `narrow` and `expandedWidth`. A `paddingTop`, `paddingBottom` or `paddingStart` there replaces the spacing and safe-area padding on that side.
- `indicatorStyle` styles the active indicator.
- `style` on a `NavigationRailItem` styles its pressable.
- Props on an `Icon` or `Text` override the size, color or typography the item gives it. The collapsed indicator and the badge are placed for a 24dp icon, so another `size` sits off center.
- `NavigationRailHeader` sets `iconButton` to the `standard` variant through [`Defaults`](../building-blocks/ambients.md#defaults). A prop on the button wins.
- Give a `FAB` or `ExtendedFAB` in the header `elevation={0}`, as M3 asks.

---

## Accessibility

- The rail has the `navigation` role, its items sit in a vertical `tablist` and each has the `tab` role, with its selected state.
- A trigger reports whether the rail is open through `aria-expanded`. Give its button an `accessibilityLabel`.
- Icons are hidden from screen readers, so the text names the item. Give an item without a `Text` an `accessibilityLabel`; a `__DEV__` warning says so.
- Pass an `accessibilityLabel` when the visible text is not clear on its own.
- A `__DEV__` warning says when a collapsed rail has more than seven items, or fewer than three.
- An open modal rail is marked modal.
- On web, Tab moves through the header and the items, Up and Down move to the neighbouring item without wrapping around, and Enter or Space selects. A focused item shows a ring inside its indicator.

---

## Known limits

- No filled form of an icon for the active item, which M3 asks for. `selectedName` swaps in another glyph.
- No predictive back preview on Android. The back button closes a modal rail.
- A `FAB` or `ExtendedFAB` in the header still lifts on hover.
- The text and the indicator do not cross-fade or morph between the collapsed and expanded layouts.
- The rail does not choose `mode` or its expanded state from the window size.
- An item cannot be disabled.
- The rail navigators have no screen options for a selected icon, a badge or an accessibility label.

---

## Examples

### Modal rail

```tsx
<NavigationRail mode="modal" defaultValue="home">
  {header}
  {items}
</NavigationRail>
```

### Hidden until opened

```tsx
<IconButton accessibilityLabel="Menu" aria-expanded={open} onPress={() => setOpen(true)}>
  <Icon name="menu" />
</IconButton>
<NavigationRail mode="modal" hideWhenCollapsed open={open} onOpenChange={setOpen}>
  {items}
</NavigationRail>
```

### An extended FAB in the expanded rail

```tsx
function ComposeButton() {
  const { expanded } = useNavigationRail();

  return expanded ? (
    <ExtendedFAB elevation={0}>
      <Icon name="edit" />
      <Text>Compose</Text>
    </ExtendedFAB>
  ) : (
    <FAB elevation={0} accessibilityLabel="Compose">
      <Icon name="edit" />
    </FAB>
  );
}
```

---

## Exports

```tsx
export type {
  NavigationRailAlignment,
  NavigationRailBadgeProps,
  NavigationRailContextValue,
  NavigationRailHeaderProps,
  NavigationRailIndicator,
  NavigationRailItemProps,
  NavigationRailItemsProps,
  NavigationRailMode,
  NavigationRailProps,
  NavigationRailSectionLabelProps,
  NavigationRailTriggerProps,
};
export {
  NavigationRail,
  NavigationRailBadge,
  NavigationRailHeader,
  NavigationRailItem,
  NavigationRailItems,
  NavigationRailSectionLabel,
  NavigationRailTrigger,
  useNavigationRail,
};
```

<!-- docs-sync: 2cca4780b2f7 -->
