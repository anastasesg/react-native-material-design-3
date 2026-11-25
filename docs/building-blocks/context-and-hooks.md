# Context Factories & Shared Hooks

> Utilities that underpin the compound component pattern and state management.

Source: [`src/utilities/create-component-context.ts`](../../src/utilities/create-component-context.ts) · [`src/hooks/`](../../src/hooks/)

---

## Context Factories

Two factory functions create the context + hook pairs used by every compound component. Import them from the file that declares them, with the `@/` alias:

```tsx
import { createComponentContext, createOptionalComponentContext } from '@/utilities/create-component-context';
```

### createComponentContext (required)

Creates a context where the hook **throws** if used outside the provider. Use for sub-components that must have a parent.

```tsx
const [ButtonProvider, useButton] = createComponentContext<ButtonCtx>('Button');

// In Button:
<ButtonProvider value={ctx}>{children}</ButtonProvider>;

// In ButtonIcon (throws if used outside Button):
const { size, variant, disabled } = useButton();
```

Error message: `<Button> sub-component used outside of <Button>.`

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

- `ButtonIcon` → required (meaningless outside Button) → `createComponentContext`
- `StateLayer` → optional (renders transparent without Pressable) → `createOptionalComponentContext`

Each component exports its hook (`useButton`) next to its provider. The component standard in `.claude/rules/components.md` explains how compound components use these.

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

Used by StateLayer and Surface internally, and by Checkbox, RadioButton, Switch and NavigationRail for their own interaction-driven animation. A component that renders the Pressable itself and needs the same values reads them through Pressable's `interactionRef` prop instead.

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

**Status:** no component calls `usePresence` yet, because it ignores reduced motion. `Search` and [`Overlay`](./overlay.md) (which hosts `Dialog` and the pickers) keep their presence on `useMotionConfig`, and Snackbar, Menus and BottomSheet manage their own `mounted` state. See [the stack playbook](../stack-playbook.md#presence-and-exit) for when to use it.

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

**Used by:** Pressable (interaction springs), Surface (rest shape transitions), Overlay (and so Dialog, DatePicker and TimePicker), TimePicker's dial, Snackbar, Search, Slider, Switch, TextField, NavigationDrawer, NavigationRail, SideSheets, SplitButton.

<!-- docs-sync: 24ef84704a1c -->
