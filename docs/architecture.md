# Architecture Overview

This document describes the internal architecture of the component library — the building blocks, patterns, and systems that every M3 component is built on.

Source: [`src/components/custom/`](../src/components/custom/) · [`src/hooks/`](../src/hooks/) · [`src/utilities/`](../src/utilities/) · [`src/theme/`](../src/theme/) · [`src/configure.ts`](../src/configure.ts)

Per-building-block detail lives in [`docs/building-blocks/`](./building-blocks/) (`pressable`, `surface`, `state-layer`, `context-and-hooks`). Which Reanimated, worklets, and gesture-handler primitive to use for each motion pattern is in [`docs/stack-playbook.md`](./stack-playbook.md).

---

## Design Principles

### Compound Composition Over Props

Components use a **composable/compound** pattern. Consumers assemble sub-components as children rather than passing content via props:

```tsx
// Correct — composable
<Button>
  <Icon name="save" />
  <Text>Save</Text>
</Button>

// Wrong — props-based
<Button icon="save" label="Save" />
```

This gives consumers full control over ordering, conditional rendering, and per-child props without the component needing to anticipate every layout permutation. In `Button`, `IconButton`, `FAB`, `ExtendedFAB` and a FAB menu item, the `Icon` and `Text` are the library's plain ones: they take the host's size, color and typography from the `content` field of the [host frame](./building-blocks/ambients.md#content).

`button.tsx` is the reference implementation, and rewritten components have consumer docs in [`docs/components/`](./components/). The legacy components still pass some content as props; they are listed in `scripts/legacy-components.txt` and get rewritten to the compound pattern rather than patched. `bun run check:components` enforces the standard on everything not on that list.

### Context-Driven State

Parent components share state with sub-components via React Context, not `cloneElement` or prop injection. Where the children only need the parent's look, the parent publishes `content` in its host frame. Two factory functions create the contexts a component shares with its own sub-components:

| Factory                                   | Behavior                                 | Use Case                                 |
| ----------------------------------------- | ---------------------------------------- | ---------------------------------------- |
| `createComponentContext<T>(name)`         | Hook **throws** if used outside provider | Required parent (Dialog → DialogTrigger) |
| `createOptionalComponentContext<T>(name)` | Hook returns **null** if no provider     | Optional parent (ChipGroup → Chip)       |

Both return a `[Provider, useHook]` tuple:

```tsx
const [DialogProvider, useDialog] = createComponentContext<DialogContextValue>('Dialog');

// In Dialog:
<DialogProvider value={ctx}>{children}</DialogProvider>;

// In DialogTrigger:
const { open, setOpen } = useDialog();
```

### Controllable State

All stateful components support both **controlled** and **uncontrolled** modes via `useControllableState`:

```tsx
const [value, setValue] = useControllableState({
  value: controlledValue, // undefined = uncontrolled
  defaultValue: initialValue,
  onChange: callback,
});
```

When `value` is `undefined`, the hook manages internal state. When `value` is provided, it acts as a pass-through and only calls `onChange`. `setValue` accepts a value or an updater function, does nothing when the next value is identical to the current one, and has a stable reference (never changes), which avoids unnecessary re-renders in consumers.

---

## Layer Stack

Every interactive M3 component is built from the same three building blocks, composed in a fixed order:

```
Pressable                       ← gesture handling + interaction progress
  └─ Surface                    ← animated shape + shadow + focus ring
      ├─ StateLayer              ← interaction feedback overlay + disabled overlay
      └─ [Content]               ← component-specific children (given a context provider or a host frame)
```

Each layer reads from the layer above it via context — no prop wiring between them. This means a component author wires together the layers once, and interaction animations "just work." A component never animates shape, state layer, elevation, or focus ring itself and never hand-rolls shadow or clip views.

### Why This Order Matters

- **Pressable** must be outermost — it owns the gesture detector and provides interaction progress to everything inside it.
- **Surface** sits inside a Pressable when the component is interactive — it reads interaction progress from it. A static container uses it with no Pressable above, and it then draws its rest shape and elevation. Internally it renders two views so the shadow is not clipped by the shape (see [Surface](#surface)).
- **StateLayer** is absolute-positioned inside the Surface — it fills the clipped area and overlays the content with interaction tint.

---

## Building Blocks

### Pressable

**Source:** [`src/components/custom/pressable.tsx`](../src/components/custom/pressable.tsx)

Custom Pressable built on the React Native Gesture Handler v3 hook API. Replaces RN's Pressable with a gesture-driven system that tracks four interaction states as spring-animated SharedValues.

#### Interaction Progress

Pressable creates and provides `InteractionProgress` via context — a pair of interaction sets:

```
InteractionProgress
├─ effects: { press, hover, focus, drag }    ← no-overshoot springs
└─ spatial: { press, hover, focus, drag }    ← overshoot-allowed springs
```

Each value is a `SharedValue<number>` that springs between 0 (inactive) and 1 (active). The dual-channel design maps to M3's motion model:

| Channel   | Spring Type       | Used For                                           |
| --------- | ----------------- | -------------------------------------------------- |
| `effects` | Effects (damped)  | Opacity, color, elevation — should settle cleanly  |
| `spatial` | Spatial (elastic) | Shape morphing, position — can have elastic bounce |

A component that renders the Pressable and needs these values itself (to drive an animation outside the Pressable tree) passes an `interactionRef` and reads the same shared values from it. A wrapper that must own the progress of a Pressable it does not control creates it with `useInteractionProgress()` and hands it in through the `interaction` prop or the `DriveInteraction` provider; the Pressable then drives that progress instead of its own (see [Pressable](./building-blocks/pressable.md#hoisting-progress)).

#### Gesture Composition

Built-in gestures are created with the v3 hooks (`useTapGesture`, `useLongPressGesture`, `useHoverGesture`, `usePanGesture`) and composed internally:

- **Tap** — `onBegin` → press=1, `onDeactivate` → fires `onPress`, `onFinalize` → press=0
- **Long press** — takes priority over tap via `useExclusiveGestures(longPress, tap)`, and only when `onLongPress` is provided. `onLongPressOut` runs when a recognized one ends
- **Hover** — tracks pointer enter/leave (web/desktop)
- **Drag** — opt-in via `draggable` prop, tracks drag state only (no translation)
- **External** — consumer can pass an additional gesture via the `gesture` prop, composed simultaneously. It must be created with the v3 hooks; the legacy `Gesture.*` builders are not supported

All gesture callbacks run on the **UI thread** via RNGH worklets. Spring animations fire directly in callbacks — zero JS bridge crossings, zero React re-renders for interaction state. JS callbacks (`onPress`, `onPressIn`, and so on) are scheduled back with `scheduleOnRN`.

#### Focus Handling

RNGH has no focus gesture, so focus/blur use RN's native events on the JS thread. Focus animations are suppressed when triggered by pointer interaction (press or hover already active) to prevent double-feedback.

#### Web Keyboard Support

Space and Enter mirror the touch lifecycle: `keydown` starts the press animation (and calls `preventDefault` so Space does not scroll and Enter does not submit forms), and `keyup` fires `onPress` and releases the press animation, matching native button behavior. A guard stops the synthetic click the browser generates afterward from firing `onPress` a second time.

#### Motion Speed

The `speed` prop selects which spring tier to use:

| Speed       | Effects Spring Key | Spatial Spring Key |
| ----------- | ------------------ | ------------------ |
| `'fast'`    | `fastEffects`      | `fastSpatial`      |
| `'default'` | `defaultEffects`   | `defaultSpatial`   |
| `'slow'`    | `slowEffects`      | `slowSpatial`      |

Springs are resolved from `theme.motion.springs[scheme]` where `scheme` is `'expressive'` or `'standard'`.

---

### StateLayer

**Source:** [`src/components/custom/state-layer.tsx`](../src/components/custom/state-layer.tsx)

Absolute-positioned overlay that provides visual interaction feedback per M3's state layer model. Renders inside a Surface so it's clipped to the component's shape.

#### How It Works

1. Reads `InteractionProgress.effects` from the nearest Pressable via `useInteraction()`
2. Multiplies each interaction's progress (0–1) by its M3 state opacity
3. Takes the **max** of all active opacities as the layer opacity
4. Tints with the specified theme color (`color`, default `'onSurface'`), or with `pressedColor`, when given, while press is the strongest interaction

#### M3 State Opacities

| State   | Opacity | Source                |
| ------- | ------- | --------------------- |
| Hover   | 8%      | `theme.state.hover`   |
| Focus   | 10%     | `theme.state.focus`   |
| Pressed | 10%     | `theme.state.pressed` |
| Dragged | 16%     | `theme.state.dragged` |

#### Disabled Overlay

When `disabled={true}`, an additional overlay renders alongside the state layer:

- Color: `scheme.onSurface`
- Opacity: `theme.state.disabledContainer` (0.12) by default
- Components can override via `disabledOpacity` (e.g., Button uses 0.10 per M3 button spec)

#### Graceful Degradation

When used outside a Pressable (no interaction context), the layer renders transparent with zero opacity — no error, no visual effect. This allows components to optionally support interaction without conditional rendering.

---

### Surface

**Source:** [`src/components/custom/surface.tsx`](../src/components/custom/surface.tsx)

The single container for shape, elevation, and the focus ring. It reads interaction progress from the nearest Pressable and animates all three on the UI thread. It renders two `Animated.View`s: an outer view that casts the shadow (rounded, not clipped) and an inner view that clips its children to the rounded shape and carries the consumer `style`. iOS cannot render a shadow and clip content on the same view, hence the split. Both views share one derived corner computation, so the shape math runs once per frame.

#### Shape Specification

The `shape` prop is either a token or a per-corner object:

| Form              | Example                       | Description                          |
| ----------------- | ----------------------------- | ------------------------------------ |
| Token (string)    | `'full'`, `'medium'`, `'none'` | Resolved from `theme.shape`          |
| Per-corner object | `{ topStart: 'xlarge', ... }` | Asymmetric, using logical directions |

Each corner of a per-corner object is either a token or a raw pixel number. Logical directions (`topStart`/`topEnd`/`bottomStart`/`bottomEnd`) are mapped to physical `Left`/`Right` properties at render time based on RTL state — Reanimated's web runtime drops logical border-radius properties.

#### Shape Token Scale

From `theme.shape`:

| Token             | Pixels |
| ----------------- | ------ |
| `none`            | 0      |
| `xsmall`          | 4      |
| `small`           | 8      |
| `medium`          | 12     |
| `large`           | 16     |
| `largeIncreased`  | 20     |
| `xlarge`          | 28     |
| `xlargeIncreased` | 32     |
| `xxlarge`         | 48     |
| `full`            | 9999   |

#### Interaction Shape Morphing

When `interactions.shapes` is provided, the container interpolates from rest shape toward the active interaction's target shape using **spatial** progress (overshoot allowed). Blending is additive in M3 priority order:

```
hover → focus → press → drag
```

Each interaction shifts corners from their current position toward its target proportionally to its progress. Higher-priority interactions layer on top of lower-priority ones.

#### maxRadius Capping

Border radius is capped at `containerHeight / 2` to prevent iOS CoreAnimation artifacts. The `full` token (9999) would cause visual glitches when animating to smaller values — capping at half the view height produces an identical pill shape without the animation artifacts.

#### Rest Shape Transitions

When the `shape` prop changes (e.g., toggle selection inverts shape), the container animates between the previous and new rest shape using the spatial spring of its `speed` tier (default `'fast'`). This is separate from interaction morphing.

#### Elevation

M3 defines 6 discrete elevation levels (0–5). The `elevation` prop takes a level or a `SharedValue<number>` (for example scroll-linked elevation). The shadow properties (offset, opacity, radius) are interpolated between adjacent levels, so fractional levels animate smoothly; Android `elevation` is rounded to an integer.

```
Level 0: flat (no shadow)
Level 1: slight lift (cards, elevated buttons)
Level 2: hover state for elevated components
Level 3: navigation bars, FABs
Level 4: search bars
Level 5: top app bars on scroll
```

When `interactions.elevations` is provided, the container reads **effects** progress from the nearest Pressable and blends from the rest level toward the interaction target, in the same additive priority order as shape morphing.

Common patterns, as used by Button and FAB:

- Filled/tonal buttons: rest 0, `interactions={{ elevations: { hover: 1 } }}`
- Elevated buttons: rest 1, hover 2, press 1
- FABs: rest 3, hover 4
- Disabled: no elevation interactions

#### Focus Ring

Surface also renders the M3 focus ring as an outline, visible only on web during keyboard focus and suppressed when press or drag is active. Defaults are 3dp width, 2dp offset, and `scheme.secondary`; the `focus` prop customizes it, and `focus={false}` disables it.

---

## Theming System

### Theme Structure

Generated by `generateTheme({ dark, sourceColor })` (or both at once with `generateThemes()`) from a single source color:

```
Theme
├─ scheme: Scheme          ← 49 color roles (primary, onPrimary, surface, etc.)
├─ shape: Shape            ← border radius scale (none → full)
├─ elevation: Elevation    ← shadow configs per level (0–5)
├─ motion: Motion          ← springs, easing curves, durations
│   ├─ scheme: MotionScheme        ← 'expressive' | 'standard'
│   ├─ spring: SpringSet           ← the springs of the active scheme
│   ├─ springs: { expressive, standard }  ← each has 6 springs (fast/default/slow × effects/spatial)
│   ├─ easing: { ... }            ← cubic bezier curves
│   └─ duration: { ... }          ← timing tokens (short1–extraLong4)
├─ state: State            ← interaction opacities (hover, focus, pressed, dragged, disabledContainer, disabledContent)
├─ pallettes: Palettes     ← tonal palettes for advanced color derivation
└─ typography: Typography  ← type scale (display, headline, title, body, label × small/medium/large) plus emphasized variants
```

### Runtime Theme Settings

**Source:** [`src/theme/settings.ts`](../src/theme/settings.ts)

A centralized, reactive store for all runtime-mutable theme settings (source color, theme mode, motion scheme, reduced motion). Built on `useSyncExternalStore` for React integration.

#### Architecture

The store holds a frozen `ThemeSettings` snapshot. Every call to `updateThemeSettings` short-circuits if no value actually changed (preserving referential stability), then selectively applies side effects and notifies subscribers:

```
updateThemeSettings({ sourceColor: '#FF5722' })
  │
  ├─ No values changed?   → return (same snapshot reference, no re-renders)
  ├─ Replace _settings with new frozen object
  ├─ sourceColor changed? → generateThemes() + UnistylesRuntime.updateTheme()
  ├─ motionScheme changed? → buildMotion() + patch motion on existing themes
  ├─ themeMode changed?   → UnistylesRuntime.setAdaptiveThemes/setTheme()
  ├─ reducedMotion changed? → (no side effect — components react via re-render)
  └─ Notify all useSyncExternalStore subscribers
```

This design avoids regenerating themes on every update — only `sourceColor` triggers the expensive `@material/material-color-utilities` pipeline. `motionScheme` changes patch only the motion springs on existing themes (via `buildMotion`), skipping color generation entirely.

#### Initialization

`configure()` calls `initThemeSettings()` internally, capturing:

- The initial runtime settings (sourceColor, themeMode, motionScheme, reducedMotion)
- The static generation options (fontFamily, overrides, lightOverrides, darkOverrides) so that future `updateThemeSettings` calls preserve them

#### Persistence

The store is ephemeral by default. `onThemeSettingsChange(callback)` registers a callback invoked after every update — consumers plug in AsyncStorage, MMKV, or any storage layer.

### Unistyles Integration

Styles use `StyleSheet.create` from `react-native-unistyles` for theme-aware styling:

```tsx
const styles = StyleSheet.create((theme) => ({
  container: {
    backgroundColor: theme.scheme.primary,
    borderRadius: theme.shape.medium,
  },
}));
```

#### Variants

Conditional styling based on component state uses unistyles variants:

```tsx
// In stylesheet:
variants: {
  variant: {
    filled: { backgroundColor: theme.scheme.primary },
    outlined: { borderWidth: 1, borderColor: theme.scheme.outlineVariant },
  },
  disabled: {
    true: { backgroundColor: undefined },
    false: {},
  },
}

// In component:
styles.useVariants({ variant, disabled });
```

#### Compound Variants

Cross-variant combinations use `compoundVariants` for rules that depend on multiple variant axes:

```tsx
compoundVariants: [
  { variant: 'outlined', disabled: true, styles: { borderColor: theme.scheme.outlineVariant } },
  { size: 'large', variant: 'outlined', styles: { borderWidth: 2 } },
];
```

### Animated Theme Access

For values needed inside `useAnimatedStyle` worklets, use `useAnimatedTheme()` from `react-native-unistyles/reanimated`:

```tsx
const animatedTheme = useAnimatedTheme();

const animatedStyle = useAnimatedStyle(() => {
  const t = animatedTheme.value;
  return { backgroundColor: t.scheme.primary };
});
```

This provides a SharedValue that tracks theme changes (including dark/light mode transitions) on the UI thread.

---

## Motion System

### Spring-Based Animation

All interaction animations use physics-based springs via Reanimated's `withSpring`. No duration-based timing for interaction feedback. Every spring config carries `mass: 1`, because `withSpring` merges a partial config over a default of mass 4 (see "Spring mass fix" in the [stack playbook](./stack-playbook.md)).

Springs are organized in a 2×3 matrix:

|             | Fast          | Default          | Slow          |
| ----------- | ------------- | ---------------- | ------------- |
| **Effects** | `fastEffects` | `defaultEffects` | `slowEffects` |
| **Spatial** | `fastSpatial` | `defaultSpatial` | `slowSpatial` |

**Effects springs** are critically damped (no overshoot) — used for opacity, color, and elevation where overshoot would look wrong (negative opacity, color beyond target).

**Spatial springs** allow overshoot — used for shape morphing and position where elastic bounce adds physical feel.

### Motion Schemes

Two spring sets are available:

- **`expressive`** — bouncier, more personality (M3 Expressive default)
- **`standard`** — more restrained, professional

The active scheme is set globally on the theme (`theme.motion.scheme`) and can be overridden per-component via the `scheme` prop on Pressable.

### Duration & Easing Tokens

Available for non-spring animations (layout transitions, enter/exit animations):

- **Durations:** `short1` (50ms) through `extraLong4` (1000ms)
- **Easing:** emphasized, standard, and legacy cubic bezier curves

---

## Hooks

Details in [`docs/building-blocks/context-and-hooks.md`](./building-blocks/context-and-hooks.md).

### useControllableState

Core pattern for controlled/uncontrolled components. See [Controllable State](#controllable-state) above.

### useInteraction

Exported from `src/components/custom/pressable.tsx`. Reads `InteractionProgress` from the nearest Pressable context. Returns `null` when used outside a Pressable.

```tsx
const progress = useInteraction();
if (progress) {
  // progress.effects.press.value — effects spring (0–1)
  // progress.spatial.press.value — spatial spring (0–1)
}
```

### useMotionConfig

Centralized spring config resolution for all animations. Returns `{ effects, spatial, reducedMotion }` — `effects` and `spatial` hold the resolved spring configs for use with `withSpring` on either thread. Handles speed-to-spring-key mapping, motion scheme resolution, and reduced motion (spatial springs snap near-instantly, effect springs use faster fades). The `reducedMotion` setting in the theme settings store (`'device'`, `true`, or `false`) decides whether the OS preference or a forced value applies, so changes propagate to all animated components automatically.

```tsx
const motion = useMotionConfig('fast', scheme);
value.value = withSpring(target, motion.effects.value);
```

### usePresence

`usePresence(open, springType, options)` — mount/unmount lifecycle hook. Returns `{ mounted, value }`: `value` is a SharedValue that springs between 0 and 1, and `mounted` stays true until the exit animation completes. `options` takes an optional `scheme` and an `onExitComplete` callback.

### useOverlayPresence

The presence behind `Overlay`, the web floating layer and the standard side sheet, navigation drawer and bottom sheet. Returns `{ mounted, progress, fade }`: `progress` moves on a spatial spring and `fade` on an effects spring, the fast ones unless an optional speed says otherwise, both through `useMotionConfig`, so reduced motion applies. The enter springs start once the content has mounted.

### useAnchorRect

Measures the trigger that floating content, such as a menu, is placed against. `useTriggerRef`, from the same file, hands the trigger's node to it while still serving the consumer's `ref`.

---

## File Conventions

### Source Layout

- `src/components/ui/` — public M3 components, one file each
- `src/components/custom/` — internal building blocks (`Pressable`, `Surface`, `StateLayer`, `Overlay`, `FloatingLayer`, `PressTrigger`, `LabelTooltip`) and the `*-view` helpers used by the navigation adapters
- `src/navigation/`, `src/navigation/expo/` — React Navigation and Expo Router adapters
- `src/hooks/`, `src/utilities/`, `src/theme/` — shared hooks, utilities (context factories, theme generation, defaults, font loading), and theme types
- `src/configure.ts`, `src/init.ts`, `src/index.ts` — the `configure()` function, the side-effect `init` entry, and the main entry

### Component File Structure

Each file in `src/components/ui/` starts with M3 spec links (except `icon.tsx`):

```tsx
/// Material Design ComponentName
/// Overview: https://m3.material.io/components/{name}/overview
/// Specs: https://m3.material.io/components/{name}/specs
/// Guidelines: https://m3.material.io/components/{name}/guidelines
/// Accessibility: https://m3.material.io/components/{name}/accessibility
```

Followed by, with `// ----` section dividers as in `button.tsx`:

1. Imports
2. Types
3. Context definition (if compound component)
4. Constants and helper functions (size tables, shape resolution, color mapping, etc.)
5. Main component
6. Sub-components
7. Styles (`StyleSheet.create`)
8. Display names
9. Exports (types separately from values)

### Path Aliases

`@/*` resolves to `./src/*` throughout the library source. There are no barrel files except the entries listed in `package.json` `exports`.

### Export Structure

| Entry Point                                      | Contents                                                                                        |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| `react-native-material-design-3`                   | `configure`, theme settings API, theme generation, theme types, `createComponentContext`, `loadFonts` |
| `react-native-material-design-3/init`              | Side-effect only: calls `configure()` with defaults (unistyles config + font loading)           |
| `react-native-material-design-3/ui/*`              | Individual UI components                                                                        |
| `react-native-material-design-3/navigation/*`      | React Navigation adapters                                                                       |
| `react-native-material-design-3/navigation/expo/*` | Expo Router adapters                                                                            |
| `react-native-material-design-3/utilities/*`       | Composition primitives, one entry per file of `src/utilities/`: `content`, `create-ambient`, `defaults`, `edges`, `host-frame`, `layout-motion`, `selection` and the rest |
| `react-native-material-design-3/custom/*`          | Building blocks, one entry per file of `src/components/custom/`: `slot`, `create-scope`, `seam-scope`, `pressable`, `surface` and the rest |

<!-- docs-sync: 11d9c4a3df8b -->
