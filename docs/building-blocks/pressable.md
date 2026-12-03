# Pressable

> Custom gesture-driven Pressable that tracks interaction states as spring-animated SharedValues.

Source: [`src/components/custom/pressable.tsx`](../../src/components/custom/pressable.tsx)

---

## Purpose

Replaces React Native's built-in `Pressable` with a system built on React Native Gesture Handler (v3 hook API). Every interactive M3 component wraps its content in this Pressable — it's the outermost layer in the [layer stack](../architecture.md#layer-stack) and the source of all interaction state.

The key difference from RN's Pressable: interaction state is tracked as **spring-animated SharedValues** rather than boolean callbacks. This means child building blocks (StateLayer, Surface) can read interaction progress continuously and animate in response — all on the UI thread, with zero React re-renders.

For which gesture-handler and Reanimated primitive fits each motion pattern, and the evidence behind it, see [the stack playbook](../stack-playbook.md#press-feedback-and-interaction-progress).

---

## Props

```tsx
type PressableProps = Omit<ViewProps, 'style' | 'hitSlop'> & {
  ref?: React.Ref<React.ComponentRef<typeof View>>;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;

  // Gesture callbacks
  onPress?: (e: TapEvent) => void;
  onPressIn?: (e: TapEvent) => void;
  onPressOut?: (e: TapEvent) => void;
  onLongPress?: (e: LongPressEvent) => void;
  onLongPressOut?: (e: LongPressEvent) => void; // Needs onLongPress
  onHoverIn?: (e: HoverEvent) => void;
  onHoverOut?: (e: HoverEvent) => void;
  onFocus?: (e: NativeSyntheticEvent<TargetedEvent>) => void;
  onBlur?: (e: NativeSyntheticEvent<TargetedEvent>) => void;

  // Configuration
  disabled?: boolean; // Default: false
  hitSlop?: Insets | number;
  accessibilityHint?: string;
  delayLongPress?: number; // Default: 500ms
  draggable?: boolean; // Default: false
  speed?: MotionSpeed; // 'fast' | 'default' | 'slow'. Default: 'default'
  scheme?: MotionScheme; // 'expressive' | 'standard'. Default: theme's active scheme
  gesture?: SingleGesture | ComposedGesture; // Additional gesture composed simultaneously (v3 hook gestures)
  interactionRef?: React.RefObject<InteractionProgress | null>; // Exposes the shared values to the parent
  interaction?: InteractionProgress; // Drive this progress instead of the Pressable's own (see Hoisting Progress)
};
```

`TapEvent`, `HoverEvent` and `LongPressEvent` are the flat gesture-handler v3 events (`TapGestureEvent`, `HoverGestureEvent`, `LongPressGestureEvent`); they carry no `state` or `oldState`.

On native, `onLayout` on a `Pressable` reports `x` and `y` as 0, because the gesture detector's own layout node takes the view's position. The size is correct. To read where a pressable sits among its siblings, put `onLayout` on a `View` around it, as [`Tabs`](../../src/components/ui/tabs.tsx) does.

---

## Interaction Progress

Pressable creates 8 SharedValues (4 interactions × 2 spring channels) and provides them to children through one interaction context, which `useInteraction()` reads:

```
InteractionProgress
├─ effects                      ← critically damped (no overshoot)
│   ├─ press: SharedValue<number>     0 → 1 on press
│   ├─ hover: SharedValue<number>     0 → 1 on hover
│   ├─ focus: SharedValue<number>     0 → 1 on focus
│   └─ drag:  SharedValue<number>     0 → 1 on drag
└─ spatial                      ← underdamped (allows overshoot)
    ├─ press: SharedValue<number>
    ├─ hover: SharedValue<number>
    ├─ focus: SharedValue<number>
    └─ drag:  SharedValue<number>
```

### Why Two Channels?

M3's motion guidelines distinguish between:

- **Effects** — opacity, color, elevation. Overshoot would be visually wrong (e.g., opacity > 1, color past target). Uses critically damped springs.
- **Spatial** — shape, position, scale. Overshoot adds physical feel (elastic bounce on corners). Uses underdamped springs.

Building blocks self-select which channel to read:

| Building Block      | Channel   | Reason                                               |
| ------------------- | --------- | ---------------------------------------------------- |
| StateLayer          | `effects` | Opacity tint — must not overshoot                    |
| Surface (elevation) | `effects` | Shadow level — must not overshoot                    |
| Surface (shape)     | `spatial` | Border radius morphing — overshoot adds elastic feel |

### Reading Progress from the Parent

By default, progress reaches only the Pressable's children, through `useInteraction()`. A component that renders the Pressable and needs the shared values itself passes `interactionRef`:

```tsx
const interaction = useRef<InteractionProgress>(null);

<Pressable interactionRef={interaction} onPress={handlePress}>
  {children}
</Pressable>;

// In a worklet or effect: interaction.current?.spatial.hover.value
```

The ref is assigned with `useImperativeHandle`, so it is set during React's commit phase. Read `.current` in an effect or inside a worklet, not during render. It exposes the progress the Pressable actually drives, so it returns the hoisted object when one was handed in.

### Hoisting Progress

`interactionRef` reads progress out of a Pressable. Hoisting is the opposite direction: a wrapper creates the progress and the Pressable drives it. That lets a wrapper own the press state of a child it does not know about, for example to move neighbours while a button is pressed.

`useInteractionProgress()` returns the eight shared values as one stable `InteractionProgress`. Hand it to a Pressable in one of two ways:

```tsx
function Item({ children }: { children: ReactNode }) {
  const interaction = useInteractionProgress();

  // The wrapper reads interaction.spatial.press in its own worklets.
  return <HoistInteraction value={interaction}>{children}</HoistInteraction>;
}

// Or directly, on a Pressable you render yourself:
<Pressable interaction={interaction} onPress={handlePress} />;
```

A Pressable drives the first of these that is present: its `interaction` prop, the nearest `HoistInteraction`, its own progress. The progress a component reads and the progress handed down to be driven share one interaction context, `{ progress, drive }`. `HoistInteraction` sets `drive` and keeps the `progress` of the level above. `value={null}` clears `drive` and keeps `progress`. `HoistInteraction` reaches only the nearest Pressable: every Pressable publishes `{ progress }` alone for its subtree, so a nested Pressable drives its own progress. `useInteraction()` in the children returns whichever object was driven, so `StateLayer` and `Surface` need no change.

A Pressable always allocates its own eight shared values, because hooks cannot allocate lazily. When progress is handed in, those stay unused. With no prop and no provider, nothing differs from before.

---

## Gesture Architecture

### Built-in Gestures

| Gesture        | Trigger             | Thread | Progress                                                                    |
| -------------- | ------------------- | ------ | --------------------------------------------------------------------------- |
| **Tap**        | Touch down/up       | UI     | `onBegin` → 1, `onFinalize` → 0; `onPress` fires from `onDeactivate`        |
| **Long press** | Hold > delay        | UI     | Takes priority over tap via `useExclusiveGestures`; `onLongPress` fires from `onActivate`, `onLongPressOut` from `onDeactivate` |
| **Hover**      | Pointer enter/leave | UI     | `onBegin` → 1, `onFinalize` → 0                                             |
| **Drag**       | Pan (opt-in)        | UI     | `onActivate` → 1, `onFinalize` → 0                                          |

All gestures are created with the RNGH v3 hooks (`useTapGesture`, `useLongPressGesture`, `useHoverGesture`, `usePanGesture`) and their callbacks run as worklets on the **UI thread**. Spring animations fire directly inside callbacks via `withSpring`. JS callbacks (onPress, onPressIn, etc.) are scheduled back to the RN thread via `scheduleOnRN`.

`onLongPressOut` runs once a recognized long press ends, whether the finger lifts or the gesture is cancelled, and never without `onLongPress`. Use it for work that waits for the release: `onPressOut` belongs to the tap, which gives way to the long press. [`Tooltip`](../components/tooltips.md) starts its dismiss timer from it. It has not been run on a device.

The drag gesture only tracks drag state for the state layer and other consumers of `drag` progress. It does not move the view; translation is the consumer's job through the `gesture` prop.

### Composition Strategy

Hooks must run unconditionally, but only the gestures a Pressable actually needs are placed in the composed tree, to minimize RNGH recognition latency:

```
longPressOverTap = useExclusiveGestures(longPress, tap)   ← long press wins over tap
pressGesture = onLongPress ? longPressOverTap : tap

parts = [pressGesture, hover]
if draggable: parts.push(drag)
if gesture prop: parts.push(externalGesture)

composed = useSimultaneousGestures(...parts)
```

Gestures that are created but left out of `parts` are never attached to the detector.

### External Gesture Composition

Consumers can pass additional gestures via the `gesture` prop. These are composed simultaneously with the built-in gestures. The prop accepts gestures built with the v3 hooks; the legacy `Gesture.*` builders are not supported.

```tsx
const swipe = usePanGesture({
  onDeactivate: () => {
    'worklet';
    // ...
  },
});

<Pressable gesture={swipe} onPress={handlePress}>
  <Content />
</Pressable>;
```

---

## Focus Handling

RNGH has no focus gesture, so focus/blur use RN's native `onFocus`/`onBlur` events on the JS thread.

### Pointer Focus Suppression

When focus is triggered by a pointer interaction (press or hover already active), the focus animation is suppressed:

```tsx
if (ePress.value > 0.1 || eHover.value > 0.1) {
  onFocus?.(e);
  return; // Skip focus spring animation
}
```

This prevents double visual feedback — the press/hover state layer is already showing, and adding a focus animation on top would be redundant.

---

## Web Keyboard Support

Keyboard activation is split across two events to mirror the touch gesture pattern:

| Event     | Key         | Action                                                                 |
| --------- | ----------- | ---------------------------------------------------------------------- |
| `keydown` | Space/Enter | `preventDefault`, starts press animation (non-repeat only), sets guard |
| `keyup`   | Space/Enter | Fires `onPress`, releases press animation, clears guard after rAF      |

This mirrors the gesture lifecycle: `keydown` = gesture `onBegin` (press in), `keyup` = gesture `onDeactivate` + `onFinalize` (press + press out). `onPressIn`, `onPress` and `onPressOut` are called on the JS thread with an empty object as the event, so a keyboard-activated handler must not read fields from it.

### Synthetic Click Suppression

Browsers generate synthetic click events for `role="button"` elements after Enter/Space keyup. Without suppression, RNGH's tap gesture captures these and fires `onPress` a second time — causing double-toggle.

Two mechanisms prevent this:

1. **`keyboardActive` SharedValue guard** — set to 1 on keydown, cleared after `requestAnimationFrame` on keyup. The tap gesture's `onDeactivate` checks this guard and skips `onPress` if active.
2. **`handleClick` suppression** — stops propagation of click events where `event.detail === 0` (keyboard-initiated clicks have detail 0; mouse clicks have detail >= 1).

---

## Spring Resolution

Spring configs are resolved via the centralized `useMotionConfig` hook (see [context-and-hooks](./context-and-hooks.md#usemotionconfig)) and provided as SharedValues for use on both JS and UI threads:

```tsx
const motion = useMotionConfig(speed, scheme);

// In gesture callbacks (worklets) and the focus/keyboard handlers:
ePress.value = withSpring(1, motion.effects.value);
sPress.value = withSpring(1, motion.spatial.value);
```

`useMotionConfig` handles:

- Mapping the `speed` prop (`'fast'` / `'default'` / `'slow'`) to the correct spring keys
- Resolving the active motion scheme (expressive/standard) from the theme, or the `scheme` override
- Reduced motion — spatial springs become near-instant snaps, effect springs become fast fades
- Re-resolving when `speed`, `scheme`, or reduced motion preference changes

This avoids reading nested theme properties inside worklets — Reanimated's JS/UI bridge may not serialize deeply nested objects correctly, causing `withSpring` to fall back to slow defaults.

---

## Accessibility

- Renders as a `View` with `accessible={true}` and `tabIndex={disabled ? -1 : 0}`
- Hit slop is applied to both the gesture detector and the native View (TalkBack uses View bounds, not gesture hitSlop)
- Disabled state sets `cursor: 'auto'` (web) and removes from tab order
- Web focus outline uses `transparent` (not `none`) — in forced-colors mode (Windows High Contrast), the system overrides `transparent` to the system highlight color, preserving a visible focus indicator. The M3 focus ring is rendered separately by Surface's animated outline.

---

## Exports

```tsx
// Components
export { Pressable };

// Context hook, hoisting hook and ambient
export { useInteraction, useInteractionProgress, HoistInteraction };

// Types
export type {
  PressableProps,
  InteractionProgress,
  InteractionSet,
  TapEvent,
  HoverEvent,
  LongPressEvent,
  MotionSpeed,
};
```

---

## Usage in Components

Components don't interact with Pressable's internals directly. They compose it as the outermost layer. This is the shape of `src/components/ui/button.tsx`:

```tsx
import { Pressable } from '@/components/custom/pressable';
import { StateLayer } from '@/components/custom/state-layer';
import { Surface } from '@/components/custom/surface';

<Pressable onPress={handlePress} speed="fast" disabled={disabled} hitSlop={hitSlop}>
  <Surface shape="full" elevation={0} interactions={{ shapes: { press: 'small' }, elevations: { hover: 1 } }}>
    <StateLayer color="onPrimary" disabled={disabled} />
    <ContentAmbient reset value={content}>
      {children}
    </ContentAmbient>
  </Surface>
</Pressable>;
```

The building blocks inside read interaction progress automatically via `useInteraction()` — no wiring needed.

<!-- docs-sync: 545b7301aee0 -->
