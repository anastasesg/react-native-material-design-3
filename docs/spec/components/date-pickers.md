---
name: date-pickers
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in date-pickers.rewrites.json
sources:
  - page: components/date-pickers/overview.md
    url: https://m3.material.io/components/date-pickers/overview
    lastmod: 2026-10-22
  - page: components/date-pickers/guidelines.md
    url: https://m3.material.io/components/date-pickers/guidelines
    lastmod: 2026-10-22
  - page: components/date-pickers/specs.md
    url: https://m3.material.io/components/date-pickers/specs
    lastmod: 2026-10-22
  - page: components/date-pickers/accessibility.md
    url: https://m3.material.io/components/date-pickers/accessibility
    lastmod: 2026-10-22
---

# Date pickers

Sources: [Overview](https://m3.material.io/components/date-pickers/overview) · [Guidelines](https://m3.material.io/components/date-pickers/guidelines) · [Specs](https://m3.material.io/components/date-pickers/specs) · [Accessibility](https://m3.material.io/components/date-pickers/accessibility)

Contents:

- Overview
- Availability & resources
- Anatomy
- Docked date picker
- Modal date picker
- Modal date input
- Usage
- Tokens
- Docked date picker
- Modal date picker
- Modal date input
- Interaction states
- Accessibility
- Date entry methods
- Accessible date input
- Optional **Clear** button
- Affordance for keyboard shortcuts
- Truncated labels & tooltips
- Color contrast between dates
- Screen reader verbalizations
- M2 to M3 differences

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Users employ date pickers to choose a single date or a span of dates. These components can show dates from the future, present, or past.

- They come in three versions: docked, modal, and modal input.
- Use a calendar view to adhere to standard patterns.
- Make sure selected days and the current day are clearly marked.

On desktop, use a docked date picker.

![3 variants of date pickers side-by-side. The docked date picker has an outlined text field above a calendar view. The modal date picker allows people to select a date from a calendar view. The modal date input lets someone type in a date.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5mxu7o-01.png?alt=media)

1. Docked date picker
2. Modal date picker
3. Modal date input

![A date picker opens in a form UI.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5o0x3j-01.png?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/DatePickerDialog-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/datepickers) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/DatePicker.md) | Available |
|  | Web | Unavailable |

## Anatomy

<!-- sources: guidelines (single-source) -->

### Docked date picker

![7 elements of a docked date picker.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5skthv-06.png?alt=media)

1. Text field
2. Menu button
3. Icon button
4. Label text
5. Menu
6. Text buttons
7. Container

![3 elements of a docked date picker.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5slanf-07.png?alt=media)

1. Text field
2. Menu button
3. Menu

### Modal date picker

![12 elements of a modal date picker.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5sma00-08.png?alt=media)

1. Headline
2. Supporting text
3. Container
4. Icon button
5. Previous/next month buttons
6. Day of week labels
7. Today’s date
8. Unselected date
9. Text buttons
10. Selected date
11. Menu button
12. Divider

![9 elements of a modal date picker.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5smpl6-09.png?alt=media)

1. Headline
2. Supporting text
3. Container
4. Icon button
5. Unselected year
6. Selected year
7. Text buttons
8. Divider
9. Menu button

### Modal date input

![7 elements of a modal date input.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5sng56-10.png?alt=media)

1. Headline
2. Supporting text
3. Container
4. Icon button
5. Date input
6. Text buttons
7. Divider

### Full-screen date picker

![14 elements of a full-screen date picker.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5srxxg-11.png?alt=media)

1. Headline
2. Supporting text
3. Icon button
4. Container
5. Text button
6. Icon button
7. Divider
8. Day of week labels
9. Today’s date
10. Selected date range
11. Unselected date
12. Text buttons
13. Selected date range start date
14. Month label

## Docked date picker

<!-- sources: guidelines (single-source) -->

### Usage

Users can choose a particular year and date using docked date pickers. A date input field is shown initially, but tapping it reveals a calendar dropdown. Both methods of entering dates are functional. Because they offer various selection options, docked date pickers work well for picking dates whether they are far away or close in time.

![Docked date picker on a desktop screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwhhvs4s-12.png?alt=media)

Desktop view of a docked date picker

### Behavior

Users may input dates via the calendar UI or a keyboard; these two methods are ready as soon as the docked date picker opens.

![Docked date picker with a text field and the UI picker showing the selected date. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5swv36-13.png?alt=media)

Date picker in docked mode

[Video: Docked date pickers adjust size dynamically](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwhi1ze1-GM3-Components-DatePickers-Guidelines-1-v01.mp4?alt=media)

[Video: The year selection menu replaces the calendar view](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwhi7618-GM3-Components-DatePickers-Guidelines-1-2-v01.mp4?alt=media)

### Month selection

Users may move through month selection by using the dropdown menu or the associated next and back arrows.

![Docked date picker with a list of months May through September. August is selected.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5sxs60-16.png?alt=media)

Month picking in a docked date picker

### Year selection

Users may move through year selection by using the dropdown menu or the associated next and back arrows.

![Docked date picker with a list of years 2025 to 2029. 2025 is selected.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5t0t93-17.png?alt=media)

Year picking in a docked date picker

## Modal date picker

<!-- sources: guidelines (single-source) -->

### Behavior

There are various methods for navigating dates within Modal date pickers:

- Swipe in a horizontal direction to move between months
- Scroll in a vertical direction to move between years
- Tap the year to open the year picker

Avoid employing a modal date picker when requesting dates far in the future or past, like a date of birth. Opt for a docked date picker or a modal input picker for such scenarios.

[Video: To navigate across months, swipe horizontally](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwhkhvz2-GM3-Components-DatePickers-Guidelines-2-v01.mp4?alt=media)

[Video: To navigate across years, tap the year picker and scroll vertically](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwhkizck-GM3-Components-DatePickers-Guidelines-2-1-v01.mp4?alt=media)

### Date range selection

A beginning and concluding date are offered via date range selection. Typical scenarios involve:

- Booking a flight
- Reserving a hotel

There are various methods for navigating date ranges within Modal date pickers:

- Tap the calendar's end and start dates for selecting a date range
- Scroll in a vertical direction to move between months

[Video: Modal date range picker](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwhklm21-GM3-Components-DatePickers-Guidelines-3-1-v01.mp4?alt=media)

[Video: Modal date range picker with vertical scroll](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwhkmci9-GM3-Components-DatePickers-Guidelines-3-2-v01.mp4?alt=media)

## Modal date input

<!-- sources: guidelines (single-source) -->

### Usage

Users may manually type dates via a keyboard within modal date inputs. A dialog enables the entry of a single date or a date range.

![A modal date input component.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5t2vbx-22.png?alt=media)

Manual entry for a Modal date

![A modal date input component showing a day in 1979, which would be difficult to choose using UI.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5t44vn-23-do.png?alt=media)

✓ **Do:** Use the modal date input as your primary view when a calendar display is not necessary for dates.

![A modal date input with hint text for entering the date.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5t675k-24-do.png?alt=media)

✓ **Do:** You might instead use a text field containing suitable hint text to ask for dates, for example within a form

### Behavior

By selecting the calendar or edit icon, you may switch from the modal date input to the modal date picker and vice versa.

[Video: Switching from a modal date picker to a mobile date input for selecting ranges](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwhkrz7i-GM3-Components-DatePickers-Guidelines-4-1-v01.mp4?alt=media)

[Video: Switching from a modal date picker to a modal date input for selecting a single date](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwhksla9-GM3-Components-DatePickers-Guidelines-4-2-v01.mp4?alt=media)

### Compact breakpoint

For mobile and other compact [breakpoints](https://m3.material.io/m3/pages/breakpoints/overview), using a full-screen modal date picker is advised to improve touch target size and readability. This component may occupy the whole screen.

![A full-screen view of modal date picker on a mobile device.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5t84q0-27.png?alt=media)

Mobile view of a date picker modal filling the screen

### Medium and expanded breakpoints

For expanded and medium breakpoints, the docked date picker is most effective. By default, it shows a date input field; tapping this field triggers a calendar dropdown. Users may utilize either method for entering dates. Because they offer various selection options, docked date pickers are well-suited for choosing dates whether they are far away or close in the past or future.

![A docked date picker displaying a full calendar view on a large screen device.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5t9e1o-28.png?alt=media)

For bigger devices, it is ideal to employ a docked date picker that displays a full calendar view.

### Selection

Color signals selection to attract the eye. For date ranges, the initial and final dates are picked, and a soft glow links the dates in-between.

[Video: Differences between selected the selected date range (August 17–23) and today's date (August 5) are shown through color and fill](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwhkykpc-GM3-Components-DatePickers-Guidelines-5-v01.mp4?alt=media)

### Appearing and disappearing

Similar to various dialog types, modal date pickers employ a pattern for entering and exiting when showing on screen. A date picker is closed by either confirming the input ( **OK** ) or dismissing it ( **Cancel** ). The time picker also closes if the user interacts beyond the dialog. Focus remains on a time picker until one of these steps occurs. For mobile full-screen pickers, a **Save** confirmation and an extra close affordance (x) icon button are provided. Date pickers that are docked are positioned directly underneath the input field.

[Video: Modal date pickers can be dismissed through interacting with content outside the dialog, or with the action buttons in the lower right](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwhl1ir9-GM3-Components-DatePickers-Guidelines-6-1-v01.mp4?alt=media)

[Video: Interacting with the input for a docked date picker makes the calendar view appear below](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwhl2xgp-GM3-Components-DatePickers-Guidelines-6-2-v01.mp4?alt=media)

### Responsive layout

Date picker components in modal and docked styles do not adjust their size responsively across various breakpoints.

![Docked date picker enlarged on a large screen responsively.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5tb2d5-32.png?alt=media)

✗ **Don’t:** Avoid making the date picker grow responsively to a bigger size

## Usage

<!-- sources: guidelines (single-source) -->

Users can choose a single date or a span of dates using Date pickers. These must fit the environment where they are used.

You can integrate Date pickers within:

1. Mobile and other compact [breakpoints](https://m3.material.io/m3/pages/breakpoints) use Dialogs
2. Tablet and desktop, or medium and expanded breakpoints, use Text field drop-downs

![2 date picker variations: a dialog on mobile and a dropdown within a text field on desktop.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5sha07-02.png?alt=media)

1. Mobile device Date picker dialog
2. Desktop Date picker text field dropdown

Date pickers come in three variants:

1. Docked date picker
2. Modal date picker
3. Modal date input

![A docked date picker component.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5si8zx-03.png?alt=media)

1. Docked date picker

![A modal date picker component.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5sj3v5-04.png?alt=media)

2. Modal date picker

![A modal date input component.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme1yy2eb-05.png?alt=media)

3. Modal date input

## Tokens

Moved to `date-pickers.tokens.json`. The current rows are in `date-pickers.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens date-pickers`.

## Docked date picker

<!-- sources: specs (single-source) -->

![Diagram indicating the 11 elements of a docked date picker.](https://lh3.googleusercontent.com/tETsEHo8OLEiIv-Aaw1wjb742B5Thac-7QZTp95nvITcOKMWXrSKJTl0gTnbAwyOiSl9EvWo8aMtz52MJtC8vm1VZx6EaOgPVWoP7AaDkvjs=s0)

1. Outlined text field
2. Menu button: Month selection
3. Menu button: Year selection
4. Icon button
5. Weekdays label text
6. Unselected date
7. Today’s date
8. Outside month date
9. Text buttons
10. Selected date
11. Container

![Diagram indicating 8 elements of a docked date picker with an open dropdown menu showing the months May to November.](https://lh3.googleusercontent.com/MKNjpAopgtytl_kFpz85rnKyX4WdXng4gAvBAcQPMcDKWYzvwPrFzXEaKJoof31oj0KDhcCZLG0nBVwAlvpPlXrUf3UljRtKNCAjO4sC2K4w=s0)

1. Outlined text field
2. Menu button: Month selection (pressed)
3. Menu button: Year selection (disabled)
4. Header
5. Menu
6. Selected list item
7. Unselected menu list item
8. Container

### Docked date picker color

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview/)

![11 color roles of a docked date picker in light and dark themes.](https://lh3.googleusercontent.com/t5niu5LsIjOjw0wey4JXXcQ9J0PQuCxTW7cXasgVguRXLf1Sjuuv7VDs81XvQvD9GfrYj9CXwjPpij_rLi-ylLRJt6BIiv-Io_jGktOkZzY=s0)

1. Primary
2. On surface variant
3. On surface variant
4. On surface
5. On surface
6. Primary
7. On surface variant
8. Primary
9. Surface container high
10. Primary
11. On primary

![7 color roles of a docked date picker menu in light and dark themes.](https://lh3.googleusercontent.com/8dm3XqLpo47xIT6RMfiGCFeylnMi_-bxLabwkeigMuXB6e17c35Pf_uhK7ykl7vKRDm5NzrY5V_rracq3Uz8KYoMRrNKA_GejWGHbtR0jRM=s0)

1. Primary
2. On surface variant
3. On surface
4. Outline variant
5. Surface container high
6. Surface variant
7. On surface

### Docked date picker measurements

![Diagram of padding, size, and layout measurements.](https://lh3.googleusercontent.com/PTixdykCflNGubuMrHJpl5MMA4Gg3W9U8LDFn2SjrMoswSQ2F_uJAVkm8NtkjoxRvJbQsyUev55lyKIPDhTcgFQlGsMlruJKGYNfdOH9Lu0e1Q=s0)

Dimensions for size and padding of the Docked date picker

![Diagram of padding, size, and layout measurements.](https://lh3.googleusercontent.com/MTNVLCkRAS7bSuaXx8wcn3u_6dmltsszWRSC3Qo7cnc_G2Lk1K_QkeULzwaGWNidXlO12HIxRvKnYspR2Z5ae9WC-V87xrRK6I9JqpwjnZOd=s0)

Dimensions for size and padding of the month menu in a Docked date picker

### Docked date picker configurations

![3 configurations of docked date picker.](https://lh3.googleusercontent.com/LpdT8F1acz-J6VISmCSL1-BMFHSFrOP0Ey9WkdUVp0xjdG_8xA4mWV3fz2aSuws2Sjq5YllidbsViN5M2T3XsG2mmOXzJAMlEwySnUG-GYY=s0)

1. Day selection
2. Month selection
3. Year selection

## Modal date picker

<!-- sources: specs (single-source) -->

![Diagram indicating the 13 elements of a modal date picker in the day selection view.](https://lh3.googleusercontent.com/lTTHd1QoFOtnUn9kre2Ifx3m8tZlBEcNzwIbibxsbeIo3srW5t25mBOewAYkO5fFIFLzW4JA0uiDk-0srfUGaXKuUhnyTB29Xvx3prdUIZE=s0)

1. Headline
2. Supporting text
3. Header
4. Container
5. Icon button
6. Icon buttons
7. Weekdays
8. Today’s date
9. Unselected date
10. Text buttons
11. Selected date
12. Menu button
13. Divider

![10 elements of a modal date picker menu.](https://lh3.googleusercontent.com/MEsCpopd1hOL195tikhDp1oekUbo_Dgjj3C8uO-1DuhPneuxpqu6Rntq6FMue_xJj6Bg0cvUFGBr3nSvdonOPiJ2nLFHghJ9rUc_uLz--W3p=s0)

1. Headline
2. Supporting text
3. Header
4. Container
5. Icon button
6. Unselected year
7. Selected year
8. Text buttons
9. Divider
10. Menu button

![Diagram indicating the 15 elements of a modal date picker when selecting a range of dates.](https://lh3.googleusercontent.com/VAgYqCiSgxR776ucqoudANiddYBjkUwzrtQPxdVWC3vLAjapPUH0OjC_aHhHU1gX-a7jAtlSdyfL6nZ8zZTRi9UggwYWdkEnMXOdZfA-5Fk=s0)

1. Headline
2. Supporting text
3. Icon button
4. Header
5. Text button
6. Icon button
7. Weekdays label text
8. Container
9. Today’s date
10. Unselected date
11. In-range active indicator
12. In-range date
13. Month subhead
14. Selected date
15. Divider

### Modal date picker color

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview/)

![12 color roles of a modal date picker day selection view.](https://lh3.googleusercontent.com/KtGAhuY4gAAooTlzNro5r28R-JqaNn-GIuLF784YUnV4r9xuN73HBLIGoK2ngiHQTkEBH3-Pv5i_KhcGI86MpUTOFXtNXKl44_CULQTkD_Acjw=s0)

1. On surface
2. On surface variant
3. Surface container high
4. On surface variant
5. On surface variant
6. On surface
7. Primary
8. On surface
9. Primary
10. Primary
11. On surface variant
12. Outline variant

![Diagram of 9 color roles of a modal date picker year selection view.](https://lh3.googleusercontent.com/z3NPv_bl1zhqrcVdxulXJmeLSWmbTfWTkIMYyQCoeXa4HbUQUuV3mm1rtgBDFRBxgZ__Q-YBLJ__9ffRDqk8d2anxULFonL4YcxS2u7fI12j=s0)

1. On surface
2. On surface variant
3. Surface container high
4. On surface variant
5. On surface variant
6. Primary
7. Primary
8. Outline variant
9. On surface variant

![Diagram of 14 color roles of a modal date picker when selecting a range of dates.](https://lh3.googleusercontent.com/KEpszqYIa1lMPVecD3eDqQDiYPTnl02lIWnD6vRP4EuLg1B1bCy9pvIWH567lYGjxPeOeC_Hdvm_CxRF8HXfi6WXlnrvKp3puWzqZxeq1g=s0)

1. On surface
2. On surface variant
3. On surface variant
4. Surface container high
5. Primary
6. On surface variant
7. On surface
8. Primary
9. On surface
10. Secondary container
11. On secondary container
12. Outline variant
13. On surface variant
14. Primary

### Modal date picker measurements

![Diagram of size and padding measurements in day selection view.](https://lh3.googleusercontent.com/Qe-iPyRhBKhCxHScEGB4S8BssYvRdETO_pEbYIPRrGLewt2ObrK4fEJXcRN7DnsWZeAWSlL0J1fXPjVuBSfxUt3ZgeFKXuRIojAVlEClcuw=s0)

Dimensions and padding for the Modal date picker

![Diagram of size and padding measurements in year selection view.](https://lh3.googleusercontent.com/LkaUY6KA1A3o2AsE0U9A8Yka862hS-QLjbWWC7etGxAi8UU55KnFHwor3AeHy814pTq_IJgpND4k_UN-UPlc8cRhALLZIh6tP88xh6Lneb0s=s0)

Dimensions for size and padding of the Modal date picker year selector

![Diagram of size and padding measurements when selecting a range of dates.](https://lh3.googleusercontent.com/-H_XlEpqZPu5-zavBZl448ZPXeg3RwDWwmtidrkSwPBcUKrXk0b_4uZrjvsdt-chOrMLLquYznzK0jWn8iZ_L4zJ3lR1zTkBIXwJrv3M283H=s0)

Dimensions and padding for the date range selector within the Modal date picker

### Modal date picker configurations

![3 configurations of a modal date picker shown in dark mode.](https://lh3.googleusercontent.com/X5qMWXDD7RFiXL6-gzkVulqL9pNGDfUX0efsHAsahVvpsZYW9bLkl-4UyWkXho6YWmAxoVSpz3dhhve7Rw_bFdsVFtCwp29xfoGlKrZlanIy=s0)

1. Single date selection
2. Date range selection
3. Year selection

## Modal date input

<!-- sources: specs (single-source) -->

![Diagram indicating the 8 elements of a modal date input.](https://lh3.googleusercontent.com/y_Bb20CqP7MSVjr8eJmNwxui08VclLGtULHxuZijAxVbdPmwcdepZbOoM1dKSK0YSXbOaKhGQqangV1Ol662UAR5TsDqKH0zzYB2hoLmkktz=s0)

1. Headline
2. Supporting text
3. Header
4. Container
5. Icon button
6. Outlined text field
7. Text buttons
8. Divider

### Modal date input color

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview/)

![Diagram indicating the 7 color roles of a modal date input.](https://lh3.googleusercontent.com/iefNrcoiuJ0ugSFq7Sr-IDU2JcAbmJPJqObTZJRuoEd3MIKOdAZZuy2PBx-hnXJEYrmXuN-BwMsIVLtdS2gzzaZrN9L_kfy-PyUDrocRjsNoYw=s0)

1. On surface
2. On surface variant
3. Surface container high
4. On surface variant
5. Primary
6. Primary
7. Outline variant

### Modal date input measurements

![Diagram of the padding and size measurements of a modal date input.](https://lh3.googleusercontent.com/M_rfbkLJHuLrKAZGQQmuEVaZMyte_u_3ybmULmG8aiNvTnIcB9OmLtKv9dswOeVNC0NML5TtfQVSUop_Q9vz5pLqrwp9Xchth7vF4cumQCuN=s0)

Dimensions for size and padding of the Modal date input

### Modal date input configurations

![2 configurations of modal date input.](https://lh3.googleusercontent.com/dL3RrXAFk0yAelVnpdVtEswLMzDgTjbDjVW1Ws00MppaklNXca5Dwx0PDdWkU6pc7SYy9I0xUXQ1ttwm38Oh7d5XCSTr6Kbph0EqGtMMgKtWbA=s0)

1. Single date input
2. Date range input

## Interaction states

<!-- sources: specs (single-source) -->

![Diagram of 5 various states for date and year elements within date pickers.](https://lh3.googleusercontent.com/6XspP-OQE7aCNEQ93nEte0mKmgkyvY2j9jfFYbQHtiUK-tfwKvK1ncuufXe5RMFHSrGkqZSvzbPTExmW-sakoDgzKxiN0ebx-ZlcVaS_afDe=s0)

1. Default (enabled)
2. Disabled
3. Hovered
4. Focused
5. Pressed (ripple)

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Users must have the capacity to:

- Type in dates by using the Enter key, bypassing the picker
- Support various ways of inputting data to ensure accessibility for assistive technology users

Input is possible via the text field when using the docked date picker. For the modal date picker, the edit icon should provide access to the date input option.

### Interaction & style

Users can tell they can change to the modal date input by the edit icon. Every element's interactive target adheres to the 48x48dp minimum touch target standard of Material. Accessibility would suffer if density increased, as it would restrict clickable/tappable targets.

![Date picker with the edit icon focused.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5tcq2g-01.png?alt=media)

The modal date input can be accessed via the edit icon

![Touch target used to select September 17 to 23 on a date picker.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5tdrn3-02.png?alt=media)

Targets for touch measure 48x48dp

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Enter/return | Enter/return |
| Enter/return | Saves the chosen date and shuts the calendar |
| Page up/down | Shift to the identical day of the following or preceding month |
| Home/End | Jump to the month's initial day |
| Shift + Page up/down | Shifts to the identical day of the following/prior year |
| Shift + M | Shifts focus toward the month list dropdown |
| Shift + Y | Shifts focus toward the year list dropdown |

### Labeling elements

An accessibility label for the text field must explicitly describe what the input is for (such as reservation date or event date) and align with the placeholder text while the field remains blank. Positioned underneath the text field, the helper text serves as a description and defines the required date format (such as YYYY/MM/DD or MM/DD/YYYY). While "MM/DD/YYYY" is the default helper text, users may modify it.

![Text field accessibility labels.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5tqs6i-09.png?alt=media)

An event date is explicitly identified by the accessibility label as the input type

| Element                        | A11y label    | Role   |
| ------------------------------ | ------------- | ------ |
| Previous / next month and year | “{label}”     | Button |
| Month and year dropdowns       | “{label}”     | Button |
| Days of the week               | Column header |        |
| Month grid                     | Grid          |        |

## Date entry methods

<!-- sources: accessibility (single-source) -->

Two methods for inputting a date are provided by the date entry component:

- Typing straight into a text field
- Using the date picker

Users access the date picker solely through the calendar icon. This design boosts productivity for those using keyboard navigation or screen readers by making the date picker's use optional and lowering the number of key presses needed for date entry. Because every input acts as an individual tab stop, the control is easier to find.

![Text input field next to a date picker icon provides a choice of how to enter the date.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwhl9jct-3.png?alt=media)

Inputting a date via the date picker or by typing text directly

## Accessible date input

<!-- sources: accessibility (single-source) -->

Once the user presses “Enter“ or leaves the text field, apply date formatting automatically. Avoid using input masks that insert slashes or different special characters during the typing process. Since this alters the entered text, it may confuse individuals who rely on screen readers.

Allow various styles like dots, slashes, spaces, dashes, and a 0 before a one digit day/month to minimize mistakes. People utilizing assistive technology, who may struggle more with intricate input fields, find this particularly beneficial.

![Numeric entry 08172323 automatically formatted to 08/17/2023.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5tjcxl-04.png?alt=media)

Formatting can be applied by the text field's logic based on how the user enters data, once the input process is finished.

## Optional **Clear** button

<!-- sources: accessibility (single-source) -->

To decrease the amount of tab stops for people using keyboards, delete the **Clear** button if your specific use case does not require it.

![Optional clear button on lower left corner of a date picker.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5tl1kf-05.png?alt=media)

Decrease the quantity of tab stops for people using keyboards by deleting actions that are not essential

## Affordance for keyboard shortcuts

<!-- sources: accessibility (single-source) -->

Make shortcut keys visible within the tooltip so that people using screen readers and keyboards can find them easily. To ensure screen readers announce this information, put it in the hint description. The button for the previous year is focusable through the keyboard because it is interactive, as demonstrated here. When focused, the tooltip displays the key shortcut and describes what the button does.

![Shift + Page up is the keyboard shortcut to go to the previous year on a date picker.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5tmhkf-06.png?alt=media)

An illustration of a date picker's Keyboard tooltip

## Truncated labels & tooltips

<!-- sources: accessibility (single-source) -->

While cutting off labels is suboptimal, tooltips enable the complete string to appear during keyboard focus or hover. Because days of the week lack interactivity, they cannot be focused by keyboard, though hover still triggers the tooltip. For certain users of assistive technology, the date picker depends on these standard abbreviations.

![A pointer hover over the “T” day on a date picker produces the tooltip “Tuesday.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5tnt2t-07.png?alt=media)

Because keyboard navigation is unavailable for days of the week, the tooltip appears solely during pointer hover.

## Color contrast between dates

<!-- sources: accessibility (single-source) -->

A contrast ratio of 4.5:1 or more is required for date link text relative to its background.

![A date picker’s label text passes the color contrast minimum of 4.5:1.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5tp1fs-08.png?alt=media)

The 4.5:1 contrast threshold is met by dates

## Screen reader verbalizations

<!-- sources: accessibility (single-source) -->

Labels provide the entire date for screen reader users. This ensures they perceive the whole context, such as "Monday, August 17", rather than only a fragment.

![Current date label providing day, month, and year for screen reader accessibility.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd5tw17z-10.png?alt=media)

Rather than only saying the number 17, screen readers announce the complete date, including the year, month, and day.

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Spacing and typography: To fit a 48dp target size, labels and titles feature more space and larger sizes
- Color: Dynamic color support and updated color mappings
- Variants: To remove device-specific naming, the three date picker versions were renamed. The docked date picker replaces the old desktop date picker. To emphasize required user interaction, the mobile date picker and date input are now called the modal date picker and modal date input.

![Old version of a date picker with a white background and shadows.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fle4qmou9-1P-datepicker_whatsnew_1.png?alt=media)

M2: Color assignments varied and a drop shadow was present on Date pickers

![New version of date picker with a colorful background, rounded corners, and no shadows.](https://lh3.googleusercontent.com/HWA4owUgCVU0oIuTW-9x1wyLuHIA6m_aaks97Ih_BEz-wvMRKQqmb8-FsElnU5Jxck9-Hi-br9L52IDZBwYY22tVVJyY8NtOKnsOlqxB8gJdpQ=s0)

M3: Dynamic color is supported by updated color mappings, bigger typography, and a lack of shadow in Date pickers
