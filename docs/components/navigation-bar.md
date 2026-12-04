# Navigation bar

> An M3 navigation bar sits at the bottom of the window and switches between three to five destinations, one of them active.

Source: [`src/components/ui/navigation-bar.tsx`](../../src/components/ui/navigation-bar.tsx) · Example screen: [`example/app/(main)/components/navigation-bar.tsx`](../../example/app/(main)/components/navigation-bar.tsx)

M3 Spec: [Overview](https://m3.material.io/components/navigation-bar/overview) · [Specs](https://m3.material.io/components/navigation-bar/specs) · [Guidelines](https://m3.material.io/components/navigation-bar/guidelines) · [Accessibility](https://m3.material.io/components/navigation-bar/accessibility)

---

## Composition

`NavigationBar` holds the `NavigationBarItem`s and knows which one is active. An item holds a bare `Icon`, then a `Text`. A vertical item needs the icon, with a `name`:

```tsx
import { Badge } from 'react-native-material-design-3/ui/badge';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { NavigationBar, NavigationBarItem } from 'react-native-material-design-3/ui/navigation-bar';
import { Text } from 'react-native-material-design-3/ui/text';

<NavigationBar value={section} onValueChange={setSection}>
  <NavigationBarItem value="home">
    <Icon name="home" />
    <Text>Home</Text>
  </NavigationBarItem>
  <NavigationBarItem value="saved">
    <Badge size="large" count={3}>
      <Icon name="bookmark" selectedName="bookmark_added" />
    </Badge>
    <Text>Saved</Text>
  </NavigationBarItem>
  <NavigationBarItem value="profile">
    <Icon name="person" />
    <Text>Profile</Text>
  </NavigationBarItem>
</NavigationBar>;
```

An item publishes one [`HostFrame`](../building-blocks/ambients.md), so the icon is 24dp, the text is `label-medium` on up to two lines, and both take the item's color. The active item's text has the prominent weight. A prop on the `Icon` or `Text` wins. The frame replaces its parent's, so nothing a parent set reaches the item's children, and it carries the item's own selected state, so `<Icon selectedName="…">` swaps the glyph while the item is active, and a component of your own can read the state through `useSelection()`.

The bar draws itself only. Render the active destination yourself, or use the [tabs navigator](#tabs-navigator).

`useNavigationBar()` returns the surrounding bar's context, with its `selection` and `itemLayout`, to a component placed inside it. It throws outside `NavigationBar`.

---

## Props

### NavigationBarProps

`NavigationBar` takes the `View` props, which go to the root view, and:

| Prop             | Type                         | Default      | Description                                                  |
| ---------------- | ---------------------------- | ------------ | ------------------------------------------------------------ |
| `value`          | `string`                     | —            | Active item (controlled). A value that matches no item shows none as active |
| `defaultValue`   | `string`                     | —            | Item that is active at first (uncontrolled)                  |
| `onValueChange`  | `(value: string) => void`    | —            | Called when another item becomes active                      |
| `itemLayout`     | `'vertical' \| 'horizontal'` | `'vertical'` | Icon over text, or icon beside text                          |
| `style`          | `StyleProp<ViewStyle>`       | —            | Style for the root view: margin and position                 |
| `containerStyle` | `StyleProp<ViewStyle>`       | —            | Style for the visible bar: background and padding            |

### NavigationBarItemProps

`NavigationBarItem` takes the [`Pressable`](../building-blocks/pressable.md) props, such as `onPress`, `onLongPress`, `testID` and `ref`, apart from `disabled`, and:

| Prop             | Type                   | Default  | Description                                  |
| ---------------- | ---------------------- | -------- | -------------------------------------------- |
| `value`          | `string`               | required | Identifies the item. Unique within its bar   |
| `style`          | `StyleProp<ViewStyle>` | —        | Style for the item's pressable               |
| `indicatorStyle` | `StyleProp<ViewStyle>` | —        | Style for the active indicator               |

`onPress` runs on every press, a press on the active item included. `onValueChange` on `NavigationBar` runs only when the active item changes. An item with an `onLongPress` does not run `onPress` for a long press.

---

## Variants and behavior

| Layout       | Item                    | Active indicator            | Width of the items                                              |
| ------------ | ----------------------- | --------------------------- | --------------------------------------------------------------- |
| `vertical`   | Icon over text          | 56 × 32dp, behind the icon  | Equal shares of the bar                                         |
| `horizontal` | Icon and text in a row  | 40dp tall, around both      | Equal, at most 168dp, centered, with at least 24dp at each edge |

Use vertical items in compact windows and horizontal items in medium windows.

The bar is at least 64dp tall, plus the bottom safe-area inset, and grows when larger text needs the room. It also keeps clear of the side insets. It casts a level 2 shadow.

The active content is `onSecondaryContainer` for the icon and `secondary` for the text, and inactive content is `onSurfaceVariant`, which fades to `onSurface` while the item is hovered, focused or pressed. The indicator is `secondaryContainer`.

Pressing an item makes it active. Pressing the active item keeps it active. The indicator grows from its middle and fades in. With the device's reduced motion setting on, it appears and disappears at once. With only the library's `reducedMotion` setting on, it still fades, and its growth snaps.

### Tabs navigator

`react-native-material-design-3/navigation/tabs` (React Navigation) and `react-native-material-design-3/navigation/expo/tabs` (Expo Router) draw this bar from the navigator's routes. The navigator takes `itemLayout`, and each screen takes `tabLabel` (the route name when omitted), `tabIcon` and `tabSelectedIcon`, which replaces `tabIcon` while the screen is focused. A `tabSelectedIcon` without a `tabIcon` is not shown, and a screen without a `tabIcon` leaves the icon's room empty in a vertical bar.

The navigator emits `tabPress` on every press of a tab, the focused one included, and navigates only to a tab that is not focused. Calling `preventDefault()` on the event stops the navigation. It emits `tabLongPress` on a long press, which does not switch tabs.

A screen mounts the first time its tab is focused and stays mounted, so its state and scroll position survive a switch. Switching fades the old screen out and then the new one in, as the M3 top-level transition does. A screen that is not focused is hidden from touch and from screen readers, but it stays laid out and its effects keep running. Work that should happen whenever the tab is shown belongs in `useFocusEffect` or behind `useIsFocused`, not in a mount effect.

---

## Customization

- `style` on `NavigationBar` places the root view. `containerStyle` styles the visible bar, such as its `backgroundColor`. A `paddingBottom`, `paddingStart` or `paddingEnd` there replaces the safe-area padding on that side.
- `indicatorStyle` styles the active indicator.
- `style` on a `NavigationBarItem` styles its pressable.
- Props on an `Icon` or `Text` override the size, color or typography the item gives it. The vertical indicator is placed for a 24dp icon, so another `size` sits off center in it.
- A [`Badge`](../../src/components/ui/badge.tsx) goes around the `Icon`: `<Badge>` is a dot, and `<Badge size="large" count={3}>` shows a count.

---

## Accessibility

- The bar has the `navigation` role, its row the `tablist` role and each item the `tab` role, with its selected state.
- Icons are hidden from screen readers, so the text names the item. Give an item without a `Text` an `accessibilityLabel`; a `__DEV__` warning says so.
- Pass an `accessibilityLabel` when the visible text is not clear on its own.
- A `__DEV__` warning says when the bar has more than five items, or fewer than three.
- A `__DEV__` warning says when a vertical item has no `Icon` with a `name`.
- Larger text wraps to two lines, and the bar grows with it.
- On web, Tab moves through the items, Left and Right move to the neighbouring item without wrapping around, and Enter or Space selects. A focused item shows a ring inside its indicator.
- An item is at least 64dp tall.

---

## Known limits

- No filled form of an icon for the active item, which M3 asks for. `selectedName` swaps in another glyph.
- Hover shows no smaller indicator.
- The bar does not choose `itemLayout` from the window size.
- The bar does not hide on scroll.
- Without `value` or `defaultValue`, no item is active.
- An item cannot be disabled.
- A vertical item without an icon is not supported: its text overlaps the indicator.
- The tabs navigator has no screen options for a badge or an accessibility label.

---

## Examples

### Horizontal items

```tsx
<NavigationBar itemLayout="horizontal" defaultValue="home">
  {destinations.map((destination) => (
    <NavigationBarItem key={destination.id} value={destination.id}>
      <Icon name={destination.icon} />
      <Text>{destination.name}</Text>
    </NavigationBarItem>
  ))}
</NavigationBar>
```

### Scroll to the top on a second press

`section` is still the value from before the press, so it equals the item's value only when the item was already active.

```tsx
<NavigationBarItem value="home" onPress={() => section === 'home' && scrollRef.current?.scrollTo({ y: 0 })}>
  <Icon name="home" />
  <Text>Home</Text>
</NavigationBarItem>
```

---

## Exports

```tsx
export type { NavigationBarItemLayout, NavigationBarItemProps, NavigationBarProps };
export { NavigationBar, NavigationBarItem, useNavigationBar };
```

<!-- docs-sync: 0b1be9d3f56b -->
