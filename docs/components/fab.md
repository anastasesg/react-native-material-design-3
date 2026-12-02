# FAB (Floating Action Button) — Implementation Reference

> M3 FABs represent the most important action on a screen. This document describes the library's icon-only `FAB` implementation, its API surface, internal architecture, and how it maps to the M3 Expressive spec. For labeled FABs, see `ExtendedFAB`.

Source: [`src/components/ui/fab.tsx`](../../src/components/ui/fab.tsx) · Example screen: [`example/app/components/fabs.tsx`](../../example/app/components/fabs.tsx)

M3 Spec: [Overview](https://m3.material.io/components/floating-action-button/overview) · [Specs](https://m3.material.io/components/floating-action-button/specs) · [Guidelines](https://m3.material.io/components/floating-action-button/guidelines) · [Accessibility](https://m3.material.io/components/floating-action-button/accessibility)

---

## Composition Pattern

FAB uses a **compound component** pattern. Instead of passing content via props, consumers place a bare `Icon` inside it:

```tsx
import { FAB } from 'react-native-material-design/ui/fab';
import { Icon } from 'react-native-material-design/ui/icon';

<FAB onPress={handleCompose} tooltip="Compose">
  <Icon name="edit" />
</FAB>;
```

`FAB` publishes the [`Content`](../building-blocks/ambients.md#content) ambient, and the `Icon` takes the icon size for the FAB's `size` (or `fab.iconSize` from [`Defaults`](../building-blocks/ambients.md#defaults)), the content color and the disabled opacity from it, with no prop injection or `cloneElement`. The `Icon` is also hidden from screen readers. A prop on the `Icon` wins over the FAB, and a `style` applies last. The FAB publishes no `text` entry. It has no sub-components, context or hook of its own.

The FAB resets the [`Selection`](../building-blocks/ambients.md) ambient for its children to its own state: `{ selected }` on a toggle and empty otherwise. `<Icon selectedName="…">` draws that glyph while the FAB is selected, and a custom child reads the state through `useSelection()` from `react-native-material-design/utilities/selection`. There is no hook for the FAB's `size`, `colorStyle` or `disabled`.

---

## Props

### FABProps

| Prop                         | Type                                    | Default              | Description                                                                     |
| ---------------------------- | --------------------------------------- | -------------------- | ------------------------------------------------------------------------------- |
| `size`                       | `FABSize`                               | `'medium'`           | Size tier — controls dimensions, icon size, and shape. `'small'` is deprecated  |
| `colorStyle`                 | `FABColorStyle`                         | `'primaryContainer'` | Color scheme — determines container, icon, and state layer colors               |
| `disabled`                   | `boolean`                               | `false`              | Disables press events, dims content, drops the default elevation to 0           |
| `toggle`                     | `boolean`                               | `false`              | Enables toggle mode — FAB alternates selected/unselected on each press          |
| `selected`                   | `boolean`                               | —                    | Controlled selected state (only when `toggle={true}`)                           |
| `defaultSelected`            | `boolean`                               | `false`              | Initial selected state for uncontrolled toggle                                  |
| `onSelectedChange`           | `(selected: boolean) => void`           | —                    | Called when toggle state changes                                                |
| `selectedAccessibilityLabel` | `string`                                | —                    | Accessibility label for selected toggle state                                   |
| `selectedTooltip`            | `string`                                | —                    | Tooltip text for selected toggle state                                          |
| `restShape`                  | `ShapeSpec`                             | auto (from `size`)   | Override the rest (unpressed) shape token or per-corner object                  |
| `interactionShapes`          | `SurfaceInteractions['shapes']`         | auto (press morph)   | Override per-interaction target shapes. Pass `{}` to disable all shape morphing |
| `elevation`                  | `ElevationLevel \| SharedValue<number>` | `3`                  | Elevation level (0–5). `SharedValue` enables smooth animated transitions        |
| `tooltip`                    | `string`                                | —                    | Shortcut for a plain tooltip. Also used as fallback `accessibilityLabel`        |
| `accessibilityLabel`         | `string`                                | —                    | Screen reader label. At least one of `accessibilityLabel` or `tooltip` required |
| `style`                      | `StyleProp<ViewStyle>`                  | —                    | Style applied to the root Pressable wrapper                                     |
| `containerStyle`             | `StyleProp<ViewStyle>`                  | —                    | Style for the inner Surface (the visible FAB)                                   |
| `onPress`                    | `(e: TapEvent) => void`                 | —                    | Press callback                                                                  |

`size`, `colorStyle` and `disabled` resolve as prop, then the [`Defaults`](../building-blocks/ambients.md) ambient (`fab`), then the default above. The `fab` entry also takes `iconSize`, the size in dp of an `Icon` inside, which has no prop on `FAB`: left out, the size follows from the FAB's `size`, and a `size` on the `Icon` wins over both. A [`FABMenu`](./fab-menu.md) uses the ambient to set the trigger's `colorStyle`, and the close button's `colorStyle`, `iconSize` and `disabled={false}`; the close button's size is fixed at `regular`. A `fab` entry of your own works the same way:

```tsx
<Defaults value={{ fab: { size: 'large', colorStyle: 'tertiary' } }}>
  <FAB accessibilityLabel="Compose">
    <Icon name="edit" />
  </FAB>
</Defaults>
```

`ExtendedFAB` does not read them.

Plus all other `PressableProps` (e.g., `onPressIn`, `onHoverIn`, `onLongPress`, `hitSlop`, `speed`, `scheme`, `gesture`, `interactionRef`) except `disabled`, `style`, `children`, and `accessibilityLabel` (which are declared explicitly).

---

## Size Variants

FAB implements four sizes. `medium` is the Expressive default; `small` is deprecated.

| Size    | Dimensions | Icon Size | Shape (rest)     | dp   | M3 Status                      |
| ------- | ---------- | --------- | ---------------- | ---- | ------------------------------ |
| small   | 40×40      | 24dp      | `medium`         | 12dp | **Deprecated** — baseline only |
| regular | 56×56      | 24dp      | `large`          | 16dp | Baseline (kept in Expressive)  |
| medium  | 80×80      | 28dp      | `largeIncreased` | 20dp | Expressive (recommended)       |
| large   | 96×96      | 36dp      | `xlarge`         | 28dp | Expressive                     |

---

## Color Styles

Each `colorStyle` fully determines the container, icon content, and state layer colors:

| Color Style              | Container              | Icon                   | State Layer            |
| ------------------------ | ---------------------- | ---------------------- | ---------------------- |
| `primaryContainer`       | `primaryContainer`     | `onPrimaryContainer`   | `onPrimaryContainer`   |
| `secondaryContainer`     | `secondaryContainer`   | `onSecondaryContainer` | `onSecondaryContainer` |
| `tertiaryContainer`      | `tertiaryContainer`    | `onTertiaryContainer`  | `onTertiaryContainer`  |
| `primary`                | `primary`              | `onPrimary`            | `onPrimary`            |
| `secondary`              | `secondary`            | `onSecondary`          | `onSecondary`          |
| `tertiary`               | `tertiary`             | `onTertiary`           | `onTertiary`           |
| `surface` _(deprecated)_ | `surfaceContainerHigh` | `primary`              | `primary`              |

M3 Expressive deprecates the `surface` style — "No longer recommended." Use a container variant instead.

> **Note:** For the non-container Expressive styles (`primary`, `secondary`, `tertiary`), the tokens publish the state layer as the `on*` role, which the implementation follows, although the spec prose says `primary` for the `primary` style.

---

## Interaction States

### Elevation

| State    | Level | Notes                                                    |
| -------- | ----- | -------------------------------------------------------- |
| Enabled  | 3     | Default resting elevation                                |
| Hover    | 4     | Animated via `Surface` `interactions.elevations`         |
| Focus    | 3     | No elevation change on focus                             |
| Pressed  | 3     | No elevation change on press                             |
| Disabled | 0     | Flat, no shadow                                          |

### State Layer Opacity

Standard M3 system tokens applied by `StateLayer`:

| State   | Opacity |
| ------- | ------- |
| Hover   | 8%      |
| Focus   | 10%     |
| Pressed | 10%     |

### Shape Morphing (Press "Squish")

On press, the FAB's border radius animates from its rest shape toward a smaller pressed shape:

| Size    | Rest Shape Token | Rest dp | Pressed Shape Token | Pressed dp |
| ------- | ---------------- | ------- | ------------------- | ---------- |
| small   | `medium`         | 12dp    | `small`             | 8dp        |
| regular | `large`          | 16dp    | `medium`            | 12dp       |
| medium  | `largeIncreased` | 20dp    | `medium`            | 12dp       |
| large   | `xlarge`         | 28dp    | `large`             | 16dp       |

> Note: Pressed shape targets are inferred from M3 spec videos — no published tokens exist.

Shape morphing is handled by `Surface`, which reads the spatial press progress from `Pressable` context and spring-animates each corner radius individually (see [`surface.md`](../building-blocks/surface.md)).

---

## Toggle Mode

Toggle mode turns the FAB into a binary selection control. Enable with `toggle={true}`.

### Controlled vs Uncontrolled

Powered by `useControllableState` (`@/hooks/use-controllable-state`):

```tsx
// Uncontrolled — manages its own state
<FAB toggle tooltip="Bookmark">
  <Icon name="bookmark_add" selectedName="bookmark_added" />
</FAB>

// Controlled — parent manages state
<FAB toggle selected={isSaved} onSelectedChange={setIsSaved} tooltip="Bookmark">
  <Icon name="bookmark_add" selectedName="bookmark_added" />
</FAB>
```

### Current Toggle Behavior

Toggle currently drives **icon glyph swap only** (the `Icon`'s `selectedName`). Container color and shape visual differentiation are not yet implemented — pending M3 Expressive publication of toggle FAB visual tokens. When the spec is published, a `selection` variant axis will be added to the stylesheet.

### Toggle Accessibility

- On web, `aria-pressed` communicates the toggle state
- On native, `accessibilityState.selected` triggers idiomatic "selected/not selected" announcements in VoiceOver/TalkBack. `accessibilityValue.text` is kept as a supplementary hint there.
- `selectedAccessibilityLabel` and `selectedTooltip` props allow state-specific labeling

---

## Internal Architecture

### Layer Stack

```
Pressable                       ← gesture tracking (speed="fast"), interaction progress context
  └─ Surface                    ← animated borderRadius + elevation shadow (3, hover 4) + focus ring
      ├─ StateLayer              ← interaction feedback overlay (press/hover/focus tint)
      │                            + disabled container overlay (onSurface @ 12% opacity)
      └─ SelectionAmbient (reset) ← the FAB's own selection state, for the content
          └─ ContentAmbient (reset) ← icon size, icon color, dimmed
              └─ Icon            ← Material Symbol icon
```

### Building Block Responsibilities

See [`docs/building-blocks/`](../building-blocks/) for the full docs: [`pressable.md`](../building-blocks/pressable.md), [`surface.md`](../building-blocks/surface.md), [`state-layer.md`](../building-blocks/state-layer.md).

| Component    | Responsibility                                                                                                                                                                      |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Pressable`  | Gesture-handler based gesture tracking (hook gestures). Emits spring-animated `InteractionProgress` via context; `interactionRef` exposes it to a parent. All gestures run on the UI thread. |
| `Surface`    | Animated `borderRadius` morphing between rest and interaction shapes, platform shadow with hover elevation animation (level 3→4), and the keyboard focus ring (3dp outline, `secondary` color, 2dp offset). |
| `StateLayer` | Absolute overlay for interaction tint. Also renders the disabled container overlay (`onSurface` at `theme.state.disabledContainer` = 12%).                                           |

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
- Icon color changes to `onSurface` at `theme.state.disabledContent` (38%) opacity
- Elevation drops to 0 unless `elevation` is passed explicitly (no hover interaction either way)
- Press events are suppressed
- A `__DEV__` warning fires: M3 recommends hiding the FAB instead of disabling it

---

## Accessibility

### Roles and States

- `accessibilityRole="button"` — always set
- `accessibilityState.disabled` — reflects the `disabled` prop
- `accessibilityState.selected` — set for toggle FABs on **native** (idiomatic VoiceOver/TalkBack announcements)
- `aria-pressed` — set on **web** for toggle FABs (correct ARIA semantic for toggle buttons)
- `accessibilityValue.text` — supplementary hint for toggle FABs on **native** ("selected" / "not selected")

### Labeling

Icon-only FABs **require** either `accessibilityLabel` or `tooltip` for screen reader accessibility. The type system enforces this via a discriminated union — at least one must be provided. When both are present, `accessibilityLabel` takes precedence. When only `tooltip` is provided, it serves double duty as the accessible label.

A `console.warn` fires **in all builds** if neither is provided (not just `__DEV__`), as a missing label makes the FAB invisible to screen readers.

### Tooltip

M3 asks for a tooltip on a FAB hovered on web. The `tooltip` prop is a string shortcut for a plain [`Tooltip`](./tooltips.md): the FAB is wrapped in one through the internal `LabelTooltip`, which adds no view, and the text shows on a long press, or on hover and keyboard focus on web. A toggle FAB shows `selectedTooltip`, when there is one, while selected.

Leaving the prop out never warns. For a rich or customized tooltip, leave it out, wrap the FAB in a `Tooltip` with `TooltipTrigger asChild` and give the FAB an `accessibilityLabel`. Use one or the other.

### Touch Targets

All FAB sizes except the deprecated `small` (40dp) meet or exceed the 48dp minimum touch target:

| Size    | Dimensions | Exceeds 48dp? |
| ------- | ---------- | ------------- |
| small   | 40×40      | No (40dp)     |
| regular | 56×56      | Yes           |
| medium  | 80×80      | Yes           |
| large   | 96×96      | Yes           |

The root `Pressable` has `minWidth`/`minHeight` equal to the container size, so the touch target is not smaller than the visible FAB. No `hitSlop` is added automatically, so pass one for `small` (40dp), which falls below the 48dp minimum.

### Keyboard Navigation (Web)

- **Tab** navigates to the FAB (`tabIndex={0}`; disabled FABs get `tabIndex={-1}`)
- **Space / Enter** activates the FAB. A shared-value guard prevents the double-fire issue where browsers generate a synthetic click after `keyup` on `role="button"` elements.
- **Focus ring** is rendered by `Surface` as a 3dp `secondary`-colored outline with 2dp offset (web only), shown only for keyboard focus (suppressed during press/drag interactions)

### Runtime Warnings

**All builds:**

- Icon-only FABs without `accessibilityLabel` or `tooltip` (accessibility-critical)

**`__DEV__` only:**

- Using `disabled={true}` (M3 recommends hiding instead)
- Using `selected`, `defaultSelected`, or `onSelectedChange` without `toggle={true}`
- Unexpected children via `childGuard`: a direct child whose `displayName` is not `Icon`

---

## Styling

### Unistyles Variants

The stylesheet uses three variant axes: `size`, `colorStyle`, and `disabled`. `FAB` calls `useVariants` once with all three:

```tsx
styles.useVariants({ size, colorStyle, disabled });
```

The icon has no stylesheet here. The FAB passes a theme color role through `Content`, the state layer color of the `colorStyle` or `onSurface` when disabled, and `Icon` resolves it in its own stylesheet. The icon size comes from `fab.iconSize` in `Defaults`, or else from the `FAB_ICON_SIZE` table.

### Style Override Points

| Prop              | Target                            |
| ----------------- | --------------------------------- |
| `style`           | Root `Pressable` wrapper          |
| `containerStyle`  | Inner `Surface` (the visible FAB) |
| `style` on `Icon` | The icon, applied last            |

---

## Exports

```tsx
// Component
export { FAB };

// Types
export type {
  FABProps,
  FABSize,
  FABColorStyle,
  FABShapeSpec, // Re-export of ShapeSpec
  FABSurfaceInteractions, // Re-export of SurfaceInteractions
};
```

---

## Spec Gaps & Inferred Values

Several values in the implementation are inferred from M3 spec diagrams/videos rather than published tokens:

| Value                             | Status                                                                        |
| --------------------------------- | ----------------------------------------------------------------------------- |
| Regular (56dp) FAB rest shape     | Published as `md.comp.fab.container.shape` (`large`, 16dp)                    |
| Pressed shape morph targets       | Inferred from spec videos — `small`/`medium`/`large` depending on size        |
| Toggle FAB visual differentiation | Pending M3 Expressive publication — icon swap only, no container color change |
| Non-container state layer colors  | Published as the `on*` role, which the implementation follows                 |

All inferred values are documented in source comments with explicit notes about their status.

---

## Usage Examples

### Standard FAB (Icon-Only)

```tsx
<FAB onPress={handleCompose} tooltip="Compose">
  <Icon name="edit" />
</FAB>
```

### Size Variants

```tsx
// Regular (56dp) — compact
<FAB size="regular" tooltip="Add">
  <Icon name="add" />
</FAB>

// Large (96dp) — prominent
<FAB size="large" tooltip="Create">
  <Icon name="add" />
</FAB>
```

### Color Styles

```tsx
<FAB colorStyle="tertiary" tooltip="Navigate">
  <Icon name="navigation" />
</FAB>

<FAB colorStyle="secondary" tooltip="Search">
  <Icon name="search" />
</FAB>
```

### Toggle FAB

```tsx
// Uncontrolled
<FAB toggle tooltip="Bookmark">
  <Icon name="bookmark_add" selectedName="bookmark_added" />
</FAB>

// Controlled
<FAB toggle selected={isSaved} onSelectedChange={setIsSaved} tooltip="Bookmark">
  <Icon name="bookmark_add" selectedName="bookmark_added" />
</FAB>
```

### Custom Shape Override

```tsx
// Custom rest shape
<FAB restShape="full" tooltip="Add">
  <Icon name="add" />
</FAB>

// Disable shape morphing (e.g., inside a FAB menu)
<FAB interactionShapes={{}} tooltip="Add">
  <Icon name="add" />
</FAB>
```

### Animated Elevation

```tsx
const elevation = useSharedValue(3);

<FAB elevation={elevation} tooltip="Create">
  <Icon name="add" />
</FAB>;
```

<!-- docs-sync: fa891b2e825d -->
