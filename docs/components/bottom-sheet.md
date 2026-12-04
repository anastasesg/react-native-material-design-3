# Bottom sheet — Implementation Reference

> Bottom sheets show secondary content anchored to the bottom of the window. This document describes the library's `BottomSheet` implementation, its API, its motion, and how it maps to the M3 spec.

Source: [`src/components/ui/bottom-sheet.tsx`](../../src/components/ui/bottom-sheet.tsx) · Example screen: [`example/app/(main)/components/bottom-sheets.tsx`](../../example/app/(main)/components/bottom-sheets.tsx) · Local spec: [`docs/spec/components/bottom-sheets.md`](../spec/components/bottom-sheets.md)

Building blocks: [`Overlay`](../building-blocks/overlay.md), [`Surface`](../building-blocks/surface.md), [`Pressable`](../building-blocks/pressable.md), [`slot`](../building-blocks/slot.md).

M3 Spec: [Overview](https://m3.material.io/components/bottom-sheets/overview) · [Specs](https://m3.material.io/components/bottom-sheets/specs) · [Guidelines](https://m3.material.io/components/bottom-sheets/guidelines) · [Accessibility](https://m3.material.io/components/bottom-sheets/accessibility)

---

## Composition Pattern

`BottomSheet` is state only. A `BottomSheetTrigger` and a `BottomSheetView` go under it: the trigger stays in the page, and the view is the sheet that opens. The sheet's parts go inside the view, in the order they should appear.

```tsx
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetDragHandle,
  BottomSheetTrigger,
  BottomSheetView,
} from 'react-native-material-design-3/ui/bottom-sheet';
import { Button } from 'react-native-material-design-3/ui/button';
import { Text } from 'react-native-material-design-3/ui/text';

<BottomSheet>
  <BottomSheetTrigger asChild>
    <Button>
      <Text>Share</Text>
    </Button>
  </BottomSheetTrigger>
  <BottomSheetView>
    <BottomSheetDragHandle />
    <BottomSheetContent>{/* list items, dividers, media */}</BottomSheetContent>
  </BottomSheetView>
</BottomSheet>;
```

Nothing scans `children`. Each part renders where it is written, so an unrecognised child, a fragment or a wrapper component is rendered like any other.

A standard sheet renders where its view is written and takes height from the column it sits in. Make the view the last child of that column. The content above runs under the sheet by its corner radius (28dp), so it shows behind the rounded corners. Give that content at least 28dp of padding at its end, or the sheet covers the last of it.

```tsx
<BottomSheet defaultOpen>
  <View style={{ flex: 1 }}>
    <Page />
    <BottomSheetView variant="standard">{/* parts */}</BottomSheetView>
  </View>
</BottomSheet>
```

`Page` stands for your own component.

### Sub-components

- `BottomSheet` is the root. It owns the open state and shares it through `useBottomSheet()`, which returns `{ open, setOpen }`. It renders no UI.
- `BottomSheetTrigger` opens the sheet and sets `aria-expanded` on what it wraps.
- `BottomSheetView` is the sheet. It renders nothing while closed.
- `BottomSheetDragHandle` is the bar that resizes and dismisses the sheet. Leave it out for a sheet without one.
- `BottomSheetContent` is the scrolling body.
- `BottomSheetClose` closes the sheet. Wrap a button in the sheet.

`BottomSheetDragHandle` and `BottomSheetContent` must be inside a `BottomSheetView`.

---

## Migrating

- `variant`, `snapPoints`, `style` and `scrimStyle` moved from `BottomSheet` to `BottomSheetView`, and the parts go inside it.
- `initialSnapIndex` is now `defaultSnapIndex`, on the view.
- `dragHandle` is gone: write a `BottomSheetDragHandle`, or leave it out.
- `dragHandleLabel` and the handle's `label` are now `accessibilityLabel` on the handle, `handleIndicatorStyle` is its `indicatorStyle`, and its `onToggle` is its `onPress`, which now runs before the sheet moves instead of replacing the move.
- `contentStyle` is now `style` on `BottomSheetContent`. Content is no longer put in a scroll view for you.
- Without `snapPoints` a sheet now fits its content. Pass `snapPoints={[0.5, 1]}` for the old heights.

---

## Props

### BottomSheetProps

- `open`, `defaultOpen` and `onOpenChange` control the state. `defaultOpen` is `false`. Every way of closing (a `BottomSheetClose`, the drag handle, a drag, the scrim, the hardware back button) reports through `onOpenChange(false)`.

### BottomSheetTriggerProps and BottomSheetCloseProps

`Pressable` props, plus `asChild` (default `false`). With `asChild` the one child is the button, and the press is merged into it through `Slot`, with `aria-expanded` for the trigger. The child must spread its unknown props onto its root, as `Button` and `IconButton` do. Without it, a plain `Pressable` with `accessibilityRole="button"` wraps the children. An `onPress` on the child or on the part runs first.

### BottomSheetViewProps

- `variant` is `'modal'` (default) or `'standard'`.
- `snapPoints` are the heights the sheet rests at, as fractions of the window height. See [Heights](#heights).
- `snapIndex`, `defaultSnapIndex` (default `0`) and `onSnapIndexChange` control which height the sheet is at. The index counts from the smallest height. An uncontrolled sheet starts from `defaultSnapIndex` each time it opens, except when it reopens before its close animation has ended, where it keeps its height.
- `accessibilityLabel` names the sheet. Default `'Bottom sheet'`.
- `style` applies to the container, for background, padding and layout. Its `width` and `maxWidth` size the sheet. The height follows the snap points, so a `height` here is overridden, and the corners are the spec's.
- `scrimStyle` applies to the scrim after its own. Modal only.
- `scrimLabel` is the label of the scrim button. Default `'Close bottom sheet'`. Modal only.

In `__DEV__` mode a warning is logged for `scrimStyle` or `scrimLabel` on a standard sheet, a snap point outside 0 to 1, a snap index that is not a whole number, and a second `BottomSheetDragHandle` or `BottomSheetContent` in one sheet.

### BottomSheetDragHandleProps

`Pressable` props without `disabled` (leave the handle out of a sheet that should not be resized), with:

- `accessibilityLabel` names the handle. Default `'Resize sheet'`.
- `style` applies to the touch target, and `indicatorStyle` to the bar.

### BottomSheetContentProps

- `children`, and `style`, which applies to the scroll view. Put padding on a view inside it.

---

## Heights

The tallest a sheet gets is the window height less 72dp, or less 56dp in a window wider than 640dp.

- With `snapPoints`, each fraction is a height, limited to the tallest. Heights that come out the same count once.
- Without them, the sheet fits its `BottomSheetContent`. It opens at the content's height, up to half the window, and a longer content gives it a second height: the content's, up to the tallest. It follows the content when that changes.
- Without `snapPoints` and without a `BottomSheetContent`, such as a sheet with its own list, the heights are half the window and the tallest.

The height of a fitted sheet counts everything in it: the handle, any rows around the content, and the content. The bottom safe area inset is added to the end of the scrolling content.

### Size

The container is the full width of the window up to 640dp, centered. In a window wider than 640dp it has at least 56dp at each side. `width` and `maxWidth` in `style` change it.

The drag handle is a 32dp by 4dp bar with 22dp above and below it, in a touch target as wide as the sheet and 48dp tall.

---

## Interaction

- A press on the drag handle moves to the next height. At the tallest, or with one height, it closes the sheet.
- A drag on the handle resizes the sheet between its smallest and tallest height. Below the smallest, the sheet keeps its size and moves down.
- On release, the position is projected 0.2 seconds ahead from the finger's velocity. Below half the smallest height the sheet closes, and otherwise it settles at the nearest height.
- A controlled sheet whose owner does not take the new `open` or `snapIndex` returns to where its state says.
- A drag the system cancels changes nothing. A height that changes during a drag, such as fitted content that grows, applies after it.

For a close affordance at full height, which the spec asks of a full-screen modal sheet, track `onSnapIndexChange` and show a `BottomSheetClose`.

---

## Variants

Both variants are `surfaceContainerLow` at elevation level 1, with extra-large (28dp) top corners.

- **Modal** floats on a scrim at the bottom of the window.
- **Standard** sits in the layout below the content it shortens, overlapping it by the corner radius.

---

## Motion

The modal sheet is hosted in an [`Overlay`](../building-blocks/overlay.md), and the standard one uses [`useOverlayPresence`](../building-blocks/context-and-hooks.md#useoverlaypresence) directly.

- A modal sheet slides in from the bottom with `translateY`. A standard sheet grows from `0` to its height, with a negative top margin that grows with it up to the corner radius. Both are layout properties on purpose, because the content above it has to reflow.
- Both take the lower of `progress` and `fade` as their position, clamped from 0 to 1, so opening follows the fast spatial spring and closing the fast effects spring.
- A change between heights animates `height` on the default spatial spring. It is a layout property on purpose, because the scroll area has to end where the visible part of the sheet does.
- A drag runs on the UI thread, and the release spring takes the finger's velocity.
- Under reduced motion the sheet does not slide in or out: it fades with `fade`, and a change of height is near instant.
- The scrim fades to 32% opacity.

The modal overlay is an RN `Modal`, like the library's other overlays, because the library has no portal host yet. See [Overlay](../building-blocks/overlay.md#modal).

---

## Ambients

`BottomSheetView` publishes an empty `HostFrame` for its parts, which replaces the frame above it, so a sheet written inside a `ButtonGroup` does not give its buttons the group's seam, and one written inside a button does not take its icon and text styles. It reads nothing from the host frame and sets no `Defaults`.

---

## Layers

The container is a `Surface` with no `Pressable` above it. A sheet is not interactive, and a `Pressable` around it would put a gesture detector over its buttons and its scroll area. It is given `focus={false}`.

The drag handle is a `GestureDetector` around a `Pressable`, with a `Surface` around the bar that draws the focus ring.

---

## Accessibility

- The container has `role="dialog"`. A modal sheet also sets `aria-modal` and `accessibilityViewIsModal`.
- `accessibilityLabel` on the view names the sheet.
- The drag handle is a button, so Tab reaches it and Space or Enter move through the heights.
- The scrim is a button labelled `scrimLabel`, and the hardware back button closes a modal sheet through `onRequestClose`.
- The spec asks for a way to change the height without dragging. The handle gives it. A sheet without a handle and with several heights needs a control of your own that sets `snapIndex`.
- An icon-only close button needs its own `accessibilityLabel`.

---

## Known limits

- Only the drag handle drags the sheet. Scrolling the content neither expands nor dismisses it.
- `Modal` hosts the modal sheet, until the library has a portal host.
- Predictive back on Android is not implemented, and the hardware back button does not close a standard sheet.
- The keyboard is not avoided.
- Focus does not move into the sheet when it opens, and the keyboard order and Escape are left to the platform.
- The snap points of a standard sheet are fractions of the window, not of the column it sits in.
- The spec's collapse icon in an app bar at full height is not built in, and the `minimized` shape token is not used.
- Neither variant has been run on a device, in right-to-left layouts or on web.

---

## Exports

```tsx
export {
  BottomSheet,
  BottomSheetClose,
  BottomSheetContent,
  BottomSheetDragHandle,
  BottomSheetTrigger,
  BottomSheetView,
  useBottomSheet, // { open, setOpen }
};
```

<!-- docs-sync: 7b0845c44284 -->
