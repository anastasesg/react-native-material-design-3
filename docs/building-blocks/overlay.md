# Overlay

> The shell a modal surface is hosted in: a native `Modal`, an optional scrim and the presence motion, so a dialog or a sheet only draws itself.

Source: [`src/components/custom/overlay.tsx`](../../src/components/custom/overlay.tsx) · The sheet frames: [`src/components/custom/edge-sheet.tsx`](../../src/components/custom/edge-sheet.tsx)

---

## Purpose

Every modal surface needs the same four things: a layer above the app, a scrim that dims what is behind it, a way to dismiss it, and a mount and unmount that waits for the exit animation. Written once per component, that is a `mounted` flag, a few shared values and an effect, repeated in each overlay. `Overlay` is that part, written once.

A host passes `open` and `onDismiss`, and animates its own views from one `progress` value. It never tracks `mounted`.

`OverlayCard` is the card drawn inside it, shared by every modal that is a centered card. `Dialog` is the first consumer. The pickers use it too. The FAB menu, the menu, the modal side and bottom sheets, the modal navigation drawer, the modal navigation rail and the native [`FloatingLayer`](./floating-layer.md) use `Overlay` without the card. Search still carries its own copy and moves onto it when it is rewritten.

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

The hook throws outside an `Overlay`, like `createComponentContext`. The web [`FloatingLayer`](./floating-layer.md) provides the same context through `OverlayProvider`, so floating content reads `useOverlay()` on every platform.

---

## Mounting

The overlay renders nothing while closed. [`useOverlayPresence`](./context-and-hooks.md#useoverlaypresence) does this part, and the web floating layer shares it. On open it mounts, and once the content is there, `progress` and `fade` spring to `1`. Springs started along with the mount can finish before the first frame. On close both spring to `0`, and the content unmounts when `fade` finishes, through `scheduleOnRN`, because opacity is what the eye follows out (and under reduced motion `progress` snaps at once while `fade` still plays). An overlay that is open on its first render still animates in, and one that starts closed does not run an exit.

Content therefore mounts fresh on every open, so its state resets. A host that must keep state across opens keeps it above the `Overlay`.

`usePresence` is not used, because it ignores reduced motion.

---

## OverlayCard

The card a modal surface draws inside an `Overlay`: a centered, animated frame around a static `Surface`. A host puts its content in it and styles only what is its own.

```tsx
<Overlay open={open} onDismiss={dismiss}>
  <OverlayCard accessibilityLabel="Select date" frameStyle={{ width: 360 }} style={{ height: 524 }}>
    {children}
  </OverlayCard>
</Overlay>
```

- `fullScreen` fills the window and only fades, with no corners and no elevation. Default `false`: a centered card that scales in.
- `shape` and `elevation` default to `xlarge` and level 3 (the dialog and the modal date picker both take `md.sys.shape.corner.extra-large` and `md.sys.elevation.level3`), or `none` and `0` when `fullScreen`.
- `inset` is the distance from the window edge, 56dp by default, and the card's `maxHeight` is the window less twice that, so a tall body scrolls and the actions never leave the screen. A full-screen card has the window's height and no inset.
- `role` is `'dialog'`, or `'alertdialog'` for a modal that interrupts for a decision. The card sets `aria-modal` and `accessibilityViewIsModal`. `accessibilityLabel` names it, or `labelledBy` points `aria-labelledby` at the `nativeID` of the element that does.
- `frameStyle` is applied to the animated frame, which is `width: '100%'`, for width and height limits such as `minWidth`, `maxWidth` or a fixed `width`. `style` is applied to the `Surface` for background, padding and layout. Corners follow `shape`, never a `borderRadius` in `style`.
- The scale follows `progress` and is not clamped, so the card settles with a bounce. The opacity follows `fade` and is clamped.

The `Surface` has no `Pressable` above it, so it draws its rest shape and elevation and takes no focus ring. A `Pressable` would put a gesture detector over the card's own buttons and scroll area.

The card resets `Edges`, `Selection`, `Content` and the seam scope for its content, so a card opened from inside a button group stands alone, a button inside it does not register with the group, and one opened from inside a button does not take its icon and text styles. The reset is `ContentReset` ([`src/utilities/content-reset.tsx`](../../src/utilities/content-reset.tsx)), which the side and bottom sheets and the navigation drawer use too.

It must be inside an `Overlay`. It reads `useOverlay()` and throws otherwise.

---

## Edge sheets

The frames a side sheet and a navigation drawer are drawn in. Both take an `edge`, `'start'` or `'end'`, which mirrors in right-to-left layouts.

- `ModalEdgeSheet` goes inside an `Overlay`. It puts its children at that edge and slides them in from there with `translateX`. It measures them, and moves by `initialWidth` until then. The navigation rail uses it when it is modal and hides while collapsed.
- `StandardEdgeSheet` goes in a row beside the page's content and takes `open`. It grows from `0` to `width`, which is a layout property on purpose, because the content beside it has to reflow. It does not measure its children, so pass the width they will have. It renders nothing while closed. The navigation rail uses it when it is standard and hides while collapsed.

```tsx
<Overlay open={open} onDismiss={dismiss}>
  <ModalEdgeSheet edge="start" initialWidth={360}>
    <Sheet />
  </ModalEdgeSheet>
</Overlay>
```

Both take the lower of `progress` and `fade` as the position, clamped from `0` to `1`, so opening follows the spatial spring, closing the effects spring, and nothing overshoots the edge. The modal frame moves on the overlay's fast springs, and the standard one on the slow springs. Under reduced motion the sheet does not move and only fades.

---

## Modal

The overlay is an RN `Modal`. `.claude/rules/motion.md` asks for an always-mounted absolutely positioned view instead, because a `Modal` creates a native window on every mount. That is not possible without a portal host: an absolutely positioned view renders inside its parent, so it cannot cover the app from a nested screen. The library has no portal host yet.

Two things come with the `Modal` and live in this file for every host. The content sits in a `GestureHandlerRootView`, because `Pressable` runs on gesture handler and a `Modal`'s content is outside the app's root view on Android. And the `Modal` lists all four orientations, because on iOS it supports portrait only unless told otherwise. Neither has been checked on a device.

Every host sits behind this one file, so a portal host replaces the `Modal` here and nowhere else. React context passes through a `Modal`, so a host's ambients (`Defaults`, `Edges`, `Selection`) reach the overlay's content. A host that must keep its seam out of its content resets them, as `DialogView` does.

---

## Used by

[`Dialog`](../components/dialog.md), [`DatePicker`](../components/date-picker.md) and [`TimePicker`](../components/time-picker.md), each through both `Overlay` and `OverlayCard`. [`FABMenu`](../components/fab-menu.md), [`Menu`](../components/menus.md), the modal [`SideSheetView`](../components/side-sheets.md), [`NavigationDrawerView`](../components/navigation-drawer.md), the modal [`NavigationRail`](../components/navigation-rail.md) and [`BottomSheetView`](../components/bottom-sheet.md) and the native [`FloatingLayer`](./floating-layer.md) through `Overlay` alone. A menu and a floating layer make the scrim transparent through `scrimStyle`, so it still dismisses and draws nothing.

<!-- docs-sync: 50dc4022af7f -->
