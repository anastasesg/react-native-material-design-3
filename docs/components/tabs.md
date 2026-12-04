# Tabs

> M3 tabs organize related content into peer views. A row of `Tab`s shows which one is active with a sliding indicator.

Source: [`src/components/ui/tabs.tsx`](../../src/components/ui/tabs.tsx) · Example screen: [`example/app/(main)/components/tabs.tsx`](../../example/app/(main)/components/tabs.tsx)

M3 Spec: [Overview](https://m3.material.io/components/tabs/overview) · [Specs](https://m3.material.io/components/tabs/specs) · [Guidelines](https://m3.material.io/components/tabs/guidelines) · [Accessibility](https://m3.material.io/components/tabs/accessibility)

---

## Composition

`Tabs` holds the `Tab`s and knows which one is active. A `Tab` holds a bare `Icon`, a `Text`, or both:

```tsx
import { Icon } from 'react-native-material-design-3/ui/icon';
import { Tab, Tabs } from 'react-native-material-design-3/ui/tabs';
import { Text } from 'react-native-material-design-3/ui/text';

<Tabs value={section} onValueChange={setSection}>
  <Tab value="photos">
    <Icon name="photo" />
    <Text>Photos</Text>
  </Tab>
  <Tab value="videos">
    <Icon name="movie" />
    <Text>Videos</Text>
  </Tab>
</Tabs>;
```

A tab publishes one [`HostFrame`](../building-blocks/ambients.md), so the icon is 24dp, the text is `title-small` on one line, and both take the tab's color. A prop on the `Icon` or `Text` wins. The frame replaces its parent's, so nothing a parent set reaches the tab's children, and it carries the tab's own selected state, so `<Icon selectedName="…">` swaps the glyph while the tab is active, and a component of your own can read the state through `useSelection()`.

`Tabs` draws the bar only. Render the active content below it yourself, or use the top tabs navigator from `react-native-material-design-3/navigation/top-tabs` or `react-native-material-design-3/navigation/expo/top-tabs`.

`useTabs()` returns the surrounding `Tabs` context, with its `selection`, `variant` and `scrollable`, to a component placed inside it. It throws outside `Tabs`.

---

## Props

### TabsProps

`Tabs` takes the `View` props, which go to the container, and:

| Prop             | Type                      | Default     | Description                                                          |
| ---------------- | ------------------------- | ----------- | -------------------------------------------------------------------- |
| `value`          | `string`                  | —           | Active tab (controlled). A value that matches no tab shows no indicator |
| `defaultValue`   | `string`                  | —           | Tab that is active at first (uncontrolled)                           |
| `onValueChange`  | `(value: string) => void` | —           | Called when another tab becomes active                               |
| `variant`        | `'primary' \| 'secondary'` | `'primary'` | Content layout, colors and indicator                                 |
| `scrollable`     | `boolean`                 | `false`     | Tabs take the width of their content and the row scrolls             |
| `style`          | `StyleProp<ViewStyle>`    | —           | Style for the container around the tabs and the divider              |
| `indicatorStyle` | `StyleProp<ViewStyle>`    | —           | Style for the active indicator                                       |
| `dividerStyle`   | `StyleProp<ViewStyle>`    | —           | Style for the divider                                                |

### TabProps

`Tab` takes the [`Pressable`](../building-blocks/pressable.md) props, such as `onPress`, `onLongPress`, `testID` and `ref`, apart from `disabled`, and:

| Prop             | Type                   | Default  | Description                                           |
| ---------------- | ---------------------- | -------- | ----------------------------------------------------- |
| `value`          | `string`               | required | Identifies the tab. Unique within its `Tabs`          |
| `style`          | `StyleProp<ViewStyle>` | —        | Style for the tab's pressable                         |
| `containerStyle` | `StyleProp<ViewStyle>` | —        | Style for the visible tab: height, padding and background |

`onPress` runs on every press, a press on the active tab included. `onValueChange` on `Tabs` runs only when the active tab changes.

---

## Variants and behavior

| Variant     | Content                  | Active color | Indicator                                              |
| ----------- | ------------------------ | ------------ | ------------------------------------------------------ |
| `primary`   | Icon stacked over text   | `primary`    | 3dp, as wide as the content less 4dp, at least 24dp    |
| `secondary` | Icon and text in a row   | `onSurface`  | 2dp, as wide as the tab                                |

Inactive content is `onSurfaceVariant` in both, and fades to `onSurface` while the tab is hovered, focused or pressed. Use primary tabs for the main destinations of a screen, above any secondary tabs.

A tab is at least 48dp tall and grows with its content: a primary tab with an icon over its text is 64dp.

**Fixed tabs** share the width equally. M3 allows at most four, and a `__DEV__` warning says so beyond that.

**Scrollable tabs** take the width of their content, with 24dp on each side and 52dp before the first. The divider spans the container and stays in place. When the active tab changes to one outside the visible part, the row scrolls it into view.

Pressing a tab makes it active. Pressing the active tab keeps it active. The indicator springs to the new tab, and moves without the spring when reduced motion is on.

### Top tabs navigator

The navigator emits `tabPress` on every press of a tab, the focused one included, and navigates only to a tab that is not focused. Calling `preventDefault()` on the event stops the navigation. It emits `tabLongPress` on a long press.

A screen mounts the first time its tab is focused and stays mounted, so its state and scroll position survive a switch. Switching tabs slides the screens sideways together in tab order (the M3 lateral transition), and with reduced motion on they switch without sliding. Swiping the content to change tab is not built. A screen that is not focused is hidden from touch and from screen readers, but it stays laid out and its effects keep running. Work that should happen whenever the tab is shown belongs in `useFocusEffect` or behind `useIsFocused`, not in a mount effect.

---

## Customization

- `style` on `Tabs` styles the container, such as its `backgroundColor`.
- `indicatorStyle` and `dividerStyle` style the two lines.
- `containerStyle` on a `Tab` styles the visible tab. Its height and padding shape what the state layer and the focus ring cover.
- `style` on a `Tab` styles the pressable around the visible tab. A `flex` there does not change the tab's share of the row. A `width` does not either in fixed tabs, while a scrollable tab takes it.
- Props on an `Icon` or `Text` override the size, color or typography the tab gives it.
- A `Badge` can wrap the icon:

```tsx
<Tab value="inbox">
  <Badge>
    <Icon name="mail" />
  </Badge>
  <Text>Inbox</Text>
</Tab>
```

---

## Accessibility

- The container has the `tablist` role and each tab the `tab` role, with its selected state.
- Icons are hidden from screen readers, so the text names the tab. Give a tab without a `Text` an `accessibilityLabel`; a `__DEV__` warning says so.
- On web, Tab moves through the tabs, Left and Right move to the neighbouring tab without wrapping around, and Enter or Space selects. A focused tab shows an inward focus ring.
- A tab is at least 48dp tall.

---

## Known limits

- No badge placement after the label. A badge can wrap the icon.
- No swipe between contents, in `Tabs` or the top tabs navigator.
- Fixed tabs always share the full width. M3's large-screen layout, with tabs as wide as the widest one at the start or center, is not provided.
- A tab cannot be disabled.
- No tab panel part links a tab to its content.
- On web in a right-to-left layout, scrollable tabs do not support scrolling the active tab into view.
- On iOS and Android, an update that selects a scrollable tab and also moves it, by adding or resizing a tab before it, scrolls to where the tab was.

---

## Examples

### Secondary tabs

```tsx
<Tabs variant="secondary" defaultValue="overview">
  <Tab value="overview">
    <Text>Overview</Text>
  </Tab>
  <Tab value="specs">
    <Text>Specifications</Text>
  </Tab>
</Tabs>
```

### Scrollable tabs

```tsx
<Tabs scrollable value={chapter} onValueChange={setChapter}>
  {categories.map((category) => (
    <Tab key={category.id} value={category.id}>
      <Text>{category.name}</Text>
    </Tab>
  ))}
</Tabs>
```

### Icon-only tabs with a different active icon

```tsx
<Tabs defaultValue="saved">
  <Tab value="saved" accessibilityLabel="Saved places">
    <Icon name="bookmark" selectedName="bookmark_added" />
  </Tab>
  <Tab value="nearby" accessibilityLabel="Nearby places">
    <Icon name="location_on" />
  </Tab>
</Tabs>
```

---

## Exports

```tsx
export type { TabProps, TabsProps, TabVariant };
export { Tab, Tabs, useTabs };
```

<!-- docs-sync: e9c03e068082 -->
