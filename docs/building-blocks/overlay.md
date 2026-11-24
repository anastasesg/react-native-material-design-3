# Overlay

> The shell a modal surface is hosted in: a native `Modal`, an optional scrim and the presence motion, so a dialog or a sheet only draws itself.

Source: [`src/components/custom/overlay.tsx`](../../src/components/custom/overlay.tsx)

---

## Purpose

Every modal surface needs the same four things: a layer above the app, a scrim that dims what is behind it, a way to dismiss it, and a mount and unmount that waits for the exit animation. Written once per component, that is a `mounted` flag, a few shared values and an effect, repeated in each overlay. `Overlay` is that part, written once.

A host passes `open` and `onDismiss`, and animates its own views from one `progress` value. It never tracks `mounted`.

`Dialog` is the first consumer. The other overlays (side sheets, bottom sheet, the pickers, menus, the navigation drawer, search) still carry their own copy and move onto it when they are rewritten.

---

## Props

```tsx
<Overlay open={open} onDismiss={dismiss} scrimLabel="Close dialog">
  {children}
</Overlay>
```

- `open` is whether the overlay is open. It stays mounted until the exit animation ends.
- `onDismiss` runs when the scrim is pressed or the hardware back button is used. The host decides whether to close, normally by setting `open` to `false`.
- `scrim` draws the scrim and makes a press on it dismiss. Default `true`.
- `scrimStyle` is applied to the scrim after its own, so a consumer can change its color or opacity.
- `scrimLabel` is the accessibility label of the scrim, which is a button. Default `'Close'`.
- `children` fill the overlay. The host positions them with an absolutely filled view.

---

## Progress

`useOverlay()` returns two shared values, each `0` while closed and `1` while open:

- `progress` moves on the fast spatial spring (`useMotionConfig('fast')`), so it overshoots `1` briefly, and reduced motion turns it into a near-instant snap. Drive scale and position from it.
- `fade` moves on the fast effects spring, which never overshoots, and reduced motion keeps it a quick fade. Drive opacity from it.

A host derives its views from them in `useAnimatedStyle`:

```tsx
const frameStyle = useAnimatedStyle(() => ({
  opacity: interpolate(fade.value, [0, 1], [0, 1], Extrapolation.CLAMP),
  transform: [{ scale: 0.9 + 0.1 * progress.value }],
}));
```

Clamp what must not leave its range (opacity), and leave unclamped what should settle with a bounce (scale). The scrim's own opacity follows `fade` from `0` to `0.32`, clamped.

The hook throws outside an `Overlay`, like `createComponentContext`.

---

## Mounting

The overlay renders nothing while closed. On open it mounts, `progress` springs to `1` and `fade` springs to `1`. On close both spring to `0`, and the content unmounts when `fade` finishes, through `scheduleOnRN`, because opacity is what the eye follows out (and under reduced motion `progress` snaps at once while `fade` still plays). An overlay that is open on its first render still animates in, and one that starts closed does not run an exit.

Content therefore mounts fresh on every open, so its state resets. A host that must keep state across opens keeps it above the `Overlay`.

`usePresence` is not used, because it ignores reduced motion.

---

## Modal

The overlay is an RN `Modal`. `.claude/rules/motion.md` asks for an always-mounted absolutely positioned view instead, because a `Modal` creates a native window on every mount. That is not possible without a portal host: an absolutely positioned view renders inside its parent, so it cannot cover the app from a nested screen. The library has no portal host yet.

Two things come with the `Modal` and live in this file for every host. The content sits in a `GestureHandlerRootView`, because `Pressable` runs on gesture handler and a `Modal`'s content is outside the app's root view on Android. And the `Modal` lists all four orientations, because on iOS it supports portrait only unless told otherwise. Neither has been checked on a device.

Every host sits behind this one file, so a portal host replaces the `Modal` here and nowhere else. React context passes through a `Modal`, so a host's ambients (`Defaults`, `Edges`, `Selection`) reach the overlay's content. A host that must keep its seam out of its content resets them, as `DialogView` does.

---

## Used by

[`Dialog`](../components/dialog.md).

<!-- docs-sync: ce6a52f2c658 -->
