# Chips — Implementation Reference

> M3 chips help people enter information, make selections, filter content or trigger actions. This document describes the library's `Chip` and `ChipGroup`, their API surface, internal architecture, and how they map to the M3 spec.

Source: [`src/components/ui/chips.tsx`](../../src/components/ui/chips.tsx) · Example screen: [`example/app/components/chips.tsx`](../../example/app/components/chips.tsx) · Local spec: [`docs/spec/components/chips.md`](../spec/components/chips.md)

Building blocks: [`Pressable`](../building-blocks/pressable.md), [`Surface`](../building-blocks/surface.md), [`StateLayer`](../building-blocks/state-layer.md), [`ambients`](../building-blocks/ambients.md). Motion choices are explained in [`docs/stack-playbook.md`](../stack-playbook.md).

M3 Spec: [Overview](https://m3.material.io/components/chips/overview) · [Specs](https://m3.material.io/components/chips/specs) · [Guidelines](https://m3.material.io/components/chips/guidelines) · [Accessibility](https://m3.material.io/components/chips/accessibility)

---

## Composition Pattern

Chips use a **compound component** pattern. Content is children, never props:

```tsx
import { Chip } from 'react-native-material-design/ui/chips';
import { Icon } from 'react-native-material-design/ui/icon';
import { Text } from 'react-native-material-design/ui/text';

<Chip type="filter" defaultSelected>
  <Icon selectedName="check" />
  <Text>Walking</Text>
</Chip>;
```

`Chip` gives a bare `Icon` and `Text` inside it their color, size and typography through the [`Content`](../building-blocks/ambients.md#content) ambient, and its own parts read its state from context (`useChip()`). No part reads its siblings: the container carries 7dp of horizontal padding, and the label and the avatar carry their own margins, so a chip with a leading icon, an avatar or a trailing icon takes the spec's padding with no child scanning.

A chip with a trailing icon puts it in `ChipTrailing`:

```tsx
<Chip type="input">
  <Text>Ada</Text>
  <ChipTrailing>
    <Icon name="close" />
  </ChipTrailing>
</Chip>
```

### Sub-components

- `Chip` is the root. It owns selection and renders `Pressable` → `Surface` → `StateLayer`.
- `ChipAvatar` is a leading 24dp circular image, for input chips.
- `ChipTrailing` is the trailing slot, whose `Icon` takes the trailing icon color. It is part of the chip's one press target, not an action of its own.
- `ChipGroup` is a wrapping row of chips, 8dp apart, that can own the selection.

The leading icon is a bare `Icon` (18dp), and the label a bare `Text`: `label-large`, one line, 8dp horizontal margin. `ChipAvatar` and `ChipTrailing` must be used inside a `Chip`. Using them outside throws `<Chip> sub-component used outside of <Chip>.`

---

## Props

### ChipProps

- `type`: `'assist' | 'filter' | 'input' | 'suggestion'`, default `'assist'`. Filter and input chips are selectable.
- `elevation`: `'flat' | 'elevated'`, default `'flat'`. The spec has no elevated input chip, so a dev warning fires for one.
- `disabled`: `boolean`, default `false`.
- `value`: `string`. Keys the chip in the selection of the `ChipGroup` it sits in. A dev warning fires outside a group that manages selection.
- `selected`: controlled selected state. Wins over the group.
- `defaultSelected`: initial state when uncontrolled and outside a group.
- `onSelectedChange`: called with the next state when a press changes it. The group's handler runs after this one.
- `style`: the root `Pressable`. `containerStyle`: the inner `Surface`.

`type`, `elevation` and `disabled` fall back to a `Defaults` ambient before the built-in default. Every other `PressableProps` entry passes through to the root; `speed` is `"fast"` and `hitSlop` is `{ top: 8, bottom: 8 }` unless overridden. `selected`, `defaultSelected` and `onSelectedChange` on an assist or suggestion chip warn in dev and do nothing.

### The icon and the label

A chip takes an `Icon` as its leading icon and a `Text` as its label. `selectedName` is drawn while the chip is selected, and an `Icon` with only a `selectedName` renders nothing until then. A filter chip's checkmark is `<Icon selectedName="check" />`, and a filter chip with its own icon is `<Icon name="stars" selectedName="check" />`. A prop or a `style` on either wins over what the chip gives it. M3 keeps a chip label on one line and under 20 characters; `numberOfLines` on the `Text` changes the limit.

### ChipAvatarProps

Extends `ImageProps`. The image sits in a 24dp circle (radius 12, static) with a −4dp start margin, which makes the spec's 4dp start padding, and the label's margin gives the 8dp after it. Use it instead of a leading `Icon`. It is hidden from the accessibility tree and dims to 0.38 when the chip is disabled.

### ChipTrailingProps

`children` only: a bare `Icon`.

### ChipGroupProps

Takes the selection props shared with `ButtonGroup` (`selectionMode`, `required`, `value`, `defaultValue`, `onValueChange`, from `SelectionGroupInput`), plus:

- `type`, `elevation`, `disabled`: set as the `chip` entry of `Defaults` for the chips inside. A chip's own prop wins.
- `accessibilityLabel`, `testID`: for the row. A single-selection group is a `radiogroup`, which should have a label.
- `style`: the row.

`value` is a string in single mode (`null` for none) and an array in multi mode. Without a `selectionMode` each chip keeps its own state.

---

## Types

| Type         | Selectable | Elevated | Outline (flat, unselected) | Selected container   |
| ------------ | ---------- | -------- | -------------------------- | -------------------- |
| `assist`     | no         | yes      | `outlineVariant`           | —                    |
| `filter`     | yes        | yes      | `outlineVariant`           | `secondaryContainer` |
| `input`      | yes        | no       | `outlineVariant`           | `secondaryContainer` |
| `suggestion` | no         | yes      | `outlineVariant`           | —                    |

Elevated unselected chips fill with `surfaceContainerLow`; elevated selected chips with `secondaryContainer`. The container is 32dp high with an 8dp corner (`small`). The border is always 1dp wide and transparent when there is no outline, so selecting never moves the content, and the padding takes the outline off so the measurements still hold from the container edge.

### Colors

| Type         | Label                                   | Leading icon (unselected / selected)         | State layer (unselected / selected)            |
| ------------ | --------------------------------------- | -------------------------------------------- | ---------------------------------------------- |
| `assist`     | `onSurface`                             | `primary`                                    | `onSurface`                                    |
| `filter`     | `onSurfaceVariant` / `onSecondaryContainer` | `primary` / `onSecondaryContainer`       | `onSecondaryContainer` / `onSurfaceVariant`    |
| `input`      | `onSurfaceVariant` / `onSecondaryContainer` | `onSurfaceVariant` / `primary`           | `onSurfaceVariant` / `onSecondaryContainer`    |
| `suggestion` | `onSurfaceVariant`                      | `primary`                                    | `onSurfaceVariant`                             |

The trailing icon is `onSurfaceVariant`, and `onSecondaryContainer` when a filter or input chip is selected. The filter state layer colors are not swapped by mistake: the spec's pressed tokens swap them.

---

## Internal Architecture

```
Pressable                          ← gestures, interaction progress (speed "fast")
  └─ Surface                       ← 8dp shape, elevation, focus ring
      ├─ StateLayer                ← press/hover/focus tint, disabled container fill
      └─ EdgesAmbient (reset)
          └─ SelectionAmbient      ← the chip's selected state
              └─ ContentAmbient    ← icon size and color, label style, dimmed
                  └─ ChipProvider  ← type, elevation, selected, disabled
                      ├─ ChipAvatar / Icon
                      ├─ Text
                      └─ ChipTrailing
```

`Surface` is the only container for shape, elevation and focus ring. All interaction animation runs on the UI thread through the building blocks, without a React re-render. A press on a filter or input chip re-renders it when its selection changes.

### Elevation

An elevated chip rests at level 1 and lifts to 2 on hover, returns to 1 on press and lifts to 4 while dragged (`draggable` passes through to `Pressable`). A flat chip, and any disabled chip, rests at 0 with no elevation interactions. Chips have no shape morph: the spec has no pressed shape for them.

---

## Selection and ChipGroup

`Chip` resolves `selected` as the prop, then the `ChipGroup` above (through `value`), then a `Selection` ambient, then the uncontrolled state, with `useToggleState` from `src/utilities/selection.ts`. Both `onSelectedChange` handlers run on a change, the chip's first.

```tsx
<ChipGroup type="filter" selectionMode="single" required value={view} onValueChange={setView}>
  <Chip value="day"><Icon selectedName="check" /><Text>Day</Text></Chip>
  <Chip value="week"><Icon selectedName="check" /><Text>Week</Text></Chip>
</ChipGroup>
```

`ChipGroup` follows the `RadioButtonGroup` pattern: `useSelectionGroup`, its own optional context that `Chip` reads, and `useSelectionItem` in the chip. It resets `Selection` for its content. A single-selection group is a `radiogroup` to a screen reader and its chips are radios. To scroll instead of wrap, put the group in a horizontal `ScrollView`.

### Ambients for children

`Chip` resets `Edges` for its children and does not reset `Defaults`. It replaces `Selection` with its own resolved state (`{ selected }` on a filter or input chip, empty otherwise), which an `Icon` reads for `selectedName` and a custom child through `useSelection()`. It publishes `Content`, and `ChipTrailing` publishes it again with the trailing icon color.

---

## Disabled State

- The container fill is `StateLayer`'s disabled overlay (`onSurface` at 0.12) for elevated and selected chips.
- A flat unselected chip has no fill: its outline is `onSurface` at 0.12. RN cannot style a border's opacity apart from its view, so the opacity is folded into the border color (`withOpacity`, for `#rrggbb` scheme colors; another format keeps full opacity). The border keeps its geometry, so the outline does not move when the chip is disabled.
- Label and icons are `onSurface` at `theme.state.disabledContent`, and the avatar dims the same way.
- Elevation drops to 0, and presses are ignored.

---

## Accessibility

- An assist or suggestion chip is `accessibilityRole="button"`. A filter or input chip is a `checkbox`, or a `radio` inside a single-selection `ChipGroup`, with `accessibilityState.checked`.
- `checked` is passed through `accessibilityState` only. React Native Web 0.21.4 reads `aria-checked` or `accessibilityChecked`, not `accessibilityState`, so a `checkbox` or `radio` chip gets no `aria-checked` on web. This follows from the library source and has not been checked in a browser.
- The label text names the chip. A chip with no `Text` and no `accessibilityLabel` warns in dev. The dev composition checks also warn for an avatar together with a leading icon, an avatar on a chip that is not an input chip, a trailing icon on an assist or suggestion chip, and a chip in a selecting group with no `value`. They read a chip's direct children only, so parts wrapped in a component of the consumer's own are not seen, and a chip built that way needs an `accessibilityLabel` to silence the first.
- An `Icon` in a chip and the avatar are hidden from the accessibility tree.
- The 32dp container gets 8dp of vertical `hitSlop` to reach 48dp.
- Web keyboard activation and the focus ring come from `Pressable` and `Surface`.

---

## Not Covered

- The spec asks for an independent 48dp target on a trailing remove or menu icon. The trailing icon here is part of the chip's one press target.
- Input chip editing, reordering between fields and expansion are not provided. `draggable` passes through to `Pressable`.
- The checkmark appears with no layout animation.

<!-- docs-sync: 71ea67db016a -->
