---
name: progress-indicators
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in progress-indicators.rewrites.json
sources:
  - page: components/progress-indicators/overview.md
    url: https://m3.material.io/components/progress-indicators/overview
    lastmod: 2026-07-29
  - page: components/progress-indicators/guidelines.md
    url: https://m3.material.io/components/progress-indicators/guidelines
    lastmod: 2026-07-29
  - page: components/progress-indicators/specs.md
    url: https://m3.material.io/components/progress-indicators/specs
    lastmod: 2026-07-29
  - page: components/progress-indicators/accessibility.md
    url: https://m3.material.io/components/progress-indicators/accessibility
    lastmod: 2026-07-29
---

# Progress indicators

Sources: [Overview](https://m3.material.io/components/progress-indicators/overview) · [Guidelines](https://m3.material.io/components/progress-indicators/guidelines) · [Specs](https://m3.material.io/components/progress-indicators/specs) · [Accessibility](https://m3.material.io/components/progress-indicators/accessibility)

Contents:

- Overview
- Availability & resources
- M3 Expressive update
- Previous updates
- Variants
- Anatomy
- Usage
- Configurations
- Placement
- Measurements
- Color
- Tokens
- Responsive
- Accessibility
- M2 to M3 differences
- Deprecated tokens

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Real time status of a process is displayed by Progress indicators

- Available in circular and linear styles
- Maintain consistent settings across every occurrence of a single process (such as loading)
- Movement is used to draw the eye
- For scenarios needing more expressiveness, a wave can be added to the active track

![8 progress indicators configured to show different thickness and shape.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmleotj2q-01.png?alt=media)

Shape and thickness visual settings are available for circular and linear progress indicators

[Video: Progress indicators communicate the status of an ongoing process](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm37ri5xn-Progress-Indicator-A_1.mp4?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/ThemeData/useMaterial3.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/progress) | Available |
|  | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#LinearWavyProgressIndicator(androidx.compose.ui.Modifier,androidx.compose.ui.graphics.Color,androidx.compose.ui.graphics.Color,androidx.compose.ui.graphics.drawscope.Stroke,androidx.compose.ui.graphics.drawscope.Stroke,androidx.compose.ui.unit.Dp,kotlin.Float,androidx.compose.ui.unit.Dp,androidx.compose.ui.unit.Dp)>) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/ProgressIndicator.md) | Available |
|  | [Android Views (MDC-Android): Expressive](https://github.com/material-components/material-components-android/blob/master/docs/components/ProgressIndicator.md) | Available |
|  | [Web](https://github.com/material-components/material-web/blob/main/docs/components/progress.md) | Available |
|  | Web: Expressive | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

**Aug 2024**

You can adjust the wavy shape and height of progress indicators. Select the appearance most suitable for your product. [Further details about M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

- Track height: Configurable
- Shape: Wavy

[Video: Progress indicators have a new rounded, colorful style, and more configurations to choose from, including a wavy shape and variable track height](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0qvxgu6-Progress-Indicator-Overview.mp4?alt=media)

## Previous updates

<!-- sources: overview (single-source) -->

**Dec 2023: Non-text contrast (NTC)**

- Anatomy: To boost accessibility, an end stop indicator was included
- Contrast: The active indicator and track now have more contrast for better progress visibility
- Motion: Updated motion behavior
- Shape: Corners are rounded

![GM3 linear and circular progress indicators](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmleov4bo-03.png?alt=media)

A fresh, vibrant, and rounded look is used for Progress indicators

## Variants

<!-- sources: specs (single-source) -->

![2 variant of progress indicators.](https://lh3.googleusercontent.com/fLmSSW0vCAz72TSdfqeo9FQY5YlgLT7ktKAZkxs-FEetsANoory1UPDxRd3-jESQSkUeq6xuwEtp1NcR52Mih2QQQiprYecoJ-XI0SDBaL1T=s0)

1. Linear progress indicator
2. Circular progress indicator

| Variant                     | M3        | M3 Expressive |
| --------------------------- | --------- | ------------- |
| Linear progress indicator   | Available | Available     |
| Circular progress indicator | Available | Available     |

## Anatomy

<!-- sources: guidelines, specs (multi-source) -->

[Video: 1. Active indicator 2. Track 3. Stop indicator](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0qw333o-Progress-Indicator-H.mp4?alt=media)

### Active indicator

Current advancement is displayed by the active indicator.

For indeterminate processes, the indicator expands and contracts across the track in a cycle.

[Video: Linear indicators animate from the leading to the trailing edge along the track. Circular indicators animate from the top of the track, clockwise by default.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0qw3uto-Progress-Indicator-I.mp4?alt=media)

Once progress starts, the active indicator is shown. When space is tight at low percentages, use a dot so users can tell that progress is happening.

![A linear and circular progress indicator at 1% progress, where the active indicator has only just appeared.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlep6b3j-12.png?alt=media)

A dot represents the active indicator at the start of progress

You can choose between **flat** and **wavy** for the active indicator's shape. Select the one that aligns most with the tone of your product.

When a style that is more expressive is suitable, the wavy shape is ideal for making extended processes seem less static.

The total height of the component is modified when the wavy shape is applied. This wavy shape might be less apparent at extremely small sizes.

[Video: Wavy linear indicators increase the height of the overall container](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0qw4l6g-Progress-Indicator-J.mp4?alt=media)

### Stop indicator

To satisfy accessibility requirements for Material, a 4dp circle serves as the stop indicator, signifying where a linear determinate progress indicator finishes.

Circular progress indicators or those that are indeterminate do not utilize it.

You must include the stop indicator when the container or the surface it sits on has a contrast ratio under 3:1 relative to the track.

![A primary colored horizontal  line fills a contrasting line from left to right.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlep7pxt-16.png?alt=media)

✓ **Do:** If a container has low contrast, include a stop indicator when you put a progress indicator there.

![An invisible circular track fills with color from 0 to 360 degrees.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlep87pn-17.png?alt=media)

exclamation Caution Ensure a visual contrast of no less than 3:1 against nearby surfaces before deleting the end stop indicator

![3 elements of a progress indicator.](https://lh3.googleusercontent.com/d1mWcS4gytQf_XcgwvUqsNTf47P5BT9PUo-Ivi-7Ld1_Vc_HAtLGPARxwbqUcN7gdc-JH4iXM0nRH1374g23CnABP7i8eP9CnGq6UNpAnJ4=s0)

1. Active indicator
2. Track
3. Stop indicator

## Usage

<!-- sources: guidelines (single-source) -->

To display the current state of active operations, like updating data, sending a form, or starting an app, employ progress indicators.

Employ one progress indicator for the whole group if several items are loading. Avoid placing progress indicators on each individual activity.

[Video: check Do Indicate overall progress of a group of items](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0h3mssg-Progress-Indicator-B.mp4?alt=media)

[Video: close Don’t Don’t show the progress of each activity in a group](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0h3n5x5-Progress-Indicator-C.mp4?alt=media)

Select a progress indicator or loading one based on the type of operation and how long the user should expect to wait.

When a delay is excessive, think about letting users leave the current screen until the operation concludes.

| Expected wait time           | Recommendation     |
| ---------------------------- | ------------------ |
| Instant (under 200ms)        | No indicator       |
| Short (between 200ms and 5s) | Loading indicator  |
| Long (Over 5s)               | Progress indicator |

[Video: Instant (under 200ms): Display the content immediately](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0h3nu79-Progress_Indicator-C.mp4?alt=media)

[Video: Short (between 200ms and 5s): Use a loading indicator](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0h3o5um-Progress_Indicator-D.mp4?alt=media)

[Video: Long (over 5s): Use a progress indicator](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm37rcxcs-Loading-Indicator-E_2.mp4?alt=media)

Progress indicators come in two variants:

1. Linear
2. Circular

**Linear** indicators work most effectively if they are positioned along a container's border.

**Circular** indicators work most effectively if placed centrally within a component.

Maintain a consistent progress indicator variant for any single process across the entire product. If a circular indicator is employed for refreshing in one area, that same circular style must be used throughout.

![1. A primary colored horizontal line fills a contrasting track from left to right. 2. A circle appears from 0 to 360 degrees.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlep5ivu-07.png?alt=media)

1. Linear indicator
2. Circular indicator

Depending on the duration of the tracked progress, progress indicators function in various ways:

- **Determinate** : Wait duration and progress are identified
- **Indeterminate** : Progress and wait duration are unidentified

A **determinate** indicator needs to precisely reflect the advancement of the process it tracks.

When the duration of a task is not specified, employ **indeterminate** indicators to signal that it is in progress.

[Video: 1. Determinate progress indicators fill from 0% to 100% 2. Indeterminate progress indicators move along a fixed track, growing and shrinking in size](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0qw0hzu-Progress-Indicator-G.mp4?alt=media)

A progress indicator must shift from **indeterminate** to **determinate** as additional data regarding a process is acquired.

[Video: A linear progress indicator changes from indeterminate to determinate while loading a screen](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0qw2h3o-Progress-Indicator-K.mp4?alt=media)

## Configurations

<!-- sources: specs (single-source) -->

![4 configurations of the linear determinate progress indicator.](https://lh3.googleusercontent.com/Cf6AdPUEQffL-k5D1on9M3H1oyAGh20uJyfa7sbOwip6oRPvmqv7u2MSLKrH70PpyL0bCJdy2fGRNg_13JG9imoQdIMm8935YUMQXQxATKeocA=s0)

1. Functionality: indeterminate and determinate
2. Width: variable and default (4dp)
3. Form: wavy and flat

| Category | Configuration | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Behavior | Determinate (default), Indeterminate | Available | Available |
| Track thickness | Fixed (4dp) | Available | Available |
|  | Configurable | -- | Available |
| Shape | Flat (default) | Available | Available |
|  | Wavy | -- | Available |

## Placement

<!-- sources: guidelines (single-source) -->

Position a linear progress indicator at the border of a loading container. Put it on the animating edge should the container's shape shift. Alternatively, it may be centered within a container.

To display the overall group's status, place one progress indicator at the page's top. Avoid including them for each item, except when they function separately.

[Video: When at the top of a screen, a progress indicator shows that all of the page content is loading](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0qw57zf-Progress-Indicator-L.mp4?alt=media)

[Video: When attached to a card, a progress indicator shows that just the card content is loading](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0qw6vq0-Progress-Indicator-M.mp4?alt=media)

[Video: A progress indicator on the expanding edge of a card shows that the edge may expand to show the loaded content](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm37rivp2-Progress-Indicator-N_1.mp4?alt=media)

Place Circular progress indicators right in the middle of the page or container currently loading, like a card or button.

Position the circular progress indicator within the vacant area designated for incoming content when fetching additional items for a page, rather than covering current elements.

Alternatively, employ a loading indicator if the material loads quickly.

[Video: A circular progress indicator can show that the page is loading](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0qw7zgb-Progress-Indicator-O.mp4?alt=media)

[Video: A circular progress indicator can show where new items will appear on a page. A loading indicator also works well in this space.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0qw8fla-Progress-Indicator-P.mp4?alt=media)

### Progress indicators in buttons

To signal that a button's operation is ongoing, you can put a circular indicator inside it.

For buttons of a very small size, employ the flat shape because the wavy shape is less apparent.

Modify the active indicator color to match the button's label text or icon, and delete the track, so that a 3:1 contrast ratio is at least maintained.

[Video: check Do Use circular indicators for short, indeterminate activities under 5 seconds](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0qwbhkm-Progress-Indicator-Q.mp4?alt=media)

[Video: close Don’t Avoid applying progress indicators to every button in a list](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0qwbvqt-Progress-Indicator-R.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

To define the wave's form, wavy indicators rely on **wavelength** and **amplitude**. The total height of the container represents the height.

![Definitions of wave measurements for height and amplitude.](https://lh3.googleusercontent.com/Aii3LLGqfr5jLHSdMLKx4rMUceBixyyXu77IqvYcUoMGwV8MxqqZgcB0XU6nx7GpVeU7_sqdq6ScJE4eic6v4dP1Abaq4TtF3MSZNxB2HifI=s0)

The distance between the peak's center and the resting position's center is what Amplitude calculates

![Definitions of wave measurements for wavelength.](https://lh3.googleusercontent.com/hYbEOpy3GfIuFxLUfMLU_r3VijC9KNldOlFhXM3oEYputn_p6YvzArLiC3dZWgzuuzVOfrsX2LUhP6BQP57NF_RD265PRui1VtLzxURvCDzMOg=s0)

The gap separating two neighboring peaks is what wavelength calculates

![Linear progress indicator measurements.](https://lh3.googleusercontent.com/M-64WwKIqgmV6lWqTh7Ar7vJuUsvjqLTnOJcMLrFPbW4nxRmYITD4GbXXEGCjwK2eJLUBGlfD1rtb86saREi68enxN3Galq9ZUPa-pgFIm-QlA=s0)

Dimensions for linear progress indicators. To help creators modify the standard style for specific needs, thicker options are included as example measurements.

![Circular progress indicator measurements.](https://lh3.googleusercontent.com/8oX70XRFeRqxFH1vBkx8z4hy6nKrvShQvQsQuR8emIWoXRKU8OWnK5pdFx-Q8ZwF0d4w8qDLi5NqPYAqxekWoHy9ytjz-lz7Leo9TFNlWU8s=s0)

Dimensions for circular progress indicators. To help creators modify the standard style for specific needs, thicker options are included as example measurements.

![4dp padding on the left and right of the linear progress indicator.](https://lh3.googleusercontent.com/6_sdBcuvKe2j9XDUC70bzaxi8QsZW1507V6pQ9ZQstst3B_Y8w26_5Yuz504uIxL_GcrMfNhJFvNiQotKPPEPlRgCczoR5ys0e8wM7Lv6L19=s0)

A 4dp gap separates the linear progress indicator and the screen boundary.

## Color

<!-- sources: specs (single-source) -->

![2 color roles of a linear progress indicator in light and dark themes: the active indicator and stop indicator are primary and the track is secondary container.](https://lh3.googleusercontent.com/CrzKce-9x2GrD2SOdyYCmDhdK37XcZoiMv9mT6N0NjUybL1GwXLN52_LbXb1AKfzmLUna1jMew5x0skKpMBEHrBJ82d-tJRr5DvoaUeR_J4=s0)

1. Primary
2. Secondary container

## Tokens

Moved to `progress-indicators.tokens.json`. The current rows are in `progress-indicators.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens progress-indicators`.

## Responsive

<!-- sources: guidelines (single-source) -->

### Right-to-left languages

For products that employ right-to-left (RTL) languages, Linear progress indicators need to be mirrored horizontally.

Mirroring is not required for Circular progress indicators.

![Mirrored right-to-left progress indicator.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlep96rs-25.png?alt=media)

In languages that are right-to-left (RTL), linear progress indicators are capable of moving from right to left.

### Large screens

The dimensions of Circular progress indicators are adaptable. Based on the breakpoint and where they are placed, they may vary between 24dp and 240dp. Do not go beyond these minimum and maximum limits.

Use very large progress indicators only on extra-large and large windows, like a desktop.

![Circular progress indicators can range in size from 24dps to 240dps.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlep9qg1-26.png?alt=media)

To maintain consistent proportions regardless of dimensions, the waveform must scale along with the size.

Linear progress indicators automatically resize to match the horizontal space of their container, like a card, or the window. Avoid placing them inside components that measure less than 40dp.

You may adjust the padding at both ends, provided it is at least 4dp.

![Linear progress indicators can dynamically adjust to any width.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlepa8w9-27.png?alt=media)

A linear progress indicator must consistently cover the full width of its containing UI element.

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must enable users to perform these actions:

- Go to the progress indicator
- Grasp the specific progress the indicator conveys

### Interaction & style

To show progress, the active indicator maintains a minimum 3:1 visual contrast ratio relative to most background colors.

![Dark line of progress indicator stands out against the lighter colored track.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlepc1r2-01.png?alt=media)

A visual contrast of no less than 3:1 is offered by the stop indicator and progress indicator relative to most background colors.

Ensure the active indicator maintains a minimum 3:1 visual contrast relative to the surrounding component, like a button, if it is embedded within one.

Apply the color of the icon or label text to the active indicator. Delete the track.

![Circular indicator on button passes 3 to 1 contrast test.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlepcmau-02.png?alt=media)

✓ **Do:** Make sure a contrast ratio of 3:1 or more exists between the surface and the indicator’s color

![Circular indicator on button fails 3 to 1 contrast test.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlepd6dk-03.png?alt=media)

✗ **Don’t:** Refrain from employing colors with contrast lower than 3:1

A stop indicator must be used for linear progress indicators when the container or the surface it sits on has a contrast ratio of less than 3:1 with the track.

Basically, identifying where the track finishes should be simple.

![Bright container holding the progress bar is on a dark surface, passing the 3:1 color contrast.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlepdozy-04.png?alt=media)

✓ **Do:** Ensure the linear progress indicator possesses a color contrast of at least 3:1 against adjacent surfaces and containers before deleting the stop indicator

![Bright container holding progress indicator is on a bright surface, failing the 3:1 color contrast.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlepe18t-05.png?alt=media)

✗ **Don’t:** Keep the stop indicator when nearby surfaces or containers fail to meet the 3:1 color contrast

### Labeling elements

Because a progress indicator serves as a visual signal, an accessibility label is required to explain the type and quantity of progress achieved.

Apply the **progress bar** accessibility role. Create an accessibility label explaining what the progress indicator does. This label must mention the action, like "loading," plus the specific item, such as an episode, article, or page. Examples include "Refreshing page" or "Loading news article."

![Determinate linear progress indicator has an accessibility label of “loading news article” and role of “progressbar”.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlepereg-06.png?alt=media)

Use labels for progress indicators to clarify what is being loaded

![Indeterminate linear progress indicator has an accessibility label of “loading my episodes” and role of “progressbar.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlepf1vr-07.png?alt=media)

A screen loading several podcast episodes features an indeterminate progress indicator with a label

## M2 to M3 differences

<!-- sources: overview (single-source) -->

**July 2022: Included in Material 3**

- **Color:** Updated associations for colors and support for dynamic color

![M2 linear and circular progress indicators.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c2if7i-04.png?alt=media)

M2: A more neutral, square-like appearance characterizes progress indicators

![M3 linear and circular progress indicators.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c2jf26-05.png?alt=media)

M3: Dynamic color works with Progress indicators

