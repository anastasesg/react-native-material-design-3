# Button Group — Implementation Reference

> M3 Button Groups place buttons side by side and give them shared spacing, corners and selection. This document describes the library's `ButtonGroup` implementation, its API surface, how it reaches the buttons inside it, and how it maps to the M3 spec.

Source: [`src/components/ui/button-group.tsx`](../../src/components/ui/button-group.tsx) · Example screen: [`example/app/(main)/components/button-groups.tsx`](../../example/app/(main)/components/button-groups.tsx)

M3 Spec: [Overview](https://m3.material.io/components/button-groups/overview) · [Specs](https://m3.material.io/components/button-groups/specs) · [Guidelines](https://m3.material.io/components/button-groups/guidelines) · [Accessibility](https://m3.material.io/components/button-groups/accessibility)

---

## Composition Pattern

A group holds bare [`Button`](./button.md)s and [`IconButton`](./icon-button.md)s. Give each a `value` when the group manages selection:

```tsx
import { Button } from 'react-native-material-design-3/ui/button';
import { ButtonGroup } from 'react-native-material-design-3/ui/button-group';
import { Text } from 'react-native-material-design-3/ui/text';

<ButtonGroup variant="connected" size="large" selectionMode="single" value={view} onValueChange={setView}>
  <Button value="day" variant="tonal">
    <Text>Day</Text>
  </Button>
  <Button value="week" variant="tonal">
    <Text>Week</Text>
  </Button>
</ButtonGroup>;
```

The group never reads its children, and they never read the group. It puts what the buttons aim at in a [scope](../building-blocks/scope.md) (`SeamScope`, in `src/components/custom/seam-scope.tsx`), and each `Button` or `IconButton` inside wraps itself in a slot that registers there, so it knows where it sits. That is why the buttons carry no `toggle`, no `size` and no corner props.

- `ButtonGroup` provides `Defaults` for `button` and `iconButton` (`size`, `shape`, `disabled`, and for icon buttons `style` and `hitSlop`), and the scope with the corners per position, the selection and the layout.
- The slot of each button publishes one host frame with `edges` (the corners for its position, unless an explicit `edges` is already set) and `selection` (its selected state, when the group manages one). In a standard group it also publishes `holdWidth`.

Any child that is not a `Button` or `IconButton` (a `View`, a `Text`) does not register, so it does not count for position. A component of your own that renders a `Button` works.

---

## Props

### ButtonGroupProps

| Prop             | Type                              | Default      | Description                                                                                           |
| ---------------- | --------------------------------- | ------------ | ----------------------------------------------------------------------------------------------------- |
| `variant`        | `'standard' \| 'connected'`       | `'standard'` | Standard spaces buttons by size. Connected joins them 2dp apart and shapes the corners that touch      |
| `size`           | `'xsmall' \| 'small' \| 'medium' \| 'large' \| 'xlarge'` | `'medium'` | Size of every button inside, through `Defaults`. A prop on a button wins |
| `shape`          | `'rounded' \| 'square'`           | `'rounded'`  | Shape of every button inside, through `Defaults`. In a connected group it is also the outer corner     |
| `disabled`       | `boolean`                         | `false`      | Disables every button inside, through `Defaults`                                                       |
| `selectionMode`  | `'single' \| 'multi'`             | —            | The group owns selection and every button becomes a toggle. Omit it and each button owns its own state |
| `required`       | `boolean`                         | `false`      | With a mode: pressing the last selected item does nothing                                              |
| `value`          | `string \| null` / `string[]`     | —            | Controlled selection: one item or `null` for `'single'`, a list for `'multi'`                          |
| `defaultValue`   | `string \| null` / `string[]`     | none         | Initial selection for uncontrolled usage                                                               |
| `onValueChange`  | `(value) => void`                 | —            | Called with the selected item (`null` when it was deselected) or the list of selected items            |
| `style`          | `StyleProp<ViewStyle>`            | —            | Style for the row                                                                                      |

The selection props are a union on `selectionMode`, so `value`, `defaultValue` and `onValueChange` take the single or the multi type to match, and the compiler rejects a list for `'single'`.

### `value` on the buttons

`Button` and `IconButton` take an optional `value`: a string that identifies the button in the group's selection, unique within the group. It does nothing outside a group (a `__DEV__` warning says so), and a group that manages selection warns about a button without one.

---

## Variants

### Standard

A row with a gap per size, hugging its content. The gap is the M3 padding that keeps a 48dp target between buttons:

| Size                                  | Gap  |
| ------------------------------------- | ---- |
| `xsmall`                              | 18dp |
| `small`                               | 12dp |
| `medium` / `large` / `xlarge`         | 8dp  |

A press changes widths, as the spec asks. The pressed item widens by 15% of its own width (`md.comp.button-group.standard.<size>.pressed.item.width.multiplier`, the same at every size), and its immediate neighbours give that width up, half each, so the row keeps its width. A pressed first or last item has one neighbour, which gives up all of it. Items further away do not move. The spring is the fast spatial one the spec names, which the pressed button's `Pressable` already drives, so the group adds none of its own. Only a press changes widths: selection changes a button's shape, and the spec gives no width for it.

A neighbour gets narrower through its padding, not its content: the label or icon keeps its width and stays centered. The loss is capped at what the padding can give, so a content never ends up wider than its button.

The width is animated as a layout property on purpose, because neighbours must reflow as the pressed item grows. At rest an item's width is `auto`, so it hugs its content and a changed label still fits.

An `IconButton` in a standard group follows the same rule. The group sets its `Defaults` to drop the 48dp root box (a `style` that clears the minimum width and height and stretches the container to the item) and gives the touch target back as a `hitSlop` on every side (8dp at `xsmall`, 4dp at `small`). The spec's gap (18 and 12dp) is wide enough that neighbouring targets do not overlap. The container is then the item, so it widens when pressed and narrows beside a pressed button like a `Button`, and the visible gap is the spec's gap. A `hitSlop` on the button replaces the default.

### Connected

A row that spans its container, with a 2dp gap and every item sharing the width. Only the corners that touch a neighbour change shape:

| Size       | Inner corner at rest | Inner corner pressed |
| ---------- | -------------------- | -------------------- |
| `xsmall`   | `xsmall` (4dp)       | `xsmall` (4dp)       |
| `small`    | `small` (8dp)        | `xsmall` (4dp)       |
| `medium`   | `small` (8dp)        | `xsmall` (4dp)       |
| `large`    | `large` (16dp)       | `medium` (12dp)      |
| `xlarge`   | `largeIncreased` (20dp) | `large` (16dp)    |

The rest column is the spec's corner radius per size. The pressed column is kept from the previous implementation, because the spec text gives no pressed corner. At `xsmall` the two are equal, so an extra small connected group has no visible press morph at its seams.

The outer corners are a pill in a `'rounded'` group and the inner rest corner in a `'square'` one, in every state, so a press never changes them. A selected item takes a pill inner corner as well, so a selected item in a rounded group is a full pill. An item alone has no seam and takes the outer corner on every side.

An `IconButton` keeps its touch target as a 48dp root box around a smaller container at `xsmall` and `small`, which would leave neighbours 18dp or 10dp apart, and it keeps its container at its natural width inside a wider item. A connected group therefore sets `Defaults` for its icon buttons: a `style` that clears the root's minimum width and height and stretches the container to the item, and a vertical `hitSlop` (8dp at `xsmall`, 4dp at `small`) that gives the 48dp target back. The touch target is vertical only, so it never covers a neighbour. A `hitSlop` on the button replaces the default, and a `style` on the button adds to it.

---

## Selection

Set `selectionMode` and the group owns which items are selected, by `value`:

```tsx
// Single: one item at a time. `required` keeps one selected.
<ButtonGroup variant="connected" selectionMode="single" required value={view} onValueChange={setView}>…</ButtonGroup>

// Multi: any number. `onValueChange` receives every selected item.
<ButtonGroup variant="connected" selectionMode="multi" defaultValue={['bold']} onValueChange={setFormats}>…</ButtonGroup>
```

The state comes from `useSelectionGroup`, the public [selection group](../building-blocks/ambients.md#selection-groups) hook. Every button's slot then publishes a [`selection`](../building-blocks/ambients.md#selection) in its host frame for its button, with `selected` and a handler that reports the press to the group. That is what turns a bare `Button` into a toggle, so the buttons carry no `toggle` prop. A `Button`'s own `toggle`, `selected` or `onSelectedChange` still win over the frame's `selection`, and its own `onSelectedChange` runs first, so a consumer can listen to one button.

- **Single**: pressing an unselected item selects it and deselects the other. Pressing the selected item deselects it, unless `required`, where nothing happens. `onValueChange` receives the item, or `null`.
- **Multi**: pressing toggles the item. With `required` the last selected item cannot be deselected. `onValueChange` receives every selected item, in the order they were selected.
- **Controlled and uncontrolled**: `value` makes the group controlled, and the group calls `onValueChange` for the change a press asked for. `defaultValue` sets the initial selection otherwise.
- **No mode**: the group manages nothing, and each button owns its `toggle` state, or none.

Selection is by `value`, not position, so reordering or inserting an item does not change which one is selected.

With `required`, a button's own `onSelectedChange` still runs when its press would have left nothing selected, because the group refuses the change after the button has reported it. A controlled group keeps showing the selected state, so the button does not visibly change.

A text `Button` cannot be a toggle: in a group with a mode, it warns in `__DEV__` and ignores the request. The spec also advises against text buttons and standard icon buttons in a group, because they have no container.

---

## Internal Architecture

```
ButtonGroup                       ← size, shape, disabled as Defaults; selection state
  └─ SeamScope                    ← buttons register by id, so each knows its position
      └─ View (toolbar)           ← the row, with the gap
          └─ Button / IconButton  ← renders itself inside a SeamSlot when a scope is above
              └─ SeamSlot         ← one HostFrame: edges, selection (and holdWidth in a standard group)
                  └─ View (connected) / StandardSlot (standard)   ← onLayout; the standard one also animates width
                      └─ ButtonBody / IconButtonBody   ← reads Defaults, Edges and Selection
```

A standalone button renders its body directly and allocates nothing for the scope.

### Scope

`createScope` (see [`scope.md`](../building-blocks/scope.md)) gives each item its `position` (`only`, `first`, `middle`, `last`) in logical order, so RTL needs no code here, and its `index` and `count` as shared values. The group passes `{ layout, edges, selection }` as the scope's `shared`; `layout` is `connected` or `standard` (with the `grow` list and the neighbour slack). `edges` holds the corners per position, memoized by the group, because `Surface` keys its shape effects on object identity.

A slot renders its button only once it has registered (`registered` from the scope). Until then its position is `only`, and a button that mounted with all-pill corners would spring to its real seam corners as the group appeared. Registration happens in a layout effect, before the first paint, so nothing is visible in between.

### Edges

An item in a connected group provides, per state:

- `seam`: the sides that touch a neighbour (`end` for the first item, both for a middle one, `start` for the last).
- `inner`: the corner on a seam side, for `rest`, `selected` and `press`.
- `outer`: the corner on the other sides, for the same states.

`Button` and `IconButton` pass these through `applySeam` and `seamInteractions`, so `Surface` animates the morph. See [`ambients.md`](../building-blocks/ambients.md#edges).

### Standard geometry

The group creates one shared value, `grow`: a list with the dp each item is widening by right now, by index. Each `StandardSlot` wraps its button in `DriveInteraction` with progress from `useInteractionProgress()`, so the `Button` inside drives progress the item can read without the button knowing it is in a group.

- **Publishing.** A reaction on the item's own press writes `press × 15% × natural width` into the item's slot of `grow`. Press progress is clamped at 0, so a spring's undershoot on release never makes an item narrower than it is at rest. When the item moves to another index, or unmounts, it clears the slot it leaves.
- **Deriving.** Each item reads `grow` and its own `index` and `count` and returns its width: `natural + its own growth - what its neighbours take`. A neighbour in the middle takes half of the pressed item's growth, a pressed first or last item has one neighbour, which takes all of it. Everything else is `auto`.
- **No owner.** Every press adds to the same list, so a second press while a release is still running blends in with it. There is no hand-over and no jump.
- **The padding gives.** A neighbour never gives up more than its padding can lose (`NEIGHBOUR_SLACK`: 8, 8, 24, 32 and 64dp by size, the smaller of a `Button`'s and an `IconButton`'s). Each item provides a `holdWidth` to its `Button` through its host frame: its natural width while any item is widening, `0` at rest. The button keeps its icon and label row at that width less the padding (`minWidth`), because a label is measured against the container's inner width and would truncate before any `flexShrink` applied. The row overflows into the padding evenly, so the padding on both sides shrinks, never the content. At rest the minimum is off, so the width an item records is the content's own. An icon button has no label to squeeze, so it needs nothing of the kind. While any item is widening, every item has an explicit width, a still one included, because its content row holds a minimum then and an `auto` width would let that minimum make it wider than at rest. If the cap binds, the row grows slightly instead.
- **Natural width.** An item records its width from `onLayout` only while every slot of `grow` is 0, because during a press the widths are the animated ones. The scope's `onLayout` is skipped then too. It is zero until the first layout, which keeps the width `auto`.
- **A fixed width.** A `Button` whose `style` sets a `width` keeps it: it neither widens nor gives up width, and it contributes no growth.

### Frame per slot

Each slot publishes a host frame that replaces the one above it, except that an `edges` already set above the button wins (an empty one does not count), so a group nested inside a button, or a standard group with no selection inside a selecting one, does not inherit the parent's. Each button publishes its own frame for its children: its own `selection` and its [`content`](../building-blocks/ambients.md#content), with no `edges`. `Defaults` is not reset: subtree-wide is the point.

---

## Known Limits

- **Neighbour split.** The spec says neighbours "move and temporarily change width" without saying by how much. Half of the pressed item's growth each, with the row width constant, is this library's reading.
- **Late `ref`.** A slot mounts its button one commit after the group's first render, so a consumer `ref` or `interactionRef` on a button is `null` during the parent's mount effects. It avoids the buttons springing from pill corners to their seam corners as the group appears.
- **A fixed width.** A `style` `width` of `'auto'` counts as fixed, a `style` that changes between renders does not reset the width the slot measured, and a fixed-width item next to a pressed one gives up nothing, so the row grows slightly.
- **A `SplitButton` in a group.** It opens its own scope, so it does not take part in the group's positions or width geometry.
- **Changing `variant` remounts the items.** A standard item and a connected item are different views, so switching the variant at runtime remounts the buttons and drops their uncontrolled state. Pick a variant per group.
- **Fixed neighbours.** The cap on a neighbour's loss is the smaller of a `Button`'s and an `IconButton`'s padding, because the group cannot tell which a child is. A button with more padding gives up less than it could.
- **`holdWidth` reaches only the button of the slot.** It travels in the slot's host frame, which the button replaces for its children, so a `Button` nested inside a group button stands alone and does not hold the width.
- **Geometry is per item.** Each item derives its own width from the shared `grow` list. `motion.md` prefers one derived geometry for the group, but each item's natural width is its own measurement, so the group cannot compute every width once.
- **Minimum width.** The spec asks for a 48dp minimum width at `xsmall` and `small`. The items do not enforce it.

---

## Accessibility

- The row has `accessibilityRole="toolbar"`.
- Each button keeps its own role, label and state. A toggle announces `checked` on native and sets `aria-pressed` on web, from `Button` and `IconButton`.
- The group needs no label of its own. Label each button, and give an icon-only button an `accessibilityLabel`.
- Touch targets, hover, focus and keyboard behavior are the buttons'. See [`button.md`](./button.md#accessibility).

---

## Usage Examples

### Standard

```tsx
<ButtonGroup size="small">
  <Button value="a" variant="filled">
    <Text>Save</Text>
  </Button>
  <Button value="b" variant="outlined">
    <Text>Cancel</Text>
  </Button>
</ButtonGroup>
```

### Icon buttons in a standard group

```tsx
<ButtonGroup size="small">
  <IconButton value="bold" variant="outlined" tooltip="Bold" accessibilityLabel="Bold">
    <Icon name="format_bold" />
  </IconButton>
  <IconButton value="italic" variant="outlined" tooltip="Italic" accessibilityLabel="Italic">
    <Icon name="format_italic" />
  </IconButton>
</ButtonGroup>
```

### Multi-select

```tsx
<ButtonGroup variant="connected" selectionMode="multi" value={formats} onValueChange={setFormats}>
  <Button value="bold" variant="outlined">
    <Text>Bold</Text>
  </Button>
  <Button value="italic" variant="outlined">
    <Text>Italic</Text>
  </Button>
</ButtonGroup>
```

### Your own container

A container the library never shipped is built from the same pieces, because nothing here is privileged:

```tsx
function PillPair({ children }: { children: ReactNode }) {
  const edges = useMemo(() => ({ seam: { end: true }, inner: { rest: 'xsmall', press: 'medium' } }), []);
  return (
    <HostFrame extend value={{ edges }}>
      {children}
    </HostFrame>
  );
}
```

<!-- docs-sync: 3c9bcd328cc0 -->
