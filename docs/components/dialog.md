# Dialog — Implementation Reference

> Dialogs provide important prompts in a user flow. This document describes the library's `Dialog` implementation, its API, its motion, and how it maps to the M3 spec.

Source: [`src/components/ui/dialog.tsx`](../../src/components/ui/dialog.tsx) · Example screen: [`example/app/(main)/components/dialog.tsx`](../../example/app/(main)/components/dialog.tsx) · Local spec: [`docs/spec/components/dialogs.md`](../spec/components/dialogs.md)

Building blocks: [`Overlay`](../building-blocks/overlay.md), [`Surface`](../building-blocks/surface.md), [`slot`](../building-blocks/slot.md), [`ambients`](../building-blocks/ambients.md). The actions are the library's [`Button`](./button.md), and the full-screen close button is an [`IconButton`](./icon-button.md).

M3 Spec: [Overview](https://m3.material.io/components/dialogs/overview) · [Specs](https://m3.material.io/components/dialogs/specs) · [Guidelines](https://m3.material.io/components/dialogs/guidelines) · [Accessibility](https://m3.material.io/components/dialogs/accessibility)

---

## Composition Pattern

`Dialog` is state only. A `DialogTrigger` and a `DialogView` sit side by side inside it: the trigger stays in the page, and the view is the overlay that opens. The dialog's parts go inside the view, in the order they should appear.

```tsx
import { Button } from 'react-native-material-design-3/ui/button';
import {
  Dialog,
  DialogActions,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeadline,
  DialogMedia,
  DialogTrigger,
  DialogView,
} from 'react-native-material-design-3/ui/dialog';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { Text } from 'react-native-material-design-3/ui/text';

<Dialog>
  <DialogTrigger asChild>
    <Button>
      <Text>Show</Text>
    </Button>
  </DialogTrigger>
  <DialogView>
    <DialogMedia>
      <Icon name="delete" />
    </DialogMedia>
    <DialogHeadline>Discard draft?</DialogHeadline>
    <DialogContent>
      <DialogDescription>Your changes will be lost.</DialogDescription>
    </DialogContent>
    <DialogActions>
      <DialogClose asChild>
        <Button>
          <Text>Cancel</Text>
        </Button>
      </DialogClose>
      <Button onPress={discard}>
        <Text>Discard</Text>
      </Button>
    </DialogActions>
  </DialogView>
</Dialog>;
```

Rendering never scans `children` (only a `__DEV__` naming check does). Each part renders where it is written, so an unrecognised child, a fragment or a wrapper component is rendered like any other.

A full-screen dialog has a header slot:

```tsx
<Dialog open={open} onOpenChange={setOpen}>
  <DialogView variant="full-screen">
    <DialogHeader>
      <DialogClose asChild>
        <IconButton accessibilityLabel="Close">
          <Icon name="close" />
        </IconButton>
      </DialogClose>
      <DialogHeadline>New event</DialogHeadline>
      <Button onPress={save}>
        <Text>Save</Text>
      </Button>
    </DialogHeader>
    <DialogContent>{/* form fields */}</DialogContent>
  </DialogView>
</Dialog>
```

### Sub-components

- `Dialog` is the root. It owns the open state and shares it through `useDialog()`. It renders no UI.
- `DialogTrigger` opens the dialog and sets `aria-expanded` on what it wraps. It sits beside the view.
- `DialogView` is the overlay: the scrim and the container. It renders nothing while the dialog is closed.
- `DialogClose` closes the dialog. Wrap a dialog action, or the close button of the full-screen header.
- `DialogMedia` is the decorative slot above the headline of a basic dialog. A bare `Icon` in it takes the dialog's icon size and color. It centers the headline.
- `DialogHeadline` is the title. It also names the dialog for a screen reader.
- `DialogDescription` is the supporting text, in `onSurfaceVariant`.
- `DialogContent` is the scrolling body.
- `DialogDivider` is a 1dp divider.
- `DialogActions` is the action row of a basic dialog.
- `DialogHeader` is the header row of a full-screen dialog.

There is no `DialogAction`: an action is a `Button` (a text button, because the row sets that default) wrapped in a `DialogClose` when it should close the dialog.

---

## Props

### DialogProps

- `open`, `defaultOpen` and `onOpenChange` control the state. `defaultOpen` is `false`. Every way of closing (a `DialogClose`, the scrim, the hardware back button) reports through `onOpenChange(false)`.

### DialogTriggerProps and DialogCloseProps

`Pressable` props, plus `asChild` (default `false`). With `asChild` the one child is the button, and the part's press is merged into it through `Slot`; `DialogTrigger` also merges `aria-expanded`. The child must spread its unknown props onto its root, as `Button` and `IconButton` do. Without it, a plain `Pressable` with `accessibilityRole="button"` wraps the children. An `onPress` on the child or on the part runs first.

### DialogViewProps

- `variant` is `'basic'` (default) or `'full-screen'`.
- `accessibilityLabel` names the dialog. Without it the headline names it.
- `style` applies to the container, for size, background, padding and layout. The container's corners follow the variant and cannot be set here.
- `scrimStyle` applies to the scrim after its own.
- `scrimLabel` is the label of the scrim button. Default `'Close dialog'`.

### Other parts

`DialogMedia` takes `children` and `style`. `DialogHeadline` and `DialogDescription` take `Text` props except `variant` and `size`. `DialogContent` takes `ScrollView` props except `contentContainerStyle`, and its `style` applies to the scrolled content. `DialogDivider` takes `style`. `DialogActions` and `DialogHeader` take `View` props.

---

## Variants

### Basic

A centered card on a scrim. The container is `surfaceContainerHigh` with the extra-large corner (28dp) and elevation level 3, 24dp of padding, 280dp to 560dp wide, and it keeps 56dp from the window edge. Its height follows its content up to the window less that margin, and past it `DialogContent` scrolls while the headline and the actions stay in view.

The media slot sits 16dp above the headline and the headline 16dp above the body. The actions sit 24dp below the body, end-aligned with 8dp between them. A basic dialog with a media slot centers its headline.

### Full-screen

Fills the window up to 560dp wide, with a `surface` container, no corners and no elevation. The header is 56dp high plus the top inset. The scrim is still drawn, so a window wider than the dialog stays modal, and a press on it closes the dialog.

The spec recommends full-screen dialogs for compact windows only, and a basic dialog elsewhere. The library does not switch for you: choose the variant from the window width in your own code.

---

## Motion

`DialogView` renders its container, an `OverlayCard`, inside an `Overlay`, which owns two values, `progress` on the fast spatial spring and `fade` on the fast effects spring, and mounts and unmounts the content around them. The container derives from it:

- The container's opacity follows `fade`, on the effects spring, clamped.
- A basic container also scales from 0.9 to 1 with `progress`, on the spatial spring and not clamped, so it settles with the spring's bounce.
- The scrim fades to 32% opacity with `fade`, clamped.

Opening and closing use the same springs. Under reduced motion the scale snaps and the fade stays a quick fade. Only `transform` and `opacity` animate.

The overlay is an RN `Modal`, like the library's other overlays, because the library has no portal host yet. See [Overlay](../building-blocks/overlay.md#modal).

---

## Ambients

`DialogActions` sets `Defaults` for `button` to the text variant. `DialogHeader` does the same and also sets `iconButton` to standard, so the buttons a consumer places in either row look as the spec draws them. The defaults sit on those two rows only, so a button inside `DialogContent` keeps its own look, and a prop on a button still wins.

`DialogMedia` publishes one `HostFrame` with the [`Content`](../building-blocks/ambients.md#content) of its icon: 24dp in `secondary`. The frame replaces the one outside, so nothing a parent set reaches the media.

`DialogView` reads nothing from the host frame. Its `OverlayCard` publishes `EMPTY_FRAME` around the container, which drops `edges`, `selection`, `content`, `layoutMotion` and the `seam`. A `Modal` keeps React context, so without the empty frame a dialog opened from inside a `ButtonGroup` would give its buttons the group's seam.

---

## Layers

The container is the `Surface` of an [`OverlayCard`](../building-blocks/overlay.md#overlaycard), with no `Pressable` above it. A dialog is not interactive, and a `Pressable` around it would put a gesture detector over its buttons and its scroll area. Without one, `Surface` draws its rest shape and elevation, so there is no interaction morph. It is given `focus={false}`, since there is nothing to focus.

---

## Accessibility

- The card's animated frame has `role="alertdialog"` for a basic dialog (the spec asks for it on web) and `role="dialog"` for a full-screen one, with `aria-modal` and `accessibilityViewIsModal`.
- The headline names the dialog through `aria-labelledby`, which points at the headline's `nativeID`. An `accessibilityLabel` on `DialogView` replaces it. React Native supports `aria-labelledby` on Android and web, and not on iOS as far as I know, so pass an `accessibilityLabel` where VoiceOver must name the dialog. Unverified on a device.
- An `Icon` in `DialogMedia` is hidden from the accessibility tree. Anything else placed in the slot is not hidden.
- The scrim is a button labelled `scrimLabel`, and the hardware back button closes the dialog through `onRequestClose`.
- An icon-only close button needs its own `accessibilityLabel`.

### Dev Warnings

In `__DEV__` mode, warnings fire for:

- A `DialogView` with no direct `DialogHeadline` or `DialogHeader` child and no `accessibilityLabel`
- A `DialogHeader` in a basic dialog
- A `DialogMedia` in a full-screen dialog

---

## Known limits

- `Modal` hosts the overlay, until the library has a portal host.
- The spec's surface tint layer is not implemented, here or in `Surface`.
- The full-screen dialog's header does not take the on-scroll container color and elevation, and there is no bottom action bar.
- The first interactive element does not take focus when the dialog opens, and a keyboard Escape is left to the `Modal`'s `onRequestClose`. Neither has been checked on a device.
- A scrim press closes a basic dialog, though the spec says a basic dialog needs an operation to close.
- The full-screen container is as high as the window (`rt.screen.height`, set by `OverlayCard`), not as high as its parent, because `Surface`'s outer view has no height for a percentage to resolve against.

<!-- docs-sync: 21b274726036 -->
