---
name: sliders
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in sliders.rewrites.json
sources:
  - page: components/sliders/overview.md
    url: https://m3.material.io/components/sliders/overview
    lastmod: 2026-07-17
  - page: components/sliders/guidelines.md
    url: https://m3.material.io/components/sliders/guidelines
    lastmod: 2026-07-17
  - page: components/sliders/specs.md
    url: https://m3.material.io/components/sliders/specs
    lastmod: 2026-07-17
  - page: components/sliders/accessibility.md
    url: https://m3.material.io/components/sliders/accessibility
    lastmod: 2026-07-17
---

# Sliders

Sources: [Overview](https://m3.material.io/components/sliders/overview) · [Guidelines](https://m3.material.io/components/sliders/guidelines) · [Specs](https://m3.material.io/components/sliders/specs) · [Accessibility](https://m3.material.io/components/sliders/accessibility)

Contents:

- Overview
- Availability & resources
- M3 Expressive update
- Previous updates
- Variants
- Anatomy
- Usage
- Configurations
- Behavior
- Measurements
- Color
- Tokens
- Interaction states
- Accessibility
- Color contrast
- M2 to M3 differences
- Deprecated tokens

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Users can pick a value within a specific span using Sliders

- Three versions: Standard, centered, range
- Available in five sizes, with horizontal or vertical orientation, and a possible inset icon
- The entire span of possible values must be shown by Sliders
- Changes to the slider value must happen instantly

[Video: Sliders change values along a range](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7ll9aj1-GM3_Expressive_Slider_Overview_01_IA_V01.mp4?alt=media)

[Video: Sliders can adjust values in real time, such as image attributes](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7m4gc9t-slider%20motion.mp4?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/Slider-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/slider) | Available |
|  | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#Slider(androidx.compose.material3.SliderState,androidx.compose.ui.Modifier,kotlin.Boolean,androidx.compose.material3.SliderColors,androidx.compose.foundation.interaction.MutableInteractionSource,kotlin.Function1,kotlin.Function1)>) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/Slider.md) | Available |
|  | [Android Views (MDC-Android): Expressive](https://github.com/material-components/material-components-android/blob/master/docs/components/Slider.md) | Available |
|  | [Web](https://github.com/material-components/material-web/blob/main/docs/components/slider.md) | Available |
|  | Web: Expressive | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

**May 2025**

Customizations for an inset icon, shape sizes, and orientation are provided by the slider. [Further details about M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

Jetpack Compose and Android Views (MDC-Android) have been updated.

Naming and variants:

- Swapped the **continuous** slider for a **standard** slider
- The **stops** configuration now represents the **discrete** slider

New configurations:

- Direction: Horizontal or vertical
- An inset icon may be added (standard slider only)
- Available sizes: XS (the current default), S, M, L, XL

![3 M3 Expressive sliders.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lii3kv-02.png?alt=media)

1. Standard slider
2. Centered slider
3. Range slider

## Previous updates

<!-- sources: overview (single-source) -->

### Visual refresh to improve non-text contrast

**Dec 2023:** Jetpack Compose and Android Views (MDC-Android) received updates.

- **Configuration:** Range selection and centered configuration were introduced
- **Shape:** Handles and slider tracks feature a new shape. Selection causes slider elements to shift shape.
- **Motion:** The width of the slider handle modifies during selection. When sliding toward the edge, slider tracks alter their shape.
- **Color:** Color mappings have been updated

![M3 visually-refreshed slider.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lirx37-03.png?alt=media)

Updated M3 aesthetics: A stop indicator, increased label text size, and a vertical handle that shrinks upon pressing are now part of Sliders. For centered sliders, the starting point is the center rather than the leading edge.

## Variants

<!-- sources: specs (single-source) -->

![3 variants of sliders.](https://lh3.googleusercontent.com/-UgZpnEJ6uET5STSdzpCWEydsoa9cfqtNAbzpuKX9-4jQ3d8IdU0EjRtpfgizjIX8I7XM-ETfXPEnfKi7XNZSQWJTTyKrLHjS95bsb6ZQc7smQ=s0)

1. Standard
2. Centered
3. Range

| Variant | M3 | M3 Expressive |
| --- | --- | --- |
| Standard | Available as “continuous” slider | Available |
| Centered | Available (web only) | Available |
| Range | Available | Available |
| Discrete | Available | Available as “stops” configuration |

## Anatomy

<!-- sources: guidelines, specs (multi-source) -->

![6 elements of a slider.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7m553sk-04-1.png?alt=media)

1. Value indicator (optional)
2. Stop indicators (optional)
3. Active track
4. Handle
5. Inactive track
6. Inset icon (optional)

### Track

The entire span of selectable slider values is displayed by the track. It consists of two parts: inactive and active.

- From the handle to the minimum value, the track is **active**. In the case of range sliders, the area between both handles is the active track.
- The **inactive** part of the track spans from the handle to the maximum value, or exists beyond the two handles for a range slider.

Values grow toward the right in left-to-right (LTR) tongues. This pattern flips for right-to-left (RTL) speech.

![Sliders for font size and display size with stop indicators along the track.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lk9dsb-11.png?alt=media)

A slider's track indicates the span of possible values

### Handle

To select a value, slide the handle across the track. In cases where sliders feature two handles, they define the range's maximum and minimum values. Pressing the handle alters its form to show it is active.

![The handle is a vertical line on the current value of the slider. It shrinks in width when selected.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lkaurk-12.png?alt=media)

The form of a handle shifts during a drag or press action

![2 unselected handles on a slider with range selection.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lkbdhm-13.png?alt=media)

Sliders that select a range utilize two handles

![6 elements of a slider.](https://lh3.googleusercontent.com/Tj-xqiQbRv2zhsiRQmk6ZkdhFwQgK6qEZx40m4TMy8W7B8ulEiPsHemm1KcY6ejMeYjYFnJF2GHGnWzVq-v8yDHTRon1k-oZGg9VuIa2C4Q=s0)

## Usage

<!-- sources: guidelines (single-source) -->

To pick values on a track, use Sliders. These are perfect for modifying things like brightness and volume, or for altering image filter intensity. A relative or numeric scale can be shown via labels or icons in Sliders.

![Sound settings screen with continuous sliders labeled call volume and alarm volume.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmabg8tbj-02.png?alt=media)

Select a specific amount within a span, such as audio volume, by employing sliders

To ensure users grasp how their adjustments impact the result while sliding, updates from sliders should happen instantly.

[Video: Selection changes are immediate](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7llbz94-GM3_Expressive_Slider_guideline_3b_IA_V02%20.mp4?alt=media)

Sliders come in three versions: **standard**, **centered**, and **range**. A single value is picked from a set of options by standard sliders. Employ this type if the sequence or zero is where the slider begins.

![Horizontal standard slider with an end stop indicator.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lk01w5-04.png?alt=media)

Standard slider oriented horizontally

![Vertical standard slider  with an end stop indicator.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lk1j0t-05.png?alt=media)

Standard slider in vertical orientation

Sliders that are centered pick a number between a negative and positive span. Employ this component if the default value, or zero, sits at the center of that span.

![Horizontal centered slider with a negative value and visible stop indicators at each end.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lk3lyv-06.png?alt=media)

Slider centered horizontally

![Vertical centered slider with a negative value and visible stop indicators at each end.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lk4tsn-07.png?alt=media)

Slider centered vertically

To establish a range, range sliders allow the selection of two values within a single slider. This is appropriate for specifying a maximum and minimum value. Do not employ range sliders in a vertical orientation, because it may increase cognitive load. Most users expect sliders to be horizontal.

![Horizontal range selection slider with 2 values selected, and a stop indicator at each end.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lk6981-08.png?alt=media)

✓ **Do:** Use a horizontal range slider

![Vertical range slider with 2 values selected, and a stop indicator at each end.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7ln45vm-09%20-%20don't.png?alt=media)

✗ **Don’t:** Refrain from placing a range slider vertically, as this increases the cognitive load.

## Configurations

<!-- sources: guidelines, specs (multi-source) -->

### Value

The current position of the handle is represented by the value. This value becomes visible during handle interaction. In the case of range sliders, a single value must be displayed. The indicator is unnecessary if the value is already visible in another location.

![A value of 50 is above a slider handle in the middle of the track.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx1s2vu5-13.png?alt=media)

While dragging or pressing the handle, a value might be shown

![A value of 75 is above the pressed range slider handle. The unselected slider doesn’t show the value.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lkclo7-14.png?alt=media)

A single handle displays the value when using range sliders

A distinct text input field may be placed externally to the slider rather than utilizing the integrated value label. When implemented, the value within this text field and the slider must synchronize automatically.

Ensure that users are able to use Tab to move from the slider straight to the text field.

[Video: Use Tab to navigate to values that are shown outside the slider, like a text input field](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx2tgm3i-GM3-Components-Sliders-3-v01.mp4?alt=media)

### Stop indicators

Predetermined values available for selection on the slider are marked by stop indicators. The handle of the slider will snap toward the nearest stop. To prevent visual clutter and make value adjustments easier, do not use an excessive amount of stop indicators. To maintain a minimum 3:1 contrast against the background, every slider includes stops at the inactive track's edge. These end stops are optional if the inactive track already meets that contrast requirement.

![Stop indicators are equally spaced out on a slider.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx1s1ozg-10.png?alt=media)

Each value a slider offers is displayed by stop indicators

To improve accessibility and show value ranges, place text or icons beyond the slider. Such elements may replace a stop indicator.

![Plus and minus icons on each end of the slider.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lkfou6-17.png?alt=media)

You can place text, or plus and minus icons, on either side of the slider

### Orientation

Depending on your specific needs, Sliders may be positioned vertically or horizontally.

![Horizontal slider.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lkhuu1-18.png?alt=media)

A horizontal Standard slider

![Vertical slider. Zero is at the bottom.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lkj1b8-19.png?alt=media)

A vertical orientation for the standard slider

### Inset icon

Icons may be placed inside the track of standard sliders sized M, L, or XL. Such icons must represent the slider's function. Do not use inset icons for S or XS sliders. If the active track lacks sufficient room for the icon, such as during low values, it shifts to the inactive track. You might change the icon shown at zero, for example, by turning a volume icon into a mute icon.

![Inset icon on the active track when the handle is at 50%, and on the inactive track when the handle is at 0.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lkmte8-20.png?alt=media)

✓ **Do:** Shift the position of inset icons depending on the handle

![An inset icon on an XS slider. The icon bounds are cut off by the slider container.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lni1k4-21%20-%20don't.png?alt=media)

✗ **Don’t:** Avoid placing an inset icon on sliders if the track thickness is less than 40dp

Avoid placing inset icons within range sliders or centered sliders, as this obscures the slider's starting point.

![Centered slider with an inset icon on one end, and a stop indicator on the other.
](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lnlfie-22%20-%20don't.png?alt=media)

✗ **Don’t:** Avoid placing an inset icon within a slider that is centered

![Range slider with an inset icon on one end, and a stop indicator on the other.
](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lnor7e-23%20-%20don't.png?alt=media)

✗ **Don’t:** Avoid placing an inset icon within a range slider

### Size

Five sizes are available for Sliders: XS, S, M, L, and XL. To improve visual prominence and expand touch targets, select bigger sizes. Ensure that inactive and active tracks maintain identical dimensions.

![5 sizes of sliders.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lkolpk-24.png?alt=media)

1. XS: 16dp
2. S: 24dp
3. M: 40dp
4. L: 56dp
5. XL: 96dp

Use XL sliders only during hero moments, when the page's primary focus is the slider.

![An XL slider used to adjust living room temperature on mobile. No other controls are on screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lkr4j4-25.png?alt=media)

The page should center its focus on XL sliders

![Orientation and size configurations of sliders.](https://lh3.googleusercontent.com/PUKZpvA88_wvpKTUHRmGx0XIOjDEUAFWbO14A9AMUDyX-mu0w9qTo7ywQTKCcm8ERhdQHoohHwHt3Z-Tqo29eVw4_KyVf3pn-Z-UIcsszrYc=s0)

1. Orientation: Horizontal, vertical
2. Size: XS, S, M, L, XL

![Optional anatomy configurations of sliders.](https://lh3.googleusercontent.com/QFc1hXc78XHCuqhH4no1fQLDRvSzLaW1K8El5jIW1v3K3sNXjMquxEGcaq22u48Mq5kCqGRoPSCD7m8H37sAwyP_XyI6xY4AJp2GGW3e7-hs=s0)

1. Inset icon
2. Stops
3. Value indicator

| Category | Configuration | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Inset icon | No (default) | Available | Available |
|  | Yes | -- | Available |
| Orientation | Horizontal (default) | Available | Available |
|  | Vertical | -- | Available |
| Size | XS (default) | Available | Available |
|  | S, M, L, XL | -- | Available on Android Views (MDC-Android).Available as tokens on other platforms.* |
| Stop indicators | No (default), Yes | Available as “discrete” slider | Available |
| Value Indicator | No (default), Yes | Available | Available |

> *Configurations only available using tokens don’t have implemented presets in code. To change the size, swap the default size tokens md.comp.slider. **xsmall** .[...] with those of the desired size.

## Behavior

<!-- sources: guidelines (single-source) -->

### Select & drag

Move the handle to pick a value.

[Video: Standard slider: The handle drags smoothly](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx2tddmn-GM3-Components-Sliders-4-1-v01.mp4?alt=media)

[Video: Slider with stop indicators: The handle snaps to the closest stop indicator while dragged](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx2tdv5o-GM3-Components-Sliders-4-2-v01.mp4?alt=media)

### Select jump

Pick a value by choosing a section of the track.

[Video: Standard slider: The handle moves to the selected location](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx2tec5h-GM3-Components-Sliders-5-1-v01.mp4?alt=media)

[Video: Slider with stop indicators: The handle moves to the closest stop indicator](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx2tep43-GM3-Components-Sliders-5-2-v01.mp4?alt=media)

### Select & arrow

Use the keyboard to pick a value. **Tab:** The handle receives focus. **Arrows:** The chosen value shifts by one value or stop indicator, up or down. **Space & arrows:** The chosen value shifts by a bigger interval or stop indicator, up or down.

[Video: Standard slider: The handle moves one value](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx2tf2t6-GM3-Components-Sliders-6-1-v01.mp4?alt=media)

[Video: Slider with stop indicators: The handle moves to the next stop indicator](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx2tffc3-GM3-Components-Sliders-6-2-v01.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

![Common slider padding and size measurements.](https://lh3.googleusercontent.com/WLMws1Xen6XFUKvbCJS2NM4jwTMVmQxFlh8QhTslZGI-TR2eoFPXUp-ck8i0FhO_U2cy0cW5qnNP6Qkrsu1kJ-eztl1sJ_o5lHzXSUtr4FAMPw=s0)

Dimensions and padding for typical sliders

![Slider padding and size measurements at each size configuration, XS to XL.](https://lh3.googleusercontent.com/FH3TsHZ1NpVLh--XKKb2ygB9rd0bgZ6ig1vGxWhQu5HOFVbk_8CXIxMAVdJnPxKj3fojh8jFh6qDqm41tD0R3YRaK0luWcktoURO5RZfBsuO=s0)

Dimensions for size and padding regarding XL, L, M, S, and XS sliders

| Attribute       | XS                     | S    | M    | L    | XL    |
| --------------- | ---------------------- | ---- | ---- | ---- | ----- |
| Track height    | 16dp                   | 24dp | 40dp | 56dp | 96dp  |
|                 | Label container height | 44dp |      |      |       |
|                 | Label container width  | 48dp |      |      |       |
| Handle height   | 44dp                   | 44dp | 52dp | 68dp | 108dp |
|                 | Handle width           | 4dp  |      |      |       |
| Track shape     | 8dp                    | 8dp  | 12dp | 16dp | 28dp  |
| Inset icon size | --                     | --   | 24dp | 24dp | 32dp  |

## Color

<!-- sources: specs (single-source) -->

![9 color roles of a slider.](https://lh3.googleusercontent.com/CV3PfOlQdK3A_3O8RLyu_r-GjqW7NK-qgzQmKuo5M5tWBmI6eDGdNfq7p8bTvQbP1jYCpk8WaRktgSsCrKD9Lp1vbaeCtE2einRTw6e1J7dbGA=s0)

1. Inverse surface
2. Inverse on surface
3. Primary
4. On primary
5. Primary
6. Secondary container
7. On secondary container
8. On secondary container
9. On primary

## Tokens

Moved to `sliders.tokens.json`. The current rows are in `sliders.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens sliders`.

## Interaction states

<!-- sources: specs (single-source) -->

![5 states of sliders in light and dark schemes.](https://lh3.googleusercontent.com/PgYCQrkBSJUOlzQMXu0BmIe16Fho4X9NdvdYYSOtE1tIl0aucZejoImkNIfdTpbPity3lWJxxg2WSoilrjogEOWTcVhxyGN0aYZl0sRWQuMpJA=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must enable users to perform these actions:

- Go to a slider
- Adjust a handle on a track to pick a range
- Receive suitable responses depending on the input method

### Interaction & style

To signal that a user is pressing the handle, the slider handle's width decreases and the value becomes visible.

**Touch**

The handle width decreases to signal interaction when a user drags or taps it, making the value visible.

**Cursor**

The cursor transforms during hover. The value is shown and the handle width decreases when the user clicks and drags.

[Video: The slider handle changes width during interaction](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx2tjccg-GM3-Components-accessibility-Sliders-1-v01_1.mp4?alt=media)

#### Focus and navigation

Because the handle is the main interactive part of the slider, focus starts there.

Keyboard navigation tools or arrow keys may then be employed to modify the slider value.

[Video: Use arrow keys to change the slider value](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx2tk5qd-GM3-Components-accessibility-Sliders-2-v01.mp4?alt=media)

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Tab | Shifts the focus toward the slider handle |
| Arrows | Adjust the amount up or down by one stop indicator or one value |
| Space & Arrows | Adjust the amount up or down by a single stop indicator or one interval |
| Home or End | Move the slider toward its final and initial positions |

### Labeling elements

Usually, the text label next to a slider matches its accessibility label. The **slider** role must be assigned to it.

![Annotated aria tags of a slider.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0o6wp1l-5.png?alt=media)

The accessibility label for a slider must correspond to the nearby UI text

When the slider is properly connected to the UI text, tools for accessibility (like a screenreader) announce the UI text and then the role of the component.

![Annotated aria tags of a slider with stepper icons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm3601h6w-6.png?alt=media)

The button role is required for icon buttons located beyond the slider

## Color contrast

<!-- sources: accessibility (single-source) -->

Ensure the slider has visual anchors so that its inactive track's end maintains a minimum 3:1 contrast against the background. Most backgrounds allow the stop indicator to make this end point clearly visible.

![The inactive track has contrast below 3:1 with the background. The stop indicator is above 3:1. Slider is accessible.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx1s6sg3-3.png?alt=media)

When backgrounds lack contrast, a stop indicator placed on the inactive track helps users spot where the slider finishes.

You can also employ other elements or icons with a 3:1 contrast against the background to mark where the inactive track of the slider finishes.

![The inactive track has contrast ratio below 3:1 with the background. The icon is above 3:1. The slider is accessible.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx1s73wl-4.png?alt=media)

Using icons helps users spot the slider boundaries when the background has low contrast

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- **Color** : Updated color associations and support for dynamic color

![M2 slider.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7livqfr-04.png?alt=media)

M2: A tiny label and a round handle characterize Sliders during a press

![Original M3 slider.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7liwct9-05.png?alt=media)

M3: Dynamic color is supported by Sliders, which feature updated color mappings

