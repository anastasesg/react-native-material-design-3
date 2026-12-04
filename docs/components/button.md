# Button — Implementation Reference

> M3 Buttons prompt most actions in a UI. This document describes the library's `Button` implementation, its API surface, internal architecture, and how it maps to the M3 spec.

Source: [`src/components/ui/button.tsx`](../../src/components/ui/button.tsx) · Example screen: [`example/app/(main)/components/buttons.tsx`](../../example/app/(main)/components/buttons.tsx) · Local spec: [`docs/spec/components/buttons.md`](../spec/components/buttons.md)

Building blocks: [`Pressable`](../building-blocks/pressable.md), [`Surface`](../building-blocks/surface.md), [`StateLayer`](../building-blocks/state-layer.md), [`context-and-hooks`](../building-blocks/context-and-hooks.md). Motion choices are explained in [`docs/stack-playbook.md`](../stack-playbook.md).

M3 Spec: [Overview](https://m3.material.io/components/buttons/overview) · [Specs](https://m3.material.io/components/buttons/specs) · [Guidelines](https://m3.material.io/components/buttons/guidelines) · [Accessibility](https://m3.material.io/components/buttons/accessibility)

---

## Composition Pattern

Button uses a **compound component** pattern. Instead of passing content via props, consumers place a bare `Icon` and `Text` inside it as children:

```tsx
import { Button } from 'react-native-material-design-3/ui/button';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { Text } from 'react-native-material-design-3/ui/text';

<Button variant="filled" size="medium" onPress={handleSave}>
  <Icon name="save" />
  <Text>Save</Text>
</Button>;
```

`Button` publishes `content` in its [host frame](../building-blocks/ambients.md#content), and the `Icon` and `Text` take their size, color and typography from it, with no prop injection or `cloneElement`. It has no sub-components, context or hook of its own. `Button` and its inner `ButtonBody` are wrapped in `React.memo`.

### What the content takes

| Part   | From the button                                                                                              |
| ------ | ------------------------------------------------------------------------------------------------------------ |
| `Icon` | The size for the button's `size`, the content color, the disabled opacity. It is hidden from screen readers  |
| `Text` | The `variant` and `size` for the button's `size`, the content color, the disabled opacity, a one-line limit  |

A prop on the `Icon` or `Text` wins over the button, and a `style` applies last. A `variant` or `size` on the `Text` therefore leaves the M3 type scale for that button size.

### Selection in the content

The button publishes its own `selection` in its [host frame](../building-blocks/ambients.md) for its children: `{ selected }` on a toggle and empty otherwise. `<Icon selectedName="…">` draws that glyph while the button is selected, and a custom child reads the state through `useSelection()` from `react-native-material-design-3/utilities/selection`. There is no hook for the button's `size`, `variant` or `disabled`.

### Ordering

The `Icon` must appear **before** the `Text` in JSX order (icon-leading per M3 spec). The container uses `flexDirection: 'row'`, so this produces icon-left in LTR and icon-right in RTL automatically. A dev warning fires if the icon comes after the label.

---

## Props

### ButtonProps

| Prop                | Type                                                        | Default     | Description                                                            |
| ------------------- | ----------------------------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| `variant`           | `'filled' \| 'elevated' \| 'tonal' \| 'outlined' \| 'text'` | `'filled'`  | Visual variant — determines container color, elevation, and border     |
| `size`              | `'xsmall' \| 'small' \| 'medium' \| 'large' \| 'xlarge'`    | `'small'`   | Size tier — controls padding, gap, typography, corner radii            |
| `shape`             | `'rounded' \| 'square'`                                     | `'rounded'` | Shape style — pill or size-dependent corner radius                     |
| `disabled`          | `boolean`                                                   | `false`     | Disables press events, dims content, removes the default elevation     |
| `toggle`            | `boolean`                                                   | `false`     | Enables toggle mode (M3 Expressive). Ignored on `'text'` variant (dev warning). A `selection` in the host frame turns it on |
| `selected`          | `boolean`                                                   | —           | Controlled selected state (only when the button is a toggle)           |
| `defaultSelected`   | `boolean`                                                   | `false`     | Initial selected state for uncontrolled toggle                         |
| `onSelectedChange`  | `(selected: boolean) => void`                               | —           | Called when toggle state changes                                       |
| `restShape`         | `ShapeSpec`                                                 | auto        | Override the rest (unpressed) shape: a shape token or a per-corner object |
| `interactionShapes` | `InteractionShapes`                                         | auto        | Override per-interaction target shapes. Pass `{}` to disable morphing  |
| `elevation`         | `ElevationLevel \| SharedValue<number>`                     | auto        | Elevation level (0–5). SharedValue enables smooth animation            |
| `style`             | `StyleProp<ViewStyle>`                                      | —           | Style applied to the root Pressable                                    |
| `containerStyle`    | `StyleProp<ViewStyle>`                                      | —           | Style for the inner Surface (the visible button)                       |
| `accessibilityHint` | `string`                                                    | —           | Additional context for screen readers                                  |
| `value`             | `string`                                                    | —           | Identifies the button in the selection of the `ButtonGroup` it sits in. Does nothing outside a group (dev warning) |
| `onPress`           | `(e: TapEvent) => void`                                     | —           | Press callback                                                         |

`variant`, `size`, `shape` and `disabled` fall back to a [`Defaults`](#ambients) ambient before the built-in default shown above, and `toggle` and `selected` fall back to the [`selection`](#selection) field of the host frame. `restShape` and `interactionShapes` are computed from size, shape and selection, then adjusted by the `edges` field of the host frame when the button sits beside a sibling.

`ButtonProps` extends `Omit<PressableProps, 'disabled' | 'style'>`, so every other `PressableProps` entry passes through to the root `Pressable` (e.g., `onPressIn`, `onHoverIn`, `onLongPress`, `hitSlop`, `speed`, `scheme`, `gesture`, `interactionRef`). `Button` sets `speed="fast"` before spreading, so a consumer `speed` overrides it. The `elevation` default is level 1 for `elevated` and 0 otherwise, and a disabled `elevated` button defaults to 0.

---

## Variants

### Visual Variants (`variant`)

Each variant controls the container color, elevation behavior, and border treatment:

| Variant    | Container Color              | Resting Elevation | Hover Elevation | Border                         |
| ---------- | ---------------------------- | ----------------- | --------------- | ------------------------------ |
| `filled`   | `scheme.primary`             | 0                 | 1               | None                           |
| `elevated` | `scheme.surfaceContainerLow` | 1                 | 2               | None                           |
| `tonal`    | `scheme.secondaryContainer`  | 0                 | 1               | None                           |
| `outlined` | transparent                  | 0                 | 0               | `scheme.outlineVariant`, 1-3dp |
| `text`     | transparent                  | 0                 | 0               | None                           |

Outlined border width scales with size: 1dp (xsmall/small/medium), 2dp (large), 3dp (xlarge).

Label and icon colors per variant (non-toggle):

| Variant    | Label/Icon Color              |
| ---------- | ----------------------------- |
| `filled`   | `scheme.onPrimary`            |
| `elevated` | `scheme.primary`              |
| `tonal`    | `scheme.onSecondaryContainer` |
| `outlined` | `scheme.onSurfaceVariant`     |
| `text`     | `scheme.primary`              |

### Size Variants (`size`)

| Size     | Min Height | Gap  | Padding (V×H) | Icon Size | Typography     | M3 Type               |
| -------- | ---------- | ---- | ------------- | --------- | -------------- | --------------------- |
| `xsmall` | 32dp       | 8dp  | 6×12          | 20        | label/large    | Expressive            |
| `small`  | 40dp       | 8dp  | 10×16         | 20        | label/large    | Standard + Expressive |
| `medium` | 56dp       | 8dp  | 16×24         | 24        | title/medium   | Expressive            |
| `large`  | 96dp       | 12dp | 32×48         | 32        | headline/small | Expressive            |
| `xlarge` | 136dp      | 16dp | 48×64         | 40        | headline/large | Expressive            |

Sizes smaller than 48dp get automatic `hitSlop` to meet the 48dp minimum touch target:

- `xsmall` (32dp): +8dp each side
- `small` (40dp): +4dp each side

### Shape Variants (`shape`)

| Shape     | Rest corners                   | Press target   |
| --------- | ------------------------------ | -------------- |
| `rounded` | `full` (pill)                  | Size-dependent |
| `square`  | Size-dependent (medium→xlarge) | Size-dependent |

When `toggle` is active and selection is `'selected'`, the shape **inverts**: rounded becomes square and square becomes rounded.

---

## Toggle Mode

Toggle mode turns the button into a binary selection control. Enable with `toggle={true}`, or let a [`selection`](#selection) in the host frame above the button do it. It is not supported on the `text` variant: a `__DEV__` warning fires and toggle is ignored, so selection stays `'none'`.

### Controlled vs Uncontrolled

Powered by `useControllableState`, toggle supports both patterns:

```tsx
// Uncontrolled — manages its own state
<Button toggle defaultSelected={false}>
  <Icon name="bookmark_add" selectedName="bookmark_added" />
  <Text>Save</Text>
</Button>

// Controlled — parent manages state
<Button toggle selected={isSaved} onSelectedChange={setIsSaved}>
  <Icon name="bookmark_add" selectedName="bookmark_added" />
  <Text>Save</Text>
</Button>
```

### Toggle Visual Changes

When toggled, the component changes:

1. **Container color** — e.g., filled unselected uses `surfaceContainer` instead of `primary`
2. **Label/icon color** — changes to match the new container
3. **Shape** — inverts between rounded and square
4. **State layer color** — switches to the selected variant

| Variant    | Unselected Container  | Selected Container | Unselected Label/Icon  | Selected Label/Icon |
| ---------- | --------------------- | ------------------ | ---------------------- | ------------------- |
| `filled`   | `surfaceContainer`    | `primary`          | `onSurfaceVariant`     | `onPrimary`         |
| `elevated` | `surfaceContainerLow` | `primary`          | `primary`              | `onPrimary`         |
| `tonal`    | `secondaryContainer`  | `secondary`        | `onSecondaryContainer` | `onSecondary`       |
| `outlined` | transparent           | `inverseSurface`   | `onSurfaceVariant`     | `inverseOnSurface`  |
| `text`     | N/A (not supported)   | —                  | —                      | —                   |

---

## Internal Architecture

### Layer Stack

The Button renders this component tree:

```
Pressable                       ← gesture handling, interaction progress context
  └─ Surface                    ← animated corner radii (shape morphing), elevation shadow, focus ring
      ├─ StateLayer              ← interaction feedback overlay (press/hover/focus tint) + disabled overlay
      └─ HostFrame               ← icon size, text style, content color, dimmed; the button's own selection; no seam, so a nested button never registers as a sibling
          ├─ Icon                ← Material Symbol icon
          └─ Text                ← label
```

`Surface` is the only container for shape, elevation and focus ring. `Button` never hand-rolls shadow or clip views, and it must sit inside the `Pressable` because `Surface` reads interaction progress from it.

### Building Block Responsibilities

- `Pressable` ([doc](../building-blocks/pressable.md)): gesture tracking built on the gesture-handler v3 hooks (`useTapGesture`, `useHoverGesture`, `useLongPressGesture`). It emits spring-animated `InteractionProgress` (press/hover/focus/drag, split into `effects` and `spatial`) through context, and exposes the same values to a parent through `interactionRef`. Gesture callbacks run on the UI thread. It also handles web keyboard activation.
- `Surface` ([doc](../building-blocks/surface.md)): renders two views, an outer one that casts the platform shadow and an inner one that clips content. Both animate the same corner radii. It morphs corners between the rest shape and the `interactions.shapes` targets using spatial progress, blends `interactions.elevations` using effects progress, and draws the keyboard focus ring (3dp outline, `secondary` color, 2dp offset; web only).
- `StateLayer` ([doc](../building-blocks/state-layer.md)): absolute-positioned overlay that tints based on interaction state. Opacity follows the M3 state opacities: hover 8%, focus 10%, press 10%, drag 16%. Also renders the disabled container overlay.

For the spring tiers and why they are chosen, see [`docs/stack-playbook.md`](../stack-playbook.md) rather than this doc.

### How Interaction Flows

1. User presses → the tap gesture fires `onBegin` on the UI thread
2. `Pressable` spring-animates `press` progress from 0 → 1 (both `effects` and `spatial`)
3. `Surface` reads spatial press progress and interpolates corners toward the pressed shape
4. `StateLayer` reads effects press progress and applies a 10% opacity tint
5. `Surface` reads effects hover progress (and press progress for `elevated`) and interpolates elevation per `interactions.elevations`
6. User releases → progress springs back to 0

No React re-renders occur during the interaction. All animation is driven by Reanimated SharedValues on the UI thread.

---

## Shape Morphing

Buttons animate their border radius during press interactions (the M3 "squish" effect). `Button` passes the rest shape to `Surface` as `shape` and the pressed shape as `interactions.shapes.press`; `Surface` does the animating. When `shape`, `size` or the selection changes, `Surface` springs from the old rest shape to the new one.

### Rest Shape Resolution

The rest shape is computed by the module-level helper `getRestShapeToken(size, shape, selection)` in `button.tsx`:

| Configuration             | Rest Shape Token | dp Value                                       |
| ------------------------- | ---------------- | ---------------------------------------------- |
| `rounded` (any size)      | `full`           | pill (`Surface` caps corners at height/2)      |
| `square` + `xsmall/small` | `medium`         | 12dp                               |
| `square` + `medium`       | `large`          | 16dp                               |
| `square` + `large/xlarge` | `xlarge`         | 28dp                               |

Selected toggle buttons invert the shape: `rounded` becomes `square` and vice versa.

### Pressed Shape Targets

The pressed shape is computed by the module-level helper `getPressedShapeToken(size)`:

| Size               | Pressed Shape Token | dp Value |
| ------------------ | ------------------- | -------- |
| `large` / `xlarge` | `large`             | 16dp     |
| `medium`           | `medium`            | 12dp     |
| `xsmall` / `small` | `small`             | 8dp      |

### Overriding Shape

```tsx
// Custom rest shape
<Button restShape="medium">...</Button>

// Custom press and hover shapes
<Button interactionShapes={{ press: 'small', hover: 'large' }}>...</Button>

// Disable all shape morphing
<Button interactionShapes={{}}>...</Button>
```

An explicit `restShape` or `interactionShapes` is used as given and ignores any `edges` in the host frame above the button.

---

## Ambients

`Button` reads the [`Defaults`](../building-blocks/ambients.md#defaults) ambient and the `edges` and `selection` fields of its [host frame](../building-blocks/ambients.md). With none above it, a button behaves exactly as described elsewhere in this document.

### Defaults

`size`, `shape`, `variant` and `disabled` resolve as the prop, then the `Defaults` ambient's `button` entry, then the built-in default. The entry also takes `containerStyle`, which is applied before the button's own `containerStyle`, and `hitSlop`, which a `hitSlop` prop replaces.

```tsx
import { Defaults } from 'react-native-material-design-3/utilities/defaults';

<Defaults value={{ button: { size: 'large', variant: 'tonal' } }}>
  <Button>…</Button> {/* large, tonal */}
  <Button size="small">…</Button> {/* small, tonal: the prop wins */}
</Defaults>;
```

The DEV warnings and the `content` the button publishes use the resolved values.

### Slot fields

A group slot gives the one `Button` inside it two more things through its host frame, not through `Defaults`, so they never reach a button nested inside:

- `holdWidth`, which has no prop: a shared value with the button's width at rest while a group is moving its buttons, and `0` otherwise. With it set, `Button` wraps its children in a row whose `minWidth` is that width less the horizontal padding on both sides, plus 1dp, so a button narrowed by a pressed neighbour loses width from its padding and the label never truncates. A `flexShrink` on the label cannot do this, because Yoga measures a child against the container's inner width before it shrinks anything. A standard `ButtonGroup` provides it, and a standalone button still ellipsizes a long label in a narrow parent.
- `slot`, the box of the button for its position: a `containerStyle` that is applied before the button's own `containerStyle` and wins over a `Defaults` one, and a `hitSlop` that wins over a `Defaults` one. A `hitSlop` prop replaces both. A split button sets it per half for the paddings and the vertical touch target.

### Edges

When the `edges` of the host frame mark a seam, the corners on the seam side take the inner corner for each state, and the other sides take the outer corner. The rest shape is the token from `getRestShapeToken` through `applySeam`, with the state `selected` for a selected toggle and `rest` otherwise, and the interaction shapes come from `seamInteractions`. It sets `hover` and `focus` targets only when the edges name corners for them, and they start from the rest shape with the seam applied. A container that wraps a button in `<HostFrame extend value={{ edges }}>` therefore controls how its corners meet the neighbour without `Button` knowing the container.

### Selection

When the `selection` of the host frame sets `selected`, the button is a toggle in that state, with no `toggle` prop. `toggle` and `selected` resolve as the prop, then the frame's `selection`, then the default, and both `onSelectedChange` handlers run on a press, the button's own first. The text variant still cannot toggle: the dev warning fires and the request is ignored. The resolution is `useToggleState` in `src/utilities/selection.ts`, shared with `IconButton`.

### Group slot

`Button` is a thin outer component around `ButtonBody`, which is everything documented here. Inside a scope (a `ButtonGroup` or a `SplitButton`), `Button` wraps `ButtonBody` in a `SeamSlot` from `src/components/custom/seam-scope.tsx`. The slot registers the button with the scope, so it knows its position, and publishes the `edges` and `selection` the body reads, and a `holdWidth` and a `slot` when the group has them, unless an explicit `edges` is already set above the button (an empty one does not count). In a standard group it also animates the item's width. Outside a scope the body renders directly and nothing extra is allocated. A `style` with a `width` makes the button opt out of the width geometry. `value` is read by the slot only: it keys the button in the group's selection, and a dev warning fires when it is set outside a `ButtonGroup`, or in one that manages no selection (and when a selecting group's button has none).

The slot mounts the button only once it has registered, which is one commit after the group's first render. A consumer `ref` or `interactionRef` on a button in a group is therefore `null` during the parent's mount effects, and set from the next commit. A standalone button is unaffected.

The button's frame has no `seam`, so a `Button` or `IconButton` nested inside one never registers as a sibling of it.

### Frame for children

`Button` publishes one host frame for its children, which replaces the frame above it, so a seam applies to the button's own container and never to a button or icon button nested inside it. The frame holds the button's own `content` and `selection` and nothing else, so nothing from above the button reaches its content. A toggle nested inside a toggle button would take the outer state with no change handler and could not change it. Pressables are not nested, so this is not guarded. `Button` does not reset `Defaults`.

---

## State Layer Colors

The state layer color depends on variant and selection state:

| Variant    | None                   | Unselected             | Selected           |
| ---------- | ---------------------- | ---------------------- | ------------------ |
| `filled`   | `onPrimary`            | `onSurfaceVariant`     | `onPrimary`        |
| `elevated` | `primary`              | `primary`              | `onPrimary`        |
| `tonal`    | `onSecondaryContainer` | `onSecondaryContainer` | `onSecondary`      |
| `outlined` | `onSurfaceVariant`     | `onSurfaceVariant`     | `inverseOnSurface` |
| `text`     | `primary`              | `onSurfaceVariant`     | N/A                |

State layer opacities follow the M3 system tokens: hover 8% (`theme.state.hover`), focus 10% (`theme.state.focus`), press 10% (`theme.state.pressed`), drag 16% (`theme.state.dragged`).

---

## Disabled State

When `disabled={true}`:

- Variant-applied `backgroundColor` and `borderColor` are cleared, except that a disabled unselected `filled` or `elevated` toggle keeps its `surfaceContainer` or `surfaceContainerLow` background, and a disabled `outlined` button keeps an `outlineVariant` border
- `StateLayer` renders a disabled container overlay at 10% opacity (`BUTTON_DISABLED_CONTAINER_OPACITY = 0.1`), which differs from the system default of 12%
- Label and icon colors change to `onSurface` at `theme.state.disabledContent` opacity, in every variant and selection
- The default elevation drops to 0 and the hover and press elevation changes are removed. An explicit `elevation` prop is kept
- Press events are suppressed

Exception: disabled outlined buttons retain `borderColor: scheme.outlineVariant` at full opacity (per M3 spec).

---

## Accessibility

### Roles and States

- `accessibilityRole="button"` — always, even for toggle buttons (`"togglebutton"` has no native equivalent on iOS/Android and silently falls back)
- `accessibilityState.disabled` — reflects the `disabled` prop
- `accessibilityState.checked` — set on **native** platforms (iOS/Android) when toggle is active. VoiceOver announces "checked/not checked" and TalkBack announces toggle state reliably for `checked`. Not used on web.
- `aria-pressed` — set on **web** for toggle buttons. This is the correct ARIA semantic for toggles (`aria-selected` would be wrong for a button role). React Native Web 0.21.4 does not read `accessibilityState`, so `aria-pressed` is set explicitly.
- An `Icon` inside the button is hidden from the accessibility tree (`aria-hidden`) so screen readers don't announce the icon name as a separate element alongside the label text. Pass `aria-hidden={false}` to expose it.

### Touch Targets

Minimum 48dp touch target ensured via `hitSlop`:

- `xsmall` (32dp container): 8dp hit slop on each side → 48dp total
- `small` (40dp container): 4dp hit slop on each side → 48dp total
- `medium`+ containers already exceed 48dp

Consumer-supplied `hitSlop` overrides these defaults — the library never fights an explicit override.

### Keyboard Navigation (Web)

All of this lives in `Pressable` and `Surface`; `Button` adds nothing of its own.

- **Tab** navigates to the button (`Pressable` sets `tabIndex={0}`; disabled buttons get `tabIndex={-1}`)
- **Space / Enter** activates the button. A shared-value guard in `Pressable` prevents the double-fire issue where browsers generate a synthetic click after `keyup` on `role="button"` elements.
- **Focus ring** is rendered by `Surface` as a 3dp `secondary`-colored outline with 2dp offset. The browser's native focus outline is suppressed (set to `transparent`, not `none`, so Windows High Contrast mode can still override it).

### Dev Warnings

In `__DEV__` mode, warnings fire for:

- Icon-only buttons without `accessibilityLabel`
- More than one `Icon` in the same button
- An `Icon` placed after the `Text` (should be leading)
- Using `toggle` with `text` variant (not supported per M3 spec)
- Using `selected`, `defaultSelected`, or `onSelectedChange` without `toggle={true}` or a `selection` in the host frame

The child checks look at the direct children only, and find them by the `displayName` `Icon` or `Text`.

---

## Styling

### Unistyles Variants

The stylesheet uses unistyles variants for conditional styling. `Button` calls `useVariants` once, with all four axes:

```tsx
styles.useVariants({ size, variant, selection, disabled });
```

This activates the matching variant styles of the `container` style. Compound variants handle cross-variant combinations (e.g., outlined border width scaling with size, toggle selection colors).

### Content color

The content has no stylesheet in `Button`. The button passes a theme color role through `Content`: the state layer color of the variant and selection, or `onSurface` when disabled. `Icon` and `Text` resolve the role in their own stylesheets, so a theme change reaches them. Typography and icon size come from the size lookup tables.

### Style Override Points

| Prop                        | Target                               |
| --------------------------- | ------------------------------------ |
| `style`                     | Root `Pressable` wrapper             |
| `containerStyle`            | Inner `Surface` (the visible button) |
| `style` on `Icon` or `Text` | That icon or label, applied last     |

---

## Exports

```tsx
// Component
export { Button };

// Types
export type { ButtonProps, ButtonSize, ButtonShape, ButtonVariant };

// ButtonSelection is also exported — it's the derived tri-state ('none' | 'selected' | 'unselected')
// computed internally from toggle + selected. Consumers don't set it directly.
export type { ButtonSelection };
```

---

## Usage Examples

All examples assume `Button` from `react-native-material-design-3/ui/button`, `Icon` from `react-native-material-design-3/ui/icon` and `Text` from `react-native-material-design-3/ui/text`.

### Basic Variants

```tsx
<Button variant="filled" onPress={handleSave}>
  <Icon name="save" />
  <Text>Save</Text>
</Button>

<Button variant="outlined">
  <Text>Cancel</Text>
</Button>

<Button variant="text">
  <Text>Learn more</Text>
</Button>
```

### Icon-Only Button

```tsx
<Button variant="tonal" accessibilityLabel="Add to favorites">
  <Icon name="favorite" />
</Button>
```

### Toggle Button

```tsx
<Button toggle defaultSelected={false} variant="outlined">
  <Icon name="bookmark_add" selectedName="bookmark_added" />
  <Text>Save</Text>
</Button>
```

### Expressive Sizes

```tsx
<Button size="xlarge" shape="square" variant="tonal">
  <Icon name="play_arrow" />
  <Text>Play</Text>
</Button>
```

### Custom Shape Override

```tsx
<Button restShape="medium" interactionShapes={{}}>
  <Text>Flat corners</Text>
</Button>
```

### Animated Elevation

```tsx
import { useSharedValue } from 'react-native-reanimated';

const elevation = useSharedValue(1);

<Button variant="elevated" elevation={elevation}>
  <Text>Hoverable</Text>
</Button>;
```

<!-- docs-sync: 6b5d1f779fb5 -->
