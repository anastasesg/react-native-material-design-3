# Icon Button — Implementation Reference

> M3 Icon Buttons enable actions with a single icon tap. This document describes the library's `IconButton` implementation, its API surface, internal architecture, and how it maps to the M3 spec.

Source: [`src/components/ui/icon-button.tsx`](../../src/components/ui/icon-button.tsx) · Example screen: [`example/app/(main)/components/icon-buttons.tsx`](../../example/app/(main)/components/icon-buttons.tsx) · Local spec: [`docs/spec/components/icon-buttons.md`](../spec/components/icon-buttons.md)

Building blocks: [`Pressable`](../building-blocks/pressable.md), [`Surface`](../building-blocks/surface.md), [`StateLayer`](../building-blocks/state-layer.md), [`context-and-hooks`](../building-blocks/context-and-hooks.md). Motion choices are explained in [`docs/stack-playbook.md`](../stack-playbook.md). See also the [Button doc](./button.md).

M3 Spec: [Overview](https://m3.material.io/components/icon-buttons/overview) · [Specs](https://m3.material.io/components/icon-buttons/specs) · [Guidelines](https://m3.material.io/components/icon-buttons/guidelines) · [Accessibility](https://m3.material.io/components/icon-buttons/accessibility)

---

## Composition Pattern

IconButton uses a **compound component** pattern. Instead of passing content via props, consumers place a bare `Icon` inside it:

```tsx
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';

<IconButton variant="filled" onPress={handleClose} accessibilityLabel="Close">
  <Icon name="close" />
</IconButton>;
```

`IconButton` publishes `content` in its [host frame](../building-blocks/ambients.md#content), and the `Icon` takes the icon size for the button's `size`, the content color and the disabled opacity from it, with no prop injection or `cloneElement`. The `Icon` is also hidden from screen readers. A prop on the `Icon` wins over the button, and a `style` applies last. The button publishes no `text` entry, so a `Text` inside it keeps its own typography and color. `IconButton` has no sub-components, context or hook of its own.

The button publishes its own `selection` in its [host frame](../building-blocks/ambients.md) for its children: `{ selected }` on a toggle and empty otherwise. `<Icon selectedName="…">` draws that glyph while the button is selected, and a custom child reads the state through `useSelection()` from `react-native-material-design-3/utilities/selection`. There is no hook for the button's `size`, `variant` or `disabled`.

---

## Props

### IconButtonProps

| Prop               | Type                                                     | Default     | Description                                                          |
| ------------------ | -------------------------------------------------------- | ----------- | -------------------------------------------------------------------- |
| `variant`          | `'filled' \| 'outlined' \| 'standard' \| 'tonal'`        | `'filled'`  | Visual variant — determines container color and border treatment     |
| `size`             | `'xsmall' \| 'small' \| 'medium' \| 'large' \| 'xlarge'` | `'small'`   | Size tier — controls container dimensions, icon size, padding        |
| `shape`            | `'rounded' \| 'square'`                                  | `'rounded'` | Shape style — pill or size-dependent corner radius                   |
| `width`            | `'narrow' \| 'regular' \| 'wide'`                        | `'regular'` | Container width — controls horizontal padding (M3 Expressive)        |
| `disabled`         | `boolean`                                                | `false`     | Disables press events, dims content                                  |
| `toggle`           | `boolean`                                                | `false`     | Enables toggle mode (alternates selected/unselected on press). A `selection` in the host frame turns it on |
| `selected`         | `boolean`                                                | —           | Controlled selected state (only when the button is a toggle)         |
| `defaultSelected`  | `boolean`                                                | `false`     | Initial selected state for uncontrolled toggle                       |
| `onSelectedChange` | `(selected: boolean) => void`                            | —           | Called when toggle state changes                                     |
| `value`            | `string`                                                 | —           | Identifies the button in the selection of the `ButtonGroup` it sits in. Does nothing outside a group (dev warning) |
| `tooltip`          | `string`                                                 | —           | Shortcut for a [plain tooltip](#tooltip). Falls back as `accessibilityLabel` |
| `style`            | `StyleProp<ViewStyle>`                                   | —           | Style applied to the root Pressable (margin, positioning)            |
| `containerStyle`   | `StyleProp<ViewStyle>`                                   | —           | Style for the inner Surface (the visible container)                  |
| `onPress`          | `(e: TapEvent) => void`                                  | —           | Press callback                                                       |

`variant`, `size`, `shape` and `disabled` fall back to a [`Defaults`](#ambients) ambient before the built-in default shown above, and `toggle` and `selected` fall back to the `selection` field of the [host frame](../building-blocks/ambients.md#selection).

`IconButtonProps` extends `Omit<PressableProps, 'disabled'>`, so every other `PressableProps` entry passes through to the root `Pressable` (e.g., `onPressIn`, `onHoverIn`, `onLongPress`, `hitSlop`, `speed`, `scheme`, `gesture`, `interactionRef`). `IconButton` sets `speed="fast"` before spreading, so a consumer `speed` overrides it.

---

## Variants

### Visual Variants (`variant`)

Each variant controls the container color and border treatment:

| Variant    | Container Color             | Border                         |
| ---------- | --------------------------- | ------------------------------ |
| `filled`   | `scheme.primary`            | None                           |
| `outlined` | transparent                 | `scheme.outlineVariant`, 1-3dp |
| `standard` | transparent                 | None                           |
| `tonal`    | `scheme.secondaryContainer` | None                           |

Outlined border width scales with size: 1dp (xsmall/small/medium), 2dp (large), 3dp (xlarge).

Icon colors per variant (non-toggle):

| Variant    | Icon Color                    |
| ---------- | ----------------------------- |
| `filled`   | `scheme.onPrimary`            |
| `outlined` | `scheme.onSurfaceVariant`     |
| `standard` | `scheme.onSurfaceVariant`     |
| `tonal`    | `scheme.onSecondaryContainer` |

### Size Variants (`size`)

| Size     | Container Height | Icon Size | M3 Type               |
| -------- | ---------------- | --------- | --------------------- |
| `xsmall` | 32dp             | 20        | Expressive            |
| `small`  | 40dp             | 24        | Standard + Expressive |
| `medium` | 56dp             | 24        | Expressive            |
| `large`  | 96dp             | 32        | Expressive            |
| `xlarge` | 136dp            | 40        | Expressive            |

Sizes smaller than 48dp get minimum touch target padding via the root `minWidth`/`minHeight`:

- `xsmall` (32dp container): root expands to at least 48×48dp
- `small` (40dp container): root expands to at least 48×48dp

### Width Variants (`width`)

Width controls horizontal padding, making the container narrower or wider than the default square:

| Size   | Narrow | Regular | Wide |
| ------ | ------ | ------- | ---- |
| xsmall | 4dp    | 6dp     | 10dp |
| small  | 4dp    | 8dp     | 14dp |
| medium | 12dp   | 16dp    | 24dp |
| large  | 16dp   | 32dp    | 48dp |
| xlarge | 32dp   | 48dp    | 72dp |

With `width="regular"`, all sizes produce a square container (padding + icon size = container height). An unselected `outlined` button is the exception: its height is fixed and its width is not, so the border adds to the width.

### Shape Variants (`shape`)

| Shape     | Rest corners                   | Press target   |
| --------- | ------------------------------ | -------------- |
| `rounded` | `full` (pill)                  | Size-dependent |
| `square`  | Size-dependent (medium→xlarge) | Size-dependent |

When `toggle` is active and selection is `'selected'`, the shape **inverts**: rounded becomes square and square becomes rounded.

---

## Toggle Mode

Toggle mode turns the icon button into a binary selection control. Enable with `toggle={true}`, or let a `selection` in the host frame above the button do it.

### Controlled vs Uncontrolled

Powered by `useControllableState`, toggle supports both patterns:

```tsx
// Uncontrolled — manages its own state
<IconButton toggle defaultSelected={false} variant="tonal" tooltip="Bookmark" accessibilityLabel="Bookmark">
  <Icon name="bookmark_add" selectedName="bookmark_added" />
</IconButton>

// Controlled — parent manages state
<IconButton toggle selected={isBookmarked} onSelectedChange={setIsBookmarked}
  variant="outlined" tooltip="Bookmark" accessibilityLabel="Bookmark">
  <Icon name="bookmark_add" selectedName="bookmark_added" />
</IconButton>
```

### Toggle Visual Changes

When toggled, the component changes:

1. **Container color** — e.g., filled unselected uses `surfaceContainer` instead of `primary`
2. **Icon color** — changes to match the new container
3. **Shape** — inverts between rounded and square (animated by `Surface`)
4. **State layer color** — switches to the selected variant
5. **Icon name** — an `Icon` with a `selectedName` swaps to it

| Variant    | Unselected Container | Selected Container | Unselected Icon    | Selected Icon      |
| ---------- | -------------------- | ------------------ | ------------------ | ------------------ |
| `filled`   | `surfaceContainer`   | `primary`          | `onSurfaceVariant` | `onPrimary`        |
| `tonal`    | `secondaryContainer` | `secondary`        | `onSecondaryContainer` | `onSecondary`  |
| `outlined` | transparent          | `inverseSurface`   | `onSurfaceVariant` | `inverseOnSurface` |
| `standard` | transparent          | transparent        | `onSurfaceVariant` | `primary`          |

---

## Internal Architecture

### Layer Stack

The IconButton renders this component tree:

```
Pressable                       ← gesture handling, interaction progress context
  └─ Surface                    ← animated corner radii (shape morphing) + focus ring
      ├─ StateLayer             ← interaction feedback overlay (press/hover/focus tint) + disabled overlay
      └─ HostFrame              ← icon size, icon color, dimmed; the button's own selection; no seam, so a nested button never registers as a sibling
          └─ Icon               ← Material Symbol icon
```

The whole tree sits inside the internal `LabelTooltip`, which shows the `tooltip` string.

Unlike `Button`, `IconButton` passes no `elevation` to `Surface` and no `interactions.elevations` — the M3 spec does not define elevation tiers for icon buttons. `Surface` is the only container for shape and focus ring, and it must sit inside the `Pressable` because it reads interaction progress from it.

### Building Block Responsibilities

- `Pressable` ([doc](../building-blocks/pressable.md)): gesture tracking built on the gesture-handler v3 hooks (`useTapGesture`, `useHoverGesture`, `useLongPressGesture`). It emits spring-animated `InteractionProgress` (press/hover/focus/drag, split into `effects` and `spatial`) through context, and exposes the same values to a parent through `interactionRef`. Gesture callbacks run on the UI thread. It also handles web keyboard activation.
- `Surface` ([doc](../building-blocks/surface.md)): animates corner radii between the rest shape and the `interactions.shapes` targets using spatial progress, and draws the keyboard focus ring (3dp outline, `secondary` color, 2dp offset; web only). It also clips content to the rounded shape.
- `StateLayer` ([doc](../building-blocks/state-layer.md)): absolute-positioned overlay that tints based on interaction state. Opacity follows the M3 state opacities: hover 8%, focus 10%, press 10%, drag 16%. Also renders the disabled container overlay.

For the spring tiers and why they are chosen, see [`docs/stack-playbook.md`](../stack-playbook.md) rather than this doc.

### How Interaction Flows

1. User presses → the tap gesture fires `onBegin` on the UI thread
2. `Pressable` spring-animates `press` progress from 0 → 1 (both `effects` and `spatial`)
3. `Surface` reads spatial press progress and interpolates corners toward the pressed shape
4. `StateLayer` reads effects press progress and applies a 10% opacity tint
5. User releases → progress springs back to 0

No React re-renders occur during the interaction. All animation is driven by Reanimated SharedValues on the UI thread.

---

## Shape Morphing

Icon buttons animate their border radius during press interactions (the M3 "squish" effect). `IconButton` passes the rest shape to `Surface` as `shape` and the pressed shape as `interactions.shapes.press`; `Surface` does the animating, including the spring from the old rest shape to the new one when `shape`, `size` or the selection changes.

### Rest Shape Resolution

The rest shape is computed by the module-level helper `getIconButtonRestShapeToken(size, shape, selection)` in `icon-button.tsx`:

| Configuration             | Rest Shape Token | dp Value                                  |
| ------------------------- | ---------------- | ----------------------------------------- |
| `rounded` (any size)      | `full`           | pill (`Surface` caps corners at height/2) |
| `square` + `xsmall/small` | `medium`         | 12dp                               |
| `square` + `medium`       | `large`          | 16dp                               |
| `square` + `large/xlarge` | `xlarge`         | 28dp                               |

Selected toggle buttons invert the shape: `rounded` becomes `square` and vice versa.

### Pressed Shape Targets

The pressed shape is computed by the module-level helper `getIconButtonPressedShapeToken(size)`:

| Size               | Pressed Shape Token | dp Value |
| ------------------ | ------------------- | -------- |
| `large` / `xlarge` | `large`             | 16dp     |
| `medium`           | `medium`            | 12dp     |
| `xsmall` / `small` | `small`             | 8dp      |

---

## Ambients

`IconButton` reads the [`Defaults`](../building-blocks/ambients.md#defaults) ambient and the `edges` and `selection` fields of its [host frame](../building-blocks/ambients.md). With none above it, an icon button behaves exactly as described elsewhere in this document.

### Defaults

`size`, `shape`, `variant` and `disabled` resolve as the prop, then the `Defaults` ambient's `iconButton` entry, then the built-in default:

```tsx
import { Defaults } from 'react-native-material-design-3/utilities/defaults';

<Defaults value={{ iconButton: { variant: 'tonal', size: 'large' } }}>
  <IconButton tooltip="Add" accessibilityLabel="Add">…</IconButton> {/* large, tonal */}
</Defaults>;
```

The entry also takes `standardColor`, a theme color role with no prop on the button. It replaces `onSurfaceVariant` as the icon and state layer color of a `standard` button that is not selected. The other variants, a selected toggle and a disabled icon keep their own color. [`AppbarLeading`](./app-bar.md#ambients), `SearchLeading` and `SearchBack` (see [search](./search.md#ambients)) set it to `onSurface`.

The entry also takes `style` and `hitSlop`. A `hitSlop` prop replaces the default. A `style` default is applied to the root before the button's own `style`, so a consumer's margin adds to it instead of replacing it. A connected [`ButtonGroup`](./button-group.md) sets both: the root's 48dp `minWidth` and `minHeight` would keep the containers of neighbouring icon buttons apart, so the group clears them, stretches the container to fill its item, and returns the touch target as a vertical `hitSlop`.

### Edges

When the `edges` of the host frame mark a seam, the corners on the seam side take the inner corner for each state, and the other sides take the outer corner. The rest shape is the token from `getIconButtonRestShapeToken` through `applySeam`, with the state `selected` for a selected toggle and `rest` otherwise, and the pressed shape and the `hover` and `focus` targets come from `seamInteractions`. A group sets the corners it wants, and the press morph stays.

### Selection

When the `selection` of the host frame sets `selected`, the icon button is a toggle in that state, with no `toggle` prop. `toggle` and `selected` resolve as the prop, then the frame's `selection`, and both `onSelectedChange` handlers run on a press, the button's own first. The resolution is `useToggleState` in `src/utilities/selection.ts`, shared with `Button`.

### Group slot

`IconButton` is a thin outer component around `IconButtonBody`, which is everything documented here. Inside a scope (a `ButtonGroup` or a `SplitButton`), it wraps `IconButtonBody` in a `SeamSlot` from `src/components/custom/seam-scope.tsx`, which registers the button, so it knows its position, and publishes the `edges` and `selection` the body reads in one host frame, unless an explicit `edges` is already set above it (an empty one does not count). Outside a scope the body renders directly. `value` is read by the slot only, with the same dev warnings as `Button`. As with `Button`, the slot mounts the button one commit after the group's first render, so a consumer `ref` is `null` during the parent's mount effects. A `style` with a `width` keeps the button out of a standard group's width geometry. The button's frame has no `seam`, so a button nested inside never registers as a sibling.

### Frame for children

`IconButton` publishes one host frame for its children, which replaces the frame above it, so a seam never reaches a button nested inside it. The frame holds the button's own `content` and `selection` and nothing else, so nothing from above the button reaches its content. A toggle nested inside a toggle button would take the outer state with no change handler and could not change it. Pressables are not nested, so this is not guarded. `IconButton` does not reset `Defaults`.

---

## State Layer Colors

The state layer color depends on variant and selection state:

| Variant    | None (non-toggle)      | Unselected             | Selected           |
| ---------- | ---------------------- | ---------------------- | ------------------ |
| `filled`   | `onPrimary`            | `onSurfaceVariant`     | `onPrimary`        |
| `tonal`    | `onSecondaryContainer` | `onSecondaryContainer` | `onSecondary`      |
| `outlined` | `onSurfaceVariant`     | `onSurfaceVariant`     | `inverseOnSurface` |
| `standard` | `onSurfaceVariant`     | `onSurfaceVariant`     | `primary`          |

The color is chosen by the module-level helper `getIconButtonStateLayerColor(variant, selection)` and passed to `StateLayer`. A [`Defaults`](#defaults) `standardColor` replaces it on a `standard` button that is not selected.

State layer opacities follow the M3 system tokens: hover 8% (`theme.state.hover`), focus 10% (`theme.state.focus`), press 10% (`theme.state.pressed`), drag 16% (`theme.state.dragged`).

---

## Disabled State

When `disabled={true}`:

- All variant-applied `backgroundColor` is cleared
- `StateLayer` renders a disabled container overlay at 10% opacity (`DISABLED_STATE_LAYER_OPACITY = 0.1`), which differs from the system default of 12%
- Icon color changes to `onSurface` at `theme.state.disabledContent` opacity (0.38), in every variant and selection
- Press events are suppressed (both at the `Pressable` level and in `handlePress`)

Exception: disabled outlined buttons retain `borderColor: scheme.outlineVariant` at full opacity (per M3 spec).

---

## Tooltip

M3 asks every icon button for a tooltip that describes its action. There are two ways to add one. Use one of them, not both.

### The `tooltip` prop

A string for a plain [`Tooltip`](./tooltips.md), which keeps the tree shallow:

1. The button is wrapped in a plain tooltip through the internal `LabelTooltip`. The wrapper adds no view, so the button lays out as it does without one, inside a `ButtonGroup` too
2. The text is shown on a long press, or on hover and keyboard focus on web
3. If `accessibilityLabel` is not provided, `tooltip` is used as the fallback label
4. If both `accessibilityLabel` and `tooltip` are provided, the tooltip becomes `accessibilityHint`

Leaving the prop out does not warn by itself. An icon button with neither `accessibilityLabel` nor `tooltip` does.

### Your own tooltip

For a rich or customized tooltip, leave the prop out and wrap the button. The tooltip then does not name the button for a screen reader, so give it an `accessibilityLabel`.

```tsx
<Tooltip>
  <TooltipTrigger asChild>
    <IconButton accessibilityLabel="Settings">
      <Icon name="settings" />
    </IconButton>
  </TooltipTrigger>
  <TooltipView offset={8}>
    <TooltipSupportingText>Settings</TooltipSupportingText>
  </TooltipView>
</Tooltip>
```

---

## Accessibility

### Roles and States

- `accessibilityRole="button"` — always, even for toggle buttons (`"togglebutton"` has no native equivalent on iOS/Android and silently falls back to a plain View, losing button semantics)
- `accessibilityState.disabled` — reflects the `disabled` prop
- `accessibilityState.checked` — native only, set when toggle is active, reflecting current selection. VoiceOver and TalkBack announce `checked` reliably on `role="button"`, while `selected` is ambiguous.
- `aria-pressed` — web only, set when toggle is active. React Native Web 0.21.4 does not read `accessibilityState`, and `aria-selected` would be wrong for a button.
- An `Icon` inside the button is hidden from the accessibility tree (`aria-hidden`) so screen readers don't announce the icon glyph name as a separate element alongside the button label. Pass `aria-hidden={false}` to expose it

### Touch Targets

Minimum 48dp touch target ensured via `minWidth`/`minHeight` on the root:

- `xsmall` (32dp container): root expands to at least 48×48dp
- `small` (40dp container): root expands to at least 48×48dp
- `medium`+ containers already exceed 48dp

### Keyboard Navigation (Web)

All of this lives in `Pressable` and `Surface`; `IconButton` adds nothing of its own.

- **Tab** navigates to the button (`Pressable` sets `tabIndex={0}`; disabled buttons get `tabIndex={-1}`)
- **Space / Enter** activates the button. A shared-value guard in `Pressable` prevents the double-fire issue where browsers generate a synthetic click after `keyup` on `role="button"` elements.
- **Focus ring** is rendered by `Surface` as a 3dp `secondary`-colored outline with 2dp offset. The browser's native focus outline is suppressed (set to `transparent`, not `none`, so Windows High Contrast mode can still override it).

### Dev Warnings

In `__DEV__` mode, warnings fire for the following. They are written inline in the component body, so they repeat on every render until the prop is fixed:

- Missing `accessibilityLabel` and `tooltip` (icon-only buttons need a label)
- Using `selected`, `defaultSelected`, or `onSelectedChange` without `toggle={true}` or a `selection` in the host frame
- A toggle with a direct `Icon` child that has no `selectedName` (no visual selection feedback). A wrapped icon is not checked

---

## Styling

### Unistyles Variants

The stylesheet uses unistyles variants for conditional styling. `IconButton` calls `useVariants` once:

```tsx
styles.useVariants({ size, variant, width, selection, disabled });
```

This activates the matching variant styles from the `root` and `content` style definitions. Compound variants handle cross-variant combinations (e.g., width×size padding, outlined border width scaling, toggle selection colors).

The icon has no stylesheet here. The button passes a theme color role through `Content`, its [state layer color](#state-layer-colors) or `onSurface` when disabled, and `Icon` resolves it in its own stylesheet.

### Style Override Points

| Prop              | Target                               |
| ----------------- | ------------------------------------ |
| `style`           | Root `Pressable` wrapper             |
| `containerStyle`  | Inner `Surface` (the visible button) |
| `style` on `Icon` | The icon, applied last               |

---

## Exports

```tsx
// Component
export { IconButton };

// Types
export type {
  IconButtonProps,
  IconButtonSize,
  IconButtonShape,
  IconButtonVariant,
  IconButtonWidth,
};

// IconButtonSelection is also exported — it's the derived tri-state ('none' | 'selected' | 'unselected')
// computed internally from toggle + selected. Consumers don't set it directly.
export type { IconButtonSelection };
```

---

## Differences from Button

| Aspect               | Button                                  | IconButton                                   |
| -------------------- | --------------------------------------- | -------------------------------------------- |
| Content              | `Icon` and `Text`                       | `Icon` only (no `text` entry in `Content`)   |
| Elevation            | `Surface` `elevation` with hover lift   | None (no `elevation` passed to `Surface`)    |
| Variants             | filled, elevated, tonal, outlined, text | filled, outlined, standard, tonal            |
| Width                | N/A (content-driven)                    | narrow / regular / wide (padding-controlled) |
| Touch target         | `hitSlop` on smaller sizes              | `minWidth`/`minHeight` on root               |
| `restShape` override | Supported                               | Not supported                                |
| `interactionShapes`  | Supported (pass `{}` to disable)        | Not supported                                |
| Reads                | `Defaults`, frame `edges` and `selection` | `Defaults`, frame `edges` and `selection`  |
| Inside a group       | `interactionShapes` and `restShape` can opt out of the group's corners | No opt-out: the group's corners and press morph always apply |
| `React.memo`         | Wrapped                                 | Not wrapped                                  |

---

## Usage Examples

All examples assume `IconButton` from `react-native-material-design-3/ui/icon-button` and `Icon` from `react-native-material-design-3/ui/icon`.

### Basic Variants

```tsx
<IconButton variant="filled" onPress={handleClose} tooltip="Close" accessibilityLabel="Close">
  <Icon name="close" />
</IconButton>

<IconButton variant="outlined" tooltip="Settings" accessibilityLabel="Settings">
  <Icon name="settings" />
</IconButton>

<IconButton variant="standard" tooltip="More options" accessibilityLabel="More">
  <Icon name="more_vert" />
</IconButton>

<IconButton variant="tonal" tooltip="Share" accessibilityLabel="Share">
  <Icon name="share" />
</IconButton>
```

### Toggle Icon Button

```tsx
// Uncontrolled
<IconButton toggle defaultSelected={false} variant="filled" tooltip="Bookmark" accessibilityLabel="Bookmark">
  <Icon name="bookmark_add" selectedName="bookmark_added" />
</IconButton>

// Controlled
<IconButton toggle selected={isBookmarked} onSelectedChange={setIsBookmarked}
  variant="outlined" tooltip="Bookmark" accessibilityLabel="Bookmark">
  <Icon name="bookmark_add" selectedName="bookmark_added" />
</IconButton>
```

### Expressive Sizes

```tsx
<IconButton size="xlarge" shape="square" variant="tonal" tooltip="Play" accessibilityLabel="Play">
  <Icon name="play_arrow" />
</IconButton>
```

### Width Variants

```tsx
<IconButton width="wide" variant="filled" tooltip="Add" accessibilityLabel="Add">
  <Icon name="add" />
</IconButton>

<IconButton width="narrow" variant="outlined" tooltip="Edit" accessibilityLabel="Edit">
  <Icon name="edit" />
</IconButton>
```

### Inside ButtonGroup

Put bare icon buttons in the group and give each a `value` when the group manages selection. See [`button-group.md`](./button-group.md). A connected group sets `Defaults` for its icon buttons so their containers sit flush (see [Defaults](#defaults)).

```tsx
import { ButtonGroup } from 'react-native-material-design-3/ui/button-group';
import { Icon } from 'react-native-material-design-3/ui/icon';

<ButtonGroup size="small" selectionMode="multi">
  <IconButton value="bold" variant="outlined" tooltip="Bold" accessibilityLabel="Bold">
    <Icon name="format_bold" />
  </IconButton>
  <IconButton value="italic" variant="outlined" tooltip="Italic" accessibilityLabel="Italic">
    <Icon name="format_italic" />
  </IconButton>
  <IconButton value="underline" variant="outlined" tooltip="Underline" accessibilityLabel="Underline">
    <Icon name="format_underlined" />
  </IconButton>
</ButtonGroup>
```

<!-- docs-sync: f32de56c1866 -->
