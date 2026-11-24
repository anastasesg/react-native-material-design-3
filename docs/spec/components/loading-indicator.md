---
name: loading-indicator
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in loading-indicator.rewrites.json
sources:
  - page: components/loading-indicator/overview.md
    url: https://m3.material.io/components/loading-indicator/overview
    lastmod: 2026-07-29
  - page: components/loading-indicator/guidelines.md
    url: https://m3.material.io/components/loading-indicator/guidelines
    lastmod: 2026-07-29
  - page: components/loading-indicator/specs.md
    url: https://m3.material.io/components/loading-indicator/specs
    lastmod: 2026-07-29
  - page: components/loading-indicator/accessibility.md
    url: https://m3.material.io/components/loading-indicator/accessibility
    lastmod: 2026-07-29
---

# Loading indicator

Sources: [Overview](https://m3.material.io/components/loading-indicator/overview) · [Guidelines](https://m3.material.io/components/loading-indicator/guidelines) · [Specs](https://m3.material.io/components/loading-indicator/specs) · [Accessibility](https://m3.material.io/components/loading-indicator/accessibility)

Contents:

- Overview
- Availability & resources
- M3 Expressive update
- Variants
- Anatomy
- Usage
- Configurations
- Placement
- Behavior
- Measurements
- Color
- Tokens
- Responsive
- Accessibility

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

For brief delays, loading indicators display how a process is advancing.

- Suggested instead of indeterminate circular progress indicators
- Must signify an active operation and should not be purely ornamental
- Employed during pull-to-refresh actions
- Avoided when a process shifts from indeterminate to determinate
- Use movement to draw the eye

[Video: 1. Loading indicator 2. Contained loading indicator](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fcl84h-Loading-Indicator-Overview-A-Sync.mp4?alt=media)

[Video: Loading indicators are best for indicating a short, indeterminate wait time](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm41ke7ak-Loading_Indicator-A2.mp4?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#LoadingIndicator(androidx.compose.ui.Modifier,androidx.compose.ui.graphics.Color,kotlin.collections.List)>) | Available |
|  | [Android Views (MDC-Android): Expressive](https://github.com/material-components/material-components-android/blob/master/docs/components/LoadingIndicator.md) | Available |
|  | Web: Expressive | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

**May 2025**

For progress that finishes within five seconds, use the loading indicator. It is intended to substitute the indeterminate circular progress indicator in most cases. [Further details about M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

A fresh component was included in the catalog.

Loading indicators:

- Employed for pull-to-refresh features
- Available as uncontained or contained
- Attract focus via motion and shape
- Capable of scaling their size

[Video: Loading indicators are used in the pull-to-refresh behavior](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fcq8u9-Loading-Indicator-Overview-B.mp4?alt=media)

## Variants

<!-- sources: specs (single-source) -->

![2 elements of a loading indicator.](https://lh3.googleusercontent.com/S67BxQ4QnYuKbYkLGmjsAX8gn1nTYNayufiu-mDSMxsT73giCJ_t_8P1G4A2t8JTcDOho15zfr2hw7T8eiM24ABq5tu18f2ndgQpcUYN22lo=s0)

1. Loading indicator

| Variant           | M3  | M3 Expressive |
| ----------------- | --- | ------------- |
| Loading indicator | --  | Available     |

## Anatomy

<!-- sources: guidelines, specs (multi-source) -->

![2 parts of an active indicator.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0cads86-7.png?alt=media)

1. Active indicator
2. Container (optional)

### Active indicator

Seven distinct Material 3 shapes form a repeating morphing sequence for the active indicator. [Details on the Material shape library](https://m3.material.io/m3/pages/shape/overview-principles#579dd4ba-39f3-4e60-bd9b-1d97ed6ef1bf)

![Active indicator with shape morph.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0cafeiy-8.png?alt=media)

To draw focus, the active indicator changes its form

### Container (optional)

If the container appears, the active indicator's hue must shift from **primary** to **on-primary-container**. Use the container if the loading indicator sits atop different content, which improves visibility through increased contrast. When the loading indicator is situated straight on a surface, this is unnecessary. Pair the container with pull-to-refresh behavior.

![Active indicator with container.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0caha9b-9.png?alt=media)

A circular container is used to offer additional contrast against body content

![2 elements of a loading indicator.](https://lh3.googleusercontent.com/LnXFKWQjx1upNdSL52LpDEe6n6-9Wj_WQoZalB2nwnCKeNjhZ2p0tsq1q-LsV9gaDEcCVwuRicHGTVaTAa7DWv_rJ_iH2PORJmFxrZlCLphp=s0)

1. Active indicator
2. Container

## Usage

<!-- sources: guidelines (single-source) -->

To signal an ongoing activity, reduce the feeling of delay, and draw the eye, loading indicators employ animation. Apply them if the progress is invisible or if the duration of the task does not need to be shown. Although they serve a purpose like circular progress indicators, loading indicators work more effectively for brief tasks lasting between 200ms and 5s.

[Video: Use a loading indicator when a background process is running](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fd0ml7-Loading_Indicator-B.mp4?alt=media)

Select a progress indicator or loading one based on the process category and anticipated duration. For extremely lengthy waits, think about letting users leave the current page as the task completes.

| Expected wait time           | Recommendation     |
| ---------------------------- | ------------------ |
| Instant (under 200ms)        | No indicator       |
| Short (between 200ms and 5s) | Loading indicator  |
| Long (Over 5s)               | Progress indicator |

[Video: Instant (under 200ms): Display the content immediately](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fd16y4-Loading_Indicator-C.mp4?alt=media)

[Video: Short (between 200ms and 5s): Use a loading indicator](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fd1o64-Loading_Indicator-D.mp4?alt=media)

[Video: Long (over 5s): Use a progress indicator](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fd27h6-Loading-Indicator-E.mp4?alt=media)

Switch between the related progress indicators if a task moves from an indeterminate state (unspecified progress) to a determinate one (quantifiable remaining progress). Avoid changing a loading indicator into a progress indicator.

[Video: check Do Transition from an indeterminate progress indicator to a determinate progress indicator](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm5l84tah-Loading-Indicator-F3.mp4?alt=media)

[Video: close Don’t Avoid transitioning from a loading indicator to a determinate progress indicator](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm5l855gf-Loading-Indicator-G2.mp4?alt=media)

## Configurations

<!-- sources: specs (single-source) -->

![2 configurations of loading indicators.](https://lh3.googleusercontent.com/ymEEU7ii6n5M1aJlvEK-YdTlpbtGoMaALgiyMHTJwgl6wqdPQOiBLyCeSZV9C032V24-ctzx396weJRmrfuP3SG3_PbnMnHuJCJDJn0l6XTf_g=s0)

1. Default
2. Contained

| Category    | Configuration | M3  | M3 Expressive |
| ----------- | ------------- | --- | ------------- |
| Containment | Default       | --  | Available     |
|             | Contained     | --  | Available     |

## Placement

<!-- sources: guidelines (single-source) -->

The loading indicator must be placed in the middle of the container or page during the loading process.

[Video: Center the loading indicator in the middle of the page or container](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm41keuij-Loading-Indicator-H2.mp4?alt=media)

Position the loading indicator within the vacant area designated for incoming data when adding further items to a page that already has content. Do not cover current content.

[Video: Center the loading indicator in the empty space where content will appear](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fd4yi5-Loading-Indicator-I.mp4?alt=media)

To show that a process is in progress, like verifying a form or searching for updates, loading indicators may be put inside different components, including buttons.

[Video: Loading indicators can be placed in buttons that take a few seconds to take effect](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fd5yv7-Loading-Indicator-J.mp4?alt=media)

[Video: Use loading indicators to show progress without taking up much space](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fd65dd-Loading-Indicator-K.mp4?alt=media)

## Behavior

<!-- sources: guidelines (single-source) -->

### Pull-to-refresh

Only within Jetpack Compose is the loading indicator employed for [pull-to-refresh](https://developer.android.com/develop/ui/compose/components/pull-to-refresh). This Android system feature allows users to trigger a manual update of screen data via a gesture or action. It is typically placed at the top of card collections, grid lists, or lists where new items are shown. For content that changes often and where users likely expect fresh data upon refreshing, pull-to-refresh is the ideal choice.

[Video: The loading indicator for pull-to-refresh can appear on top of the content or adjacent to it](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fdewmr-Loading-Indicator-M.mp4?alt=media)

### Threshold requirements

The app will only refresh once the loading indicator crosses a threshold, which guarantees the pull-to-refresh gesture is used intentionally.

[Video: After passing the threshold, completing the gesture initiates a refresh](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fdfatx-Loading-Indicator-N.mp4?alt=media)

[Video: Reversing the gesture past the threshold will cancel the refresh action](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fdfhyq-Loading-Indicator-O.mp4?alt=media)

Until the refresh activity finishes and updated content appears, or a user leaves the refreshing content, the loading indicator stays on screen.

[Video: check Do Keep the loading indicator in view until the activity is completed to provide status of the refresh activity](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fdfwxf-Loading-Indicator-P.mp4?alt=media)

[Video: close Don’t Don’t scroll the loading indicator off-screen, as it hides the status of the refresh activity. It could imply that the refresh activity is associated with a specific component, such as a card, instead of the entire screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fdg3wa-Loading-Indicator-Q.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

![Loading progress indicator measurements.](https://lh3.googleusercontent.com/wXvvKvCbB0kpP7qvp_XSbnQ2y_ulUlpCVLZ7wbz7FUvxiAsnXyH-AZBHnf5pKvC3JldNmmgC2GpNfr5YWXwNShPUkoATkaH2zAm53DnQ4O4Ozw=s0)

The shape container measures 38dp, whereas the overall size is 48dp to provide enough margins.

## Color

<!-- sources: specs (single-source) -->

### Default

Design tokens are used to apply color values. This implies that designers utilize color values linked to tokens, while during implementation, a token serves as the color value by pointing to a specific value.

![2 color roles of a loading progress indicator in light and dark themes.: the active indicator is primary and the container is secondary container.](https://lh3.googleusercontent.com/kHiYDI_rJi33eQIGCCvJY8rB8T0KnCrajoGZaedLVM70FSKqCIMxwGTFc8j4A-DWWGTVgXQ2pWZqxjL5X4ZtHD3MQNWY4XZasIvw1NJrh4PE=s0)

1. Primary

### Contained

![2 color roles of a loading progress indicator in light and dark themes. The active indicator is primary and the container is secondary container.](https://lh3.googleusercontent.com/wCgczdkIgvjvmJLlIlHuSP8ND2z0Xtw8K6oBWnYfaw0z39kFlhxprzY4LQSis0abslHlp69jMprJZtQoEuG06Mij-XVqGvcUtQTVuVWId5WL=s0)

1. On primary container
2. Primary container

## Tokens

Moved to `loading-indicator.tokens.json`. The current rows are in `loading-indicator.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens loading-indicator`.

## Responsive

<!-- sources: guidelines (single-source) -->

While 48dp is the standard for loading indicators, their dimensions can vary. Based on the breakpoint and where they are placed, they should range from 24dp to 240dp. Do not go beyond these minimum and maximum limits. When you resize the loading indicator, the proportion of the active indicator to its container remains constant. Use very large progress indicators only for extra-large and large windows, such as desktop.

![Loading indicators can range from 24dps to 240dps.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0caprda-12.png?alt=media)

Sizes for Loading indicators vary between 24–240dp

### Larger windows

When the window or pane expands, you might scale the loading indicator to keep its size relative to the surrounding empty area. A maximum of 240dp should not be exceeded by the loading indicator.

[Video: The loading indicator’s default size is ideal for mobile and other compact windows. The loading indicator should scale up in larger windows.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmbf4z7li-GM3_Expressive_Loading-Indicator_Guidelines_16_IA_v01.mp4?alt=media)

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Users utilizing assistive technology must have the capacity to perform these actions:

- Go to the loading indicator
- Grasp the progress being conveyed by the indicator
- Start refreshing content without using a gesture

### Interaction & style

To show progress, the active indicator maintains a minimum 3:1 visual contrast relative to most surface and container hues. While the indicator requires 3:1 contrast with its background, the container is not held to this standard.

![Loading indicator with 3:1 color contrast.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmagv3srk-1.png?alt=media)

A visual contrast of 3:1 or more is maintained by the loading indicator relative to most background colors.

Ensure the active indicator maintains a minimum 3:1 visual contrast relative to the surrounding component, like a button, if it is embedded within one.

![Loading indicator with correct color contrast.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmaguuv6h-2_do.png?alt=media)

✓ **Do:** Maintain a contrast ratio of no less than 3:1 for the indicator relative to its surface

![Loading indicator with incorrect color contrast.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmaguuziu-3_dont.png?alt=media)

✗ **Don’t:** Refrain from employment if contrast ratios fall below 3:1

Swiping alone is not enough to make pull-to-refresh interactions accessible. Offer a different method to update the content using one pointer, for example, by adding a refresh button next to the content or within a menu.

[Video: The refresh action can be in an app bar](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmbf509tn-GM3_Expressive_Loading-Indicator_Accesibility_16_04_v01.mp4?alt=media)

### Labeling elements

Because the loading indicator serves as a visual signal, an accessibility label is required for users unable to see it. The **progress bar** accessibility role must be applied. Create a label that explains what the loading indicator is doing, for example **loading news article** or **refreshing page**.

![Loading indicator accessibility label and role.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0cb8rsa-5.png?alt=media)

Use labels for Loading indicator components to clarify what is being loaded
