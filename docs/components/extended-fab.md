# Extended FAB — Implementation Reference

> M3 Extended FABs are the labeled variant of FABs, combining an icon with a text label for the most important action on a screen. This document describes the library's `ExtendedFAB` implementation, its API surface, internal architecture, and how it maps to the M3 Expressive spec. For icon-only FABs, see `FAB`.

Source: [`src/components/ui/extended-fab.tsx`](../../src/components/ui/extended-fab.tsx) · Example screen: [`example/app/components/extended-fabs.tsx`](../../example/app/components/extended-fabs.tsx)

M3 Spec: [Overview](https://m3.material.io/components/extended-fab/overview) · [Specs](https://m3.material.io/components/extended-fab/specs) · [Guidelines](https://m3.material.io/components/extended-fab/guidelines) · [Accessibility](https://m3.material.io/components/extended-fab/accessibility)

---

## Composition Pattern

ExtendedFAB uses a **compound component** pattern. Consumers place a bare `Icon` and `Text` inside it as children:

```tsx
import { ExtendedFAB } from 'react-native-material-design/ui/extended-fab';
import { Icon } from 'react-native-material-design/ui/icon';
import { Text } from 'react-native-material-design/ui/text';

// accessibilityLabel is optional — the visible label text provides the accessible name
<ExtendedFAB onPress={handleCompose}>
  <Icon name="edit" />
  <Text>Compose</Text>
</ExtendedFAB>;
```

`ExtendedFAB` publishes the [`Content`](../building-blocks/ambients.md#content) ambient, and the `Icon` and `Text` take their size, color and typography from it, with no prop injection or `cloneElement`. It has no sub-components, context or hook of its own.

| Part   | From the Extended FAB                                                                               |
| ------ | --------------------------------------------------------------------------------------------------- |
| `Icon` | The icon size for the `size`, the content color, the disabled opacity. It is hidden from screen readers |
| `Text` | The `title` variant and the label size for the `size`, the content color, the disabled opacity      |

A prop on the `Icon` or `Text` wins over the Extended FAB, and a `style` applies last. A `variant` or `size` on the `Text` therefore leaves the typography for that size. Place the `Icon` before the `Text`: the container is a row, so this puts the icon on the left in LTR and on the right in RTL.

The Extended FAB resets the [`Selection`](../building-blocks/ambients.md) ambient for its children to its own state: `{ selected }` on a toggle and empty otherwise. `<Icon selectedName="…">` draws that glyph while it is selected, and a custom child reads the state through `useSelection()` from `react-native-material-design/utilities/selection`. There is no hook for its `size`, `colorStyle` or `disabled`.

---

## Props

### ExtendedFABProps

| Prop                         | Type                                    | Default              | Description                                                                     |
| ---------------------------- | --------------------------------------- | -------------------- | ------------------------------------------------------------------------------- |
| `size`                       | `'small' \| 'medium' \| 'large'`        | `'medium'`           | Size tier — controls height, icon size, padding, gap, shape, and typography     |
| `colorStyle`                 | `ExtendedFABColorStyle`                 | `'primaryContainer'` | Color scheme — determines container, icon/label, and state layer colors         |
| `disabled`                   | `boolean`                               | `false`              | Disables press events, dims content, drops the default elevation to 0           |
| `toggle`                     | `boolean`                               | `false`              | Enables toggle mode — FAB alternates selected/unselected on each press          |
| `selected`                   | `boolean`                               | —                    | Controlled selected state (only when `toggle={true}`)                           |
| `defaultSelected`            | `boolean`                               | `false`              | Initial selected state for uncontrolled toggle                                  |
| `onSelectedChange`           | `(selected: boolean) => void`           | —                    | Called when toggle state changes                                                |
| `restShape`                  | `ShapeSpec`                             | auto (from `size`)   | Override the rest (unpressed) shape token or per-corner object                  |
| `interactionShapes`          | `SurfaceInteractions['shapes']`         | auto (press morph)   | Override per-interaction target shapes. Pass `{}` to disable all shape morphing |
| `elevation`                  | `ElevationLevel \| SharedValue<number>` | `3`                  | Elevation level (0–5). `SharedValue` enables smooth animated transitions        |
| `tooltip`                    | `string`                                | —                    | Shortcut for a plain tooltip                                                    |
| `selectedTooltip`            | `string`                                | —                    | Tooltip text for toggle selected state. Ignored unless `toggle={true}`          |
| `accessibilityLabel`         | `string`                                | —                    | Screen reader label override                                                    |
| `selectedAccessibilityLabel` | `string`                                | —                    | A11y label for toggle selected state. Falls back to `selectedTooltip`           |
| `style`                      | `StyleProp<ViewStyle>`                  | —                    | Style applied to the root Pressable wrapper                                     |
| `containerStyle`             | `StyleProp<ViewStyle>`                  | —                    | Style for the inner Surface (the visible FAB)                                   |
| `onPress`                    | `(e: TapEvent) => void`                 | —                    | Press callback                                                                  |

Plus all other `PressableProps` (e.g., `onPressIn`, `onHoverIn`, `onLongPress`, `hitSlop`, `speed`, `scheme`, `gesture`, `interactionRef`) except `disabled`, `style`, and `children` (which are declared explicitly).

Unlike icon-only `FAB`, `accessibilityLabel` is not strictly required — the visible `Text` label provides the accessible name via RN's child text aggregation. `accessibilityLabel` can be provided to override the default (e.g., when the visible label is abbreviated: if the button says "Create", the label might say "Create a new invite").

---

## Size Variants

ExtendedFAB implements three M3 Expressive sizes. The `small` size replaces the deprecated baseline Extended FAB; `medium` is the Expressive default.

| Size   | Height | MinWidth | Icon Size | Shape (rest)     | dp   | Padding (h) | Gap  | Label Typography | M3 Status            |
| ------ | ------ | -------- | --------- | ---------------- | ---- | ----------- | ---- | ---------------- | -------------------- |
| small  | 56dp   | 80dp     | 24dp      | `large`          | 16dp | 16dp        | 8dp  | title/medium     | Baseline replacement |
| medium | 80dp   | 80dp     | 28dp      | `largeIncreased` | 20dp | 26dp        | 12dp | title/medium     | Expressive (default) |
| large  | 96dp   | 96dp     | 36dp      | `xlarge`         | 28dp | 28dp        | 16dp | title/large      | Expressive           |

---

## Color Styles

Each `colorStyle` fully determines the container, icon/label content, and state layer colors:

| Color Style              | Container              | Icon/Label             | State Layer            |
| ------------------------ | ---------------------- | ---------------------- | ---------------------- |
| `primaryContainer`       | `primaryContainer`     | `onPrimaryContainer`   | `onPrimaryContainer`   |
| `secondaryContainer`     | `secondaryContainer`   | `onSecondaryContainer` | `onSecondaryContainer` |
| `tertiaryContainer`      | `tertiaryContainer`    | `onTertiaryContainer`  | `onTertiaryContainer`  |
| `primary`                | `primary`              | `onPrimary`            | `onPrimary`            |
| `secondary`              | `secondary`            | `onSecondary`          | `onSecondary`          |
| `tertiary`               | `tertiary`             | `onTertiary`           | `onTertiary`           |
| `surface` _(deprecated)_ | `surfaceContainerHigh` | `primary`              | `primary`              |

M3 Expressive deprecates the `surface` style — "No longer recommended." Use a container variant instead.

> **Note:** The spec prose for `primary` style says "state layer = primary", but the token table says `onPrimary`. The implementation follows the token table as the authoritative source.

---

## Interaction States

### Elevation

| State    | Level | Notes                                                    |
| -------- | ----- | -------------------------------------------------------- |
| Enabled  | 3     | Default resting elevation                                |
| Hover    | 4     | Animated via `Surface` `interactions.elevations`         |
| Focus    | 3     | No elevation change on focus                             |
| Pressed  | 3     | No elevation change on press                             |
| Disabled | 0     | Flat, no shadow (an explicit `elevation` is kept)        |

### State Layer Opacity

Standard M3 system tokens applied by `StateLayer`:

| State   | Opacity |
| ------- | ------- |
| Hover   | 8%      |
| Focus   | 10%     |
| Pressed | 10%     |

### Shape Morphing (Press "Squish")

On press, the border radius animates from rest shape toward a smaller pressed shape:

| Size   | Rest Shape Token | Rest dp | Pressed Shape Token | Pressed dp |
| ------ | ---------------- | ------- | ------------------- | ---------- |
| small  | `large`          | 16dp    | `medium`            | 12dp       |
| medium | `largeIncreased` | 20dp    | `medium`            | 12dp       |
| large  | `xlarge`         | 28dp    | `large`             | 16dp       |

> Note: Pressed shape targets are inferred from M3 spec videos — no published tokens exist.

Shape morphing is handled by `Surface`, which reads the spatial press progress from `Pressable` context and spring-animates each corner radius individually (see [`surface.md`](../building-blocks/surface.md)). The press morph follows the root `Pressable`'s `speed="fast"` springs, as on `FAB`. The `speed="default"` passed to `Surface` only affects the transition between rest shapes when `restShape` or `size` changes.

---

## Toggle Mode

Toggle mode turns the Extended FAB into a binary selection control. Enable with `toggle={true}`.

### Controlled vs Uncontrolled

Powered by `useControllableState` (`@/hooks/use-controllable-state`):

```tsx
// Uncontrolled — manages its own state
<ExtendedFAB toggle>
  <Icon name="bookmark_add" selectedName="bookmark_added" />
  <Text>Bookmark</Text>
</ExtendedFAB>

// Controlled — parent manages state
<ExtendedFAB toggle selected={isSaved} onSelectedChange={setIsSaved}>
  <Icon name="bookmark_add" selectedName="bookmark_added" />
  <Text>Bookmark</Text>
</ExtendedFAB>
```

### Current Toggle Behavior

Toggle currently drives **icon glyph swap only** (the `Icon`'s `selectedName`). Container color and other visual differentiation are not yet implemented — pending M3 Expressive publication of toggle FAB visual tokens.

### Toggle-Aware Labels

In toggle mode, `selectedTooltip` and `selectedAccessibilityLabel` provide state-aware descriptions:

```tsx
<ExtendedFAB
  toggle
  tooltip="Add to bookmarks"
  selectedTooltip="Remove from bookmarks"
  accessibilityLabel="Bookmark this page"
  selectedAccessibilityLabel="Remove bookmark from this page"
>
  <Icon name="bookmark_add" selectedName="bookmark_added" />
  <Text>Bookmark</Text>
</ExtendedFAB>
```

Fallback chain for selected state: `selectedAccessibilityLabel` → `selectedTooltip` → `accessibilityLabel`.

### Toggle Accessibility

- On web, `aria-pressed` communicates the toggle state
- On native, `accessibilityState.selected` triggers idiomatic "selected / not selected" announcements in VoiceOver/TalkBack
- `accessibilityValue.text` is kept as a supplementary hint for screen readers that announce it

---

## Internal Architecture

### Layer Stack

```
Pressable                         ← gesture tracking (speed="fast"), interaction progress context
  └─ Surface                      ← animated borderRadius + elevation shadow (3, hover 4) + focus ring
      ├─ StateLayer               ← interaction feedback overlay (press/hover/focus tint)
      │                             + disabled container overlay (onSurface @ 12% opacity)
      └─ SelectionAmbient (reset) ← its own selection state, for the content
          └─ ContentAmbient (reset) ← icon size, text style, content color, dimmed
              ├─ Icon             ← Material Symbol icon
              └─ Text             ← label
```

### Building Block Responsibilities

See [`docs/building-blocks/`](../building-blocks/) for the full docs: [`pressable.md`](../building-blocks/pressable.md), [`surface.md`](../building-blocks/surface.md), [`state-layer.md`](../building-blocks/state-layer.md).

| Component    | Responsibility                                                                                                                                                                                                                      |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Pressable`  | Gesture-handler based gesture tracking (hook gestures). Emits spring-animated `InteractionProgress` via context; `interactionRef` exposes it to a parent. All gestures run on the UI thread.                                       |
| `Surface`    | Animated `borderRadius` morphing between rest and interaction shapes, platform shadow with hover elevation animation (level 3→4), and the keyboard focus ring (3dp outline, `secondary` color, 2dp offset). Accepts a `speed` prop for motion tier selection. |
| `StateLayer` | Absolute overlay for interaction tint. Also renders the disabled container overlay (`onSurface` at `theme.state.disabledContainer` = 12%).                                                                                          |

### How Interaction Flows

1. User presses → the tap gesture fires `onBegin` on UI thread
2. `Pressable` spring-animates `press` progress from 0 → 1
3. `Surface` reads spatial press progress, interpolates corners toward pressed shape
4. `StateLayer` reads effects press progress, applies 10% opacity tint
5. `Surface` reads effects hover progress, interpolates elevation level
6. User releases → all progress values spring back to 0

No React re-renders occur during the interaction. All animation is driven by Reanimated SharedValues on the UI thread.

---

## Disabled State

When `disabled={true}`:

- Container `backgroundColor` is cleared (via variant)
- `StateLayer` renders a disabled container overlay at `theme.state.disabledContainer` opacity (12%) — this matches the M3 system token and intentionally differs from Button's 10% override
- Icon and label colors change to `onSurface` at `theme.state.disabledContent` (38%) opacity
- Elevation drops to 0 unless `elevation` is passed explicitly (no hover interaction either way)
- Press events are suppressed
- A `__DEV__` warning fires: M3 recommends hiding the FAB instead of disabling it

---

## Accessibility

### Roles and States

- `accessibilityRole="button"` — always set
- `accessibilityState.disabled` — reflects the `disabled` prop
- `accessibilityState.selected` — reflects toggle state on **native** (idiomatic VoiceOver/TalkBack announcement)
- `aria-pressed` — set on **web** for toggle FABs (correct ARIA semantic for toggle buttons)
- `accessibilityValue.text` — supplementary hint for toggle FABs ("selected" / "not selected")

### Labeling

Extended FABs have visible text, the `Text` child, so a separate `accessibilityLabel` is not strictly required — the label text provides the accessible name automatically via RN's child text aggregation. When `accessibilityLabel` is provided, it overrides the default.

Unlike icon-only `FAB`, `tooltip` is **not** used as a fallback `accessibilityLabel` — the M3 spec states "the extended FAB doesn't need a tooltip because it already has a visible label." The tooltip prop only renders the tooltip overlay; it does not affect the accessible name.

In toggle mode, `selectedAccessibilityLabel` overrides the label when selected. Fallback chain: `selectedAccessibilityLabel` → `selectedTooltip` → `accessibilityLabel`.

### Tooltip

The `tooltip` prop is a string shortcut for a plain [`Tooltip`](./tooltips.md): the Extended FAB is wrapped in one through the internal `LabelTooltip`, which adds no view, and the text shows on a long press, or on hover and keyboard focus on web. A toggle shows `selectedTooltip`, when there is one, while selected. M3 says an extended FAB does not need a tooltip, because its label is visible.

For a rich or customized tooltip, leave the prop out and wrap the Extended FAB in a `Tooltip` with `TooltipTrigger asChild`. Use one or the other.

### Touch Targets

All Extended FAB sizes exceed the 48dp minimum touch target in both dimensions:

| Size   | Height | MinWidth | Exceeds 48dp? |
| ------ | ------ | -------- | ------------- |
| small  | 56dp   | 80dp     | Yes           |
| medium | 80dp   | 80dp     | Yes           |
| large  | 96dp   | 96dp     | Yes           |

The `minWidth` constraint ensures that even short labels cannot produce a container narrower than 48dp. Consumer-supplied `hitSlop` is accepted via `PressableProps` for further expansion.

### Keyboard Navigation (Web)

- **Tab** navigates to the Extended FAB (`tabIndex={0}`; disabled FABs get `tabIndex={-1}`)
- **Space / Enter** activates the FAB. A shared-value guard prevents the double-fire issue where browsers generate a synthetic click after `keyup` on `role="button"` elements.
- **Focus ring** is rendered by `Surface` as a 3dp `secondary`-colored outline with 2dp offset (web only), shown only for keyboard focus (suppressed during press/drag interactions)

### Dev Warnings

In `__DEV__` mode, warnings fire for:

- Using `disabled={true}` (M3 recommends hiding instead)
- Using `selected`, `defaultSelected`, or `onSelectedChange` without `toggle={true}`
- Using `colorStyle="surface"` (M3 Expressive deprecates this — "no longer recommended")
- Passing unexpected direct children: ones whose `displayName` is neither `Icon` nor `Text`
- Having an `Icon` without a `Text` (M3 spec requires a text label)

---

## Styling

### Unistyles Variants

The stylesheet uses three variant axes: `size`, `colorStyle`, and `disabled`. `ExtendedFAB` calls `useVariants` once with all three:

```tsx
styles.useVariants({ size, colorStyle, disabled });
```

The icon and label have no stylesheet here. The Extended FAB passes a theme color role through `Content`, the state layer color of the `colorStyle` or `onSurface` when disabled, and `Icon` and `Text` resolve it in their own stylesheets. The icon size and label size come from the `EFAB_ICON_SIZE` and `EFAB_LABEL_SIZE` tables.

### Style Override Points

| Prop              | Target                            |
| ----------------- | --------------------------------- |
| `style`           | Root `Pressable` wrapper          |
| `containerStyle`  | Inner `Surface` (the visible FAB) |
| `style` on `Icon` | The icon, applied last            |
| `style` on `Text` | The label, applied last           |

---

## Exports

```tsx
// Component
export { ExtendedFAB };

// Types
export type {
  ExtendedFABProps,
  ExtendedFABSize,
  ExtendedFABColorStyle,
  ExtendedFABShapeSpec, // Re-export of ShapeSpec
  ExtendedFABSurfaceInteractions, // Re-export of SurfaceInteractions
};
```

---

## Differences from FAB

| Aspect                      | FAB (icon-only)                                    | ExtendedFAB (icon + label)                                             |
| --------------------------- | -------------------------------------------------- | ---------------------------------------------------------------------- |
| Size names                  | `small` (deprecated), `regular`, `medium`, `large` | `small`, `medium`, `large`                                             |
| Layout                      | Square (width = height)                            | Flexible width (with minWidth), fixed height, `flexDirection: 'row'`   |
| Content                     | `Icon`                                             | `Icon` and `Text`                                                      |
| Accessibility label         | Required (`accessibilityLabel` or `tooltip`)       | Optional (label text provides accessible name)                         |
| Toggle a11y                 | `selectedAccessibilityLabel`, `selectedTooltip`    | `selectedAccessibilityLabel`, `selectedTooltip`                        |
| Tooltip → a11y              | `tooltip` falls back as `accessibilityLabel`       | `tooltip` does **not** fall back (visible label suffices)              |
| Rest-shape transition speed | `'fast'` (`Surface` default)                       | `'default'` (passed to `Surface`; the press morph is `'fast'` on both) |
| Child guard                 | Accepts `Icon` only                                | Accepts `Icon` and `Text`                                              |

---

## Spec Gaps & Inferred Values

Several values in the implementation are inferred from M3 spec diagrams/videos rather than published tokens:

| Value                             | Status                                                                                                                                                    |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pressed shape morph targets       | Inferred from spec videos — `medium`/`large` depending on size                                                                                            |
| Label typography                  | Published per size (`title-medium`, `title-large`, `headline-small`); the code uses title medium for `medium` and title large for `large`, which deviates |
| Toggle FAB visual differentiation | Pending M3 Expressive publication — icon swap only, no container color change                                                                             |

The other inferred values are documented in source comments with explicit notes about their status.

---

## Usage Examples

### Basic Extended FAB

```tsx
<ExtendedFAB onPress={handleCompose}>
  <Icon name="edit" />
  <Text>Compose</Text>
</ExtendedFAB>
```

### Size Variants

```tsx
// Small (56dp) — compact
<ExtendedFAB size="small">
  <Icon name="add" />
  <Text>New</Text>
</ExtendedFAB>

// Large (96dp) — prominent
<ExtendedFAB size="large">
  <Icon name="add" />
  <Text>Create Project</Text>
</ExtendedFAB>
```

### Color Styles

```tsx
<ExtendedFAB colorStyle="tertiary">
  <Icon name="navigation" />
  <Text>Navigate</Text>
</ExtendedFAB>

<ExtendedFAB colorStyle="secondary">
  <Icon name="search" />
  <Text>Search</Text>
</ExtendedFAB>
```

### Toggle Extended FAB

```tsx
// Uncontrolled
<ExtendedFAB toggle>
  <Icon name="bookmark_add" selectedName="bookmark_added" />
  <Text>Bookmark</Text>
</ExtendedFAB>

// Controlled
<ExtendedFAB toggle selected={isSaved} onSelectedChange={setIsSaved}>
  <Icon name="bookmark_add" selectedName="bookmark_added" />
  <Text>Bookmark</Text>
</ExtendedFAB>
```

### Custom Shape Override

```tsx
// Custom rest shape
<ExtendedFAB restShape="full">
  <Icon name="add" />
  <Text>Add</Text>
</ExtendedFAB>

// Disable shape morphing
<ExtendedFAB interactionShapes={{}}>
  <Icon name="add" />
  <Text>Add</Text>
</ExtendedFAB>
```

### With Tooltip

```tsx
<ExtendedFAB tooltip="Create a new document">
  <Icon name="add" />
  <Text>New</Text>
</ExtendedFAB>
```

### Toggle with State-Aware Tooltip

```tsx
<ExtendedFAB
  toggle
  tooltip="Add to bookmarks"
  selectedTooltip="Remove from bookmarks"
  accessibilityLabel="Bookmark this page"
  selectedAccessibilityLabel="Remove bookmark from this page"
>
  <Icon name="bookmark_add" selectedName="bookmark_added" />
  <Text>Bookmark</Text>
</ExtendedFAB>
```

<!-- docs-sync: 8006e405899d -->
