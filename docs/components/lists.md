# Lists

> M3 lists present a column of items that each hold a few lines of text and a little media. A `List` holds `ListItem`s and, if you want, which of them are selected.

Source: [`src/components/ui/lists.tsx`](../../src/components/ui/lists.tsx) · Example screen: [`example/app/(main)/components/lists.tsx`](../../example/app/(main)/components/lists.tsx) · Local spec: [`docs/spec/components/lists.md`](../spec/components/lists.md)

M3 Spec: [Overview](https://m3.material.io/components/lists/overview) · [Specs](https://m3.material.io/components/lists/specs) · [Guidelines](https://m3.material.io/components/lists/guidelines) · [Accessibility](https://m3.material.io/components/lists/accessibility)

---

## Composition

A `ListItem` has three slots, `ListItemLeading`, `ListItemContent` and `ListItemTrailing`, and renders them in the order you write them. Icons are bare `Icon`s, which take the item's color and size (20dp) from the item's [`HostFrame`](../building-blocks/ambients.md). The text goes in the item's text parts, because an item has several text styles.

```tsx
import { Divider } from 'react-native-material-design-3/ui/divider';
import { Icon } from 'react-native-material-design-3/ui/icon';
import {
  List,
  ListItem,
  ListItemContent,
  ListItemLabel,
  ListItemLeading,
  ListItemLeadingAvatar,
  ListItemOverline,
  ListItemSupportingText,
  ListItemTrailing,
  ListItemTrailingText,
} from 'react-native-material-design-3/ui/lists';

<List variant="segmented" selectionMode="single" value={id} onValueChange={setId}>
  <ListItem value="alice" lines={3}>
    <ListItemLeading>
      <ListItemLeadingAvatar>A</ListItemLeadingAvatar>
    </ListItemLeading>
    <ListItemContent>
      <ListItemOverline>Contact</ListItemOverline>
      <ListItemLabel>Alice Johnson</ListItemLabel>
      <ListItemSupportingText>Product designer at Acme</ListItemSupportingText>
    </ListItemContent>
    <ListItemTrailing>
      <ListItemTrailingText>Mar 8</ListItemTrailingText>
    </ListItemTrailing>
  </ListItem>
  <ListItem value="bob">
    <ListItemLeading>
      <Icon name="call" />
    </ListItemLeading>
    <ListItemContent>
      <ListItemLabel>Bob Smith</ListItemLabel>
    </ListItemContent>
  </ListItem>
</List>;
```

Nothing scans `children`. A slot renders where it is written, and a slot can also hold views of your own, such as a video thumbnail or a badge. A `Divider` between items is a plain child; use `variant="middleInset"` for the inset the spec gives a list divider.

### Sub-components

| Component                | Purpose                                                              |
| ------------------------ | -------------------------------------------------------------------- |
| `List`                   | The column: variant, selection, the list role                        |
| `ListItem`               | One row: `Pressable`, `Surface`, `StateLayer`                        |
| `ListItemLeading`        | The item's start: an icon, an avatar, an image or any view           |
| `ListItemContent`        | The column for the overline, label and supporting text               |
| `ListItemTrailing`       | The item's end: trailing text, an icon, or a few side by side        |
| `ListItemLabel`          | The item's `body-large` text                                         |
| `ListItemSupportingText` | A `body-medium` line under the label                                 |
| `ListItemOverline`       | A `label-small` line over the label                                  |
| `ListItemTrailingText`   | `label-small` text at the item's end, such as a date                 |
| `ListItemLeadingAvatar`  | A 40dp circle with text in it                                        |
| `ListItemLeadingImage`   | A 56dp image with small corners                                      |

The text parts must be inside a `ListItem` and throw otherwise. A `ListItem` also works outside a `List`, in a `FlatList` for instance, and then stands alone with square corners at rest.

---

## Props

### ListProps

`ListProps` also takes the selection props below. Without a `selectionMode` the list manages no selection.

| Prop                 | Type                          | Default      | Description                                                           |
| -------------------- | ----------------------------- | ------------ | --------------------------------------------------------------------- |
| `variant`            | `'standard' \| 'segmented'`   | `'standard'` | Touching items, or separate items with rounded corners                |
| `selectionMode`      | `'single' \| 'multi'`         | —            | Makes the list hold which items are selected, by their `value`        |
| `required`           | `boolean`                     | `false`      | Keeps one item selected: pressing the last selected item does nothing |
| `value`              | `string \| null` or `string[]` | —           | Controlled selection: an item in `'single'` mode, items in `'multi'`  |
| `defaultValue`       | `string \| null` or `string[]` | —           | Initial selection when uncontrolled                                   |
| `onValueChange`      | `(value) => void`             | —            | Called with the selection when it changes                             |
| `accessibilityLabel` | `string`                      | —            | Names the list, which a list with a selection should do               |
| `testID`             | `string`                      | —            | Test identifier of the root view                                      |
| `style`              | `StyleProp<ViewStyle>`        | —            | Style of the root view                                                |

### ListItemProps

Extends `PressableProps` without `disabled`, `style` and `children`.

| Prop             | Type                   | Default | Description                                                                                         |
| ---------------- | ---------------------- | ------- | --------------------------------------------------------------------------------------------------- |
| `value`          | `string`               | —       | Identifies the item in the list's selection. Needed when the list has a `selectionMode`             |
| `selected`       | `boolean`              | —       | Draws the item selected. In a selection it overrides the list for this item; outside one it is yours |
| `lines`          | `1 \| 2 \| 3`          | `1`     | Lines of text the item holds: a minimum height of 56, 72 or 88dp                                    |
| `disabled`       | `boolean`              | `false` | No presses, content dimmed                                                                          |
| `onPress`        | `(e: TapEvent) => void` | —      | Called on press. An item with no `onPress` and no selection is not interactive                      |
| `style`          | `StyleProp<ViewStyle>` | —       | Style of the root, outside the container                                                            |
| `containerStyle` | `StyleProp<ViewStyle>` | —       | Style of the container that holds the content, for padding and layout                               |

### Parts

`ListItemLeading`, `ListItemContent` and `ListItemTrailing` take `ViewProps`. The four text parts take `TextProps` without `variant` and `size`. `ListItemLeadingAvatar` takes its text as `children: string`, and its other props are `ViewProps`. `ListItemLeadingImage` takes `ImageProps`.

### Hook

`useListItem()` returns `{ selected, disabled }` for a custom part inside an item. A custom child that only needs the selected state can read `useSelection()` instead.

---

## Variants and behavior

### Standard and segmented

A standard list has touching items with square corners at rest. A segmented list puts 2dp between its items and rounds them: 16dp on the outer corners of the first and last item and 4dp where an item faces a neighbour. Both variants morph on interaction through the item's [`Surface`](../building-blocks/surface.md): 12dp on hover, 16dp on focus, press and when selected. The corners come from the [`Edges`](../building-blocks/ambients.md#edges) the item reads, and the item finds its place through a [scope](../building-blocks/scope.md), so it follows items that are added, removed or reordered.

### Selection

With a `selectionMode` the list holds the selection, and each item takes its state from its `value`. A selected item takes the secondary container color and the large corners, and its text and icons switch to `onSecondaryContainer`. `'single'` selects one item at a time, and pressing the selected one deselects it unless the list is `required`. `'multi'` selects any number.

An item outside a selection is a single-action item. Give it `onPress`, and `selected` to mark the current one. An item with no `onPress` or other press, hover or gesture handler that is in no selection is static: it takes no focus, has no role, shows no hover or press feedback, and reports `selected` and `disabled` to screen readers. Of the other props only `testID` reaches a static item.

### Lines

The item's minimum height follows `lines`: 56, 72 or 88dp. The line count is not inferred from the content, so set it to match. A three-line item aligns its leading and trailing content to the top.

### Disabled

A disabled item dims its content to `theme.state.disabledContent`, its state layer is 0.1 as the spec gives for a list item, and a selected, disabled item draws an `onSurface` fill at 0.38.

---

## Customization

- Spacing, sizes and colors come from the M3 list tokens. Put layout of your own in `containerStyle`: padding or a different alignment.
- Put any view in a slot. A leading video or a badge goes in `ListItemLeading`, as the spec's flexible slots allow. Keep its touch target and the item's single action in mind.
- Text parts take a `style`, which applies last.

---

## Accessibility

- A `List` has the list role. With a `selectionMode` it is a listbox on web, and a name from `accessibilityLabel` should say what the selection is for.
- A selectable item is a radio on native in `'single'` mode and a checkbox in `'multi'`, with `checked` set, and an option on web with `aria-selected`. Any other interactive item is a button, and a selected one reports it (`aria-current` on web).
- An `Icon` in an item is hidden from screen readers, because the label names the item. `ListItemLeadingImage` is hidden too unless it has an `alt` or an `accessibilityLabel`.
- A static item has no role: its text is read as text.
- The label and supporting text together name an item. Keep them short.
- A focused item shows the M3 focus ring on web, and Enter and Space activate it.

---

## Known limits

- No keyboard navigation between items with the arrow keys. Every interactive item is a tab stop.
- No selection control inside an item. `Checkbox`, `RadioButton` and `Switch` are pressables themselves, and an item is one pressable, so they do not nest. Nor does an item hold secondary actions.
- No expand and collapse for nested items, and no swipe.
- No sized leading video part. Place a video view in `ListItemLeading`.
- The avatar holds text only.
- A selected item's icons stay `onSecondaryContainer` while hovered, focused or pressed, where the spec changes them to `onSurface`.
- A segmented list gets each item's place from the items mounted in it, so it does not suit items in a windowed list such as a `FlatList`: they stand alone there, with square corners at rest.

---

## Examples

### Single-action list

```tsx
<List>
  <ListItem onPress={() => router.push('/inbox')}>
    <ListItemLeading>
      <Icon name="inbox" />
    </ListItemLeading>
    <ListItemContent>
      <ListItemLabel>Inbox</ListItemLabel>
    </ListItemContent>
    <ListItemTrailing>
      <ListItemTrailingText>12</ListItemTrailingText>
    </ListItemTrailing>
  </ListItem>
  <Divider variant="middleInset" />
  <ListItem onPress={() => router.push('/sent')}>
    <ListItemLeading>
      <Icon name="send" />
    </ListItemLeading>
    <ListItemContent>
      <ListItemLabel>Sent</ListItemLabel>
    </ListItemContent>
  </ListItem>
</List>
```

### Multi-select list

```tsx
const [chosen, setChosen] = useState<string[]>([]);

<List variant="segmented" selectionMode="multi" value={chosen} onValueChange={setChosen} accessibilityLabel="Toppings">
  <ListItem value="cheese">
    <ListItemContent>
      <ListItemLabel>Cheese</ListItemLabel>
    </ListItemContent>
  </ListItem>
  <ListItem value="olives">
    <ListItemContent>
      <ListItemLabel>Olives</ListItemLabel>
    </ListItemContent>
  </ListItem>
</List>;
```

### An icon that changes when selected

```tsx
<ListItem value="saved">
  <ListItemLeading>
    <Icon name="bookmark_add" selectedName="bookmark_added" />
  </ListItemLeading>
  <ListItemContent>
    <ListItemLabel>Saved</ListItemLabel>
  </ListItemContent>
</ListItem>
```

---

## Exports

From `react-native-material-design-3/ui/lists`:

- Components: `List`, `ListItem`, `ListItemLeading`, `ListItemContent`, `ListItemTrailing`, `ListItemLabel`, `ListItemSupportingText`, `ListItemOverline`, `ListItemTrailingText`, `ListItemLeadingAvatar`, `ListItemLeadingImage`.
- Hook: `useListItem`.
- Types: `ListProps`, `ListVariant`, `ListLines`, `ListItemProps`, `ListItemLeadingProps`, `ListItemContentProps`, `ListItemTrailingProps`, `ListItemLabelProps`, `ListItemSupportingTextProps`, `ListItemOverlineProps`, `ListItemTrailingTextProps`, `ListItemLeadingAvatarProps`, `ListItemLeadingImageProps`.

<!-- docs-sync: af6b7d8e4218 -->
