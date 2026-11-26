# FloatingLayer

> The layer that content floating beside an element is drawn in, above the app and out of reach of any ancestor's clipping.

Source: [`src/components/custom/floating-layer.tsx`](../../src/components/custom/floating-layer.tsx) (native) · [`src/components/custom/floating-layer.web.tsx`](../../src/components/custom/floating-layer.web.tsx) (web)

---

## Purpose

A tooltip hangs from an element without taking over the screen. It must not be clipped by the `Surface` around its trigger, and on web it must not block the page: hover has to stay on the trigger, and keyboard focus has to stay where it is. The shared [`Overlay`](./overlay.md) is a modal shell, and an RN `Modal` on web covers the page and traps focus.

`FloatingLayer` has one file per platform, behind one set of props. Metro picks the web file for a web bundle. Types come from the native file.

It draws nothing, places nothing and has no dismiss timer. The host positions its content, animates it and decides when it closes.

[`Tooltip`](../components/tooltips.md) is its one consumer. Neither platform has been run.

---

## Props

```tsx
<FloatingLayer open={open} onDismiss={close} anchorRef={triggerRef}>
  <Bubble />
</FloatingLayer>
```

- `open` is whether the layer is open. It stays mounted until the exit animation ends.
- `onDismiss` runs when the layer asks to close. The host decides whether to, normally by setting `open` to `false`.
- `anchorRef` is the node the content hangs from. On web, a press on it is left to the node itself, so a trigger can toggle its own content. Native ignores it. [`useAnchorRect`](./context-and-hooks.md#useanchorrect) returns one as `triggerRef`.
- `dismissLabel` is native only: the accessibility label of the transparent area around the content, which is a button. Default `'Close'`.
- `children` fill the window. Position them absolutely, in window coordinates, as `measureInWindow` gives them.

---

## Content

The content reads `progress` and `fade` from [`useOverlay()`](./overlay.md#progress) on both platforms, and animates its own views:

```tsx
const { progress, fade } = useOverlay();
const style = useAnimatedStyle(() => ({
  opacity: interpolate(fade.value, [0, 1], [0, 1], Extrapolation.CLAMP),
  transform: [{ scale: 0.8 + 0.2 * progress.value }],
}));
```

React context reaches the content on both platforms, so a host's providers and ambients still apply. The layer does not reset `Edges`, `Selection`, `Content` or the seam scope; a host that must keep them out of its content resets them.

---

## Native

The layer is an `Overlay` with a transparent scrim, so it is an RN `Modal`. While it is open, a press outside the content only dismisses it and does not reach what is underneath. The hardware back button dismisses it too. A portal host would lift the limit, and the library has none yet.

---

## Web

The layer is a portal into `document.body`, made with `createPortal` from `react-dom`, in a fixed view that covers the window. Only the content takes pointer events. It sits at `zIndex` 10000, above the web `Modal`.

While open it dismisses on:

- a press outside the content and the anchor, which still reaches its target
- Escape, which is stopped there, so it does not also close a `Modal` around the layer
- a scroll outside the content, because the content is placed in window coordinates and would be left behind

Nothing is rendered on a server.

`react-dom` is an optional peer dependency, needed only for web. The library compiles without TypeScript's DOM lib, so the web file declares the few DOM members it uses.

---

## Known Limits

- Native blocks the first press outside the content.
- On web, content opened over a `Modal` is outside that modal's focus trap, so focus moved into it is pulled back.
- On web, the content is outside the app's root, so a `dir` set on an element inside the app does not reach it.

<!-- docs-sync: 5c65fc3fbfc6 -->
