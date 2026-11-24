# Split Button — Implementation Reference

> M3 Split Buttons combine a primary action with a secondary menu trigger in a single component. This document describes the library's `SplitButton` implementation, its API surface, internal architecture, and how it maps to the M3 spec.

Source: [`src/components/ui/split-button.tsx`](../../src/components/ui/split-button.tsx) · Example screen: [`example/app/components/split-buttons.tsx`](../../example/app/components/split-buttons.tsx)

M3 Spec: [Overview](https://m3.material.io/components/split-button/overview) · [Specs](https://m3.material.io/components/split-button/specs) · [Guidelines](https://m3.material.io/components/split-button/guidelines) · [Accessibility](https://m3.material.io/components/split-button/accessibility)

---

## Composition Pattern

SplitButton uses a **compound component** pattern. Instead of passing content via props, consumers assemble sub-components as children:

```tsx
import { ButtonIcon, ButtonLabel } from 'react-native-material-design/ui/button';
import { SplitButton, SplitButtonLeading, SplitButtonTrailing } from 'react-native-material-design/ui/split-button';

<SplitButton variant="filled" size="medium">
  <SplitButtonLeading onPress={handleSave}>
    <ButtonIcon name="save" />
    <ButtonLabel>Save</ButtonLabel>
  </SplitButtonLeading>
  <SplitButtonTrailing onOpenChange={setMenuOpen} />
</SplitButton>;
```

State flows from `SplitButton` to the halves via React Context (`createComponentContext` from `@/utilities/create-component-context`). Sub-components call `useSplitButton()` to read parent state — no prop injection or `cloneElement`.

Each half is a [`Button`](./button.md), not a re-implementation of one. The split button only supplies what a plain `Button` cannot know: that it touches a sibling, and the paddings of the split spec. It does that with two ambients (see [`ambients.md`](../building-blocks/ambients.md)): `SplitButton` sets `size` and `variant` for the halves through `Defaults`, and each half provides an `Edges` ambient that marks the seam.

### Sub-components

| Component                 | Purpose                                                                  |
| ------------------------- | ------------------------------------------------------------------------ |
| `SplitButton`             | Root — non-pressable View, provides context (size, variant, disabled) and `Defaults` for `button` |
| `SplitButtonLeading`      | Primary action half — a `Button` with a seam on its end side and optional toggle |
| `SplitButtonTrailing`     | Menu trigger half — an icon-only `Button` with a seam on its start side, chevron rotation and open/close state |
| `SplitButtonTrailingIcon` | Chevron icon — a `ButtonIcon` rendering `keyboard_arrow_down`, sized per parent size. Rendered by default when `SplitButtonTrailing` has no children |

The leading half's content is not split-specific: it is a plain `ButtonIcon` and `ButtonLabel` from [`button.md`](./button.md), sized and colored by the `Button` around them. There are no `SplitButtonIcon` or `SplitButtonLabel` exports. Because the halves never put the `Button` in toggle mode, `ButtonIcon`'s `selectedName` has no effect inside them.

Split sub-components **must** be used inside a `SplitButton`. Using them outside throws:

```
<SplitButton> sub-component used outside of <SplitButton>.
```

### Two-Half Architecture

Unlike `Button` (where the root is the Pressable), `SplitButton`'s root is a non-pressable `View` that lays out two independently pressable halves side-by-side with a 2dp gap. Each half is its own `Button`, with its own gesture handling, shape morphing, and state layer.

---

## Props

### SplitButtonProps

| Prop       | Type                                                     | Default    | Description                                                        |
| ---------- | -------------------------------------------------------- | ---------- | ------------------------------------------------------------------ |
| `variant`  | `'filled' \| 'elevated' \| 'tonal' \| 'outlined'`        | `'filled'` | Visual variant — determines container color, elevation, and border |
| `size`     | `'xsmall' \| 'small' \| 'medium' \| 'large' \| 'xlarge'` | `'small'`  | Size tier — controls padding, corner radii, icon size, typography  |
| `disabled` | `boolean`                                                | `false`    | Disables both halves — prevents presses, dims content              |
| `style`    | `StyleProp<ViewStyle>`                                   | —          | Style applied to the root View container                           |

Plus a `ref` and all other `ViewProps` (except `style`, which is narrowed to `StyleProp<ViewStyle>`).

### SplitButtonLeadingProps

| Prop                | Type                          | Default | Description                                                  |
| ------------------- | ----------------------------- | ------- | ------------------------------------------------------------ |
| `toggle`            | `boolean`                     | `false` | Enables toggle mode on the leading half                      |
| `selected`          | `boolean`                     | —       | Controlled selected state (only when `toggle={true}`)        |
| `defaultSelected`   | `boolean`                     | `false` | Initial selected state for uncontrolled toggle               |
| `onSelectedChange`  | `(selected: boolean) => void` | —       | Called when toggle state changes                             |
| `restShape`         | `ShapeSpec`                   | auto    | Override the rest (unpressed) shape token or per-corner object. An explicit value ignores the seam |
| `interactionShapes` | `SurfaceInteractions['shapes']` | auto  | Override per-interaction target shapes. Pass `{}` to disable |
| `style`             | `StyleProp<ViewStyle>`        | —       | Style applied to the outer Pressable wrapper                 |
| `containerStyle`    | `StyleProp<ViewStyle>`        | —       | Style for the inner Surface (visible container), applied after the size padding |
| `onPress`           | `(e: TapEvent) => void`       | —       | Press callback                                               |

Plus every other `ButtonProps` field except `size`, `variant`, `shape` and `elevation`, which the split button owns (so also `hitSlop`, `speed`, `scheme`, `gesture` and `interactionRef` from `PressableProps`). `hitSlop` defaults to the vertical-only values in [Touch Targets](#touch-targets).

### SplitButtonTrailingProps

| Prop                | Type                      | Default | Description                                                  |
| ------------------- | ------------------------- | ------- | ------------------------------------------------------------ |
| `open`              | `boolean`                 | —       | Controlled open state (fully controlled when provided)       |
| `defaultOpen`       | `boolean`                 | `false` | Initial open state for uncontrolled usage                    |
| `onOpenChange`      | `(open: boolean) => void` | —       | Called when open state changes (on each press)               |
| `restShape`         | `ShapeSpec`               | auto    | Override the rest (unpressed) shape token or per-corner object. An explicit value ignores the seam |
| `interactionShapes` | `SurfaceInteractions['shapes']` | auto | Override per-interaction target shapes. Pass `{}` to disable |
| `style`             | `StyleProp<ViewStyle>`    | —       | Style applied to the outer Pressable wrapper                 |
| `containerStyle`    | `StyleProp<ViewStyle>`    | —       | Style for the inner Surface (visible container), applied after the size padding |
| `onPress`           | `(e: TapEvent) => void`   | —       | Press callback                                               |

Plus every other `ButtonProps` field except `size`, `variant`, `shape`, `elevation` and the toggle props. `children` replaces the default `SplitButtonTrailingIcon` (for example to wrap the chevron in a `Badge`); the chevron rotation is applied to whatever is rendered. `accessibilityState` replaces the half's own `{ expanded, disabled }`, so pass both if you override it.

### SplitButtonTrailingIconProps

Extends `IconProps` (minus `size` and `name`, which are controlled internally).

| Prop   | Type             | Default                 | Description                                       |
| ------ | ---------------- | ----------------------- | ------------------------------------------------- |
| `name` | `MaterialSymbol` | `'keyboard_arrow_down'` | Icon name. Overriding triggers a dev-mode warning |

### Icon and label

The leading half takes `ButtonIcon` and `ButtonLabel` with their own props (`ButtonIconProps`, `ButtonLabelProps`; see [`button.md`](./button.md)). Icon size and label typography follow the split button's `size`, and consumer-supplied typography `variant` and `size` are overridden.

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

## Open/Close State (Trailing)

The trailing half manages an open/close state that controls the chevron rotation and shape. Supports both controlled and uncontrolled modes via `useControllableState` (`@/hooks/use-controllable-state`).

### Controlled vs Uncontrolled

```tsx
// Uncontrolled — manages its own state
<SplitButtonTrailing onOpenChange={(open) => console.log('Menu:', open)} />

// Controlled — parent manages state
<SplitButtonTrailing open={isMenuOpen} onOpenChange={setIsMenuOpen} />
```

### Open State Visual Changes

When `open` is true:

1. **Chevron rotation** — rotates 180° (points up) via spring animation
2. **Inner corners** — expand to `'full'` (trailing becomes a complete pill), visually merging with a dropdown below
3. **Vertical offset** — animates from the optical correction value to 0

---

## Toggle Mode (Leading)

The leading half supports an optional toggle mode via `toggle={true}`. Unlike `Button`, toggle only affects accessibility state (`accessibilityState.checked` on native, `aria-pressed` on web) — the M3 split button spec does not define visual toggle states (no container color change, no shape inversion).

### Controlled vs Uncontrolled

```tsx
// Uncontrolled
<SplitButtonLeading toggle defaultSelected={false} onPress={handleSave}>
  <ButtonIcon name="save" />
  <ButtonLabel>Save</ButtonLabel>
</SplitButtonLeading>

// Controlled
<SplitButtonLeading toggle selected={isSaved} onSelectedChange={setIsSaved}>
  <ButtonIcon name="save" />
  <ButtonLabel>Save</ButtonLabel>
</SplitButtonLeading>
```

---

## Internal Architecture

### Layer Stack

Each half is a `Button`, which follows the component standard (`Pressable` → `Surface` → `StateLayer` + children). The SplitButton renders this component tree:

```
View (root)                           ← non-pressable layout container, 2dp gap, Defaults for button
  ├─ EdgesAmbient (seam: end)
  │    └─ Button                      ← leading half: Pressable → Surface → StateLayer
  │         ├─ ButtonIcon
  │         └─ ButtonLabel
  │
  └─ EdgesAmbient (seam: start)
       └─ Button                      ← trailing half: Pressable → Surface → StateLayer
            └─ Animated.View          ← chevron rotation animation
                 └─ SplitButtonTrailingIcon
```

### Building Block Responsibilities

The split button owns no building block. `Button` owns `Pressable`, `Surface` and `StateLayer`; see [`docs/building-blocks/`](../building-blocks/) for [`pressable.md`](../building-blocks/pressable.md), [`surface.md`](../building-blocks/surface.md) and [`state-layer.md`](../building-blocks/state-layer.md).

| Piece           | What It Does                                                                                                                                                                              |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Defaults`      | `SplitButton` sets `size`, `variant` and `shape: 'rounded'` for the buttons below it, so an ancestor `Defaults` asking for square buttons cannot reach the pill halves. The halves do not accept those props. |
| `Edges`         | Each half marks which side touches its sibling and the inner corner per state. `Button` reads it and resets it for its own children. See [`ambients.md`](../building-blocks/ambients.md). |
| `Button`        | Everything a pressable half needs: gestures, shape morph, state layer, elevation, focus ring, hit slop, disabled appearance and accessibility role.                                     |
| `Animated.View` | Wraps the trailing chevron icon. Drives a spring-based 180° rotation + vertical offset correction, independent of the shape morphing animation.                                           |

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

`splitEdges(side, size, open)` builds an `Edges` value per half: the seam is the `end` side on the leading half and the `start` side on the trailing half (logical sides, so RTL mirrors without extra code), and `inner` holds the corner for `rest`, `press`, `hover` and `focus`. The half memoizes it, because `Surface` keys its shape effects on object identity. `Button` applies the seam to its rest shape (`full`, so the outer corners stay pills).

A plain `Button` morphs all four corners on press. A split half must keep its outer corners `full`, so each half passes `interactionShapes = seamInteractions('full', 'full', edges)`: the same seam applied to a pill, which changes only the inner corners. A consumer `interactionShapes` replaces it.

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

When the trailing half is `open`, its inner corners expand to `'full'`, making the trailing half a complete pill. This visually indicates the expanded state and aligns with a dropdown appearing below.

### Overriding Shape

```tsx
// Custom rest shape on leading half (per-corner object, logical start/end directions)
<SplitButtonLeading restShape={{ topStart: 'full', bottomStart: 'full', topEnd: 'medium', bottomEnd: 'medium' }}>
  ...
</SplitButtonLeading>

// Disable all shape morphing
<SplitButtonLeading interactionShapes={{}}>...</SplitButtonLeading>
<SplitButtonTrailing interactionShapes={{}}>...</SplitButtonTrailing>
```

---

## Chevron Animation

The trailing chevron (`keyboard_arrow_down`) rotates 180° when toggled between collapsed and expanded states.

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

- Both halves are disabled simultaneously via context; a `disabled` prop on one half overrides it for that half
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
- **Leading half**: `accessibilityRole="button"` with `accessibilityState={{ disabled }}`. When `toggle={true}`, native adds `checked` to the state and web sets `aria-pressed` (RN Web maps `selected` to the wrong ARIA attribute).
- **Trailing half**: `accessibilityRole="button"` with `accessibilityState={{ expanded, disabled }}` — the `expanded` state tells screen readers this is a disclosure control. VoiceOver announces: "More options, collapsed/expanded, button". On iOS an `accessibilityHint` of "Expanded"/"Collapsed" supplements it.
- **Trailing label**: Falls back to `"More options"` when `accessibilityLabel` is not provided. A dev warning encourages providing a descriptive label (e.g., "More save options").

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

- Leading half without `ButtonLabel` and without `accessibilityLabel` (icon-only leading buttons need a label); the warning comes from `Button`
- Trailing half without `accessibilityLabel` (should describe the action, e.g., "More save options")
- Using `selected`, `defaultSelected`, or `onSelectedChange` without `toggle={true}` on the leading half
- Overriding `SplitButtonTrailingIcon`'s `name` prop away from `'keyboard_arrow_down'` (M3 spec prohibits modifying the trailing icon)

---

## Styling

### What Is Styled Here

The only stylesheet entry is the root row (`flexDirection: 'row'`, 2dp gap). It sets no `alignSelf`, like `Button`, so the parent decides placement and a centered parent centers it. Colors, borders, elevation, typography and disabled appearance all come from `Button`'s variants. The size paddings are module-level `Record<SplitButtonSize, ViewStyle>` tables passed as `containerStyle`, merged with the consumer's in a `useMemo` so `Button`'s memoization still holds.

### Style Override Points

| Prop                                              | Target                                        |
| ------------------------------------------------- | --------------------------------------------- |
| `style` on `SplitButton`                          | Root `View` container                         |
| `style` on `SplitButtonLeading`                   | Leading `Pressable` wrapper                   |
| `containerStyle` on `SplitButtonLeading`          | Leading `Surface` (visible container)         |
| `style` on `SplitButtonTrailing`                  | Trailing `Pressable` wrapper                  |
| `containerStyle` on `SplitButtonTrailing`         | Trailing `Surface` (visible container)        |
| `style` on `ButtonIcon` / `ButtonLabel`           | Individual sub-component                      |
| `style` on `SplitButtonTrailingIcon`              | Trailing chevron icon                         |

---

## Exports

```tsx
// Components
export { SplitButton, SplitButtonLeading, SplitButtonTrailing };
export { SplitButtonTrailingIcon };

// Context hook — allows custom sub-components to read parent SplitButton state.
// Returns { size, variant, disabled }.
export { useSplitButton };

// Types
export type {
  SplitButtonProps,
  SplitButtonLeadingProps,
  SplitButtonTrailingProps,
  SplitButtonTrailingIconProps,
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
| Sub-components       | `ButtonIcon` + `ButtonLabel`                | `ButtonIcon` + `ButtonLabel` in the leading half, plus `SplitButtonTrailingIcon`   |
| Variants             | filled, elevated, tonal, outlined, text     | filled, elevated, tonal, outlined (no text)                        |
| Shape                | Uniform corners (all same token)            | Asymmetric corners (outer=full, inner=size-based)                  |
| Shape morph triggers | Press only                                  | Press, hover, and focus                                            |
| Toggle               | Full visual toggle (color, shape inversion) | Accessibility-only (`checked` on native, `aria-pressed` on web)    |
| Open/close state     | N/A                                         | Trailing half with chevron rotation                                |
| Elevation            | filled/tonal hover lift (0→1), elevated (1→2) | same (per half)                                                  |
| Touch target         | `hitSlop` (uniform)                         | `hitSlop` (vertical only, per half)                                |
| `React.memo`         | Wrapped                                     | Not wrapped (each half renders a memoized `Button`)                |

---

## Usage Examples

### Basic Variants

```tsx
<SplitButton variant="filled">
  <SplitButtonLeading onPress={handleSave}>
    <ButtonIcon name="save" />
    <ButtonLabel>Save</ButtonLabel>
  </SplitButtonLeading>
  <SplitButtonTrailing onOpenChange={setMenuOpen} accessibilityLabel="More save options" />
</SplitButton>

<SplitButton variant="outlined">
  <SplitButtonLeading onPress={handleAction}>
    <ButtonLabel>Options</ButtonLabel>
  </SplitButtonLeading>
  <SplitButtonTrailing accessibilityLabel="More options" />
</SplitButton>

<SplitButton variant="tonal">
  <SplitButtonLeading onPress={handleEdit}>
    <ButtonIcon name="edit" />
    <ButtonLabel>Edit</ButtonLabel>
  </SplitButtonLeading>
  <SplitButtonTrailing accessibilityLabel="More edit options" />
</SplitButton>

<SplitButton variant="elevated">
  <SplitButtonLeading onPress={handleShare}>
    <ButtonIcon name="share" />
    <ButtonLabel>Share</ButtonLabel>
  </SplitButtonLeading>
  <SplitButtonTrailing accessibilityLabel="More share options" />
</SplitButton>
```

### Controlled Trailing State

```tsx
const [menuOpen, setMenuOpen] = useState(false);

<SplitButton variant="filled">
  <SplitButtonLeading onPress={handleSave}>
    <ButtonIcon name="save" />
    <ButtonLabel>Save</ButtonLabel>
  </SplitButtonLeading>
  <SplitButtonTrailing open={menuOpen} onOpenChange={setMenuOpen} accessibilityLabel="More save options" />
</SplitButton>;
```

### Toggle Leading (Accessibility-Only)

```tsx
<SplitButton variant="filled">
  <SplitButtonLeading toggle defaultSelected={false} onPress={handleBookmark}>
    <ButtonIcon name="bookmark" />
    <ButtonLabel>Bookmark</ButtonLabel>
  </SplitButtonLeading>
  <SplitButtonTrailing accessibilityLabel="More bookmark options" />
</SplitButton>
```

### Expressive Sizes

```tsx
<SplitButton size="xlarge" variant="tonal">
  <SplitButtonLeading onPress={handlePlay}>
    <ButtonIcon name="play_arrow" />
    <ButtonLabel>Play</ButtonLabel>
  </SplitButtonLeading>
  <SplitButtonTrailing accessibilityLabel="More play options" />
</SplitButton>
```

### Trailing with Badge

```tsx
<SplitButton variant="filled">
  <SplitButtonLeading onPress={handleNotifications}>
    <ButtonIcon name="notifications" />
    <ButtonLabel>Notifications</ButtonLabel>
  </SplitButtonLeading>
  <SplitButtonTrailing accessibilityLabel="More notification options">
    <Badge count={3}>
      <SplitButtonTrailingIcon />
    </Badge>
  </SplitButtonTrailing>
</SplitButton>
```

### Disabled

```tsx
<SplitButton variant="filled" disabled>
  <SplitButtonLeading onPress={handleSave}>
    <ButtonIcon name="save" />
    <ButtonLabel>Save</ButtonLabel>
  </SplitButtonLeading>
  <SplitButtonTrailing accessibilityLabel="More save options" />
</SplitButton>
```

### Custom Shape Override

```tsx
<SplitButton variant="tonal">
  <SplitButtonLeading
    restShape={{ topStart: 'medium', bottomStart: 'medium', topEnd: 'small', bottomEnd: 'small' }}
    interactionShapes={{}}
    onPress={handleAction}
  >
    <ButtonLabel>Custom corners</ButtonLabel>
  </SplitButtonLeading>
  <SplitButtonTrailing interactionShapes={{}} accessibilityLabel="More options" />
</SplitButton>
```

<!-- docs-sync: 6b241c211399 -->
