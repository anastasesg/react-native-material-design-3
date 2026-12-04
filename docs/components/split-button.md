# Split Button — Implementation Reference

> M3 Split Buttons combine a primary action with a secondary menu trigger in a single component. This document describes the library's `SplitButton` implementation, its API surface, internal architecture, and how it maps to the M3 spec.

Source: [`src/components/ui/split-button.tsx`](../../src/components/ui/split-button.tsx) · Example screen: [`example/app/(main)/components/split-buttons.tsx`](../../example/app/(main)/components/split-buttons.tsx)

M3 Spec: [Overview](https://m3.material.io/components/split-button/overview) · [Specs](https://m3.material.io/components/split-button/specs) · [Guidelines](https://m3.material.io/components/split-button/guidelines) · [Accessibility](https://m3.material.io/components/split-button/accessibility)

---

## Composition Pattern

The split button is a bare [`Button`](./button.md) for the primary action and a `SplitButtonTrailing` for the menu trigger, inside a `SplitButton`:

```tsx
import { Button } from 'react-native-material-design-3/ui/button';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { SplitButton, SplitButtonTrailing } from 'react-native-material-design-3/ui/split-button';
import { Text } from 'react-native-material-design-3/ui/text';

<SplitButton variant="filled" size="medium" onOpenChange={setMenuOpen}>
  <Button onPress={handleSave}>
    <Icon name="save" />
    <Text>Save</Text>
  </Button>
  <SplitButtonTrailing accessibilityLabel="More save options" />
</SplitButton>;
```

The leading half is a plain `Button` and knows nothing of the split button. `SplitButton` sets what it aims at (see [`ambients.md`](../building-blocks/ambients.md) and [`scope.md`](../building-blocks/scope.md)):

- `Defaults` gives both halves `size`, `variant` and `disabled`, and pins `shape: 'rounded'`, so an ancestor `Defaults` asking for square buttons cannot reach the pill halves.
- A scope the two buttons register in gives each its corners (`Edges`) and its split paddings and hit slop (`slot`), by position: the first button is the leading half, the last is the trailing one.
- Context gives the chevron and the trailing half the `open` state.

State flows through `createComponentContext`. `useSplitButton()` returns `{ size, variant, disabled, open, setOpen, trailingProps }`, and must be called inside a `SplitButton`, or it throws:

```
<SplitButton> sub-component used outside of <SplitButton>.
```

### Sub-components

| Component              | Purpose                                                                                   |
| ---------------------- | ----------------------------------------------------------------------------------------- |
| `SplitButton`          | Root: non-pressable View, owns the open state, provides context, the scope and `Defaults` |
| `SplitButtonTrailing`  | The menu trigger: a `Button` whose press toggles `open`, with the `expanded` accessibility state and a chevron by default. Use it as the second child |
| `SplitButtonChevron`   | The trailing half's icon: a `keyboard_arrow_down` `Icon` sized per `size`, rotating 180° while `open`. `SplitButtonTrailing` renders it unless it has children |

The leading half's content is a bare `Icon` and `Text`, as in any [`Button`](./button.md). The split button makes neither half a toggle, so an `Icon`'s `selectedName` has no effect.

### The trailing half

`SplitButtonTrailing` is a bare `Button` made ready, so the leading half can stay bare. It reads `trailingProps` from `useSplitButton()` and applies them: the press toggles `open` and then calls your `onPress`, `accessibilityState` is `{ expanded, disabled }`, and on iOS `accessibilityHint` is "Expanded" or "Collapsed" (VoiceOver does not always announce `expanded` for `role="button"`). `Button` spreads its props after its own accessibility state, so a caller passing `accessibilityState` replaces it and must carry `disabled`, as the wrapper does. Its `children` replace the default `SplitButtonChevron`, for example to wrap the chevron in a `Badge`.

The same `trailingProps` are returned by `useSplitButton()` for a menu trigger of your own: spread them onto a `Button` inside the split button, with a `SplitButtonChevron` as its content, and it behaves the same way.

### Two-Half Architecture

Unlike `Button` (where the root is the Pressable), `SplitButton`'s root is a non-pressable `View` that lays out two independently pressable halves side-by-side with a 2dp gap. Each half is its own `Button`, with its own gesture handling, shape morphing, and state layer. Each sits in a slot `View` that registers it with the scope.

---

## Props

### SplitButtonProps

| Prop           | Type                                                     | Default    | Description                                                        |
| -------------- | -------------------------------------------------------- | ---------- | ------------------------------------------------------------------ |
| `variant`      | `'filled' \| 'elevated' \| 'tonal' \| 'outlined'`        | `'filled'` | Visual variant — determines container color, elevation, and border |
| `size`         | `'xsmall' \| 'small' \| 'medium' \| 'large' \| 'xlarge'` | `'small'`  | Size tier — controls padding, corner radii, icon size, typography  |
| `disabled`     | `boolean`                                                | `false`    | Disables both halves — prevents presses, dims content              |
| `open`         | `boolean`                                                | —          | Controlled open state of the menu the trailing half opens          |
| `defaultOpen`  | `boolean`                                                | `false`    | Initial open state for uncontrolled usage                          |
| `onOpenChange` | `(open: boolean) => void`                                | —          | Called when the open state changes, on each press of the trailing half |
| `style`        | `StyleProp<ViewStyle>`                                   | —          | Style applied to the root View container                           |

Plus a `ref` and all other `ViewProps` (except `style`, which is narrowed to `StyleProp<ViewStyle>`).

### SplitButtonTrailingProps

Every `ButtonProps` field except `size`, `variant`, `shape`, `elevation`, the toggle props and `value`, which the split button owns or has no use for. `onPress` runs after the toggle. `containerStyle` adds to the split padding, and `hitSlop` replaces the vertical-only values in [Touch Targets](#touch-targets). `restShape` and `interactionShapes` replace the computed ones, so a consumer can set its own corners. `children` replaces the chevron. `accessibilityLabel` falls back to "More options" with a `__DEV__` warning.

The leading half takes the full `ButtonProps` the same way: `size`, `variant`, `shape` and `disabled` come from the split button unless a prop says otherwise. A `value` has no effect on either half: the scope of a split button manages no selection, and a dev warning says so.

### SplitButtonChevronProps

Extends `IconProps` minus `size`, `name` and `selectedName`, which are controlled internally. There is no `name`: the M3 spec says "The trailing button should always have the expand and collapse icon. Avoid modifying the icon."

### Icon and label

The leading half takes a bare `Icon` and `Text` (see [`button.md`](./button.md#what-the-content-takes)). Icon size and label typography follow the split button's `size`.

---

## Variants

### Visual Variants (`variant`)

Each variant controls the container color, elevation behavior, and border treatment. Both halves share the same variant.

| Variant    | Container Color              | Resting Elevation | Hover Elevation | Border                  |
| ---------- | ---------------------------- | ----------------- | --------------- | ----------------------- |
| `filled`   | `scheme.primary`             | 0                 | 1               | None                    |
| `elevated` | `scheme.surfaceContainerLow` | 1                 | 2 (press stays 1) | None                  |
| `tonal`    | `scheme.secondaryContainer`  | 0                 | 1               | None                    |
| `outlined` | transparent                  | 0                 | none            | `scheme.outlineVariant` (1dp) |

Unlike `Button`, split buttons do not have the `'text'` variant.

Label, icon, and trailing chevron colors per variant:

| Variant    | Content Color                 |
| ---------- | ----------------------------- |
| `filled`   | `scheme.onPrimary`            |
| `elevated` | `scheme.primary`              |
| `tonal`    | `scheme.onSecondaryContainer` |
| `outlined` | `scheme.onSurfaceVariant`     |

### Size Variants (`size`)

#### Leading Half

| Size     | Min Height | Padding (Start×End) | Icon Size | Typography     | M3 Type               |
| -------- | ---------- | ------------------- | --------- | -------------- | --------------------- |
| `xsmall` | 32dp       | 12×10               | 20        | label/large    | Expressive            |
| `small`  | 40dp       | 16×12               | 20        | label/large    | Standard + Expressive |
| `medium` | 56dp       | 24×24               | 24        | title/medium   | Expressive            |
| `large`  | 96dp       | 48×48               | 32        | headline/small | Expressive            |
| `xlarge` | 136dp      | 64×64               | 40        | headline/large | Expressive            |

Leading padding uses `paddingStart`/`paddingEnd` (not `paddingHorizontal`) because the outer edge (pill end) typically needs different visual weight than the inner edge adjacent to the split gap. It reaches the `Button` as a `containerStyle`, with `paddingVertical: 0` because `minHeight` sets the height. A consumer `containerStyle` is applied after it.

The icon-label gap (8, 8, 8, 12, 16) and the outlined border width (1, 1, 1, 2, 3) are `Button`'s own values, because the M3 split spec defines neither. Before the composition rewrite both were fixed at 8 and 1 for every size.

#### Trailing Half

| Size     | Min Height | Padding (H) | Chevron Icon Size |
| -------- | ---------- | ----------- | ----------------- |
| `xsmall` | 32dp       | 13          | 22                |
| `small`  | 40dp       | 13          | 22                |
| `medium` | 56dp       | 15          | 26                |
| `large`  | 96dp       | 29          | 38                |
| `xlarge` | 136dp      | 43          | 50                |

Trailing padding is symmetric (`paddingHorizontal`) since it only contains a centered icon. It reaches the `Button` as a `containerStyle` with `paddingVertical: 0`. `IconButton`'s width table does not match these values, which is why the trailing half is an icon-only `Button` and not an `IconButton`.

---

## Open/Close State

`SplitButton` owns an open state that drives the chevron rotation and the trailing half's shape. It supports both controlled and uncontrolled modes via `useControllableState` (`@/hooks/use-controllable-state`):

```tsx
// Uncontrolled: manages its own state, reported through onOpenChange
<SplitButton onOpenChange={(open) => console.log('Menu:', open)}>…</SplitButton>

// Controlled: the parent manages it
<SplitButton open={isMenuOpen} onOpenChange={setIsMenuOpen}>…</SplitButton>
```

Nothing opens a menu by itself: the library has no menu behind it. `open` is the state the consumer's menu follows.

### Open State Visual Changes

When `open` is true:

1. **Chevron rotation**: rotates 180° (points up) via spring animation
2. **Inner corner**: the trailing half's inner corner expands to `'full'` (a complete pill), visually merging with a dropdown below
3. **Vertical offset**: animates from the optical correction value to 0

---

## No Toggle Mode

The leading half used to take `toggle`, which changed only its accessibility state. It is a bare `Button` now, and a `Button` toggle changes its colors and shape, which the M3 split button spec does not define. A split button whose leading action is a toggle sets `accessibilityState` itself (`checked` on native) and `aria-pressed` on web.

---

## Internal Architecture

### Layer Stack

Each half is a `Button`, which follows the component standard (`Pressable` → `Surface` → `StateLayer` + children). The SplitButton renders this component tree:

```
View (root)                           ← non-pressable layout container, 2dp gap
  └─ HostFrame (extend)               ← clears an edges from above, which would win over the scope's
       └─ SeamScope                   ← corners and paddings of each half, by position
            └─ Defaults               ← size, variant, shape, disabled
                 ├─ View (slot)       ← registers the button; first position; publishes its frame
                 │    └─ Button       ← leading half: Pressable → Surface → StateLayer
                 │         ├─ Icon
                 │         └─ Text
                 └─ View (slot)       ← last position
                      └─ SplitButtonTrailing
                           └─ Button       ← trailing half
                                └─ SplitButtonChevron   ← Animated.View: chevron rotation
```

### Building Block Responsibilities

The split button owns no building block. `Button` owns `Pressable`, `Surface` and `StateLayer`; see [`docs/building-blocks/`](../building-blocks/) for [`pressable.md`](../building-blocks/pressable.md), [`surface.md`](../building-blocks/surface.md) and [`state-layer.md`](../building-blocks/state-layer.md).

| Piece           | What It Does                                                                                                                                                                              |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Defaults`      | `SplitButton` sets `size`, `variant`, `shape: 'rounded'` and `disabled` for the buttons below it. |
| Host frame      | The scope's slots publish each half's `edges` (which side touches its sibling and the corner per state, the trailing half's inner corner following `open`) and its `slot` (the `containerStyle` for the split paddings and the `hitSlop`). `Button` reads them and publishes a frame of its own for its children. See [`ambients.md`](../building-blocks/ambients.md). |
| `Button`        | Everything a pressable half needs: gestures, shape morph, state layer, elevation, focus ring, hit slop, disabled appearance and accessibility role.                                     |
| `SplitButtonChevron` | Wraps the chevron icon in an `Animated.View`. Drives a spring-based 180° rotation + vertical offset correction, independent of the shape morphing animation.                                           |

### Two Independent Animation Channels

The trailing half has two animation systems running independently:

1. **Shape morphing** — driven by the `Button`'s `Pressable` interaction progress (SharedValues on UI thread). Corners morph on press/hover/focus.
2. **Chevron rotation** — driven by the `open` state via `useMotionConfig('fast', 'standard')` + `withSpring` (the effects spring). Rotates 0°↔180° with a vertical offset correction for optical centering.

### How Interaction Flows

1. User presses a half → the tap gesture fires `onBegin` on UI thread
2. `Pressable` spring-animates `press` progress from 0 → 1
3. `Surface` reads spatial progress, interpolates inner corners toward the target shapes
4. `StateLayer` reads effects press progress, applies 10% opacity tint
5. `Surface` reads effects progress and interpolates elevation toward the `interactions.elevations` targets (`filled`, `tonal` and `elevated` variants)
6. User releases → progress springs back to 0

No React re-renders occur during the interaction. All animation is driven by Reanimated SharedValues on the UI thread.

---

## Shape Morphing

Split buttons use **asymmetric** corner shapes — outer corners (the pill ends) stay at `'full'` while inner corners (at the split seam) animate during interactions.

### How the Seam Reaches the Button

`splitEdges(side, size, open)` builds an `Edges` value per half: the seam is the `end` side on the leading half and the `start` side on the trailing half (logical sides, so RTL mirrors without extra code), `inner` holds the corner for `rest`, `press`, `hover` and `focus`, and `outer` holds `full` for the same states. `SplitButton` memoizes the pair in the scope's `shared` on `size` and `open` (leading as the first position, trailing as the last), because `Surface` keys its shape effects on object identity. The halves are bare `Button`s: each registers in the scope and takes its `Edges` from it.

A plain `Button` morphs all four corners on press. A split half keeps its outer corners `full` through `outer`, so the halves pass no `interactionShapes`, and only the inner corners change. A consumer `interactionShapes` or `restShape` still replaces the computed one.

While `open`, the trailing half's `Edges` have `full` as the inner corner in every state. The scope's slot always publishes a host frame, so toggling `open` changes only its `edges`: the button does not remount, and the corner morphs.

The paddings and hit slop travel the same way. The scope's `shared` has a `slot` map by position, and each slot publishes its entry, with `containerStyle` and `hitSlop`, in its frame. `Button` applies a slot container style before its own `containerStyle`, and a slot `hitSlop` before a `Defaults` one.

### Inner Corner Rest Shape

The rest shape is computed by `getSplitInnerRestToken(size)`:

| Size                          | Inner Rest Token | dp Value |
| ----------------------------- | ---------------- | -------- |
| `xsmall` / `small` / `medium` | `xsmall`         | 4dp      |
| `large`                       | `small`          | 8dp      |
| `xlarge`                      | `medium`         | 12dp     |

### Inner Corner Pressed Shape

The pressed shape is computed by `getSplitInnerPressedToken(size)`:

| Size               | Inner Pressed Token | dp Value |
| ------------------ | ------------------- | -------- |
| `xsmall`           | `small`             | 8dp      |
| `small` / `medium` | `medium`            | 12dp     |
| `large` / `xlarge` | `largeIncreased`    | 20dp     |

Unlike `Button` (which only morphs on press), split button halves morph on all three interaction states — press, hover, and focus.

### Open State Shape Override

When `open`, the trailing half's inner corner is `'full'`, making it a complete pill. This visually indicates the expanded state and aligns with a dropdown appearing below.

### Overriding Shape

```tsx
// Custom rest shape on the leading half (per-corner object, logical start/end directions)
<Button restShape={{ topStart: 'full', bottomStart: 'full', topEnd: 'medium', bottomEnd: 'medium' }}>…</Button>

// Disable all shape morphing
<Button interactionShapes={{}}>…</Button>
```

---

## Chevron Animation

`SplitButtonChevron` (`keyboard_arrow_down`) rotates 180° when `open` changes.

### Animation Config

- **Spring type**: `useMotionConfig('fast', 'standard')` — reads the theme's motion config for consistent spring parameters
- **Progress**: `expandProgress` SharedValue animates 0→1 (open) or 1→0 (close) via `withSpring`
- **Rotation**: `interpolate(progress, [0, 1], [0, 180])` degrees
- **Vertical offset**: `interpolate(progress, [0, 1], [iconOffset, 0])` — corrects for optical centering

### Vertical Offset Correction

The downward-pointing chevron needs a slight upward nudge (`translateY: negative`) for optical centering because the arrow's visual center of gravity sits below its geometric center. When rotated 180° (pointing up), no offset is needed. The offset scales with size:

| Size     | Offset (dp) |
| -------- | ----------- |
| `xsmall` | -1          |
| `small`  | -1          |
| `medium` | -2          |
| `large`  | -3          |
| `xlarge` | -6          |

---

## State Layer Colors

The state layer color depends on variant only (no selection state, unlike Button):

| Variant    | State Layer Color      |
| ---------- | ---------------------- |
| `filled`   | `onPrimary`            |
| `elevated` | `primary`              |
| `tonal`    | `onSecondaryContainer` |
| `outlined` | `onSurfaceVariant`     |

State layer opacities follow the M3 system tokens: hover 8% (`theme.state.hover`), focus 10% (`theme.state.focus`), press 10% (`theme.state.pressed`), drag 16% (`theme.state.dragged`).

---

## Disabled State

When `disabled={true}` (set on the root `SplitButton`):

- Both halves are disabled simultaneously through `Defaults`; a `disabled` prop on one half overrides it for that half
- All variant-applied `backgroundColor` is cleared
- `StateLayer` renders a disabled container overlay at 10% opacity, matching the M3 spec token `md.comp.split-button.disabled.container.opacity`. This is `Button`'s value for every variant, including `outlined`; before the composition rewrite the `outlined` variant got no overlay
- Content (label, icon, trailing chevron) colors change to `onSurface` at `theme.state.disabledContent` opacity (0.38)
- Elevation drops to 0 (no hover elevation interaction)
- Press events are suppressed

Exception: disabled outlined buttons retain `borderColor: scheme.outlineVariant` at full opacity (per M3 spec).

---

## Accessibility

### Roles and States

- **Root View**: `accessibilityRole="none"` — the root is a layout container, not an interactive element. Each half has its own role.
- **Leading half**: `accessibilityRole="button"` with `accessibilityState={{ disabled }}`, from `Button`.
- **Trailing half**: `accessibilityRole="button"` with `accessibilityState={{ expanded, disabled }}` — the `expanded` state tells screen readers this is a disclosure control. VoiceOver announces: "More options, collapsed/expanded, button". On iOS an `accessibilityHint` of "Expanded"/"Collapsed" supplements it, and on web `aria-expanded` carries the state. `SplitButtonTrailing` sets all of them.
- **Trailing label**: falls back to "More options" when `accessibilityLabel` is not provided. A dev warning encourages a descriptive label (e.g., "More save options").

### Touch Targets

Minimum 48dp touch target ensured via vertical `hitSlop` on each half:

- `xsmall` (32dp container): 8dp top + 8dp bottom → 48dp total
- `small` (40dp container): 4dp top + 4dp bottom → 48dp total
- `medium`+ containers already exceed 48dp

Hit slop is vertical-only (`top`/`bottom`) because the halves are side-by-side and their horizontal extent is determined by content width.

### Keyboard Navigation (Web)

- **Tab** navigates between the two halves (leading first, then trailing in LTR). Note: RTL keyboard focus order reversal is a known TODO.
- **Space / Enter** activates the focused half
- **Focus ring** is rendered by `Surface` as a 3dp `secondary`-colored outline with 2dp offset (web only)

### Dev Warnings

In `__DEV__` mode, warnings fire for:

- The leading half without a `Text` and without an `accessibilityLabel` (icon-only buttons need a label); the warning comes from `Button`
- `SplitButtonTrailing` without an `accessibilityLabel` (should describe the action, e.g., "More save options")
- A `value` on a half (a split button manages no selection)

---

## Styling

### What Is Styled Here

The only stylesheet entry is the root row (`flexDirection: 'row'`, 2dp gap). It sets no `alignSelf`, like `Button`, so the parent decides placement and a centered parent centers it. Colors, borders, elevation, typography and disabled appearance all come from `Button`'s variants. The size paddings are module-level `Record<SplitButtonSize, ViewStyle>` tables that the scope's slots hand to each `Button` as a `slot` `containerStyle`, so the halves carry no split-specific props.

### Style Override Points

| Prop                                              | Target                                        |
| ------------------------------------------------- | --------------------------------------------- |
| `style` on `SplitButton`                          | Root `View` container                         |
| `style` on a half (`Button` or `SplitButtonTrailing`) | That half's `Pressable` wrapper           |
| `containerStyle` on a half                        | That half's `Surface`, after the split padding |
| `style` on a half's `Icon` or `Text`              | That icon or label                            |
| `style` on `SplitButtonChevron`                   | Trailing chevron icon                         |

---

## Exports

```tsx
// Components
export { SplitButton, SplitButtonChevron, SplitButtonTrailing };

// Context hook, for components inside a SplitButton.
// Returns { size, variant, disabled, open, setOpen, trailingProps }.
export { useSplitButton };

// Types
export type {
  SplitButtonProps,
  SplitButtonChevronProps,
  SplitButtonDisclosureProps,
  SplitButtonTrailingProps,
  SplitButtonSize,
  SplitButtonVariant,
};
```

---

## Differences from Button

| Aspect               | Button                                      | SplitButton                                                        |
| -------------------- | ------------------------------------------- | ------------------------------------------------------------------ |
| Root element         | `Pressable` (single interactive area)       | `View` (non-pressable, two independent halves)                     |
| Pressable areas      | 1                                           | 2 (leading + trailing)                                             |
| Content              | `Icon` and `Text`                           | A bare `Button` with `Icon` and `Text`, then a `SplitButtonTrailing` with `SplitButtonChevron` |
| Variants             | filled, elevated, tonal, outlined, text     | filled, elevated, tonal, outlined (no text)                        |
| Shape                | Uniform corners (all same token)            | Asymmetric corners (outer=full, inner=size-based)                  |
| Shape morph triggers | Press only                                  | Press, hover, and focus                                            |
| Toggle               | Full visual toggle (color, shape inversion) | None: the spec defines no toggle state                             |
| Open/close state     | N/A                                         | Owned by the root; trailing half with chevron rotation             |
| Elevation            | filled/tonal hover lift (0→1), elevated (1→2) | same (per half)                                                  |
| Touch target         | `hitSlop` (uniform)                         | `hitSlop` (vertical only, per half)                                |
| `React.memo`         | Wrapped                                     | Not wrapped (each half is a memoized `Button`)                     |

---

## Usage Examples

### Basic Variants

```tsx
<SplitButton variant="filled" onOpenChange={setMenuOpen}>
  <Button onPress={handleSave}>
    <Icon name="save" />
    <Text>Save</Text>
  </Button>
  <SplitButtonTrailing accessibilityLabel="More save options" />
</SplitButton>

<SplitButton variant="outlined">
  <Button onPress={handleAction}>
    <Text>Options</Text>
  </Button>
  <SplitButtonTrailing accessibilityLabel="More options" />
</SplitButton>
```

### Controlled Open State

```tsx
const [menuOpen, setMenuOpen] = useState(false);

<SplitButton variant="filled" open={menuOpen} onOpenChange={setMenuOpen}>
  <Button onPress={handleSave}>
    <Icon name="save" />
    <Text>Save</Text>
  </Button>
  <SplitButtonTrailing accessibilityLabel="More save options" />
</SplitButton>;
```

### Expressive Sizes

```tsx
<SplitButton size="xlarge" variant="tonal">
  <Button onPress={handlePlay}>
    <Icon name="play_arrow" />
    <Text>Play</Text>
  </Button>
  <SplitButtonTrailing accessibilityLabel="More play options" />
</SplitButton>
```

### Trailing with Badge

```tsx
<SplitButtonTrailing accessibilityLabel="More notification options">
  <Badge count={3}>
    <SplitButtonChevron />
  </Badge>
</SplitButtonTrailing>
```

### Disabled

```tsx
<SplitButton variant="filled" disabled>
  <Button onPress={handleSave}>
    <Text>Save</Text>
  </Button>
  <SplitButtonTrailing accessibilityLabel="More save options" />
</SplitButton>
```

### Custom Shape Override

```tsx
<SplitButton variant="tonal">
  <Button
    restShape={{ topStart: 'medium', bottomStart: 'medium', topEnd: 'small', bottomEnd: 'small' }}
    interactionShapes={{}}
    onPress={handleAction}
  >
    <Text>Custom corners</Text>
  </Button>
  <SplitButtonTrailing interactionShapes={{}} accessibilityLabel="More options" />
</SplitButton>
```

<!-- docs-sync: b0af9ac01b9b -->
