# Side sheets — Implementation Reference

> Side sheets show secondary content anchored to the side of the window. This document describes the library's `SideSheet` implementation, its API, its motion, and how it maps to the M3 spec.

Source: [`src/components/ui/side-sheets.tsx`](../../src/components/ui/side-sheets.tsx) · Example screen: [`example/app/(main)/components/side-sheets.tsx`](../../example/app/(main)/components/side-sheets.tsx) · Local spec: [`docs/spec/components/side-sheets.md`](../spec/components/side-sheets.md)

Building blocks: [`Overlay`](../building-blocks/overlay.md), [`Surface`](../building-blocks/surface.md), [`slot`](../building-blocks/slot.md), [`ambients`](../building-blocks/ambients.md). The back and close buttons are the library's [`IconButton`](./icon-button.md), and the actions are its [`Button`](./button.md).

M3 Spec: [Overview](https://m3.material.io/components/side-sheets/overview) · [Specs](https://m3.material.io/components/side-sheets/specs) · [Guidelines](https://m3.material.io/components/side-sheets/guidelines) · [Accessibility](https://m3.material.io/components/side-sheets/accessibility)

---

## Composition Pattern

`SideSheet` is state only. A `SideSheetTrigger` and a `SideSheetView` go under it: the trigger stays in the page, and the view is the sheet that opens. The sheet's parts go inside the view, in the order they should appear.

```tsx
import { Button } from 'react-native-material-design-3/ui/button';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';
import {
  SideSheet,
  SideSheetActions,
  SideSheetClose,
  SideSheetContent,
  SideSheetHeader,
  SideSheetHeadline,
  SideSheetTrigger,
  SideSheetView,
} from 'react-native-material-design-3/ui/side-sheets';
import { Text } from 'react-native-material-design-3/ui/text';

<SideSheet>
  <SideSheetTrigger asChild>
    <Button>
      <Text>Filters</Text>
    </Button>
  </SideSheetTrigger>
  <SideSheetView>
    <SideSheetHeader>
      <SideSheetHeadline>Filters</SideSheetHeadline>
      <SideSheetClose asChild>
        <IconButton accessibilityLabel="Close side sheet">
          <Icon name="close" />
        </IconButton>
      </SideSheetClose>
    </SideSheetHeader>
    <SideSheetContent>{/* filter controls */}</SideSheetContent>
    <SideSheetActions showDivider>
      <SideSheetClose asChild>
        <Button onPress={apply}>
          <Text>Apply</Text>
        </Button>
      </SideSheetClose>
    </SideSheetActions>
  </SideSheetView>
</SideSheet>;
```

Nothing scans `children`. Each part renders where it is written, so an unrecognised child, a fragment or a wrapper component is rendered like any other.

A standard sheet renders where its view is written and takes width from the row it sits in. Make the view the last child of that row. The trigger can be anywhere under `SideSheet`, such as in an app bar above the row:

```tsx
<SideSheet>
  <PageHeader>
    <SideSheetTrigger asChild>
      <IconButton accessibilityLabel="Details">
        <Icon name="info" />
      </IconButton>
    </SideSheetTrigger>
  </PageHeader>
  <View style={{ flex: 1, flexDirection: 'row' }}>
    <Page />
    <SideSheetView variant="standard">{/* parts */}</SideSheetView>
  </View>
</SideSheet>
```

`PageHeader` and `Page` stand for your own components.

### Sub-components

- `SideSheet` is the root. It owns the open state and shares it through `useSideSheet()`, which returns `{ open, setOpen }`. It renders no UI.
- `SideSheetTrigger` opens the sheet and sets `aria-expanded` on what it wraps.
- `SideSheetView` is the sheet. It renders nothing while closed.
- `SideSheetClose` closes the sheet. Wrap the header's close button, an action, or the back button.
- `SideSheetHeader` is the header row.
- `SideSheetBack` is the back icon button at the start of the header.
- `SideSheetHeadline` is the title.
- `SideSheetContent` is the scrolling body.
- `SideSheetActions` is the action row at the bottom.

---

## Migrating

- `variant`, `accessibilityLabel`, `style` and `scrimStyle` moved from `SideSheet` to `SideSheetView`.
- The parts go inside a `SideSheetView`.
- `SideSheetClose` no longer draws a close button. Wrap your own icon button in it with `asChild`. A `<SideSheetClose />` left empty draws nothing.
- `SideSheetClose`'s `onPress` runs before the sheet closes. It no longer replaces the close.
- A standard sheet needs no `open && …` around it: the view renders nothing while closed.

---

## Props

### SideSheetProps

- `open`, `defaultOpen` and `onOpenChange` control the state. `defaultOpen` is `false`. Every way of closing (a `SideSheetClose`, the scrim, the hardware back button) reports through `onOpenChange(false)`.

### SideSheetTriggerProps and SideSheetCloseProps

`Pressable` props, plus `asChild` (default `false`). With `asChild` the one child is the button, and the press is merged into it through `Slot`, with `aria-expanded` for the trigger. The child must spread its unknown props onto its root, as `Button` and `IconButton` do. Without it, a plain `Pressable` with `accessibilityRole="button"` wraps the children. An `onPress` on the child or on the part runs first.

### SideSheetViewProps

- `variant` is `'modal'` (default) or `'standard'`.
- `accessibilityLabel` names the sheet. Default `'Side sheet'`.
- `style` applies to the container, for size, background, padding and layout. The container's corners follow the variant and cannot be set here.
- `scrimStyle` applies to the scrim after its own. Modal only.
- `scrimLabel` is the label of the scrim button. Default `'Close side sheet'`. Modal only.

In `__DEV__` mode, `scrimStyle` or `scrimLabel` on a standard sheet logs a warning.

### Other parts

- `SideSheetHeader` and `SideSheetHeadline` take `children`.
- `SideSheetBack` takes the `IconButton` props. Its `accessibilityLabel` defaults to `'Go back'` and its icon to `arrow_back`. It only calls `onPress`.
- `SideSheetContent` takes `children` and `style`, which applies to the scroll view.
- `SideSheetActions` takes `children` and `showDivider` (default `false`).

---

## Variants

### Modal

Floats on a scrim at the end edge of the window, which is the left edge in right-to-left layouts. The container is `surfaceContainerLow` at elevation level 1, with the large corner (16dp) on its start side.

### Standard

Sits in the layout beside the content it narrows, with a vertical divider on its start side. The container is `surface`, with no corners and no elevation.

### Size

The container is 256dp wide and fills the height. A `width` in `style` changes it, up to 400dp.

The header has 24dp at its start and end, or 16dp at its start when it begins with `SideSheetBack`, 12dp between its parts, and at least 24dp above it. The content has 24dp at the sides. The action row is at least 72dp high, with 16dp above its buttons and 8dp between them.

### Header layout

The headline takes the free width. Without one, `SideSheetBack` stays at the start and the other buttons gather at the end.

---

## Motion

The modal sheet is hosted in an [`Overlay`](../building-blocks/overlay.md) and framed by `ModalEdgeSheet`. The standard one is framed by `StandardEdgeSheet`, which uses [`useOverlayPresence`](../building-blocks/context-and-hooks.md#useoverlaypresence). Both [edge sheets](../building-blocks/overlay.md#edge-sheets) read the same two values:

- A modal sheet slides in from the end edge with `translateX`. A standard sheet grows from `0` to its width. That is a layout property on purpose, because the content beside it has to reflow.
- Both take the lower of `progress` and `fade` as their position, clamped from 0 to 1. Opening therefore follows the spatial spring, and closing the effects spring, which also decides when the sheet unmounts. A modal sheet uses the fast springs, and a standard one the slow springs.
- The position does not overshoot, so no gap opens at the edge.
- A standard sheet grows to a numeric `width` from `style`, up to 400dp, or to 256dp, plus its divider. A modal sheet moves by the same width until it is measured.
- Under reduced motion the sheet does not move: it takes its place at once and fades with `fade`.
- The scrim fades to 32% opacity.

The modal overlay is an RN `Modal`, like the library's other overlays, because the library has no portal host yet. See [Overlay](../building-blocks/overlay.md#modal).

---

## Ambients

`SideSheetHeader` sets `Defaults` for `iconButton` to small and standard, for its back and close buttons and any other icon button put there. A prop on a button still wins. The defaults sit on the header only, so buttons in the content and the actions keep their own look.

`SideSheetView` publishes an empty `HostFrame` around the container, which replaces the frame above it, so a sheet written inside a `ButtonGroup` does not give its buttons the group's seam, and one written inside a button does not take its icon and text styles. It reads nothing from the host frame.

---

## Layers

The container is a `Surface` with no `Pressable` above it. A sheet is not interactive, and a `Pressable` around it would put a gesture detector over its buttons and its scroll area. Without one, `Surface` draws its rest shape and elevation. It is given `focus={false}`, since there is nothing to focus.

---

## Accessibility

- The container has `role="dialog"`. A modal sheet also sets `aria-modal` and `accessibilityViewIsModal`.
- `accessibilityLabel` on the view names the sheet. The headline does not name it, so pass a label that matches the headline.
- The headline has `accessibilityRole="header"`.
- The scrim is a button labelled `scrimLabel`, and the hardware back button closes a modal sheet through `onRequestClose`.
- An icon-only close button needs its own `accessibilityLabel`.
- The spec asks for a way to close the sheet at all times. The library does not add one: put a `SideSheetClose` in the header.

---

## Known limits

- `Modal` hosts the modal sheet, until the library has a portal host.
- The detached sheet (16dp margins) is not implemented.
- Predictive back on Android is not implemented.
- Focus does not move into the sheet when it opens, and the keyboard order and Escape are left to the platform. Not checked on a device.
- The hardware back button does not close a standard sheet.
- The width does not adapt to the window.
- A `width` in `style` should be in dp. A standard sheet takes its width only from a number there, read when it renders: a percentage, `minWidth` or `maxWidth` does not resize it.
- The action row's bottom padding is the bottom inset up to 24dp, so a window without an inset has none, where the spec draws 24dp.
- Neither variant has been run on a device, in right-to-left layouts or on web.

---

## Exports

```tsx
export {
  SideSheet,
  SideSheetActions,
  SideSheetBack,
  SideSheetClose,
  SideSheetContent,
  SideSheetHeader,
  SideSheetHeadline,
  SideSheetTrigger,
  SideSheetView,
  useSideSheet, // { open, setOpen }
};
```

<!-- docs-sync: 7a0afb8cadab -->
