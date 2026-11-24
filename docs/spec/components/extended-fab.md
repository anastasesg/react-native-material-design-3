---
name: extended-fab
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in extended-fab.rewrites.json
sources:
  - page: components/extended-fab/overview.md
    url: https://m3.material.io/components/extended-fab/overview
    lastmod: 2026-07-27
  - page: components/extended-fab/guidelines.md
    url: https://m3.material.io/components/extended-fab/guidelines
    lastmod: 2026-07-27
  - page: components/extended-fab/specs.md
    url: https://m3.material.io/components/extended-fab/specs
    lastmod: 2026-07-27
  - page: components/extended-fab/accessibility.md
    url: https://m3.material.io/components/extended-fab/accessibility
    lastmod: 2026-07-27
---

# Extended FABs

Sources: [Overview](https://m3.material.io/components/extended-fab/overview) · [Guidelines](https://m3.material.io/components/extended-fab/guidelines) · [Specs](https://m3.material.io/components/extended-fab/specs) · [Accessibility](https://m3.material.io/components/extended-fab/accessibility)

Contents:

- Overview
- Availability & resources
- M3 Expressive update
- Variants
- Anatomy
- Usage
- Placement
- Behavior
- Measurements
- Baseline extended FAB
- Color
- Tokens
- Interaction states
- Responsive
- Accessibility
- M2 to M3 differences
- Deprecated tokens

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Extended floating action buttons (extended FABs) assist users in performing primary actions. These components are more noticeable than a regular floating action button.

- Employ them for the most critical or frequent action within a screen
- Choose this button over a FAB if label text is required for action clarity
- Three sizes exist: small, medium, and large

![3 extended fab sizes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0df17xu-01.png?alt=media)

1. Small extended FAB
2. Medium extended FAB
3. Large extended FAB

![Vibrant extended FAB on an email screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dfvsl8-01.png?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/FloatingActionButton-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/fab?hl=en#extended) | Available |
|  | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#ExtendedFloatingActionButton(kotlin.Function0,androidx.compose.ui.Modifier,androidx.compose.ui.graphics.Shape,androidx.compose.ui.graphics.Color,androidx.compose.ui.graphics.Color,androidx.compose.material3.FloatingActionButtonElevation,androidx.compose.foundation.interaction.MutableInteractionSource,kotlin.Function1)>) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/FloatingActionButton.md#extended-fabs) | Available |
|  | [Android Views (MDC-Android): Expressive](https://github.com/material-components/material-components-android/blob/master/docs/components/FloatingActionButton.md#extended-fabs) | Available |
|  | [Web](https://github.com/material-components/material-web/blob/main/docs/components/fab.md) | Available |
|  | Web: Expressive | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

**May 2025**

Three options for extended FAB size now exist: small, medium, and large, and each features revised type styles. To simplify switching between FABs, these match the FAB sizes. You should use the small extended FAB instead of the baseline extended FAB, which is no longer suggested. Additionally, FABs and Surface are no longer advised. [Further details on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

Naming and variants:

- Fresh dimensions introduced
  - Small: 56dp
  - Medium: 80dp
  - Large: 96dp
- Discouraged for use
  - Baseline extended FAB (56dp)
  - Surface extended FAB

Updates:

- Increased the size of the typography

![The baseline extended FAB and the small, medium, and large extended FABs from the expressive update.](https://lh3.googleusercontent.com/o8RP_K8msVBonOVgmcnANIcH_obxNxoaP2OKhzTpcLR6f6W8f2TJH0x2t0k703n-EIp_WM4_fMyA4JBqwpHbw0Z7Xdvpub3Ulltel37QN-8=s0)

Updated typography accompanies a trio of extended FABs in small, medium, and large sizes, which now substitute the baseline extended FAB.

## Variants

<!-- sources: specs (single-source) -->

![3 variants of extended FABs.](https://lh3.googleusercontent.com/BU02XKNQEFAuGts8-NpS5UG9q4WN58-z0DM-KPlHoM4MBqV_R39vdorWW1ONyIKGphkVugmYfKEvEwPEUG4QsmAosBurPXcfoTs_RT4w4hta=s0)

1. Small extended FAB
2. Medium extended FAB
3. Large extended FAB

### Baseline variants

M3 expressive update guidelines suggest avoiding the baseline extended FAB. Instead, employ a small extended FAB, which features a revised inner padding and a type style changed from **label large** to **title medium**. [Check baseline extended FAB specs](https://m3.material.io/m3/pages/extended-fab/specs#01e114e6-8c3d-4d39-9376-65aa5c10e01b)

![1 baseline extended FAB.](https://lh3.googleusercontent.com/pcW-KzjKYIkI08HsYSKw2bRaDPQgikxhsVRQWVzMTObgMoJCv-Mx_IIXFzbhIDUXMXq-MaTXPrPWHipLOx_6LBdmJSC9UwJDsmg-rL9oxDU=s0)

1. Extended FAB

| Variant | M3 | M3 Expressive |
| --- | --- | --- |
| Small extended FAB | -- | Available |
| Medium extended FAB | -- | Available |
| Large extended FAB | -- | Available |
| Extended FAB (baseline) | Available | Not recommended.Use small extended FAB. |

## Anatomy

<!-- sources: guidelines, specs (multi-source) -->

![3 extended FAB elements.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dhlqdv-11.png?alt=media)

1. Container
2. Label text
3. Icon (optional)

### Container

A rounded rectangle forms the extended FAB container, which fits tightly around its internal elements.

Text length determines how the extended FAB expands or contracts.

![Fixed-width extended FAB, centered, ignoring layout grid.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dhmym8-12.png?alt=media)

The icon and text are closely enclosed by the extended FAB container

### Icon (optional)

The icon of an extended FAB must clearly suggest the operation it performs.

![Extended FAB without an icon, labeled “Save draft”.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dgr1oq-13.png?alt=media)

✓ **Do:** An icon is not necessary for extended FABs, which differs from standard FABs

![Extended FAB with icon only, with no label text. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0e6c0j7-14.png?alt=media)

✗ **Don’t:** Avoid using an extended FAB that contains an icon but lacks a text label

### Label text

Its action must be explicitly detailed by the extended FAB’s label.

Limit text to 1–2 words. Remember that the extended FAB width and character count might grow during localization.

![Extended FAB with short text “Save”.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dhs8b9-15.png?alt=media)

✓ **Do:** Trim the wording to the required length. Use an icon to provide more meaning.

![Extended FAB with wrapping text “Save draft in folder”.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dhtaim-16.png?alt=media)

✗ **Don’t:** Refrain from using truncation or wrapping for text

![3 elements of extended FABs.](https://lh3.googleusercontent.com/I81VtVjjXN2Snx8X1zpMv5Jp-q12chYm4QYjLJqDyHlxc6WVWKEa7y9y6NC761EXd6tsmGOBMY6xr0JQogHrvMTu0kC_4od3QLnE-OpJcy7J=s0)

1. Container
2. Label text
3. Icon

## Usage

<!-- sources: guidelines (single-source) -->

For pages featuring lengthy, scrollable content where a specific task must remain reachable, like a checkout screen, employ an extended FAB.

Employ this when the button's primary function is clarified by label text, or to provide additional stress to the component.

![A centered extended FAB is used to check out in a shopping app.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dfxjts-02.png?alt=media)

Main actions stay apparent constantly via Extended FABs

![Extended FAB on an article with lots of body content to publish that article.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dfymif-03.png?alt=media)

For primary actions that must remain available over content that scrolls extensively, employ an extended FAB.

![Extended FAB on a task list to create a new task.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dfzjai-04.png?alt=media)

Highlight the main task of a screen by employing an extended FAB

### Additional emphasis

A product's main action can be made clearer and more prominent by using the extended FAB.

Because an extended FAB accommodates an icon as well as a text label, it works well when a single icon is unclear. Nevertheless, the link between the label and icon of an extended FAB must be obvious.

![Extended FAB labeled “find flights” with an airplane icon, which would be unclear on its own.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dg2hbe-05.png?alt=media)

Using an extended FAB works well when a single icon lacks clarity

Similar to a standard FAB, a screen should feature only one extended FAB.

Several FABs vie for focus.

Should you need further primary actions, think about placing extra buttons in other areas of the page.

![An extended FAB used on a screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dg63ur-06.png?alt=media)

✓ **Do:** Use the extended FAB to display just a single primary action simultaneously

![2 extended FABs used on 1 screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dg6za4-07.png?alt=media)

✗ **Don’t:** Avoid placing several extended FABs on a single screen because it interferes with the visual hierarchy

Avoid employing the extended FAB when providing a choice among several actions.

Rather, employ filled buttons to achieve an equivalent degree of emphasis.

![Filled button labeled “finish setup” next to a “back” button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dg9f6o-08.png?alt=media)

✓ **Do:** To make a button stand out among others, apply the correct styling.

![Extended FAB labeled “finish setup” next to a “back” button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dgacb3-09.png?alt=media)

✗ **Don’t:** Avoid employing the extended FAB for indicating a choice among several actions

### Choosing a size

Extended FABs come in three sizes: small, medium, and large.

Select an extended FAB of the correct size to provide the proper level of prominence to an action.

A large extended FAB may be suitable for compact windows that feature a single primary action.

For wider breakpoints, employ an extended FAB in either a large or medium size.

![1 large, 1 medium, and 1 small extended FAB on 3 different screen sizes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dhk1cf-10.png?alt=media)

Extended FABs come in three sizes

## Placement

<!-- sources: guidelines (single-source) -->

![Extended FAB placed above navigation bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0di65x4-17.png?alt=media)

✓ **Do:** Position the extended FAB over other UI parts, rather than attaching it to components such as app bars

![Extended FAB overlaid on a docked toolbar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0di94u1-18.png?alt=media)

✗ **Don’t:** Avoid putting the extended FAB over toolbars. This breaks the uniform nature of surface layers and elevation.

![Extended FAB below an app bar at the top of a mobile screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dia4hb-19.png?alt=media)

✗ **Don’t:** Avoid putting the extended FAB within the top half of a mobile screen, because it interferes with how the UI is read

![An extended FAB labeled "Confirm" on a dialog to "Confirm your location".](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dib69h-20.png?alt=media)

✗ **Don’t:** Avoid putting extended FABs within other containers or on cards

Do not display the extended FAB alongside different floating components, such as the floating toolbar.

![The extended FAB is next to a floating toolbar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dif190-21.png?alt=media)

✗ **Don’t:** While FABs may accompany Floating toolbars, extended FABs cannot

## Behavior

<!-- sources: guidelines (single-source) -->

### Appearing

An [enter and exit](https://m3.material.io/m3/pages/motion-transitions/transition-patterns#e1c2a650-d7a4-4a6d-9025-e6b7845291ed) transition style is utilized by the extended FAB surface to grow as it shows up.

[Video: An extended FAB expands when appearing on screen](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm23g68f9-EFAB-A_1.mp4?alt=media)

### Expanding

By employing a [container transform](https://m3.material.io/m3/pages/motion-transitions/transition-patterns) transition style, the extended FAB is capable of adapting and expanding into various shapes.

This encompasses a surface covering the whole screen, or one that belongs to the app structure.

[Video: An extended FAB can expand and adapt to any shape](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0e6w6vv-EFAB-B_1.mp4?alt=media)

### Transforming

To briefly occupy a smaller area of the display, an extended FAB may change into a FAB during scrolling.

[Video: An extended FAB can transform into a FAB](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0e6wsqu-EFAB-C.mp4?alt=media)

### Scrolling

While scrolling down, an extended FAB may change into a FAB, then revert to an extended FAB during an upward scroll.

[Video: An extended FAB collapses and expands when scrolling](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0e6x271-EFAB-D.mp4?alt=media)

These changes happen as a FAB transforms into an extended FAB:

- A new shape is adopted by the FAB
- The FAB icon shifts leftward
- The FAB text label gradually appears

[Video: FAB switches to an extended FAB](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm23g6lbk-EFAB-E_1.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

![Extended FAB padding and size measurements.](https://lh3.googleusercontent.com/9IwzFk5XDN4m9vzImfQxg0mR1AtQJ86eAkPH3xC5h2GPFNLw5Wqd0VWHGgMOUOSFF32Iv3M3ypdaXDq9lJRUf9xBuZXQcPS3iw7oWPLa3zqV_A=s0)

Dimensions for padding and size regarding large, medium, and small extended FABs

![Extended FAB margin measurements.](https://lh3.googleusercontent.com/mirVSM4EDUYdZY4eF-l65mg6of6d1WI8u5nP3qZcTjDUZK8BdZl7QTjSzFtzkr-XBjVBzDFZpQ2CLi8k1gdYhc8LyHnqulU-U2XbkHumiIA=s0)

A margin of 16dp is required for Extended FABs

## Baseline extended FAB

<!-- sources: specs (single-source) -->

![3 elements of baseline extended FAB.](https://lh3.googleusercontent.com/BfVkr1OjcKMdwpCyy_0JfIAuGNx2Z_AlwSDie5SKQmAIXXlRW1yGqf7UTrO1Vfn95sgY935-quSQmFr0p01AFg6fKCqv6G-a6Kt0XVpt1fM=s0)

1. Container
2. Label text
3. Icon

### Baseline configurations

![Baseline extended FAB with icon.](https://lh3.googleusercontent.com/6_OCmL-IgDTNGgDG2E6_5sUGlzaM1D_glmAKdNWtLl2P-8vOR1ur1HBHKt1pfb1gp8TmMRFu3_ukbqP80rXfE7QL4JDjql7OuYuJLR_2UPfiFw=s0)

With icon

![Baseline extended FAB without icon.](https://lh3.googleusercontent.com/BHRB4fj8KQKyqwOGul6DN_sqlayRB3Gs5AMUQ5xbnA0jWl5JIDr7a6oM3eKNUM927e8s92y-w1T_S_Q8FJWVz_NLhMSkZkARwYIKXh8ayw0=s0)

Without icon

### Baseline tokens

Pick a token set via the menu of the table. Common tokens categorize the baseline extended FAB token sets first, followed by branded color styles and surface. Current extended FABs continue to utilize additional color styles such as tertiary, secondary, and primary.

#### Extended FAB - Color - Tonal primary

**Enabled**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB tonal primary container color | md.comp.extended-fab.primary-container.container.color | md.sys.color.primary-container |
| Extended FAB tonal primary container elevation | md.comp.extended-fab.primary-container.container.elevation | md.sys.elevation.level3 |
| Extended FAB tonal primary container shadow color | md.comp.extended-fab.primary-container.container.shadow-color | md.sys.color.shadow |
| Extended FAB tonal primary label text color | md.comp.extended-fab.primary-container.label-text.color | md.sys.color.on-primary-container |
| Extended FAB tonal primary container icon color | md.comp.extended-fab.primary-container.icon.color | md.sys.color.on-primary-container |

**Hovered**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB tonal primary hovered container elevation | md.comp.extended-fab.primary-container.hovered.container.elevation | md.sys.elevation.level4 |
| Extended FAB tonal primary hovered state layer color | md.comp.extended-fab.primary-container.hovered.state-layer.color | md.sys.color.on-primary-container |
| Extended FAB tonal primary hovered state layer opacity | md.comp.extended-fab.primary-container.hovered.state-layer.opacity | md.sys.state.hover.state-layer-opacity |
| Extended FAB tonal primary hovered label text color | md.comp.extended-fab.primary-container.hovered.label-text.color | md.sys.color.on-primary-container |
| Extended FAB tonal primary hovered icon color | md.comp.extended-fab.primary-container.hovered.icon.color | md.sys.color.on-primary-container |

**Focused**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB tonal primary focused container elevation | md.comp.extended-fab.primary-container.focused.container.elevation | md.sys.elevation.level3 |
| Extended FAB tonal primary focused state layer color | md.comp.extended-fab.primary-container.focused.state-layer.color | md.sys.color.on-primary-container |
| Extended FAB tonal primary focused state layer opacity | md.comp.extended-fab.primary-container.focused.state-layer.opacity | md.sys.state.focus.state-layer-opacity |
| Extended FAB tonal primary focused label text color | md.comp.extended-fab.primary-container.focused.label-text.color | md.sys.color.on-primary-container |
| Extended FAB tonal primary focused icon color | md.comp.extended-fab.primary-container.focused.icon.color | md.sys.color.on-primary-container |

**Pressed**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB tonal primary pressed container elevation | md.comp.extended-fab.primary-container.pressed.container.elevation | md.sys.elevation.level3 |
| Extended FAB tonal primary pressed state layer color | md.comp.extended-fab.primary-container.pressed.state-layer.color | md.sys.color.on-primary-container |
| Extended FAB tonal primary pressed state layer opacity | md.comp.extended-fab.primary-container.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |
| Extended FAB tonal primary pressed label text color | md.comp.extended-fab.primary-container.pressed.label-text.color | md.sys.color.on-primary-container |
| Extended FAB tonal primary pressed icon color | md.comp.extended-fab.primary-container.pressed.icon.color | md.sys.color.on-primary-container |

---

#### Extended FAB - Color - Primary

**Enabled**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB primary container color | md.comp.extended-fab.primary.container.color | md.sys.color.primary |
| Extended FAB primary container elevation | md.comp.extended-fab.primary.container.elevation | md.sys.elevation.level3 |
| Extended FAB primary container shadow color | md.comp.extended-fab.primary.container.shadow-color | md.sys.color.shadow |
| Extended FAB primary label text color | md.comp.extended-fab.primary.label-text.color | md.sys.color.on-primary |
| Extended FAB primary container icon color | md.comp.extended-fab.primary.icon.color | md.sys.color.on-primary |

**Hovered**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB primary hovered container elevation | md.comp.extended-fab.primary.hovered.container.elevation | md.sys.elevation.level4 |
| Extended FAB primary hovered state layer color | md.comp.extended-fab.primary.hovered.state-layer.color | md.sys.color.on-primary |
| Extended FAB primary hovered state layer opacity | md.comp.extended-fab.primary.hovered.state-layer.opacity | md.sys.state.hover.state-layer-opacity |
| Extended FAB primary hovered label text color | md.comp.extended-fab.primary.hovered.label-text.color | md.sys.color.on-primary |
| Extended FAB primary hovered icon color | md.comp.extended-fab.primary.hovered.icon.color | md.sys.color.on-primary |

**Focused**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB primary focused container elevation | md.comp.extended-fab.primary.focused.container.elevation | md.sys.elevation.level3 |
| Extended FAB primary focused state layer color | md.comp.extended-fab.primary.focused.state-layer.color | md.sys.color.on-primary |
| Extended FAB primary focused state layer opacity | md.comp.extended-fab.primary.focused.state-layer.opacity | md.sys.state.focus.state-layer-opacity |
| Extended FAB primary focused label text color | md.comp.extended-fab.primary.focused.label-text.color | md.sys.color.on-primary |
| Extended FAB primary focused icon color | md.comp.extended-fab.primary.focused.icon.color | md.sys.color.on-primary |

**Pressed**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB primary pressed container elevation | md.comp.extended-fab.primary.pressed.container.elevation | md.sys.elevation.level3 |
| Extended FAB primary pressed state layer color | md.comp.extended-fab.primary.pressed.state-layer.color | md.sys.color.on-primary |
| Extended FAB primary pressed state layer opacity | md.comp.extended-fab.primary.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |
| Extended FAB primary pressed label text color | md.comp.extended-fab.primary.pressed.label-text.color | md.sys.color.on-primary |
| Extended FAB primary pressed icon color | md.comp.extended-fab.primary.pressed.icon.color | md.sys.color.on-primary |

---

#### Extended FAB - Size - Large

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB large container height | md.comp.extended-fab.large.container.height | 96dp |
| Extended FAB large label text | md.comp.extended-fab.large.label-text | md.sys.typescale.headline-small |
| Extended FAB large icon size | md.comp.extended-fab.large.icon.size | 36dp |
| Extended FAB large container shape | md.comp.extended-fab.large.container.shape | md.sys.shape.corner.extra-large |
| Extended FAB large leading space | md.comp.extended-fab.large.leading-space | 28dp |
| Extended FAB large icon label space | md.comp.extended-fab.large.icon-label-space | md.sys.measurement.space200 |
| Extended FAB large trailing space | md.comp.extended-fab.large.trailing-space | 28dp |

---

#### Extended FAB - Size - Medium

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB medium container height | md.comp.extended-fab.medium.container.height | 80dp |
| Extended FAB medium label text | md.comp.extended-fab.medium.label-text | md.sys.typescale.title-large |
| Extended FAB medium icon size | md.comp.extended-fab.medium.icon.size | 28dp |
| Extended FAB medium container shape | md.comp.extended-fab.medium.container.shape | md.sys.shape.corner.large-increased |
| Extended FAB medium leading space | md.comp.extended-fab.medium.leading-space | 26dp |
| Extended FAB medium icon label space | md.comp.extended-fab.medium.icon-label-space | md.sys.measurement.space150 |
| Extended FAB medium trailing space | md.comp.extended-fab.medium.trailing-space | 26dp |

---

#### Extended FAB - Color - Tonal secondary

**Enabled**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB tonal secondary container color | md.comp.extended-fab.secondary-container.container.color | md.sys.color.secondary-container |
| Extended FAB tonal secondary container elevation | md.comp.extended-fab.secondary-container.container.elevation | md.sys.elevation.level3 |
| Extended FAB tonal secondary container shadow color | md.comp.extended-fab.secondary-container.container.shadow-color | md.sys.color.shadow |
| Extended FAB tonal secondary label text color | md.comp.extended-fab.secondary-container.label-text.color | md.sys.color.on-secondary-container |
| Extended FAB tonal secondary container icon color | md.comp.extended-fab.secondary-container.icon.color | md.sys.color.on-secondary-container |

**Hovered**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB tonal secondary hovered container elevation | md.comp.extended-fab.secondary-container.hovered.container.elevation | md.sys.elevation.level4 |
| Extended FAB tonal secondary hovered state layer color | md.comp.extended-fab.secondary-container.hovered.state-layer.color | md.sys.color.on-secondary-container |
| Extended FAB tonal secondary hovered state layer opacity | md.comp.extended-fab.secondary-container.hovered.state-layer.opacity | md.sys.state.hover.state-layer-opacity |
| Extended FAB tonal secondary hovered label text color | md.comp.extended-fab.secondary-container.hovered.label-text.color | md.sys.color.on-secondary-container |
| Extended FAB tonal secondary hovered icon color | md.comp.extended-fab.secondary-container.hovered.icon.color | md.sys.color.on-secondary-container |

**Focused**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB tonal secondary focused container elevation | md.comp.extended-fab.secondary-container.focused.container.elevation | md.sys.elevation.level3 |
| Extended FAB tonal secondary focused state layer color | md.comp.extended-fab.secondary-container.focused.state-layer.color | md.sys.color.on-secondary-container |
| Extended FAB tonal secondary focused state layer opacity | md.comp.extended-fab.secondary-container.focused.state-layer.opacity | md.sys.state.focus.state-layer-opacity |
| Extended FAB tonal secondary focused label text color | md.comp.extended-fab.secondary-container.focused.label-text.color | md.sys.color.on-secondary-container |
| Extended FAB tonal secondary focused icon color | md.comp.extended-fab.secondary-container.focused.icon.color | md.sys.color.on-secondary-container |

**Pressed**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB tonal secondary pressed container elevation | md.comp.extended-fab.secondary-container.pressed.container.elevation | md.sys.elevation.level3 |
| Extended FAB tonal secondary pressed state layer color | md.comp.extended-fab.secondary-container.pressed.state-layer.color | md.sys.color.on-secondary-container |
| Extended FAB tonal secondary pressed state layer opacity | md.comp.extended-fab.secondary-container.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |
| Extended FAB tonal secondary pressed label text color | md.comp.extended-fab.secondary-container.pressed.label-text.color | md.sys.color.on-secondary-container |
| Extended FAB tonal secondary pressed icon color | md.comp.extended-fab.secondary-container.pressed.icon.color | md.sys.color.on-secondary-container |

---

#### Extended FAB - Color - Tonal tertiary

**Enabled**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB tonal tertiary container color | md.comp.extended-fab.tertiary-container.container.color | md.sys.color.tertiary-container |
| Extended FAB tonal tertiary container elevation | md.comp.extended-fab.tertiary-container.container.elevation | md.sys.elevation.level3 |
| Extended FAB tonal tertiary container shadow color | md.comp.extended-fab.tertiary-container.container.shadow-color | md.sys.color.shadow |
| Extended FAB tonal tertiary label text color | md.comp.extended-fab.tertiary-container.label-text.color | md.sys.color.on-tertiary-container |
| Extended FAB tonal tertiary container icon color | md.comp.extended-fab.tertiary-container.icon.color | md.sys.color.on-tertiary-container |

**Hovered**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB tonal tertiary hovered container elevation | md.comp.extended-fab.tertiary-container.hovered.container.elevation | md.sys.elevation.level4 |
| Extended FAB tonal tertiary hovered state layer color | md.comp.extended-fab.tertiary-container.hovered.state-layer.color | md.sys.color.on-tertiary-container |
| Extended FAB tonal tertiary hovered state layer opacity | md.comp.extended-fab.tertiary-container.hovered.state-layer.opacity | md.sys.state.hover.state-layer-opacity |
| Extended FAB tonal tertiary hovered label text color | md.comp.extended-fab.tertiary-container.hovered.label-text.color | md.sys.color.on-tertiary-container |
| Extended FAB tonal tertiary hovered icon color | md.comp.extended-fab.tertiary-container.hovered.icon.color | md.sys.color.on-tertiary-container |

**Focused**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB tonal tertiary focused container elevation | md.comp.extended-fab.tertiary-container.focused.container.elevation | md.sys.elevation.level3 |
| Extended FAB tonal tertiary focused state layer color | md.comp.extended-fab.tertiary-container.focused.state-layer.color | md.sys.color.on-tertiary-container |
| Extended FAB tonal tertiary focused state layer opacity | md.comp.extended-fab.tertiary-container.focused.state-layer.opacity | md.sys.state.focus.state-layer-opacity |
| Extended FAB tonal tertiary focused label text color | md.comp.extended-fab.tertiary-container.focused.label-text.color | md.sys.color.on-tertiary-container |
| Extended FAB tonal tertiary focused icon color | md.comp.extended-fab.tertiary-container.focused.icon.color | md.sys.color.on-tertiary-container |

**Pressed**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB tonal tertiary pressed container elevation | md.comp.extended-fab.tertiary-container.pressed.container.elevation | md.sys.elevation.level3 |
| Extended FAB tonal tertiary pressed state layer color | md.comp.extended-fab.tertiary-container.pressed.state-layer.color | md.sys.color.on-tertiary-container |
| Extended FAB tonal tertiary pressed state layer opacity | md.comp.extended-fab.tertiary-container.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |
| Extended FAB tonal tertiary pressed label text color | md.comp.extended-fab.tertiary-container.pressed.label-text.color | md.sys.color.on-tertiary-container |
| Extended FAB tonal tertiary pressed icon color | md.comp.extended-fab.tertiary-container.pressed.icon.color | md.sys.color.on-tertiary-container |

---

#### Extended FAB - Size - Small

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB small container height | md.comp.extended-fab.small.container.height | 56dp |
| Extended FAB small label text | md.comp.extended-fab.small.label-text | md.sys.typescale.title-medium |
| Extended FAB small icon size | md.comp.extended-fab.small.icon.size | 24dp |
| Extended FAB small container shape | md.comp.extended-fab.small.container.shape | md.sys.shape.corner.large |
| Extended FAB small leading space | md.comp.extended-fab.small.leading-space | md.sys.measurement.space200 |
| Extended FAB small icon label space | md.comp.extended-fab.small.icon-label-space | md.sys.measurement.space100 |
| Extended FAB small trailing space | md.comp.extended-fab.small.trailing-space | md.sys.measurement.space200 |

---

#### Extended FAB - Size - Baseline

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB container height | md.comp.extended-fab.container.height | 56dp |
| Extended FAB label text | md.comp.extended-fab.label-text | md.sys.typescale.label-large |
| Extended FAB icon size | md.comp.extended-fab.icon.size | 24dp |
| Extended FAB container shape | md.comp.extended-fab.container.shape | md.sys.shape.corner.large |
| Extended FAB leading space | md.comp.extended-fab.leading-space | md.sys.measurement.space200 |
| Extended FAB icon label space | md.comp.extended-fab.icon-label-space | md.sys.measurement.space150 |
| Extended FAB trailing space | md.comp.extended-fab.trailing-space | md.sys.measurement.space250 |

---

#### Extended FAB - Color - Tertiary

**Enabled**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB tertiary container color | md.comp.extended-fab.tertiary.container.color | md.sys.color.tertiary |
| Extended FAB tertiary container elevation | md.comp.extended-fab.tertiary.container.elevation | md.sys.elevation.level3 |
| Extended FAB tertiary container shadow color | md.comp.extended-fab.tertiary.container.shadow-color | md.sys.color.shadow |
| Extended FAB tertiary label text color | md.comp.extended-fab.tertiary.label-text.color | md.sys.color.on-tertiary |
| Extended FAB tertiary container icon color | md.comp.extended-fab.tertiary.icon.color | md.sys.color.on-tertiary |

**Hovered**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB tertiary hovered container elevation | md.comp.extended-fab.tertiary.hovered.container.elevation | md.sys.elevation.level4 |
| Extended FAB tertiary hovered state layer color | md.comp.extended-fab.tertiary.hovered.state-layer.color | md.sys.color.on-tertiary |
| Extended FAB tertiary hovered state layer opacity | md.comp.extended-fab.tertiary.hovered.state-layer.opacity | md.sys.state.hover.state-layer-opacity |
| Extended FAB tertiary hovered label text color | md.comp.extended-fab.tertiary.hovered.label-text.color | md.sys.color.on-tertiary |
| Extended FAB tertiary hovered icon color | md.comp.extended-fab.tertiary.hovered.icon.color | md.sys.color.on-tertiary |

**Focused**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB tertiary focused container elevation | md.comp.extended-fab.tertiary.focused.container.elevation | md.sys.elevation.level3 |
| Extended FAB tertiary focused state layer color | md.comp.extended-fab.tertiary.focused.state-layer.color | md.sys.color.on-tertiary |
| Extended FAB tertiary focused state layer opacity | md.comp.extended-fab.tertiary.focused.state-layer.opacity | md.sys.state.focus.state-layer-opacity |
| Extended FAB tertiary focused label text color | md.comp.extended-fab.tertiary.focused.label-text.color | md.sys.color.on-tertiary |
| Extended FAB tertiary focused icon color | md.comp.extended-fab.tertiary.focused.icon.color | md.sys.color.on-tertiary |

**Pressed**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB tertiary pressed container elevation | md.comp.extended-fab.tertiary.pressed.container.elevation | md.sys.elevation.level3 |
| Extended FAB tertiary pressed state layer color | md.comp.extended-fab.tertiary.pressed.state-layer.color | md.sys.color.on-tertiary |
| Extended FAB tertiary pressed state layer opacity | md.comp.extended-fab.tertiary.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |
| Extended FAB tertiary pressed label text color | md.comp.extended-fab.tertiary.pressed.label-text.color | md.sys.color.on-tertiary |
| Extended FAB tertiary pressed icon color | md.comp.extended-fab.tertiary.pressed.icon.color | md.sys.color.on-tertiary |

---

#### Extended FAB - Color - Surface

**Enabled / Container**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (primary) container color | md.comp.extended-fab.surface.container.color | md.sys.color.surface-container-high |
| Extended FAB (surface) lowered container color | md.comp.extended-fab.surface.lowered.container.color | md.sys.color.surface-container-low |
| Extended FAB (primary) container shape | md.comp.extended-fab.surface.container.shape | md.sys.shape.corner.large |
| Extended FAB (primary) container height | md.comp.extended-fab.surface.container.height | 56dp |
| Extended FAB (primary) container elevation | md.comp.extended-fab.surface.container.elevation | md.sys.elevation.level3 |
| Extended FAB (primary) container surface tint layer color | md.comp.extended-fab.surface.container.surface-tint-layer.color | md.sys.color.surface-tint |
| Surface extended FAB container shadow color | md.comp.extended-fab.surface.container.shadow-color | md.sys.color.shadow |
| Surface extended FAB lowered container elevation | md.comp.extended-fab.surface.lowered.container.elevation | md.sys.elevation.level1 |

**Enabled / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (primary) font | md.comp.extended-fab.surface.label-text.font | md.sys.typescale.label-large.font |
| Extended FAB (primary) height | md.comp.extended-fab.surface.label-text.line-height | md.sys.typescale.label-large.line-height |
| Extended FAB (primary) size | md.comp.extended-fab.surface.label-text.size | md.sys.typescale.label-large.size |
| Extended FAB (primary) weight | md.comp.extended-fab.surface.label-text.weight | md.sys.typescale.label-large.weight |
| Extended FAB (primary) tracking | md.comp.extended-fab.surface.label-text.tracking | md.sys.typescale.label-large.tracking |
| Label text type style | md.comp.extended-fab.surface.label-text.type | Aa |
| Extended FAB (primary) color | md.comp.extended-fab.surface.label-text.color | md.sys.color.primary |

**Enabled / Icon**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (primary) icon size | md.comp.extended-fab.surface.icon.size | 24dp |
| Extended FAB (primary) icon color | md.comp.extended-fab.surface.icon.color | md.sys.color.primary |

**Hovered / Container**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (primary) hover container elevation | md.comp.extended-fab.surface.hover.container.elevation | md.sys.elevation.level4 |
| Surface extended FAB lowered hover container elevation | md.comp.extended-fab.surface.lowered.hover.container.elevation | md.sys.elevation.level2 |

**Hovered / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (primary) hover color | md.comp.extended-fab.surface.hover.label-text.color | md.sys.color.primary |

**Hovered / State layer**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (primary) hover state layer color | md.comp.extended-fab.surface.hover.state-layer.color | md.sys.color.primary |
| Extended FAB (primary) hover state layer opacity | md.comp.extended-fab.surface.hover.state-layer.opacity | md.sys.state.hover.state-layer-opacity |

**Hovered / Icon**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (primary) hover icon color | md.comp.extended-fab.surface.hover.icon.color | md.sys.color.primary |

**Focused / Focus indicator**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (primary) focus indicator color | md.comp.extended-fab.surface.focus.indicator.color | md.sys.color.secondary |
| Extended FAB (primary) focus indicator thickness | md.comp.extended-fab.surface.focus.indicator.thickness | md.sys.state.focus-indicator.thickness |
| Extended FAB (primary) focus indicator offset | md.comp.extended-fab.surface.focus.indicator.outline.offset | md.sys.state.focus-indicator.outer-offset |

**Focused / Container**

| Name | Token | Value |
| --- | --- | --- |
| Surface extended FAB focus container elevation | md.comp.extended-fab.surface.focus.container.elevation | md.sys.elevation.level3 |
| Surface extended FAB lowered focus container elevation | md.comp.extended-fab.surface.lowered.focus.container.elevation | md.sys.elevation.level1 |

**Focused / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (primary) focus color | md.comp.extended-fab.surface.focus.label-text.color | md.sys.color.primary |

**Focused / State layer**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (primary) focus state layer color | md.comp.extended-fab.surface.focus.state-layer.color | md.sys.color.primary |
| Extended FAB (primary) focus state layer opacity | md.comp.extended-fab.surface.focus.state-layer.opacity | md.sys.state.focus.state-layer-opacity |

**Focused / Icon**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (primary) focus icon color | md.comp.extended-fab.surface.focus.icon.color | md.sys.color.primary |

**Pressed (ripple) / Container**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (primary) pressed container elevation | md.comp.extended-fab.surface.pressed.container.elevation | md.sys.elevation.level3 |
| Surface extended FAB lowered pressed container elevation | md.comp.extended-fab.surface.lowered.pressed.container.elevation | md.sys.elevation.level1 |

**Pressed (ripple) / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (primary) pressed color | md.comp.extended-fab.surface.pressed.label-text.color | md.sys.color.primary |

**Pressed (ripple) / State layer**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (primary) pressed state layer color | md.comp.extended-fab.surface.pressed.state-layer.color | md.sys.color.primary |
| Extended FAB (primary) pressed state layer opacity | md.comp.extended-fab.surface.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |

**Pressed (ripple) / Icon**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (primary) pressed icon color | md.comp.extended-fab.surface.pressed.icon.color | md.sys.color.primary |

---

#### Extended FAB - Color - Secondary

**Enabled**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB secondary container color | md.comp.extended-fab.secondary.container.color | md.sys.color.secondary |
| Extended FAB secondary container elevation | md.comp.extended-fab.secondary.container.elevation | md.sys.elevation.level3 |
| Extended FAB secondary container shadow color | md.comp.extended-fab.secondary.container.shadow-color | md.sys.color.shadow |
| Extended FAB secondary label text color | md.comp.extended-fab.secondary.label-text.color | md.sys.color.on-secondary |
| Extended FAB secondary container icon color | md.comp.extended-fab.secondary.icon.color | md.sys.color.on-secondary |

**Hovered**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB secondary hovered container elevation | md.comp.extended-fab.secondary.hovered.container.elevation | md.sys.elevation.level4 |
| Extended FAB secondary hovered state layer color | md.comp.extended-fab.secondary.hovered.state-layer.color | md.sys.color.on-secondary |
| Extended FAB secondary hovered state layer opacity | md.comp.extended-fab.secondary.hovered.state-layer.opacity | md.sys.state.hover.state-layer-opacity |
| Extended FAB secondary hovered label text color | md.comp.extended-fab.secondary.hovered.label-text.color | md.sys.color.on-secondary |
| Extended FAB secondary hovered icon color | md.comp.extended-fab.secondary.hovered.icon.color | md.sys.color.on-secondary |

**Focused**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB secondary focused container elevation | md.comp.extended-fab.secondary.focused.container.elevation | md.sys.elevation.level3 |
| Extended FAB secondary focused state layer color | md.comp.extended-fab.secondary.focused.state-layer.color | md.sys.color.on-secondary |
| Extended FAB secondary focused state layer opacity | md.comp.extended-fab.secondary.focused.state-layer.opacity | md.sys.state.focus.state-layer-opacity |
| Extended FAB secondary focused label text color | md.comp.extended-fab.secondary.focused.label-text.color | md.sys.color.on-secondary |
| Extended FAB secondary focused icon color | md.comp.extended-fab.secondary.focused.icon.color | md.sys.color.on-secondary |

**Pressed**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB secondary pressed container elevation | md.comp.extended-fab.secondary.pressed.container.elevation | md.sys.elevation.level3 |
| Extended FAB secondary pressed state layer color | md.comp.extended-fab.secondary.pressed.state-layer.color | md.sys.color.on-secondary |
| Extended FAB secondary pressed state layer opacity | md.comp.extended-fab.secondary.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |
| Extended FAB secondary pressed label text color | md.comp.extended-fab.secondary.pressed.label-text.color | md.sys.color.on-secondary |
| Extended FAB secondary pressed icon color | md.comp.extended-fab.secondary.pressed.icon.color | md.sys.color.on-secondary |

---

#### Extended FAB - Color - Branded

**Enabled / Container**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (branded) container color | md.comp.extended-fab.branded.container.color | md.sys.color.surface-container-high |
| Extended FAB (branded) lowered container color | md.comp.extended-fab.branded.lowered.container.color | md.sys.color.surface-container-low |
| Extended FAB (branded) container shape | md.comp.extended-fab.branded.container.shape | md.sys.shape.corner.large |
| Extended FAB (branded) container height | md.comp.extended-fab.branded.container.height | 56dp |
| Extended FAB (branded) container elevation | md.comp.extended-fab.branded.container.elevation | md.sys.elevation.level3 |
| Extended FAB (branded) container surface tint layer color | md.comp.extended-fab.branded.container.surface-tint-layer.color | md.sys.color.surface-tint |
| Branded extended FAB container shadow color | md.comp.extended-fab.branded.container.shadow-color | md.sys.color.shadow |
| Branded extended FAB lowered container elevation | md.comp.extended-fab.branded.lowered.container.elevation | md.sys.elevation.level1 |

**Enabled / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (branded) font | md.comp.extended-fab.branded.label-text.font | md.sys.typescale.label-large.font |
| Extended FAB (branded) height | md.comp.extended-fab.branded.label-text.line-height | md.sys.typescale.label-large.line-height |
| Extended FAB (branded) size | md.comp.extended-fab.branded.label-text.size | md.sys.typescale.label-large.size |
| Extended FAB (branded) weight | md.comp.extended-fab.branded.label-text.weight | md.sys.typescale.label-large.weight |
| Extended FAB (branded) tracking | md.comp.extended-fab.branded.label-text.tracking | md.sys.typescale.label-large.tracking |
| Label text type style | md.comp.extended-fab.branded.label-text.type | Aa |
| Extended FAB (branded) color | md.comp.extended-fab.branded.label-text.color | md.sys.color.on-surface |

**Enabled / Icon**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (branded) icon size | md.comp.extended-fab.branded.icon.size | 36dp |

**Hovered / Container**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (branded) hover container elevation | md.comp.extended-fab.branded.hover.container.elevation | md.sys.elevation.level4 |
| Branded extended FAB lowered hover container elevation | md.comp.extended-fab.branded.lowered.hover.container.elevation | md.sys.elevation.level2 |

**Hovered / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (branded) hover color | md.comp.extended-fab.branded.hover.label-text.color | md.sys.color.primary |

**Hovered / State layer**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (branded) hover state layer color | md.comp.extended-fab.branded.hover.state-layer.color | md.sys.color.primary |
| Extended FAB (branded) hover state layer opacity | md.comp.extended-fab.branded.hover.state-layer.opacity | md.sys.state.hover.state-layer-opacity |

**Focused / Focus indicator**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (branded) focus indicator color | md.comp.extended-fab.branded.focus.indicator.color | md.sys.color.secondary |
| Extended FAB (branded) focus indicator thickness | md.comp.extended-fab.branded.focus.indicator.thickness | md.sys.state.focus-indicator.thickness |
| Extended FAB (branded) focus indicator offset | md.comp.extended-fab.branded.focus.indicator.outline.offset | md.sys.state.focus-indicator.outer-offset |

**Focused / Container**

| Name | Token | Value |
| --- | --- | --- |
| Branded extended FAB focus container elevation | md.comp.extended-fab.branded.focus.container.elevation | md.sys.elevation.level3 |
| Branded extended FAB lowered focus container elevation | md.comp.extended-fab.branded.lowered.focus.container.elevation | md.sys.elevation.level1 |

**Focused / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (branded) focus color | md.comp.extended-fab.branded.focus.label-text.color | md.sys.color.primary |

**Focused / State layer**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (branded) focus state layer color | md.comp.extended-fab.branded.focus.state-layer.color | md.sys.color.primary |
| Extended FAB (branded) focus state layer opacity | md.comp.extended-fab.branded.focus.state-layer.opacity | md.sys.state.focus.state-layer-opacity |

**Pressed (ripple) / Container**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (branded) pressed container elevation | md.comp.extended-fab.branded.pressed.container.elevation | md.sys.elevation.level3 |
| Branded extended FAB lowered pressed container elevation | md.comp.extended-fab.branded.lowered.pressed.container.elevation | md.sys.elevation.level1 |

**Pressed (ripple) / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (branded) pressed color | md.comp.extended-fab.branded.pressed.label-text.color | md.sys.color.primary |

**Pressed (ripple) / State layer**

| Name | Token | Value |
| --- | --- | --- |
| Extended FAB (branded) pressed state layer color | md.comp.extended-fab.branded.pressed.state-layer.color | md.sys.color.primary |
| Extended FAB (branded) pressed state layer opacity | md.comp.extended-fab.branded.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |

### Baseline colors

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview/)

![3 baseline extended FAB color roles.](https://lh3.googleusercontent.com/Z_RWOWfuQ9kdznoWiL_ox5ol2kDw2Th205LV2FDuX-rbxH3Rb1FZnDcgdSThvYwkuetWn9d2z62KhvWafnAuQ0e_Pwpt99WKFDwe8X6HegxGxA=s0)

1. Primary container + shadow
2. On primary container
3. On primary container

#### Additional color mappings

Alternative pairings of icon and container colors are available for Extended FABs. Since the following color mappings maintain identical functionality and legibility to the standard ones, your choice is based solely on style.

![3 deprecated extended FABs with different container and icon colors.](https://lh3.googleusercontent.com/xbMM1zoCiBMpqJ8DQ-gHGAoRRZ79UMQ5YGIaQyTy66Y5xKkq336JfbSeJzydBNoWJ_ojOQ4O2LfNwOp5SPEFBvASSLg1i1-WW1_he1W705r9rA=s0)

Various pairings of icon and container colors are available for Extended FABs

### Baseline states

To convey the current condition of an interactive element or component, visual representations called states are employed. [Read further on interaction states](https://m3.material.io/m3/pages/interaction-states)

![4 states of baseline extended FAB.](https://lh3.googleusercontent.com/9NboEFx6AmMw3XNkz0ES2hdV0_-I3cQ50CSV64-QsxrOzwZO38CynMks9fxg3wvvq6GSZAQnWv1R-opDSxGpXn1O9g9PHbkKu-ah-ppXsEXa=s0)

1. Enabled
2. Hovered
3. Focused
4. Pressed

### Baseline measurements

![Margins of baseline extended FAB.](https://lh3.googleusercontent.com/60hw0Nm5mZX8sW8xBY_eU64kA2Ju_GszCM_g9H5tr_aDrtbv_7lq2939sVn0QF8aZfjIrSoz9dUBK3EDw96wDCoQn8XEPoAqrwF_JPTZu3JZ=s0)

A padding of 16dp is used for Extended FABs

![Size of baseline extended FAB while on screen.](https://lh3.googleusercontent.com/oOjTBewuhKfDILRyn0mW8Y_Qv5I9nnTgLUnNJEwEARSu_ocixeZ9V2CTUmz5fjkT8G04_iXPUQWdMq3qFHG7deqTR5G8nXh8SxWqipbdWWdoQw=s0)

Icon size, width, and height for the Extended FAB

| Attribute        | Value              |
| ---------------- | ------------------ |
| Container height | 56dp               |
| Container width  | Dynamic, 80dp min  |
| Container shape  | 16dp corner radius |
| Icon size        | 24dp               |
| Padding          | 16dp               |

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview/)

### Color styles

Various pairings of **color** and **on color** styles, including **primary** and **on primary**, are available for Extended FABs. Select a color mapping according to your visual preference, as the options listed below offer equivalent functionality and contrast.

![6 extended FAB color styles.](https://lh3.googleusercontent.com/1n9kpQw8OhgILXZOD3kA6RzO20NmwQzt184w4PvBbS4qJxqseyJ81kr9yk5cbyr824e7gKDu01_ZzLI6OHKLZGRg9wAoqMG-0062EIHSGDc=s0)

1. on primary container & Primary container (default)
2. on secondary container & Secondary container
3. on tertiary container & Tertiary container
4. on primary & Primary
5. on secondary & Secondary
6. on tertiary & Tertiary

### Baseline color styles

Surface color styles are no longer suggested for Extended FABs. While these options remain, they are not advised.

![1 baseline extended FAB color style.](https://lh3.googleusercontent.com/SSZr-dBlNa4O7kbOQi9byJEQSVaZzUOBXZnNoDoxhb5G8Fbd3pQdTfo14YWIS6QTQTIcd70uYAYZWbp1gKwJoUoGZTam2-L5DOYQOHRU0Xnr=s0)

1. Surface container FAB

## Tokens

Moved to `extended-fab.tokens.json`. The current rows are in `extended-fab.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens extended-fab`.

## Interaction states

<!-- sources: specs (single-source) -->

To convey the current condition of an interactive element or component, visual representations called states are employed. [Read further on interaction states](https://m3.material.io/m3/pages/interaction-states/overview)

Ensure the icon color matches the state layer color if you apply a non-default color mapping to extended FABs. As an illustration, md.sys.color.primary should be the state layer color for primary mapping.

![4 states of extended FABs.](https://lh3.googleusercontent.com/vHxV15QsYc98EQyLenfT7dOu3npLcTkKTLpe5YY2K0m6eNsWU8yXQs_d6XBpaPJ44MJODwpB8iCIgKlZcfnnuHEoReYQZyiWB4QmGyekbJ1I1g=s0)

1. Enabled
2. Hovered - elevation 4
3. Focused
4. Pressed

## Responsive

<!-- sources: guidelines (single-source) -->

Depending on the layout and space provided, an extended FAB and the FAB may switch between their forms.

A FAB is utilized within a collapsed navigation rail. This FAB may change into an extended FAB once the rail expands.

![Example of extended FAB transforming into standard FAB.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0djhpqm-23.png?alt=media)

An extended FAB may change to a FAB if there is little room.

### Right-to-left languages

For languages that read from right to left (RTL), Extended FABs must reflect their components.

![Extended FAB in a left-to-right language placed at the bottom right of a screen. The icon is to the left of the text.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0djk489-24.png?alt=media)

For languages that read from left to right (LTR), position icons on the left side of labels.

![Extended FAB in a right-to-left language placed at the bottom left of a screen. The icon is to the right of the text.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0djl493-25.png?alt=media)

For RTL languages, position icons on the right side of labels

### Breakpoints

For medium and compact breakpoints, position the extended FAB at the screen's base, either aligned to the window's trailing edge or centered.

![Extended FAB center-aligned on a mobile screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0djn9nf-26.png?alt=media)

Center alignment is possible for the extended FAB

![Extended FAB right-aligned on a mobile screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0djo3i8-27.png?alt=media)

Position the extended FAB against the window's trailing edge

For larger and expanded breakpoints, the extended FAB is displayed in one of these ways:

- In both RTL and LTR languages, at the window's lower right boundary
- Inside the navigation rail

![Extended FAB at bottom right of screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0djp9q0-28.png?alt=media)

Both RTL and LTR languages support right-alignment for the extended FAB

![Extended FAB in navigation drawer.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0djqcsu-29.png?alt=media)

An expanded navigation rail may have the extended FAB positioned at its top

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must enable users to perform these actions:

- Go to the extended FAB and trigger it

### Interaction & style

For screen reader users, placing a primary action like an extended FAB in the top left area of wide web displays, as seen in an expanded navigation rail, can simplify access.

For compact windows, position the extended FAB in the bottom right area of the display.

![On a large screen, the Compose FAB is placed on the upper left region in an email app with the expanded window on the right.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0e5baky-01.png?alt=media)

An expanded navigation rail may house Extended FABs

![In a compact window, the Compose FAB is placed on the lower right region in an email app.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dmgu83-02.png?alt=media)

✓ **Do:** Position extended FABs where they are simple to access without blocking different actions

![In a compact window, the Compose FAB is overlapping other buttons in an email app.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dmhng1-03.png?alt=media)

✗ **Don’t:** Avoid positioning extended FABs on top of other interactive components

### Initial focus

To provide a streamlined process for users employing assistive tech to browse UIs, make sure the extended FAB has priority within the general focus order.

For mobile devices, the sequence of focus might begin at the app bar, proceed to the navigation bar, and subsequently bypass remaining page elements to reach the extended FAB.

Treat the icon and the displayed label as a single focusable unit when employing an extended FAB. Since a visible label is present, an extended FAB does not require a tooltip.

![A focused extended FAB in the lower right region of a mobile screen.
](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dmis8z-04.png?alt=media)

✓ **Do:** Make sure that assistive technology navigation allows extended FABs to receive focus

![A focused extended FAB with a tooltip matching the text label.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dmjod6-05.png?alt=media)

✗ **Don’t:** Because the extended FAB contains label text, Tooltips are unnecessary

### Keyboard navigation

| Keys           | Actions                                  |
| -------------- | ---------------------------------------- |
| Tab            | Shifts the focus toward the extended FAB |
| Space or Enter | Triggers the extended FAB                |

### Labeling elements

Maintain clarity for the action by employing uniform text labels and icons, for example, pairing a **Compose** text label with a **Compose** icon.

A single clear objective should be served by the pairing of a text label and an icon.

The initial word of the visible label needs to be present in the accessibility label. For instance, a button showing **Create** could have an accessibility label that reads **Create a new invite** .

![Accessibility labels of an extended FAB.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dmmjzu-06.png?alt=media)

To align with the visible text of the extended FAB, the accessibility label is set to "Compose"

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Color: Updated color associations and support for dynamic color
- Layout: The FAB and Extended FAB share the same height
- Shape: A more square look featuring a reduced corner radius

![Diagram comparing the M2 FAB and extended FAB.](https://lh3.googleusercontent.com/CLwhLFrMkpEgnOAWORcnTMHBqt8gZ67coHMiSw1taCuxR0nRqasV1w7XWJ50w6ZT6gD6aZql87KrxZHdqiWya-bPwCnZx20ibdoKjagt7kyW9Q=s0)

M2: A distinct elevation and height characterize pill-shaped Extended FABs

![Diagram comparing the M3 FAB and extended FAB.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dff6p3-05.png?alt=media)

M3: FABs and Extended FABs possess an identical height, a more square form, and a less complex elevation system.

