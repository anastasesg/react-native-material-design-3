---
name: toolbars
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in toolbars.rewrites.json
sources:
  - page: components/toolbars/overview.md
    url: https://m3.material.io/components/toolbars/overview
    lastmod: 2026-07-28
  - page: components/toolbars/guidelines.md
    url: https://m3.material.io/components/toolbars/guidelines
    lastmod: 2026-07-28
  - page: components/toolbars/specs.md
    url: https://m3.material.io/components/toolbars/specs
    lastmod: 2026-07-28
  - page: components/toolbars/accessibility.md
    url: https://m3.material.io/components/toolbars/accessibility
    lastmod: 2026-07-28
---

# Toolbars

Sources: [Overview](https://m3.material.io/components/toolbars/overview) · [Guidelines](https://m3.material.io/components/toolbars/guidelines) · [Specs](https://m3.material.io/components/toolbars/specs) · [Accessibility](https://m3.material.io/components/toolbars/accessibility)

Contents:

- Overview
- Availability & resources
- M3 Expressive update
- Variants
- Anatomy
- Position & orientation
- Usage
- Configurations
- Behavior
- Measurements
- Bottom app bar (baseline)
- Color
- Tokens
- Responsive
- Accessibility
- M2 to M3 differences

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Toolbars provide common actions for the active page and support numerous use cases. They come in two expressive styles: **docked toolbar** and **floating toolbar**. To increase emphasis, apply the vibrant color style. These components can house various controls, including text fields, buttons, and icon buttons, and may be combined with FABs to highlight specific tasks. Avoid displaying them simultaneously with a navigation bar.

![2 variants of toolbars.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0aionfm-01.png?alt=media)

![5 toolbars of various colors, elements, and actions.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7xi1w6d-01.png?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Jetpack Compose - Bottom app bar](https://developer.android.com/develop/ui/compose/components/app-bars#bottom) | Available |
|  | [Jetpack Compose: Expressive - Docked toolbar](https://developer.android.com/reference/kotlin/androidx/compose/material3/FlexibleBottomAppBar.composable) | Available |
|  | [Jetpack Compose: Expressive - Floating toolbar](https://developer.android.com/reference/kotlin/androidx/compose/material3/HorizontalFloatingToolbar.composable) | Available |
|  | [Android Views (MDC-Android) - Bottom app bar](https://github.com/material-components/material-components-android/blob/master/docs/components/BottomAppBar.md) | Available |
|  | [Android Views (MDC-Android): Expressive - Docked toolbar](https://github.com/material-components/material-components-android/blob/master/docs/components/DockedToolbar.md) | Available |
|  | [Android Views (MDC-Android): Expressive - Floating toolbar](https://github.com/material-components/material-components-android/blob/master/docs/components/FloatingToolbar.md) | Available |
|  | [Flutter - Bottom app bar](https://api.flutter.dev/flutter/material/BottomAppBar-class.html) | Available |
|  | Web | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

You should use the **docked toolbar** instead of the **bottom app bar**, as the former is now preferred for its increased flexibility and smaller size. For a wider range of placement options and a larger number of actions, the **floating toolbar** was developed. [Further details on GM3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

Naming and variants:

- A **docked toolbar** now substitutes the **bottom app bar**
  - Size: A smaller height
  - Color: Vibrant or standard
  - Flexibility: Increased choices for elements and layout
- A **floating toolbar** was introduced featuring these settings:
  - Layout: Vertical or horizontal
  - Color: Vibrant or standard
  - Flexibility: Supports numerous components and elements. May be used with a FAB.
- While the **bottom app bar** remains, its use is discouraged

![2 examples of toolbar variants.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0aiswog-02.png?alt=media)

1. A bright, floating palette that works with a FAB
2. A docked style using an integrated primary action rather than a FAB

## Variants

<!-- sources: specs (single-source) -->

![2 variants of toolbars.](https://lh3.googleusercontent.com/j7SkkZwP6mNfPUFrpFyRIcGSsfI3_5Kv8VI0whqh3B1cGJq3v0lx_xaG3wOnjjjRl6GIEV4EZATztyOcGm6n3BbHH6QXE4KMPnSmk1EmvGpm=s0)

1. Docked toolbar
2. Floating toolbar

### Baseline variant

Using the baseline bottom app bar is discouraged now. Instead, employ the docked toolbar, as it offers greater versatility and is quite alike.

![Baseline bottom app bar, which looks like the docked toolbar, but is not recommended.](https://lh3.googleusercontent.com/tIdFhkPyYLLkFb4gUvrKPLzfIPcmAx4al6ORcGUGmS8oukJMF7ZzittOV7r-Nxwq0V63i9VTRfaVICziXGg4J8hd5TKaoZaDr28KS-7jQkI=s0)

1. Bottom app bar (avoid using)

| Variant          | M3        | M3 Expressive                         |
| ---------------- | --------- | ------------------------------------- |
| Docked toolbar   | --        | Available                             |
| Floating toolbar | --        | Available                             |
| Bottom app bar   | Available | Not recommended., Use docked toolbar. |

> ★ **Note:** Implementation differs per platform. On Jetpack Compose, the floating toolbar is a separate component from the docked toolbar and bottom app bar.

## Anatomy

<!-- sources: guidelines, specs (multi-source) -->

![Diagram of toolbar layouts.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7xiiwbe-11.png?alt=media)

1. Container
2. Elements

### Container

The window's entire width is covered by the docked toolbar’s container. Do not use rounded corners for the container, as this might suggest it alters or grows when interacted with.

![Docked toolbar with square corners.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0als248-12.png?alt=media)

✓ **Do:** For docked toolbars, employ straight corners

![Docked toolbar with rounded corners.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0alr7n0-13.png?alt=media)

✗ **Don’t:** Refrain from altering the shape of the container

Position internal controls as you prefer, provided that at least 16dp padding exists on the trailing and leading edges. While 32dp padding separates items by default, every element must possess a target area of at least 48x48dp for accessibility. Avoid adding excessive controls to prevent overwhelming the user.

![Docked toolbar with too many controls.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0altzpa-22.png?alt=media)

✗ **Don’t:** Avoid giving users an excessive amount of controls

Ensure the floating toolbar’s container is entirely seen on the display. Employ an overflow menu when additional actions are required.

![Floating toolbar with overflow menu icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0alvr9d-14.png?alt=media)

✓ **Do:** Select only the most critical operations for default on-screen display

![Floating toolbar that expands off edge of screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0alwqwe-15.png?alt=media)

✗ **Don’t:** Ensure floating toolbars do not go past the boundaries of the pane or window

#### Elevation

By default, Floating toolbars possess elevation. This can be taken away if the area under the toolbar is clearly different visually.

![Vibrant floating toolbar that's easy to see in front of a neutral text background.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7xiazxd-17.png?alt=media)

Floating toolbars may lack elevation when placed against a background that is visually distinct

### Flexibility & slots

View a toolbar as a vessel containing various slots during setup. You can fill these areas with text fields, images, buttons, icon buttons, or diverse custom components. Using icon buttons creates a balanced control hierarchy. To highlight one specific task, incorporate a filled icon button.

![5 toolbars with slots, and various combinations of buttons, icon buttons, filled icon buttons, and text fields.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0aly7tp-16.png?alt=media)

Various types of actions may be placed within the slots that compose Toolbars

To establish hierarchy and lead users toward their most frequent controls, it is useful to give one action more visual weight than the rest. Do not highlight more than one action simultaneously. A few typical methods for adding emphasis to toolbar actions are:

- Employ various icon button color schemes, including standard, tonal, and filled
- Modify the color roles for one action, like a secondary or primary palette
- Utilize narrow and wide icon buttons
- Combine a FAB with the toolbar

![2 floating toolbars, 1 with a filled action button and 1 paired with a FAB.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0am06ae-18.png?alt=media)

A pair of distinct methods for making a high emphasis action within toolbars

![Floating toolbar with primary action and FAB.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0am2tq8-19.png?alt=media)

✗ **Don’t:** Avoid using bold, primary colors to highlight several buttons simultaneously, like combining a FAB and a button. Focus on a single action.

![Floating toolbar with different control designs.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0am3wil-20.png?alt=media)

✗ **Don’t:** Refrain from combining an excessive variety of controls within one toolbar. Clarity is maintained through a uniform control design.

Do not place square icon buttons inside floating toolbars. Because the floating toolbar container is fully-rounded, a square form would clash with it.

In the docked toolbar, square buttons are an option.

![A floating toolbar, which is rounded, with squared icon buttons inside.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7xigk3q-22.png?alt=media)

✗ **Don’t:** Avoid placing square filled icon buttons inside floating toolbars

### Floating toolbar with FAB

To show a single primary operation together with a grouped collection of toolbar options, position a FAB beside a floating toolbar.

Employ a FAB to support other controls or for the most important action within the view.

![3 toolbars paired with FABs.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0am631l-21.png?alt=media)

FABs may be combined with floating toolbars

![2 elements of a toolbar.](https://lh3.googleusercontent.com/q5KTYC5SjXAnSvSVvP72h2InKksCupfh4xqfQsa8eqO3ImcNxSiNEvyVzwrM54a_bgMyYUG2oOrljsquGFjeuEhoQ-lfYIhLhcYRjTURpOs0mQ=s0)

1. Container
2. Placed components

### Flexibility & slots

View a toolbar as a vessel containing various slots during its configuration.

Every slot may contain a distinct component. Text fields, buttons, and icon buttons represent the most frequent choices.

![A toolbar with 5 slots, conceptual spaces for UI elements, next to each other.](https://lh3.googleusercontent.com/U8tAffspM1NK0nWpYaxRxJHvPJOXWBX8GEuuEMeW6b-RjRo7OKtlMaYohHO-8Rn9QzwodfT_aJgLSocPQnHQDqhiMpfonWKsTd8XBUj-kKs=s0)

Basically, a toolbar acts as a container featuring slots that can be configured

## Position & orientation

<!-- sources: guidelines (single-source) -->

Position docked toolbars exclusively along the window bottom.

Avoid a docked toolbar when you employ different bottom-aligned components, like a navigation bar.

![Docked toolbar on mobile.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0ama5z3-22.png?alt=media)

The bottom of the window is where docked toolbars always reside

Whether vertical or horizontal, floating toolbars are available. A margin of at least 16dp from the window boundary is required for horizontal toolbars.

![Floating toolbar on mobile.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0amca2n-23.png?alt=media)

A minimum distance of 16dp must separate horizontal floating toolbars and the window boundary.

Floating toolbars may be oriented vertically and positioned at either screen edge when using larger breakpoints.

A margin of at least 24dp is required for vertical toolbars.

![Vertical floating toolbar with 24dp margin.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7ximrxw-26.png?alt=media)

Ensure vertical toolbars have a margin of no less than 24dp

Avoid utilizing wide icon buttons so that vertical toolbars remain small.

Opt for default or narrow icon buttons instead.

![Toolbar showing local navigation.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0amgeqc-24.png?alt=media)

✗ **Don’t:** Toolbar containers might become too broad and obscure different UI elements if wide buttons are paired with vertical toolbars.

To maintain screen equilibrium and ensure actions remain reachable, place vertical toolbars across from the navigation rail.

Utilize the centered navigation rail layout if a vertical floating toolbar and a navigation rail are displayed simultaneously.

![Large screen UI showing both a navigation rail and vertical floating toolbar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0amkwhr-TBD.png?alt=media)

The floating toolbar must be positioned vertically along the window's far side whenever a nav rail is shown.

## Usage

<!-- sources: guidelines (single-source) -->

Provide page-specific actions by utilizing a toolbar.

Multiple actions may be held within Toolbars, which expand to display additional options on bigger windows.

![Vibrant toolbar at bottom of mobile screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0akotbi-02.png?alt=media)

Actions for the active page are offered by a toolbar

Toolbars come in two variants:

- **Docked toolbar** Covers the entire window width. Use it primarily for universal tasks that stay consistent on various pages.
- **Floating toolbar** Hovers over the main content. Use it primarily for situational tasks tied to the page or its body content.

While the standard **bottom app bar** remains compatible, it is no longer suggested.

![Docked toolbar example.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0akx0bq-03.png?alt=media)

Global controls are displayed by the Docked toolbar

![Floating toolbar example.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0akxxgm-04.png?alt=media)

Controls pertinent to the active page are displayed by the Floating toolbar

Include a menu if a toolbar lacks space for actions.

![Toolbar showing local navigation.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2ytl4us-05.png?alt=media)

A menu may be launched via Toolbar actions

Two color configurations exist:

- **Standard** This color scheme has low emphasis and is ideal for highlighting the body content.
- **Vibrant** This color scheme has high emphasis to attract focus toward the controls. It may also signal a brief shift in how the page behaves, like when starting edit mode.

Depending on what the app requires, try employing different color roles to adjust the level of emphasis. Test various color roles to produce diverse results.

![Toolbar with low-emphasis controls.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0al28lo-06.png?alt=media)

Apply the default color palette so that attention shifts toward elements beyond the toolbar

![Toolbar with high-emphasis controls.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0al3avf-07.png?alt=media)

Highlight actions or controls by employing the vibrant color scheme

### Toolbars & navigation bars

Because the navigation bar and the toolbar both occupy the window's bottom area, they must **not** appear simultaneously. Use the navigation bar for primary pages, while toolbars are for following pages that contain actions.

![A navigation bar shown on the main email Inbox page, and a toolbar shown when reading the email.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0al4vpg-08.png?alt=media)

1. A primary page's Navigation bar
2. A secondary page's Toolbar featuring contextual actions

Within a product hierarchy, Floating toolbars may function as tabs to navigate between connected following pages.

By clustering related pages, this indicates that the chosen item modifies the content displayed below.

![Floating toolbar with secondary navigation labels.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0alklw0-09.png?alt=media)

✓ **Do:** Ensure navigation remains separate, utilizing a toolbar for showing local navigation within a particular page

When employing a toolbar to navigate locally, keep the current app hierarchy in mind. Do not combine navigation elements within one view if they are confusing or repetitive.

![Floating toolbar with secondary navigation labels displaying above a bottom navigation bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0aln2r9-10.png?alt=media)

✗ **Don’t:** Avoid displaying both a toolbar containing navigation controls and a navigation bar simultaneously

## Configurations

<!-- sources: specs (single-source) -->

![Color configuration of toolbars.](https://lh3.googleusercontent.com/o4tXTZsCpct2GOpIk9NZcIqwhbbw1CLCMMGKI8rjcbmGoiECpJUHMaKtCGRJ_bL-ngPgBlo5zJAj0wdfLm7PRdk93iZI0BvB08Ull7JZB7SqoQ=s0)

1. Standard and vibrant toolbars
2. Vertical floating toolbar
3. Floating toolbar with FAB

| Category | Configuration | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Color | Standard (default) | Available as bottom app bar | Available |
|  | Vibrant | -- | Available |
| Floating toolbar layout | Horizontal (default) | -- | Available |
|  | Vertical | -- | Available |
| Other elements | With FAB | Available as bottom app bar | Available* |

> ★ **Note:** *Implementation differs per platform. On Jetpack Compose, floating toolbar with FAB is [fully supported](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#HorizontalFloatingToolbar(kotlin.Boolean,androidx.compose.ui.Modifier,androidx.compose.material3.FloatingToolbarColors,androidx.compose.foundation.layout.PaddingValues,androidx.compose.material3.FloatingToolbarScrollBehavior,androidx.compose.ui.graphics.Shape,kotlin.Function1,kotlin.Function1,androidx.compose.ui.unit.Dp,androidx.compose.ui.unit.Dp,kotlin.Function1)>) . On other platforms, each component needs to be added separately.

## Behavior

<!-- sources: guidelines (single-source) -->

### Scrolling

Whether they stay visible while scrolling or slide away, docked toolbars offer both options.

[Video: Docked toolbars can animate offscreen](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm6kw6oe9-Toolbar%20GUidelines%2031a%20-%20RENDER%202x.mp4?alt=media)

Whether they stay visible, slide away, or shrink to one high-emphasis action during scrolling, floating toolbars offer these options.

[Video: Floating toolbars can animate off screen](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm6kwfvv5-Toolbar%20Guidelines%2032a%20-%20RENDER.mp4?alt=media)

When using Jetpack Compose, a FAB or key action may result from the floating toolbar collapsing during a scroll.

[Video: Floating toolbars can be customized to do other actions on scroll, like collapse into a single action](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm6kwpm0p-Toolbar%20Guidelines%2033a-%20RENDER%202x.mp4?alt=media)

Avoid combining the scrolling of content with the collapsing of actions.

[Video: close Don’t Toolbars shouldn't both collapse and transition off page](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm9ipmok3-GM3_Expressive_Toolbar_Guidelines_42_IA_v05.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

Standard toolbars possess a height of 64dp, are aligned to the center, maintain consistent spacing among elements, and require at least 16dp of external padding.

### Docked toolbar

![Default internal padding of a docked toolbar.](https://lh3.googleusercontent.com/Eovie9hEPA5n7suVT8sw4C5TaWOwLmXIl0J3WBMBVOcBFDGyGqhwTTePHEyqXbPNsWb4kH1PH0QZ0llhRfnV9iozSM-bZFjevV4HNZio2qCD=s0)

1. Standard padding and margins
2. Padding and margins for content in the middle, leading, and trailing positions

![2 docked toolbars with different margins and alignment.](https://lh3.googleusercontent.com/Vsgw_yvIWA9pxAKEs4qmxtfhofUIoJnSXq6bO3_6v_OmMq4BZhQnS5FaT70GZEHJOzMm7DPuYd-ZUVsVtbJ1WuLqVCQ9khS6P6J8EMzlyOo=s0)

1. Align to the left or right
2. Position in the center, with 8dp padding separating items

### Floating toolbar

![Diagram noting margin around edge of floating toolbar.](https://lh3.googleusercontent.com/BmOWzjQZ3a-oyRtJT94Nez52vT0DHXNgDWueCiIVnteA35K89UKvwAP_gs8fdqn450QEN9oEnw_yWK0oIKbqEZ9xhqope0Jt4C0lM83X4pc3ng=s0)

Standard padding for the floating toolbar

![Diagram noting layout measurements.](https://lh3.googleusercontent.com/OStcy-GlT-NRB63inDLnhvNm3czBqigQcIhixAV3N7fMvikSrBtiJtNJc_r0m8yP6nyxDkzhLQnsxBdp_FG6qDARNyB0S52U-CDXNkkG89E=s0)

Padding and size dimensions for the Floating toolbar

![Diagram noting layout margins.](https://lh3.googleusercontent.com/l1zIH0wA5J3kRRwuwvmIpG4gmlFXXYK88L4lF0q5vQ0_ThjPiPwpPJk0mOT8zbMyO20rMum-TPkHfY651sPtrWzVPiiVl7MXQxtWq3IthryT=s0)

Margins for the Floating toolbar

---

## Bottom app bar (baseline)

<!-- sources: specs (single-source) -->

![Diagram of bottom app bar indicating the container.](https://lh3.googleusercontent.com/XW6h1Afu7o0EPJEU5KC5OEODx1r67sQMqU9pUmqzyOAPy1b_y8-pMDrw-GqoWeSbEXhBR7cA_qDpTDdG8qwlAYoSH0Vc9jh5lviGtvZ76pekyw=s0)

1. Container

### Tokens & specs

A single token set contains the tokens for the Bottom app bar.

#### Bottom app bar (baseline)

**Enabled / Container**

| Name | Token | Value |
| --- | --- | --- |
| Bottom app bar container color | md.comp.bottom-app-bar.container.color | md.sys.color.surface-container |
| Bottom app bar container shape | md.comp.bottom-app-bar.container.shape | md.sys.shape.corner.none |
| Bottom app bar container elevation | md.comp.bottom-app-bar.container.elevation | md.sys.elevation.level2 |
| Bottom app bar container surface tint layer color | md.comp.bottom-app-bar.container.surface-tint-layer.color | md.sys.color.surface-tint |
| Bottom app bar container height | md.comp.bottom-app-bar.container.height | 80dp |
| Bottom app bar with FAB container height | md.comp.bottom-app-bar.with-fab.container.height | 72dp |

---

#### Toolbar - Docked

**Color**

| Name | Token | Value |
| --- | --- | --- |
| Docked toolbar container color | md.comp.toolbar.docked.container.color | md.sys.color.surface-container |

**Size**

| Name | Token | Value |
| --- | --- | --- |
| Docked toolbar container height | md.comp.toolbar.docked.container.height | 64dp |
| Docked toolbar leading padding | md.comp.toolbar.docked.container.leading-space | md.sys.measurement.space200 |
| Docked toolbar trailing padding | md.comp.toolbar.docked.container.trailing-space | md.sys.measurement.space200 |
| Docked toolbar max space between actions | md.comp.toolbar.docked.container.max-spacing | 32dp |
| Docked toolbar min space between actions | md.comp.toolbar.docked.container.min-spacing | 4dp |

**Shape**

| Name | Token | Value |
| --- | --- | --- |
| Docked toolbar container shape | md.comp.toolbar.docked.container.shape | md.sys.shape.corner.none |

---

#### Toolbar - Floating

**Color**

| Name | Token | Value |
| --- | --- | --- |
| Floating toolbar standard color | md.comp.toolbar.floating.standard.container.color | md.sys.color.surface-container |
| Floating toolbar vibrant color | md.comp.toolbar.floating.vibrant.container.color | md.sys.color.primary-container |
| Floating toolbar vibrant unselected button icon color | md.comp.toolbar.floating.vibrant.button.unselected.icon.color | md.sys.color.on-primary-container |
| Floating toolbar vibrant unselected button text color | md.comp.toolbar.floating.vibrant.button.unselected.text.color | md.sys.color.on-primary-container |
| Floating toolbar vibrant selected button icon color | md.comp.toolbar.floating.vibrant.button.selected.icon.color | md.sys.color.on-surface |
| Floating toolbar vibrant selected button text color | md.comp.toolbar.floating.vibrant.button.selected.text.color | md.sys.color.on-surface |
| Floating toolbar vibrant selected button container color | md.comp.toolbar.floating.vibrant.button.selected.container.color | md.sys.color.surface-container |

**Size**

| Name | Token | Value |
| --- | --- | --- |
| Floating toolbar container height | md.comp.toolbar.floating.container.height | 64dp |
| Floating toolbar container height - horizontal | md.comp.toolbar.floating.horizontal.container.height | 64dp |
| Floating toolbar container height - vertical | md.comp.toolbar.floating.vertical.container.width | 64dp |
| Floating toolbar leading space | md.comp.toolbar.floating.container.leading-space | md.sys.measurement.space100 |
| Floating toolbar trailing space | md.comp.toolbar.floating.container.trailing-space | md.sys.measurement.space100 |
| Floating toolbar margin from screen edge | md.comp.toolbar.floating.container.external-padding | 16dp |
| Floating toolbar margin from screen edge - horizontal | md.comp.toolbar.floating.horizontal.container.external-space | md.sys.measurement.space200 |
| Floating toolbar margin from screen edge - vertical | md.comp.toolbar.floating.vertical.container.external-space | md.sys.measurement.space300 |
| Floating toolbar space between actions | md.comp.toolbar.floating.container.between-space | md.sys.measurement.space50 |

**Shape**

| Name | Token | Value |
| --- | --- | --- |
| Floating toolbar container shape | md.comp.toolbar.floating.container.shape | md.sys.shape.corner.full |

**Elevation**

| Name | Token | Value |
| --- | --- | --- |
| Floating toolbar container elevation | md.comp.toolbar.floating.container.elevation | md.sys.elevation.level3 |

---

#### Toolbar - Color - Standard

**Enabled**

| Name | Token | Value |
| --- | --- | --- |
| Toolbar standard container color | md.comp.toolbar.standard.container.color | md.sys.color.surface-container |
| Toolbar standard button container color | md.comp.toolbar.standard.button.container.color | md.sys.color.surface-container |
| Toolbar standard selected button container color | md.comp.toolbar.standard.selected.button.container.color | md.sys.color.secondary-container |
| Toolbar standard icon color | md.comp.toolbar.standard.icon.color | md.sys.color.on-surface-variant |
| Toolbar standard selected icon color | md.comp.toolbar.standard.selected.icon.color | md.sys.color.on-secondary-container |
| Toolbar standard label color | md.comp.toolbar.standard.label-text.color | md.sys.color.on-surface-variant |
| Toolbar standard selected label color | md.comp.toolbar.standard.selected.label-text.color | md.sys.color.on-secondary-container |
| Toolbar standard container shape | md.comp.toolbar.standard.container.shape | md.sys.shape.corner.full |

**Disabled**

| Name | Token | Value |
| --- | --- | --- |
| Toolbar standard disabled icon color | md.comp.toolbar.standard.disabled.icon.color | md.sys.color.on-surface |
| Toolbar standard disabled icon opacity | md.comp.toolbar.standard.disabled.icon.opacity | 0.38 |
| Toolbar standard disabled label color | md.comp.toolbar.standard.disabled.label-text.color | md.sys.color.on-surface |
| Toolbar standard disabled label opacity | md.comp.toolbar.standard.disabled.label-text.opacity | 0.38 |

**Hovered**

| Name | Token | Value |
| --- | --- | --- |
| Toolbar standard hovered state layer color | md.comp.toolbar.standard.hovered.state-layer.color | md.sys.color.on-surface-variant |
| Toolbar standard selected hovered state layer color | md.comp.toolbar.standard.selected.hovered.state-layer.color | md.sys.color.on-secondary-container |
| Toolbar standard hovered state layer opacity | md.comp.toolbar.standard.hovered.state-layer.opacity | md.sys.state.hover.state-layer-opacity |
| Toolbar standard hovered icon color | md.comp.toolbar.standard.hovered.icon.color | md.sys.color.on-surface-variant |
| Toolbar standard selected hovered icon color | md.comp.toolbar.standard.selected.hovered.icon.color | md.sys.color.on-secondary-container |
| Toolbar standard hovered label color | md.comp.toolbar.standard.hovered.label-text.color | md.sys.color.on-surface-variant |
| Toolbar standard selected hovered label color | md.comp.toolbar.standard.selected.hovered.label-text.color | md.sys.color.on-secondary-container |

**Focused**

| Name | Token | Value |
| --- | --- | --- |
| Toolbar standard focused state layer color | md.comp.toolbar.standard.focused.state-layer.color | md.sys.color.on-surface-variant |
| Toolbar standard selected focused state layer color | md.comp.toolbar.standard.selected.focused.state-layer.color | md.sys.color.on-secondary-container |
| Toolbar standard focused state layer opacity | md.comp.toolbar.standard.focused.state-layer.opacity | md.sys.state.focus.state-layer-opacity |
| Toolbar standard focused icon color | md.comp.toolbar.standard.focused.icon.color | md.sys.color.on-surface-variant |
| Toolbar standard selected focused icon color | md.comp.toolbar.standard.selected.focused.icon.color | md.sys.color.on-secondary-container |
| Toolbar standard focused label color | md.comp.toolbar.standard.focused.label-text.color | md.sys.color.on-surface-variant |
| Toolbar standard selected focused label color | md.comp.toolbar.standard.selected.focused.label-text.color | md.sys.color.on-secondary-container |

**Pressed**

| Name | Token | Value |
| --- | --- | --- |
| Toolbar standard pressed state layer color | md.comp.toolbar.standard.pressed.state-layer.color | md.sys.color.on-surface-variant |
| Toolbar standard selected pressed state layer color | md.comp.toolbar.standard.selected.pressed.state-layer.color | md.sys.color.on-secondary-container |
| Toolbar standard pressed state layer opacity | md.comp.toolbar.standard.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |
| Toolbar standard pressed icon color | md.comp.toolbar.standard.pressed.icon.color | md.sys.color.on-surface-variant |
| Toolbar standard selected pressed icon color | md.comp.toolbar.standard.selected.pressed.icon.color | md.sys.color.on-secondary-container |
| Toolbar standard pressed label color | md.comp.toolbar.standard.pressed.label-text.color | md.sys.color.on-surface-variant |
| Toolbar standard selected pressed label color | md.comp.toolbar.standard.selected.pressed.label-text.color | md.sys.color.on-secondary-container |

---

#### Toolbar - Color - Vibrant

**Enabled**

| Name | Token | Value |
| --- | --- | --- |
| Toolbar standard container color | md.comp.toolbar.vibrant.container.color | md.sys.color.primary-container |
| Toolbar vibrant button container color | md.comp.toolbar.vibrant.button.container.color | md.sys.color.primary-container |
| Toolbar vibrant selected button container color | md.comp.toolbar.vibrant.selected.button.container.color | md.sys.color.surface-container |
| Toolbar vibrant icon color | md.comp.toolbar.vibrant.icon.color | md.sys.color.on-primary-container |
| Toolbar vibrant selected icon color | md.comp.toolbar.vibrant.selected.icon.color | md.sys.color.on-surface |
| Toolbar vibrant label color | md.comp.toolbar.vibrant.label-text.color | md.sys.color.on-primary-container |
| Toolbar vibrant selected label color | md.comp.toolbar.vibrant.selected.label-text.color | md.sys.color.on-surface |
| Toolbar vibrant container shape | md.comp.toolbar.vibrant.container.shape | md.sys.shape.corner.full |

**Disabled**

| Name | Token | Value |
| --- | --- | --- |
| Toolbar vibrant disabled icon color | md.comp.toolbar.vibrant.disabled.icon.color | md.sys.color.on-surface |
| Toolbar vibrant disabled icon opacity | md.comp.toolbar.vibrant.disabled.icon.opacity | 0.38 |
| Toolbar vibrant disabled label color | md.comp.toolbar.vibrant.disabled.label-text.color | md.sys.color.on-surface |
| Toolbar vibrant disabled label opacity | md.comp.toolbar.vibrant.disabled.label-text.opacity | 0.38 |

**Hovered**

| Name | Token | Value |
| --- | --- | --- |
| Toolbar vibrant hovered state layer color | md.comp.toolbar.vibrant.hovered.state-layer.color | md.sys.color.on-primary-container |
| Toolbar vibrant selected hovered state layer color | md.comp.toolbar.vibrant.selected.hovered.state-layer.color | md.sys.color.on-surface |
| Toolbar vibrant hovered state layer opacity | md.comp.toolbar.vibrant.hovered.state-layer.opacity | md.sys.state.hover.state-layer-opacity |
| Toolbar vibrant hovered icon color | md.comp.toolbar.vibrant.hovered.icon.color | md.sys.color.on-primary-container |
| Toolbar vibrant selected hovered icon color | md.comp.toolbar.vibrant.selected.hovered.icon.color | md.sys.color.on-surface |
| Toolbar vibrant hovered label color | md.comp.toolbar.vibrant.hovered.label-text.color | md.sys.color.on-primary-container |
| Toolbar vibrant selected hovered label color | md.comp.toolbar.vibrant.selected.hovered.label-text.color | md.sys.color.on-surface |

**Focused**

| Name | Token | Value |
| --- | --- | --- |
| Toolbar vibrant focused state layer color | md.comp.toolbar.vibrant.focused.state-layer.color | md.sys.color.on-primary-container |
| Toolbar vibrant selected focused state layer color | md.comp.toolbar.vibrant.selected.focused.state-layer.color | md.sys.color.on-surface |
| Toolbar vibrant focused state layer opacity | md.comp.toolbar.vibrant.focused.state-layer.opacity | md.sys.state.focus.state-layer-opacity |
| Toolbar vibrant focused icon color | md.comp.toolbar.vibrant.focused.icon.color | md.sys.color.on-primary-container |
| Toolbar vibrant selected focused icon color | md.comp.toolbar.vibrant.selected.focused.icon.color | md.sys.color.on-surface |
| Toolbar vibrant focused label color | md.comp.toolbar.vibrant.focused.label-text.color | md.sys.color.on-primary-container |
| Toolbar vibrant selected focused label color | md.comp.toolbar.vibrant.selected.focused.label-text.color | md.sys.color.on-surface |

**Pressed**

| Name | Token | Value |
| --- | --- | --- |
| Toolbar vibrant pressed state layer color | md.comp.toolbar.vibrant.pressed.state-layer.color | md.sys.color.on-primary-container |
| Toolbar vibrant selected pressed state layer color | md.comp.toolbar.vibrant.selected.pressed.state-layer.color | md.sys.color.on-surface |
| Toolbar vibrant pressed state layer opacity | md.comp.toolbar.vibrant.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |
| Toolbar vibrant pressed icon color | md.comp.toolbar.vibrant.pressed.icon.color | md.sys.color.on-primary-container |
| Toolbar vibrant selected pressed icon color | md.comp.toolbar.vibrant.selected.pressed.icon.color | md.sys.color.on-surface |
| Toolbar vibrant pressed label color | md.comp.toolbar.vibrant.pressed.label-text.color | md.sys.color.on-primary-container |
| Toolbar vibrant selected pressed label color | md.comp.toolbar.vibrant.selected.pressed.label-text.color | md.sys.color.on-surface |

---

#### Toolbar - Floating - FAB

**Expanded**

| Name | Token | Value |
| --- | --- | --- |
| Toolbar floating FAB container height | md.comp.toolbar.floating.fab.container.height | 56dp |
| Toolbar floating FAB container width | md.comp.toolbar.floating.fab.container.width | 56dp |
| Toolbar floating FAB icon size | md.comp.toolbar.floating.fab.icon.size | 24dp |
| Toolbar floating FAB container shape | md.comp.toolbar.floating.fab.container.shape | md.sys.shape.corner.large |
| Toolbar floating FAB container elevation | md.comp.toolbar.floating.fab.container.elevation | md.sys.elevation.level1 |

**Collapsed**

| Name | Token | Value |
| --- | --- | --- |
| Toolbar floating FAB medium container height | md.comp.toolbar.floating.fab.medium.container.height | 80dp |
| Toolbar floating FAB medium container width | md.comp.toolbar.floating.fab.medium.container.width | 80dp |
| Toolbar floating FAB medium icon size | md.comp.toolbar.floating.fab.medium.icon.size | 28dp |
| Toolbar floating FAB medium container shape | md.comp.toolbar.floating.fab.medium.container.shape | md.sys.shape.corner.large-increased |
| Toolbar floating FAB medium container elevation | md.comp.toolbar.floating.fab.medium.container.elevation | md.sys.elevation.level2 |

### Color

Design tokens are used to apply color values. This requires designers to utilize values linked to tokens. During development, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![Diagram of bottom app bar indicating its color mappings.](https://lh3.googleusercontent.com/RDMrnLfQpoptezvVbHosgCQV_qq-MEVY3hKWH4U1fo8wYZLg0Zv4Z1jqiQT1FxojqUYoCEZ8lekjZ3SYJe3-vuO50wNCzsNx7lBpp6iWgqN0rQ=s0)

1. Surface container

### Measurements

![Diagram showing layout values and paddings for bottom app bar.](https://lh3.googleusercontent.com/42HaRTtyV44uEgw2rZzgGwWNqlOy1g0mCiaUjMy7iuiG2lAJ4ACu5xe9PEJgOfE2PFIJ_8TjIRqrk75Wc2YmtrtcrYklJzE3nSV8HbBbW7Y=s0)

Dimensions for size and padding of the Bottom app bar

### Common layouts

![Side by side view of bottom app bars in different configurations.](https://lh3.googleusercontent.com/JvPTixMCyejczwwssuEezKtZO-2y_RmCjTIrMEpHFu5HOAApXlYpEt-Pq3GV4Bd1LJQlgRd4O3PPpK7YpOkaQMUvEo3Sg2E1I8iLh56BNKvC=s0)

1. FAB and Icon buttons
2. No FAB and Icon buttons

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

### Standard

![4 color roles in the standard color scheme  of the floating toolbar in light and dark scheme.](https://lh3.googleusercontent.com/vnb-hvZkhHov6Q_xpnqsRpE-v1-ahJAuOOAS49Uw7K1JgYNot331UJ_viioRQnCmG5c_kqdBCgTXYkFkIfdYmd2lUUnIiqJes4VaQa_i30dvYg=s0)

1. Container for surface
2. Button that is filled (Primary, On primary)
3. Button for tonal toggling (Secondary container, On secondary container)
4. Button of standard type (Primary)

### Vibrant

![4 color roles in the vibrant color scheme of the floating toolbar in light and dark scheme.](https://lh3.googleusercontent.com/MSHjbfagavP64_aZ8he_iw3phiUh6IkZDUjRhPkoMvHcSGsAh-0j3khoUTMDeaPdCVcRwhCp9XyMVOQuvKVvIDxcYcqgTe1tZ5YBzAxchYzx=s0)

1. Container for primary
2. Button that is filled (Primary, On primary)
3. Tonal button for toggling: (Surface container, On surface)
4. Button of standard type (On primary container)

## Tokens

Moved to `toolbars.tokens.json`. The current rows are in `toolbars.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens toolbars`.

## Responsive

<!-- sources: guidelines (single-source) -->

An interface can adjust or react to circumstances like usage, device, and the user through adaptive design. [Learn more about adaptive design](https://m3.material.io/m3/pages/layout-overview/adaptive-design)

### Resizing

#### Docked

A docked toolbar must consistently cover 100% of the width of the screen.

Items within the toolbar must have equal spacing when using compact breakpoints.

Modify the spacing among controls for a more relaxed arrangement when using medium breakpoints or bigger. You can do this by:

- Place every element in the center
- Align most items to the sides, while centering a key action

![Docked toolbar with evenly spaced elements.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fma2vff01-29.png?alt=media)

In compact windows, items within a Docked toolbar must have equal spacing

![Docked toolbar with centered elements.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fma6y2uq6-30.png?alt=media)

Center every element to produce a roomy layout for breakpoints of medium size and above

![Docked toolbar with central action and some elements pushed to the edge.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fma6y2g0q-31.png?alt=media)

Position controls along the screen's perimeter to improve accessibility on tablets and to emphasize a central primary action.

Rounded corners are an option for the docked toolbar when using large screens or web. To structure numerous items, employ dividers. Use extra small buttons and reduce the height solely when vertical space is scarce.

![Docked toolbar with 15 actions for text editing on large screens, organized with dividers.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmbv5jv5l-33%20Old.png?alt=media)

For web and various large screens, toolbars that are docked may have rounded corners and be situated in diverse areas of the page

#### Floating

The size of the container must be limited to what is required for its internal elements, stopping at the 16dp margin.

Place items within an overflow menu in the trailing slot when space is insufficient. Additional actions may appear as the breakpoint grows.

To conceal additional items and maintain a compact size, you can limit the width of the floating toolbar.

![Floating toolbar in compact window with excess padding.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fma1lkstz-32.png?alt=media)

✗ **Don’t:** Avoid inserting additional room in a toolbar that exceeds what its required elements need

![Floating toolbar in expanded window class.](<https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fma1lm7ro-33%20(1).png?alt=media>)

When screens are bigger, the container is able to show additional controls prior to reaching the 16dp margin

Avoid using vertical toolbars when windows are compact. Because they occupy a large portion of the display, they can seem visually cluttered, particularly for screens featuring complex layouts.

Employ these solely if the toolbar contains a small number of controls or the screen is uncomplicated.

![Vertical toolbar in a compact window.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7xmqa2l-34.png?alt=media)

exclamation Caution In small windows, Vertical toolbars might obscure key information

### Presentation

When using larger breakpoints, you can position floating toolbars at opposite screen borders to cluster related tasks and improve accessibility. As an illustration, you might put redo and undo functions within a single toolbar, while putting select, erase, and highlight editing tools in a separate one. To make the hierarchy clearer and highlight the goal of each toolbar, use distinct styles.

![2 toolbars, each with distinct stylistic treatment and actions.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0amsqw6-29.png?alt=media)

Using several toolbars that feature varied visual styles helps establish a hierarchy and separate various types of actions.

Avoid placing several toolbars within compact windows. Screen space is usually insufficient. Use a single toolbar for every action instead.

![Multiple toolbars in a compact window.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7xmw01r-36.png?alt=media)

✗ **Don’t:** Refrain from placing several toolbars within compact windows

When breakpoints are smaller, toolbar actions on the trailing edge might hide within an overflow menu, reappearing as the size increases.

[Video: Actions at the trailing edge collapse into an overflow menu](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fma1lvic4-GM3_Adaptive_ToolBar_Guidelines_37_IA_V01.mp4?alt=media)

### Right-to-left languages

For languages that read from right to left (RTL), reverse specific elements requiring it, such as text direction and icons. Also, invert the sequence of actions when their order matters.

![Next button is on trailing edge for a LTR language.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7xmygdb-37.png?alt=media)

For LTR languages, the trailing (right) side is where the Next button is purposefully located

![Next button is now on the trailing edge, at left, for RTL language.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7xmz6n4-38.png?alt=media)

For RTL languages, flip the sequence so that Next stays at the trailing edge, which is now the left. To show mirroring, text is left untranslated.

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must enable users to perform these actions:

- Use the toolbar to find and trigger actions
- Pick a target via a menu
- Trigger a back button
- Keep toolbar options available even if content collapses or scrolls

### Interaction & style

By default, the toolbar lacks interactions. Every interaction occurs via the internal elements.

**Touch**

- A touch ripple shows up to provide interaction feedback after a user taps a toolbar icon button.

[Video: Touch: Tap](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fma798ukw-GM3_Toolbar_Accessibility_1_IA_v02.mp4?alt=media)

**Cursor**

- A visual signal indicates an element can be interacted with during the hover state.
- User feedback is displayed via a ripple when the element is clicked, regardless of whether it is inactive or active.

[Video: Cursor: Hover, Click](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fma7996zt-GM3_Toolbar_Accessibility_2_IA_v02.mp4?alt=media)

#### Initial focus

The initial interactive element receives focus.

Move between the remaining actions by pressing **Tab**.

![Navigating the top app bar using arrow or tab on a keyboard.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0anu1gy-3.png?alt=media)

Move between interactive elements by pressing Tab

![Activating actions in the top app bar using space or enter on a keyboard.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0anv4t7-4.png?alt=media)

Trigger actions by pressing Enter or Space

### Keyboard navigation

| Keys           | Actions                                    |
| -------------- | ------------------------------------------ |
| Tab or Arrows  | Move through elements that are interactive |
| Space or Enter | Trigger the element that has focus         |

#### Labeling elements

The **toolbar** role must be assigned to the toolbar container when used on web.

A general container may be used for this on mobile.

Every action within the toolbar must adhere to its own accessibility rules.

![A toolbar on web, with a “toolbar” role label.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0anynmv-5.png?alt=media)

Apply the toolbar role when on web

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Color: Updated color associations and support for dynamic color
- Elevation: Zero shadow
- Layout: The app bar container now holds the FAB and has a greater container height

![M2 bottom app bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0e7liab-2.png?alt=media)

M2: A 8dp elevation was higher for the Bottom app bar, which lacked the FAB

![M3 bottom app bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0e7mh6v-3.png?alt=media)

M3: The FAB is now inside the Bottom app bar, which features a larger container, updated colors, and lacks shadow or elevation.
