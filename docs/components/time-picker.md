# Time Picker — Implementation Reference

> Time pickers help people choose a time. This document describes the library's `TimePicker` implementation (the modal dial and input pickers), its API, its motion, and how it maps to the M3 Expressive spec.

Source: [`src/components/ui/time-picker.tsx`](../../src/components/ui/time-picker.tsx) · Example screen: [`example/app/(main)/components/time-picker.tsx`](../../example/app/(main)/components/time-picker.tsx) · Local spec: [`docs/spec/components/time-pickers.md`](../spec/components/time-pickers.md)

Building blocks: [`Overlay`](../building-blocks/overlay.md) (the scrim, the `Modal` and the presence motion, and `OverlayCard`, the container), [`Surface`](../building-blocks/surface.md), [`Pressable`](../building-blocks/pressable.md), [`StateLayer`](../building-blocks/state-layer.md), [`slot`](../building-blocks/slot.md), [`ambients`](../building-blocks/ambients.md). The actions are the library's [`Button`](./button.md), and the mode toggle is an [`IconButton`](./icon-button.md).

M3 Spec: [Overview](https://m3.material.io/components/time-pickers/overview) · [Specs](https://m3.material.io/components/time-pickers/specs) · [Guidelines](https://m3.material.io/components/time-pickers/guidelines) · [Accessibility](https://m3.material.io/components/time-pickers/accessibility)

---

## Composition Pattern

`TimePicker` is state only. A `TimePickerTrigger` and a `TimePickerView` sit side by side inside it: the trigger stays in the page, and the view is the overlay that opens. The picker's parts go inside the view, in the order they should appear.

```tsx
import { Button } from 'react-native-material-design-3/ui/button';
import { Text } from 'react-native-material-design-3/ui/text';
import {
  TimePicker,
  TimePickerActions,
  TimePickerBody,
  TimePickerClose,
  TimePickerConfirm,
  TimePickerDial,
  TimePickerError,
  TimePickerFields,
  TimePickerHour,
  TimePickerMinute,
  TimePickerModeToggle,
  TimePickerPeriod,
  TimePickerPeriodItem,
  TimePickerSelectors,
  TimePickerSeparator,
  TimePickerTrigger,
  TimePickerView,
} from 'react-native-material-design-3/ui/time-picker';

<TimePicker value={time} onValueChange={setTime}>
  <TimePickerTrigger asChild>
    <Button>
      <Text>Pick a time</Text>
    </Button>
  </TimePickerTrigger>
  <TimePickerView>
    <TimePickerBody>
      <TimePickerSelectors>
        <TimePickerFields>
          <TimePickerHour />
          <TimePickerSeparator />
          <TimePickerMinute />
        </TimePickerFields>
        <TimePickerPeriod>
          <TimePickerPeriodItem value="am">AM</TimePickerPeriodItem>
          <TimePickerPeriodItem value="pm">PM</TimePickerPeriodItem>
        </TimePickerPeriod>
      </TimePickerSelectors>
      <TimePickerDial />
    </TimePickerBody>
    <TimePickerError>Enter a valid time</TimePickerError>
    <TimePickerActions>
      <TimePickerModeToggle />
      <TimePickerClose asChild>
        <Button>
          <Text>Cancel</Text>
        </Button>
      </TimePickerClose>
      <TimePickerConfirm asChild>
        <Button>
          <Text>OK</Text>
        </Button>
      </TimePickerConfirm>
    </TimePickerActions>
  </TimePickerView>
</TimePicker>;
```

Nothing scans `children`. Each part renders where it is written.

### Sub-components

- `TimePicker` is the root. It owns the open state and the confirmed time, and shares them through `useTimePicker()`. It renders no UI.
- `TimePickerTrigger` opens the picker and sets `aria-expanded` on what it wraps. It sits beside the view.
- `TimePickerView` is the overlay: the scrim and the container. It renders nothing while the picker is closed. It holds the time chosen so far and shares it with its parts through `useTimePickerView()`.
- `TimePickerClose` closes the picker without confirming. Wrap the cancel button.
- `TimePickerConfirm` confirms the chosen time and closes the picker. Wrap the OK button.
- `TimePickerBody` holds the selectors and the dial: stacked in the vertical layout, side by side in the horizontal one.
- `TimePickerSelectors` holds the fields and the period buttons: side by side in the vertical layout, stacked in the horizontal one.
- `TimePickerFields` is the row of the two fields and the separator.
- `TimePickerHour` and `TimePickerMinute` are the two fields. On the dial each is a toggle that chooses what the dial sets. In the input mode each is a text input.
- `TimePickerSeparator` is the colon between them. Children replace it.
- `TimePickerPeriod` is the AM and PM group, and `TimePickerPeriodItem` one of its two buttons. Both render nothing on a 24-hour clock.
- `TimePickerDial` is the clock dial. It renders nothing in the input mode.
- `TimePickerError` shows its children while a typed value is invalid.
- `TimePickerActions` is the action row, and `TimePickerModeToggle` the button that switches between the dial and the text inputs.

---

## Props

### TimePickerProps

- `open`, `defaultOpen` and `onOpenChange` control the open state. `defaultOpen` is `false`. Every way of closing (a `TimePickerClose`, a `TimePickerConfirm`, the scrim, the hardware back button) reports through `onOpenChange(false)`.
- `value`, `defaultValue` and `onValueChange` control the confirmed time, a `TimeValue` of `{ hours, minutes }` with hours from 0 to 23. `onValueChange` runs when the person confirms, with the chosen time, and only when it differs from the current one. Cancelling or dismissing never calls it. With no `value` and no `defaultValue` the picker opens on the current time, and confirming without changing it confirms that time. A `value` outside the ranges warns in `__DEV__`.
- `is24Hour` (default `false`) drops the period buttons and draws the inner ring of hours.

### TimePickerTriggerProps, TimePickerCloseProps and TimePickerConfirmProps

`Pressable` props, plus `asChild` (default `false`). With `asChild` the one child is the button, and the press (and `aria-expanded` for the trigger) is merged into it through `Slot`. The child must spread its unknown props onto its root, as `Button` and `IconButton` do. Without it, a plain `Pressable` with `accessibilityRole="button"` wraps the children. An `onPress` on the child or on the part runs first, including on a `TimePickerConfirm` that then refuses an invalid time.

### TimePickerViewProps

- `defaultMode` is `'dial'` (default) or `'input'`. It is read each time the picker opens.
- `orientation` is `'auto'` (default), `'vertical'` or `'horizontal'`. `'auto'` is horizontal when the window is wider than tall and at least 620dp wide. The input mode is always vertical.
- `accessibilityLabel` names the picker for a screen reader. Default `'Time picker'`.
- `style` applies to the container, for background, padding and layout. Its corners are the spec's.
- `scrimLabel` is the label of the scrim button. Default `'Close time picker'`.

### Part props

- `TimePickerHour` and `TimePickerMinute` take `accessibilityLabel` (default `'Hour'` and `'Minute'`) and `style`.
- `TimePickerPeriodItem` takes `value` (`'am'` or `'pm'`), its text as children, and `Pressable` props except `disabled`. Its `style` applies to the button's surface, and an `onPress` runs before the half of the day changes.
- `TimePickerPeriod` takes `View` props. Its label defaults to `'AM or PM'`.
- `TimePickerDial` takes `View` props, plus `hourLabel` (default `'Hour'`) and `minuteLabel` (default `'Minute'`), the words a screen reader says before a number on the dial.
- `TimePickerModeToggle` takes `inputLabel` (default `'Switch to text input'`), `dialLabel` (default `'Switch to clock dial'`) and `IconButton` props. An `onPress` runs before the mode switches.
- `TimePickerSeparator` and `TimePickerError` take `Text` props except `variant` and `size`. `TimePickerBody`, `TimePickerSelectors`, `TimePickerFields` and `TimePickerActions` take `View` props.

---

## Behavior

The view mounts fresh on every open, so it starts from the confirmed time, the hour field and `defaultMode`, with no reset effect. A person's unconfirmed choice is dropped when the picker closes.

### Dial

The dial and the row of fields stay left to right in a right-to-left layout. The dial sets the active field. A tap or the end of a drag on the hours moves on to the minutes. Pressing a field makes it active again. Minutes snap to single minutes, and the dial labels every fifth one. A 24-hour dial has hours 0 to 11 on the outer ring and 12 to 23 on the inner one.

### Input

Each field takes up to two digits, and the chosen time follows every keystroke that makes a valid one, so OK confirms what is shown. A field formats to two digits when it loses focus. An invalid or empty field takes the error color and keeps what was typed, `TimePickerError` appears, and `TimePickerConfirm` does nothing until it is fixed. Switching to the dial drops invalid text and shows the last valid time.

---

## Motion

`TimePickerView` renders an `OverlayCard` inside an `Overlay`, which owns the scrim and the container's presence (see [Overlay](../building-blocks/overlay.md)).

The dial's hand is one angle and one radius on the UI thread. It springs on the fast spatial spring (`md.comp.time-pickers.dial.selector.transition`) to a tapped value, to a newly active field and between the two rings, always the short way round, and it follows a drag directly. The track, the handle and the hand animate with transforms only. Each label's color follows its distance from the handle, so it turns `onPrimary` as the hand arrives. JS hears from a drag only when the value under it changes. Reduced motion snaps the spring.

A period button springs between its pill and its selected corners through `Surface`. Fields and buttons take press, hover and focus feedback from `Pressable`, `Surface` and `StateLayer`. The text inputs draw none. Switching between the dial and the inputs is a state change with no animation.

---

## Colors and sizes

- The container is `surfaceContainer` with the extra-large corner and elevation level 3, 12dp of padding, or 24dp in the horizontal layout.
- A field is 100×120dp (132dp wide on the 24-hour vertical dial) in `surfaceContainerLowest` with the large corner and emphasized display large text. The active one has a 2dp `primary` outline and `primary` text.
- A period button is 56×56dp, or 100×56dp in the horizontal layout: a pill in `surfaceContainerLowest` with `onSurfaceVariant` text, and large corners in `primaryContainer` with emphasized `onPrimaryContainer` text when selected.
- The dial face is 256dp in `surfaceContainerLowest`. The center (8dp), track (2dp) and handle (48dp) are `primary`.

---

## Ambients

`TimePickerActions` sets `Defaults` for `button` to the text variant and for `iconButton` to standard, so the buttons a consumer places there look as the spec draws them. A prop on a button still wins.

`TimePickerView` reads nothing from the host frame. Its `OverlayCard` publishes an empty `HostFrame` for the picker's content, which replaces the frame above it, so a picker opened from inside a `ButtonGroup` stands alone.

---

## Accessibility

- The container has `role="dialog"`, with `aria-modal` and `accessibilityViewIsModal`, and it is named by `accessibilityLabel`.
- A field on the dial is a button that reports `selected` and announces its label and value ("Hour 07"). A text input is named by its label.
- The period group has the `radiogroup` role, and each button is a `radio` that reports `checked`. Each is at least 48dp.
- Every number on the dial is a 48dp button announced as "Hour 7 of 12", "Hour 23" or "Minute 25 of 60". A screen reader reaches every fifth minute there, and the rest through the text input.
- The mode toggle is labelled by what it switches to.
- The error message is announced when it appears (`role="alert"`, polite live region).
- The scrim is a button labelled `scrimLabel`, and the hardware back button closes the picker.

---

## Known limits

- The scroll time picker is not built. It needs the scroll field (`scroll-fields`), a separate component.
- Only the modal picker. The inline input picker is not built.
- Keyboard navigation of the dial (arrow keys, Enter) is not built, and no field takes focus when the picker opens or the mode changes.
- The picker does not switch to the input mode on a window too short for the dial.
- The on-screen keyboard may cover part of the card in the input mode. This has not been checked on a device.
- A window narrower than 352dp (the 304dp content and a 24dp inset on each side) may clip the fields. This has not been checked on a device.
- The card does not scroll, and `'auto'` looks at the width only. The horizontal dial picker needs a window about 424dp high and the vertical one about 520dp, so on a shorter window, such as many phones in landscape, the bottom of the action row with Cancel and OK is cut off. Worked out from the sizes, not seen on a device.
- `TimePickerHour` and `TimePickerMinute` take no other `Pressable` props.
- On web a screen reader may not be able to activate a number on the dial: React Native Web has no handler for the accessibility activation the numbers use. The text input works there.
- The horizontal layout's arrangement follows the token widths, because the spec draws it only as images, and its period button height has no token.
- The 24-hour dial's inner ring radius has no token.
- The error colors are the theme's `error` role. The expressive tokens define none for the time picker.
- Right-to-left layout has not been checked on a device, and the default labels are English.
- `Modal` hosts the overlay, until the library has a portal host.
- The spec's surface tint layer is not implemented, here or in `Surface`.

<!-- docs-sync: 230ae1128f9d -->
