# Context Factories & Shared Hooks

> Utilities that underpin the compound component pattern and state management.

Source: [`src/utilities/create-component-context.ts`](../../src/utilities/create-component-context.ts) · [`src/hooks/`](../../src/hooks/)

---

## Context Factories

Two factory functions create the context + hook pairs a compound component shares with its own parts. A host whose parts only need its look, as `Button`, publishes the [`Content`](./ambients.md#content) ambient instead and has no context for them. Import the factories from the file that declares them, with the `@/` alias:

```tsx
import { createComponentContext, createOptionalComponentContext } from '@/utilities/create-component-context';
```

### createComponentContext (required)

Creates a context where the hook **throws** if used outside the provider. Use for sub-components that must have a parent.

```tsx
const [DialogProvider, useDialog] = createComponentContext<DialogContextValue>('Dialog');

// In Dialog:
<DialogProvider value={ctx}>{children}</DialogProvider>;

// In DialogTrigger (throws if used outside Dialog):
const { open, setOpen } = useDialog();
```

Error message: `<Dialog> sub-component used outside of <Dialog>.`

### createOptionalComponentContext (optional)

Creates a context where the hook returns **null** when no provider is present. Use for building blocks that can work independently.

```tsx
const [InteractionProvider, useInteraction] = createOptionalComponentContext<InteractionProgress>('Interaction');

// In StateLayer (gracefully handles missing Pressable):
const progress = useInteraction();
if (!progress) return { backgroundColor: 'transparent', opacity: 0 };
```

### When to Use Which

| Scenario                                                | Factory             |
| ------------------------------------------------------- | ------------------- |
| Sub-component that only makes sense inside parent       | `create...`         |
| Building block that enhances but doesn't require parent | `createOptional...` |

Examples:

- `DialogTrigger` → required (meaningless outside Dialog) → `createComponentContext`
- `StateLayer` → optional (renders transparent without Pressable) → `createOptionalComponentContext`

Each such component exports its hook (`useDialog`). The component standard in `.claude/rules/components.md` explains how compound components use these.

---

## Shared Hooks

### useControllableState

Source: [`src/hooks/use-controllable-state.ts`](../../src/hooks/use-controllable-state.ts)

The core pattern for components that support both controlled and uncontrolled modes.

```tsx
import { useControllableState } from '@/hooks/use-controllable-state';

function useControllableState<T>({
  value, // Controlled value (undefined = uncontrolled)
  defaultValue, // Initial value for uncontrolled mode
  onChange, // Called on every state change (both modes)
}): [T, (next: T | ((prev: T) => T)) => void];
```

**Behavior:**

- When `value` is `undefined` → manages internal state via `useState`, fires `onChange` on change
- When `value` is provided → acts as pass-through, only fires `onChange` (doesn't call `setState`)
- `setValue` has a **stable reference** (never changes) — avoids unnecessary re-renders in children
- Uses `Object.is` comparison to skip no-op updates

**Used by:** Button, IconButton, SplitButton, FAB, ExtendedFAB, FABMenu, Chips, Checkbox, RadioButton, Switch, Tabs, NavigationBar, NavigationDrawer, NavigationRail, Dialog, Menus, Search, Snackbar, SideSheets, BottomSheet, Tooltips, DatePicker, TimePicker.

### useInteraction

Source: [`src/components/custom/pressable.tsx`](../../src/components/custom/pressable.tsx)

Reads `InteractionProgress` from the nearest Pressable context. Returns `null` outside a Pressable.

```tsx
import { useInteraction } from '@/components/custom/pressable';

const progress = useInteraction();
// progress.effects.press.value — effects spring (0–1)
// progress.spatial.hover.value — spatial spring (0–1)
```

Used by StateLayer and Surface internally, and by Checkbox, RadioButton, Switch and TextField for their own interaction-driven animation. A component that renders the Pressable itself and needs the same values reads them through Pressable's `interactionRef` prop instead.

### usePresence

Source: [`src/hooks/use-presence.ts`](../../src/hooks/use-presence.ts)

Mount/unmount lifecycle hook. Tracks `mounted` state and defers unmount until the exit spring finishes.

```tsx
import { usePresence } from '@/hooks/use-presence';

const { mounted, value } = usePresence(isVisible, 'defaultSpatial');
// mounted = true while visible OR exit animation is running
// value = SharedValue animating 0→1 (enter) or 1→0 (exit)

const style = useAnimatedStyle(() => ({ opacity: value.value }));

if (!mounted) return null;
```

**Parameters:**

- `open` — whether the content should be present
- `springType` — a key of the theme's `SpringSet` (`'fastSpatial'`, `'fastEffects'`, `'defaultSpatial'`, and so on)
- `options.scheme` — override the active motion scheme
- `options.onExitComplete` — called after the exit animation finishes and `mounted` becomes false

The first render does not animate: `value` starts at `1` when `open` is true and `0` otherwise. The exit completion flips `mounted` through `scheduleOnRN`.

**Status:** no component calls `usePresence` yet, because it ignores reduced motion. [`Overlay`](./overlay.md) (which hosts `Dialog` and the pickers) uses [`useOverlayPresence`](#useoverlaypresence), `Search` keeps its presence on `useMotionConfig`, and Snackbar manages its own `mounted` state. See [the stack playbook](../stack-playbook.md#presence-and-exit) for when to use it.

### useOverlayPresence

Source: [`src/hooks/use-overlay-presence.ts`](../../src/hooks/use-overlay-presence.ts)

The presence of something that floats above the app: when to mount it, and the two values that animate it in and out.

```tsx
import { useOverlayPresence } from '@/hooks/use-overlay-presence';

const { mounted, progress, fade } = useOverlayPresence(open, speed);
// progress: spatial spring, 0→1, can overshoot. Scale and position.
// fade: effects spring, 0→1, no overshoot. Opacity.
// speed (optional): 'fast' (default), 'default' or 'slow', as in useMotionConfig.

if (!mounted) return null;
```

`mounted` turns `true` on open and `false` when `fade` finishes on close. The enter springs start once the content has mounted, so a slow first render cannot swallow the animation. Unlike `usePresence`, the springs come from `useMotionConfig`, so reduced motion applies, and content that is open on its first render animates in. Used by [`Overlay`](./overlay.md), the web [`FloatingLayer`](./floating-layer.md), the standard [bottom sheet](../components/bottom-sheet.md) and, through [`StandardEdgeSheet`](./overlay.md#edge-sheets), the standard [side sheet](../components/side-sheets.md), [navigation drawer](../components/navigation-drawer.md) and [navigation rail](../components/navigation-rail.md) that hides while collapsed.

### useAnchorRect

Source: [`src/hooks/use-anchor-rect.ts`](../../src/hooks/use-anchor-rect.ts)

Measures the trigger that floating content is placed against, while that content is open. It only measures: each host places its content by its own rules.

```tsx
import { useAnchorRect, useTriggerRef } from '@/hooks/use-anchor-rect';

const { anchor, triggerRef, setTrigger } = useAnchorRect(open, 'Menu: there is no MenuTrigger …');

// In the trigger part, with the consumer's own `ref`:
const setRef = useTriggerRef(ref, setTrigger);
```

- `anchor` is the trigger's `x`, `y`, `width` and `height` in the window. It is `undefined` while measuring and `null` when there is no trigger, which also logs the second argument in `__DEV__`. Pass a constant string.
- Every open measures afresh. A close keeps the last value for the exit animation. A change of window size measures again, and a move of an ancestor alone does not.
- `useTriggerRef` hands the node to `setTrigger` and still serves the consumer's `ref`, a callback (with or without a cleanup) or an object.

Used by [`Menu`](../components/menus.md) and [`Tooltip`](../components/tooltips.md).

### useMotionConfig

Source: [`src/hooks/use-motion-config.ts`](../../src/hooks/use-motion-config.ts)

Centralized spring config resolution for all animations. Returns SharedValue-like holders containing the resolved spring configs for use with `withSpring` on either thread, plus the reduced-motion flag.

```tsx
import { useMotionConfig } from '@/hooks/use-motion-config';

const motion = useMotionConfig('fast', scheme);

// In useEffect, gesture callbacks, or anywhere:
value.value = withSpring(target, motion.effects.value); // opacity, color, elevation
value.value = withSpring(target, motion.spatial.value); // position, shape, scale
// motion.reducedMotion — boolean, true when reduced motion is active
```

**Parameters:**

- `speed` — Element size bucket (`MotionSpeed`): `'fast'` (small controls), `'default'` (medium), `'slow'` (full-screen)
- `scheme` — Optional override for the active motion scheme (`'expressive'` | `'standard'`)

**Handles:**

- Mapping speed to the correct spring keys (`fastEffects`, `defaultSpatial`, etc.)
- Resolving the active motion scheme from the theme
- Reduced motion — spatial springs snap near-instantly, effect springs use faster fades. The device setting or the library's `reducedMotion` theme setting decides.
- Re-resolving when speed, scheme, or reduced motion preference changes

<!-- docs-sync: 7d7012d2feb9 -->
