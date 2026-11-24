---
name: scroll-fields
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in scroll-fields.rewrites.json
sources:
  - page: components/scroll-fields/overview.md
    url: https://m3.material.io/components/scroll-fields/overview
    lastmod: 2026-11-17
  - page: components/scroll-fields/guidelines.md
    url: https://m3.material.io/components/scroll-fields/guidelines
    lastmod: 2026-11-17
  - page: components/scroll-fields/specs.md
    url: https://m3.material.io/components/scroll-fields/specs
    lastmod: 2026-11-17
  - page: components/scroll-fields/accessibility.md
    url: https://m3.material.io/components/scroll-fields/accessibility
    lastmod: 2026-11-17
---

# Scroll fields

Sources: [Overview](https://m3.material.io/components/scroll-fields/overview) · [Guidelines](https://m3.material.io/components/scroll-fields/guidelines) · [Specs](https://m3.material.io/components/scroll-fields/specs) · [Accessibility](https://m3.material.io/components/scroll-fields/accessibility)

Contents:

- Overview
- Availability & resources
- M3 Expressive update
- Anatomy
- Usage
- Placement
- Behavior
- Sizing
- Measurements
- High contrast
- Color
- Tokens
- Interaction states
- Responsive
- Accessibility

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Various measurement units are chosen via scroll fields

- Input and scroll are two distinct ways to provide data
- Three suggested dimensions: small (1-2 digits), medium (3 digits), and large (4 digits)
- A list that loops forever or one that is finite
- Multiple values can be included by combining them to pick various measurements

![6 variations of the scroll field at varying widths.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmugk3gzq-01.png?alt=media)

Three different sizes exist for scroll fields: small, medium, and large

[Video: Scroll fields provide a flexible, focused way for people to input or adjust specific measurements and numeric values](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmugsv6yd-GM3%20-%20Scroll%20Fields%20-%20Guidelines%2001%20-%20IA%20-%20v01.mp4?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460/material-3-design-kit) | Available |
| Implementation | Android Views: Expressive | Unavailable |
|  | iOS: Expressive | Unavailable |
|  | [Jetpack Compose: Expressive](https://developer.android.com/reference/kotlin/androidx/compose/material3/ScrollField.composable) | Available |
|  | Wiz: Expressive | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

M3 Expressive brought the scroll field. Learn more about M3 Expressive

## Anatomy

<!-- sources: guidelines, specs (multi-source) -->

Various elements of the scroll field are available for customization.

![Diagram of scroll field listing container, inactive value, and active value.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmugm0z3u-07.png?alt=media)

1. Scroll field container
2. Inactive value
3. Active value

![Diagram of scroll field elements with an active value and a container using a highlight and cursor.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmugm2pcw-08.png?alt=media)

1. Selected scroll field container with highlight
2. Selected active value
3. Cursor

![Diagram identifying the 6 elements of a scroll field.](https://lh3.googleusercontent.com/_NTkAt_axDuVG4sy4o87lZfqjqmR-wFZmhntpyM48JNOHszQutdTnN2P6ZmkY6lEeYLNx_iRIOlr0zkMqVIlhlrEeuMs6xwE4UaDzmUsPX4=s0)

1. Scroll field container
2. Inactive number
3. Active number
4. Selected scroll field container
5. Selected active number
6. Cursor

## Usage

<!-- sources: guidelines (single-source) -->

To pick from various choices, scroll fields offer a versatile method. While ideal for numbers, they are adaptable for numerous other scenarios.

![Fitness app with scroll fields used to set desired heart rate.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmugl9lil-02.png?alt=media)

For selecting a numeric value from a list, scroll fields are the ideal choice.

For picking times or different metrics such as temperature, weight, or distance, scroll fields are applicable.

![UI displaying scroll fields setting temperature.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmuglgf16-03.png?alt=media)

Linked scroll fields allow for temperature adjustment

To provide more options or define precise filters, pair scroll fields with different controls, such as button groups.

A time picker should be employed rather than scroll fields for selecting time.

![Bottom sheet with an alarm using scroll fields for time, along with button group options for date of week.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmugln1yz-04.png?alt=media)

To increase accuracy, combine day settings with scroll fields

You can position several scroll fields next to one another. Provide distinct labels for every field if they monitor separate values.

![A timer with three scroll fields aligned to hours, minutes, and seconds.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmuglwygr-06.png?alt=media)

Include labels for scroll fields that modify various values

### Support keyboard input

To ensure accessibility, provide a way for keyboard users to switch to text input when using scroll fields. Position this button close to the scroll field.

This button is integrated into scroll time pickers.

![Fitness app displaying a field for calories through scroll, with a keyboard icon to switch to text input.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmuglrn65-05.png?alt=media)

The keyboard icon enables a change to text input if scroll fields exist

## Placement

<!-- sources: guidelines (single-source) -->

### Inline is preferred

Position scroll fields within the content whenever you can. This allows users to view nearby information more simply.

![Camera app showing values for aperture and shutter speed above a scroll field to select ISO value.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmugn8qe3-14.png?alt=media)

For several values needing simultaneous adjustment, such as aperture, shutter speed, and ISO camera settings, inline scroll fields are a great choice.

### Non-modal dialog

If inline placement for scroll fields is impossible, employ a popup container such as a non-modal dialog.

![An option to select a “custom amount” produces 2 scroll fields as a non-modal dialog to select total amount in ounces or liters.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmugpm1gf-15.png?alt=media)

A non-modal dialog may house scroll fields if there is little room.

### Modal dialog

Employ Modal dialogs infrequently, specifically if a non-modal dialog would be overwhelmed by a crowded UI.

![A modal listing temperature settings through two scroll fields.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmugpp75h-16-caution.png?alt=media)

exclamation Caution If necessary, modals may contain Scroll fields

## Behavior

<!-- sources: guidelines (single-source) -->

### Scrolling

Navigate through field values by swiping the field, or by tapping an inactive value located below or above.

[Video: Scroll through values by swiping or tapping the inactive values](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmugsxvyc-GM3%20-%20Scroll%20Fields%20-%20Guidelines%2009%20-%20IA%20-%20v01.mp4?alt=media)

### Motion

Items that are scrolled always snap into a vertical center position. A larger font size and darker hue indicate the active value.

[Video: The item in the center of the container snaps into place](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmugt1cdm-GM3%20-%20Scroll%20Field%20-%20Guidelines%2010%20-%20IA%20-%20v01.mp4?alt=media)

### Input behavior

Users may employ the standard or numeric keyboard for value selection once a text input is active.

When dealing with strings, the system must automatically finish the selection using the first character provided.

Incorrect values must be highlighted, with any errors displayed underneath the scroll fields.

[Video: Choosing text input swaps the focused scroll field to a text field](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmugt5bp2-GM3%20-%20Scroll%20Field%20-%20Guidelines%2011%20-%20IA%20-%20v01.mp4?alt=media)

## Sizing

<!-- sources: guidelines (single-source) -->

Material suggests limiting scroll fields to four digits. Nevertheless, additional digits may be included if required. Three different sizes exist, each possessing a specific minimum width:

- Small (1-2 digits): 100dp
- Medium (3 digits): 144dp
- Large (4 digits): 186dp

![Three different sizes of scroll fields: small with 2 digits, medium with 3 digits, and large with 4 digits.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmugmu4uu-12.png?alt=media)

1. Small (1-2 digits)
2. Medium (3 digits)
3. Large (4 digits)

Do not use excessively lengthy lists within scroll fields, including sequences of numbers containing five or more digits. Ensure that values are easy to reach via scrolling.

Prevent too much scrolling by inserting gaps between options, or select a text field for more exact input.

![A banking app set to transfer money with the dollar amount running to five digits on a scroll field.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmugmypl9-13-dont.png?alt=media)

✗ **Don’t:** Avoid employing five or more digits to suggest extensive scrolling, except when the values are non-consecutive

## Measurements

<!-- sources: specs (single-source) -->

By default, scroll fields wrap their content, though they maintain a minimum height and width for each size. When windows are bigger, these fields may either adopt a fixed custom size or expand to occupy the container.

![Diagram of width and height measurements for scroll fields, by number of digits. ](https://lh3.googleusercontent.com/Vwd79EDzb-Dl0_TlVuHorLgACJ4nHhmJK-Si9MjXLCjdTLBKkhUhz7jca0D9rCcESsC-aiadUHZgRtJ639cdyffGCIcCddM6J8M5jLPRXr-5Jg=s0)

1. Small (1-2 digits)
2. Medium (3 digits)
3. Large (4 digits)

## High contrast

<!-- sources: specs (single-source) -->

To improve readability, high contrast mode employs a restricted set of colors, such as white and black, as an accessibility tool. [Read more on high contrast](https://m3.material.io/m3/pages/color/how-the-system-works#0207ef40-7f0d-4da8-9280-f062aa6b3e04)

![Two fields, one with scroll and one with direct input, using high-contrast mode.](https://lh3.googleusercontent.com/YXU0p0oVV0tEI0cpA4O5O4ydgnGWI9RHaoXcJzrpjLtc6c2yBgC7FQH9T1dkCIQWOlYsmKeCKVYo8JA-P9HzUUB1JzgCSxoqRsUkEugRmWRgSA=s0)

A scroll field shown using high-contrast mode

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens)

![Side-by-side light and dark diagrams indicating the 6 different color elements of a scroll field.](https://lh3.googleusercontent.com/QSedqWaqWD9RnylsY_nMtGvaCj4vRMw0_5yRV5D7L6OMRrQM-UAWmfNabWEeM6gzkh-oCTqSr24Un0fIwmPZQ2ncoi_Df4AjAVB0GVilFnWo=s0)

1. Surface container lowest
2. Outline
3. On surface
4. Primary
5. Primary
6. Primary

## Tokens

Moved to `scroll-fields.tokens.json`. The current rows are in `scroll-fields.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens scroll-fields`.

## Interaction states

<!-- sources: specs (single-source) -->

![Side-by-side light and dark diagram showing the 8 interactive states of scroll fields.](https://lh3.googleusercontent.com/p1dPFIVt-Rcxi8oqlvQNn0VSKp7RkNWUZAiZyO4YRhX7cNWASmuKmhCTwMvVqmFOxrx2X4gJTWCS3YgJyPcF_Zdoc6wn3GTwPleVVtejnzw=s0)

1. Enabled (inactive)
2. Hovered (inactive)
3. Focused (inactive)
4. Disabled (inactive)
5. Enabled (active)
6. Hovered (active)
7. Focused (active)
8. Disabled (active)

## Responsive

<!-- sources: guidelines (single-source) -->

When using bigger displays, you might expand the width and height of scroll fields so they occupy their containing areas more effectively.

[Video: A taller and wider scroll field better fits the larger layout](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmugtau30-GM3%20-%20Scroll%20Field%20-%20Guidelines%2017%20-%20IA%20-%20v01.mp4?alt=media)

### Customizations

You can set scroll fields to a constant dimension or let them resize based on their surrounding area. For better usability:

- Use visual cropping for dormant values to show that scrolling reveals further options
- A 16dp minimum is required for the corner radius

![Custom widths for a scroll field.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmugpyfqy-18.png?alt=media)

You can adjust scroll fields to suit panes of any size

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must enable users to:

- Pick or type in units of measurement and values
- Use input fields to manually Enter measurement selection

### Interaction & style

#### Include both swipe & text input options

A method for entering text via a keyboard must be provided for every scroll field, such as a distinct text field or a toggle button placed beside the scroll fields.

A button is integrated into the scroll time picker of Material to switch to an input time picker. You might want to employ a comparable approach.

[Video: Scroll fields are always paired with an input toggle in time pickers to allow text input](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmuguspn0-GM3%20-%20Scroll%20Field%20-%20Guidelines%2011%20-%20IA%20-%20v01.mp4?alt=media)

#### Targets

A minimum height of 48dp must be kept for inactive value targets, which typically extend beyond the container.

![Diagram showing scroll field’s tap targets.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmugql74i-02.png?alt=media)

A height of at least 48dp is required for every inactive value shown

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Tab | The scroll field receives focus |
| Space or Enter | Triggers the scroll field |
| Up / Down | Picks the item located below or above within a scroll field’s list |
