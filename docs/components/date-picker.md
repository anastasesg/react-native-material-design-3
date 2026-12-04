# Date Picker — Implementation Reference

> Date pickers let people choose a date from a calendar. This document describes the library's `DatePicker` implementation (the modal date picker, single date), its API, its motion, and how it maps to the M3 spec.

Source: [`src/components/ui/date-picker.tsx`](../../src/components/ui/date-picker.tsx) · Example screen: [`example/app/(main)/components/date-picker.tsx`](../../example/app/(main)/components/date-picker.tsx) · Local spec: [`docs/spec/components/date-pickers.md`](../spec/components/date-pickers.md)

Building blocks: [`Overlay`](../building-blocks/overlay.md) (the scrim, the `Modal` and the presence motion, and `OverlayCard`, the container), [`Surface`](../building-blocks/surface.md), [`Pressable`](../building-blocks/pressable.md), [`StateLayer`](../building-blocks/state-layer.md), [`slot`](../building-blocks/slot.md), [`ambients`](../building-blocks/ambients.md). The actions are the library's [`Button`](./button.md), and the month buttons are [`IconButton`](./icon-button.md).

M3 Spec: [Overview](https://m3.material.io/components/date-pickers/overview) · [Specs](https://m3.material.io/components/date-pickers/specs) · [Guidelines](https://m3.material.io/components/date-pickers/guidelines) · [Accessibility](https://m3.material.io/components/date-pickers/accessibility)

---

## Composition Pattern

`DatePicker` is state only. A `DatePickerTrigger` and a `DatePickerView` sit side by side inside it: the trigger stays in the page, and the view is the overlay that opens. The picker's parts go inside the view, in the order they should appear.

```tsx
import { Button } from 'react-native-material-design-3/ui/button';
import {
  DatePicker,
  DatePickerActions,
  DatePickerBody,
  DatePickerClose,
  DatePickerConfirm,
  DatePickerDivider,
  DatePickerGrid,
  DatePickerHeader,
  DatePickerHeadline,
  DatePickerNav,
  DatePickerSupportingText,
  DatePickerTrigger,
  DatePickerView,
  DatePickerWeekdays,
} from 'react-native-material-design-3/ui/date-picker';
import { Text } from 'react-native-material-design-3/ui/text';

<DatePicker value={date} onValueChange={setDate}>
  <DatePickerTrigger asChild>
    <Button>
      <Text>Pick a date</Text>
    </Button>
  </DatePickerTrigger>
  <DatePickerView>
    <DatePickerHeader>
      <DatePickerSupportingText>Select date</DatePickerSupportingText>
      <DatePickerHeadline />
    </DatePickerHeader>
    <DatePickerDivider />
    <DatePickerBody>
      <DatePickerNav />
      <DatePickerWeekdays />
      <DatePickerGrid />
    </DatePickerBody>
    <DatePickerActions>
      <DatePickerClose asChild>
        <Button>
          <Text>Cancel</Text>
        </Button>
      </DatePickerClose>
      <DatePickerConfirm asChild>
        <Button>
          <Text>OK</Text>
        </Button>
      </DatePickerConfirm>
    </DatePickerActions>
  </DatePickerView>
</DatePicker>;
```

Nothing scans `children`. Each part renders where it is written.

### Sub-components

- `DatePicker` is the root. It owns the open state and the confirmed date, and shares them through `useDatePicker()`. It renders no UI.
- `DatePickerTrigger` opens the picker and sets `aria-expanded` on what it wraps. It sits beside the view.
- `DatePickerView` is the overlay: the scrim and the 360×524dp container. It renders nothing while the picker is closed. It holds the date chosen so far and shares it with its parts through `useDatePickerView()`.
- `DatePickerClose` closes the picker without confirming. Wrap the cancel button.
- `DatePickerConfirm` confirms the chosen date and closes the picker. Wrap the OK button.
- `DatePickerHeader` is the 120dp header. `DatePickerSupportingText` is the small text above the headline. `DatePickerHeadline` is the headline, which shows the chosen date unless it has children.
- `DatePickerDivider` is the 1dp divider under the header.
- `DatePickerBody` is the padded area for the navigation, the weekdays and the grid.
- `DatePickerNav` is the month and year button with the previous and next month buttons.
- `DatePickerWeekdays` is the row of weekday letters. `DatePickerGrid` is the grid of dates, or of years.
- `DatePickerActions` is the action row.

To put an edit icon button beside the headline, as the spec draws it, wrap `DatePickerHeadline` and your `IconButton` in a row `View`. The header sets `Defaults` so that the icon button is a standard one. The library does not build the date input it would open.

---

## Props

### DatePickerProps

- `open`, `defaultOpen` and `onOpenChange` control the open state. `defaultOpen` is `false`. Every way of closing (a `DatePickerClose`, a `DatePickerConfirm`, the scrim, the hardware back button) reports through `onOpenChange(false)`.
- `value`, `defaultValue` and `onValueChange` control the confirmed date. `onValueChange` runs when the person confirms, with the chosen date, and only when it falls on a different day from the current one. Cancelling or dismissing never calls it. With no `value` and no `defaultValue` the calendar opens on today, or on the nearest bound when today is outside `minimumDate` and `maximumDate`, and confirming without choosing another day confirms that date.
- `minimumDate` and `maximumDate` bound the choice. A day outside them is disabled, compared by day so the time never decides, and the year grid runs from the minimum's year to the maximum's. Without them the year grid reaches 100 years back and 50 ahead of the current year. A minimum after the maximum, or a `value` outside them, warns in `__DEV__`. These two warnings do not ignore the time: the minimum and maximum are compared with their times, and a `value` on the `maximumDate` day after midnight warns as outside.

### DatePickerTriggerProps, DatePickerCloseProps and DatePickerConfirmProps

`Pressable` props, plus `asChild` (default `false`). With `asChild` the one child is the button, and the press (and `aria-expanded` for the trigger) is merged into it through `Slot`. The child must spread its unknown props onto its root, as `Button` and `IconButton` do. Without it, a plain `Pressable` with `accessibilityRole="button"` wraps the children. An `onPress` on the child or on the part runs first.

### DatePickerViewProps

- `accessibilityLabel` names the picker for a screen reader. Default `'Date picker'`.
- `style` applies to the container, for background, padding and layout. Its size and corners are the spec's.
- `scrimLabel` is the label of the scrim button. Default `'Close date picker'`.

### DatePickerNavProps

`View` props, plus `previousLabel` (default `'Previous month'`) and `nextLabel` (default `'Next month'`), the accessibility labels of the two buttons.

### Other parts

`DatePickerSupportingText` and `DatePickerHeadline` take `Text` props except `variant` and `size`. `DatePickerDivider` takes `style`. `DatePickerHeader`, `DatePickerBody`, `DatePickerWeekdays`, `DatePickerGrid` and `DatePickerActions` take `View` props.

---

## Parts in the views

The view mounts fresh on every open, so it starts from the confirmed date, today's date and the calendar panel, with no reset effect. A person's unconfirmed choice is dropped when the picker closes.

### Calendar panel

`DatePickerNav` shows the month and year button and the previous and next buttons. `DatePickerWeekdays` shows the weekday letters. `DatePickerGrid` shows six rows of seven dates, so the picker keeps one height whatever the month. A date is a 40dp circle: selected is `primary` with `onPrimary` text, today is outlined in `primary` with `primary` text, and the rest are `onSurface`. A disabled date is dimmed and does not respond.

### Year panel

The month and year button switches to the year panel, and its arrow turns up. `DatePickerNav` then shows only that button, `DatePickerWeekdays` renders nothing, and `DatePickerGrid` shows a scrolling grid of three columns of 72×36dp pills. The grid opens scrolled to the shown year. Choosing a year returns to the calendar panel in the same month. The button switches back too.

---

## Motion

`DatePickerView` renders an `OverlayCard` inside an `Overlay`, which owns the scrim and the container's presence: `progress` on the fast spatial spring and `fade` on the fast effects spring, with the content unmounting when the exit fade ends. The container scales from 0.9 to 1 with `progress`, unclamped, so it settles with a bounce, and its opacity follows `fade`, clamped. The scrim fades to 32% opacity. Under reduced motion the scale snaps and the fade stays a quick fade. Only `transform` and `opacity` animate.

The date and year cells, and the month and year button, take their press, hover and focus feedback from `Pressable`, `Surface` and `StateLayer`, on the UI thread. Their shape does not morph: it stays `full`. Switching month or panel is a state change with no animation.

The overlay is an RN `Modal`, like the library's other overlays, because the library has no portal host yet. See [Overlay](../building-blocks/overlay.md#modal).

---

## Ambients

`DatePickerActions` sets `Defaults` for `button` to the text variant, so the buttons a consumer places there look as the spec draws them. `DatePickerHeader` sets `iconButton` to standard, for an icon button placed beside the headline. `DatePickerNav` sets `iconButton` to standard around the two month buttons, which would otherwise be filled. These sit on those rows only, so a button elsewhere in the view keeps its own look, and a prop on a button still wins.

`DatePickerView` reads nothing from the host frame. Its `OverlayCard` publishes an empty `HostFrame` for the picker's content, which replaces the frame above it, so a picker opened from inside a `ButtonGroup` stands alone.

---

## Layers

The container is the `Surface` of an [`OverlayCard`](../building-blocks/overlay.md#overlaycard), with no `Pressable` above it, so it draws its rest shape (extra-large corners) and level 3 elevation with no interaction morph and no focus ring. Each date and year is a `Pressable` around a `full`-shaped `Surface` with a `StateLayer`, which is the library's standard layering. The month and year button is the same, in `onSurfaceVariant`.

The month and year button is not a `Button`. The spec draws it in `onSurfaceVariant` with a trailing 18dp arrow, where a text `Button` is `primary` and its icon comes before the label. The modal date picker has no tokens for it, so it takes the docked picker's (`label-large`, 18dp icon, 40dp high).

---

## Accessibility

- The container has `role="dialog"`, with `aria-modal` and `accessibilityViewIsModal`, and it is named by `accessibilityLabel`.
- Every date announces its full date, with the weekday, month, day and year ("Wednesday, August 17, 2022"), and today's adds "Today, ". The cell reports `selected` and `disabled` (`aria-pressed` for the selection on web), and the grid has the `grid` role. Weekday letters have the `columnheader` role and announce the whole weekday name.
- Dates and years reach 48dp with `hitSlop`, as the spec asks.
- The month and year button reports `aria-expanded` and is named by its label. The arrow is hidden from the accessibility tree.
- The scrim is a button labelled `scrimLabel`, and the hardware back button closes the picker through `onRequestClose`.
- The previous and next buttons are labelled by `previousLabel` and `nextLabel`, which are English by default.

---

## Known limits

- Only the modal date picker with a single date. The docked picker, the modal date input (typing a date, and the edit button that opens it), date range selection and the full-screen picker are not built.
- A swipe between months and the keyboard navigation of the spec (page up and down, home and end, shift with M or Y) are not built.
- Month and weekday names are English, the week starts on Sunday, and right-to-left layout has not been checked.
- `Modal` hosts the overlay, until the library has a portal host.
- The spec's surface tint layer is not implemented, here or in `Surface`.
- The previous and next buttons are not disabled at the minimum or maximum month. The days beyond are disabled.
- `DatePickerNav` is one part: the month and year button and the two month buttons cannot be placed separately, and their icons are fixed.
- The year grid mounts every year in its range (about 150 with no minimum or maximum) in a plain `ScrollView`. It is not virtualized.
- The first interactive element does not take focus when the picker opens, and a keyboard Escape is left to the `Modal`'s `onRequestClose`. Neither has been checked on a device.
- The grid uses seven equal columns of the picker's width, so a narrow window shrinks the date rows' spacing and not the 40dp dates. This has not been checked on a device.

<!-- docs-sync: 775ac54d2da3 -->
