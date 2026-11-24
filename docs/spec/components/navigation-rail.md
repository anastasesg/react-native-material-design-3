---
name: navigation-rail
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in navigation-rail.rewrites.json
sources:
  - page: components/navigation-rail/overview.md
    url: https://m3.material.io/components/navigation-rail/overview
    lastmod: 2026-07-24
  - page: components/navigation-rail/guidelines.md
    url: https://m3.material.io/components/navigation-rail/guidelines
    lastmod: 2026-07-24
  - page: components/navigation-rail/specs.md
    url: https://m3.material.io/components/navigation-rail/specs
    lastmod: 2026-07-24
  - page: components/navigation-rail/accessibility.md
    url: https://m3.material.io/components/navigation-rail/accessibility
    lastmod: 2026-07-24
---

# Navigation rail

Sources: [Overview](https://m3.material.io/components/navigation-rail/overview) · [Guidelines](https://m3.material.io/components/navigation-rail/guidelines) · [Specs](https://m3.material.io/components/navigation-rail/specs) · [Accessibility](https://m3.material.io/components/navigation-rail/accessibility)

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
- Common layouts
- Baseline navigation rail
- Color
- Tokens
- Interaction states
- Responsive
- Accessibility
- M2 to M3 differences
- Deprecated tokens

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Navigation rails enable users to change UI views when using mid-sized devices.

- Deploy them for window sizes that are expanded, medium, large, or extra-large.
- They may hold between 3-7 destinations and one optional FAB.
- Maintain a consistent position for the rail across various app screens.

Employ the menu icon to switch the navigation rail between its expanded and collapsed states.

[Video: Collapsed and expanded navigation rails can transition between each other on any device, including: 1. Large or medium window size classes like tablets2. Compact window size classes like phones in portrait orientation](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmbs2h57x-GM3_Expressive_Nav-Rail_Overview_01_IA_v02.mp4?alt=media)

![Colorful, purple navigation rail shown collapsed and expanded.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fueyh1-01.png?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/NavigationRail-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/navigation-rail) | Available |
|  | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#NavigationRail(androidx.compose.ui.Modifier,androidx.compose.ui.graphics.Color,androidx.compose.ui.graphics.Color,kotlin.Function1,androidx.compose.foundation.layout.WindowInsets,kotlin.Function1)>) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/NavigationRail.md) | Available |
|  | [Android Views (MDC-Android): Expressive](https://github.com/material-components/material-components-android/blob/master/docs/components/NavigationRail.md) | Available |
|  | Web | Unavailable |
|  | Web: Expressive | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

**May 2025**

To substitute the baseline nav rail, **collapsed** and **expanded** navigation rail versions were added. The navigation drawer is intended to be replaced by the expanded nav rail. [Further details regarding M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

Naming and variants:

- Using the baseline **navigation rail** is discouraged now
- Two broader navigation rails were introduced:
  - **Collapsed:** takes the place of the baseline nav rail
  - **Expanded** : takes the place of the navigation drawer

Configurations:

- Rail expansion types:
  - Non-modal
  - Modal
- Expansion logic:
  - Shift into a collapsed navigation rail
  - Become invisible once collapsed
- Palette:
  - For vertical elements, the active label shifts from **on surface variant** to **secondary**

![A collapsed and expanded navigation rail.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fsz2c4-2.png?alt=media)

Visual consistency exists between expanded and collapsed navigation rails, allowing them to shift between states

## Variants

<!-- sources: specs (single-source) -->

![2 variants of navigation rails.](https://lh3.googleusercontent.com/iQ9mPuq7sZfsnSF_EfYMxQdypYp9K_fDEGHm0-4zuKdHXU48Kf7zItSC0hxmu3QW_ugdX67kQeQlrkgs7GzF6Kpo1FFERw1SFlVd6DCQC5gm=s0)

1. Collapsed navigation rail
2. Expanded navigation rail

### Baseline variants

You should use the collapsed navigation rail instead of the baseline navigation rail, which is not suggested anymore. [Check baseline tokens](https://m3.material.io/m3/pages/navigation-rail/specs#d4d97764-20ec-496f-a6f3-0d423940ec5a)

![Baseline navigation rail.](https://lh3.googleusercontent.com/_GDghBF084KxFoboNpBiBukL7eC9btnn0Mb6Jk_768f3C75CzUZ_lS1sJyKteHLGeR2sa__sSE-baRgcdfAxgBR3jxoUV13DucOJj2FXrDM=s0)

1. Using the baseline navigation rail is not suggested anymore

| Variant | M3 | M3 Expressive |
| --- | --- | --- |
| Collapsed navigation rail | -- | Available |
| Expanded navigation rail | -- | Available |
| Navigation rail (baseline) | Available | Not recommended., Use collapsed navigation rail. |

## Anatomy

<!-- sources: guidelines, specs (multi-source) -->

![10 elements of expanded and collapsed navigation rails.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fug0sy-05.png?alt=media)

1. Container
2. Menu (optional)
3. Floating action button (FAB) (optional)
4. Icon - active
5. Label text - active
6. Active indicator
7. Icon - inactive
8. Large badge (optional)
9. Large badge label
10. Small badge
11. Label text - inactive

### Container

Position the navigation rail at the window's leading edge. For right-to-left languages, this means the right side, while for left-to-right languages, it is the left side. You may disable the container fill to let the nav rail sit straight on the surface. If you choose this, ensure every item maintains at least 3:1 color contrast.

![Right-to-left navigation rail in Hebrew, and left-to-right navigation rail in English.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fugb5b-06.png?alt=media)

Position the navigation rail at the window's leading edge

Position the navigation rail vertically on a layout's edge at all times. Avoid horizontal placement. Instead, employ a navigation bar for horizontal navigation.

![Horizontal navigation rail on timer screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmacys6lz-07.png?alt=media)

✗ **Don’t:** Avoid placing the navigation rail in a horizontal orientation. Opt for a navigation bar instead.

You can position Navigation rail items collectively at the center or top of a layout. For tablets, center alignment improves accessibility to items. Always keep the FAB and menu icon top-aligned.

![Navigation rails with different alignments.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fuh0i5-08.png?alt=media)

Rail destination positioned at the top and centered

### Menu (optional)

Switching between **collapsed** and **expanded** navigation rails is possible via the menu button. Secondary destinations may be shown when the rail is expanded. The menu icon must be updated to indicate the rail can be collapsed while it is in the expanded state.

![Expanded and collapsed navigation rails controlled by a menu icon button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fuh7km-09.png?alt=media)

More destinations may be shown when a navigation rail expands

### Floating action button (FAB) (optional)

Positioning the FAB at the screen's upper edge is best done using the navigation rail container, which puts the primary app function over the navigation destinations. If the FAB is placed inside a different component, like the navigation rail, its default elevation must be [level 0](https://m3.material.io/m3/pages/elevation/applying-elevation) .

![Navigation rail with a FAB button at the top of the screen.](https://lh3.googleusercontent.com/oYiKoFrv-NTEJMP1NoGGpnlw0RTHmfpGWDm7KmDgeKzvpXq6tMZvMjBzUcZkXpnEK2Lb_cbeWRkwS4i4RGn1zfW0N4RcwSGVgltbcvmD6vY=s0)

✓ **Do:** Place the FAB at the top of the navigation rail

![Navigation rail with a FAB button at the bottom of the screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fuhrl8-11.png?alt=media)

✗ **Don’t:** Keep the FAB from being positioned underneath navigation items

A logo may be placed at the rail's peak, but ensure it does not look like a button. Do not employ a logo to function as a menu button for expanding the navigation rail.

![Navigation rail with Material design logo at the top of the screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fuhyto-12.png?alt=media)

exclamation Caution Be careful about putting logos inside the rail to avoid them being mistaken for a destination or an action

### Active indicator

Which page is currently visible is denoted by the active indicator.

![Navigation rail with active indicators present for the current screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fuicr9-13.png?alt=media)

✓ **Do:** Apply the active indicator solely to the page that is currently open

![Navigation rail with active indicators present for all navigation items.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fujiob-14.png?alt=media)

✗ **Don’t:** Avoid applying the active indicator to multiple navigation items simultaneously

In the expanded nav rail, the active indicator stays close to the label text. If you want a look like the baseline navigation drawer, try making the active indicator occupy the entire container. Ensure the target area consistently covers the whole width.

![Navigation rail with active indicator that hugs the text and icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fujt7v-15.png?alt=media)

In the expanded nav rail, the active indicator wraps around the contents

![Navigation rail with active indicator that is larger than the content within it.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fujxyu-16.png?alt=media)

Modify the indicator so it occupies the full container, making it look more like the baseline navigation drawer

### Icons

Icons representing the page's subject matter are required for Navigation rail items. You can find common icons at [Google Fonts](http://fonts.google.com/icons).

![Navigation rail with icons that fit the destinations, like a timer icon and label leading to a timer feature.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fuk4ze-17.png?alt=media)

The page being opened should be represented by the icons

The icon's color shifts and it becomes filled once a destination is picked. A background active indicator then shows up.

![Icons with and without an active indicator.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fukavr-18.png?alt=media)

A bolder hue, a solid icon, and an active indicator mark navigation items that are selected

### Label text

Each navigation destination needs a brief, clear label text that also helps users interpret the icon. A single word label text is mandatory for every navigation item.

![Navigation rail with clear text labels.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fukhnw-19.png?alt=media)

✓ **Do:** Create brief, easy-to-understand labels that explain where the page leads

Try to prevent long labels from wrapping. When you must, use a hyphen for lengthy words or insert a line break between words.

![Navigation rail with lengthy text labels.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fune8p-20.png?alt=media)

exclamation Caution Split extended strings across two lines of text when needed

Keep labels brief so they avoid truncation. Avoid reducing the type scale just to accommodate longer text labels.

![Navigation rail with truncated text label with ellipses. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0funlrw-21.png?alt=media)

✗ **Don’t:** Avoid using an ellipsis or truncating the label text

![Navigation rail with small text label.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0funqlw-22.png?alt=media)

✗ **Don’t:** Avoid shrinking the font size just to accommodate additional letters within a destination label

### Badges

To convey changing data like status or counts regarding a destination, badges may be added to Navigation rail icons. For compact nav rails, position the badge at the icon's top right. When using expanded nav rails, put the badge beside the label text.

![Navigation rail with badges on each icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fuomdi-23.png?alt=media)

1. A rail destination's small badge
2. A number inside a large badge
3. A large badge containing a maximum character count

### Divider (optional)

To distinguish app content from the rail, use a vertical divider. Place this divider along the rail container's border where it meets the app's content area.

![Navigation rail with divider separating it from screen content.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fuouq0-24.png?alt=media)

Using a divider helps separate the navigation rail container from different elements on the screen

![9 elements of collapsed and expanded navigation rails.](https://lh3.googleusercontent.com/zju3SaKNZtIg8oswdNqjqbU2pgzAazbfcyzRL_wo1UneMQSp9D6yIVFbPDeEtmh09MwYuYYHofz5j6DGbwBVO9cBdpqUxwJehXqI242Tz80bUg=s0)

1. Container
2. Menu (optional)
3. FAB or Extended FAB (optional)
4. Icon
5. Active indicator
6. Label text
7. Large badge (optional)
8. Large badge label (optional)
9. Small badge (optional)

## Usage

<!-- sources: guidelines (single-source) -->

A vertical layout allows the navigation rail to show a floating action button (FAB), a menu, and navigation items.

Navigation rails come in two forms, **collapsed** and **expanded**, and they switch between these states upon selecting the menu button.

### Collapsed

Positioned at the window's leading side, the **collapsed** nav rail must include 3–7 navigation items. Keep it visible.

This is suitable for desktop and tablets, or other extra large to medium breakpoints. For medium windows that have few destinations, a navigation bar might be a better choice. A navigation bar is required for compact windows.

![Collapsed navigation rail with “timer” icon on FAB.](https://lh3.googleusercontent.com/2h46aO3pI3H6sk6nAElUSXgQFeS-w8ASJc8WcVkSbZ4bM8FJoTDWdNodAqWyROvWADumQNodvIQiUGDoBjq162uNRm52qDDoSVxUvoCDeNDx=s0)

No other navigation components should be seen besides a navigation rail

### Expanded

A menu icon must always trigger the **expanded** navigation rail, which may be modal or standard. When expanded, the rail might show secondary destinations that were hidden while collapsed. Position the **standard** version next to the body content; this works well for wide windows with ample room. The **modal** version, which must be launched via a menu icon, sits on top of the body content. Choose the modal version for:

- Layouts containing high information density and restricted space
- Products featuring numerous navigation items

![Expanded navigation rail shown expanded by default and expanded over screen content.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fuf9qz-03.png?alt=media)

On bigger displays, a navigation rail might be expanded initially; alternatively, it can overlap content when screen sizes are smaller.

For immersive experiences, you can fully conceal the expanded navigation rail, making it visible only after selecting the menu icon. Do not hide the collapsed navigation rail.

![Navigation rail and hidden navigation rail with menu icon button for expansion.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fufhuq-04.png?alt=media)

You can also conceal the expanded navigation rail, making it visible solely after selecting the menu icon

## Configurations

<!-- sources: specs (single-source) -->

![Standard and modal layouts of navigation rail.](https://lh3.googleusercontent.com/Q6opw4o2Z-4QOi0ydyk2R1MLywKayfVfAMWjKN6nvzz6OZzoJOGsl_BvoY_XaQp0dSV2iH4gwgEJ0tYqAXEKQKJy1Gko4-M5s1umRBx2MaHD=s0)

1. Expanded layout: standard
2. Expanded layout: modal

| Category | Configuration | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Expanded layout | Standard (default) | [More on navigation drawers](/m3/pages/navigation-drawer/overview) | Available |
|  | Modal | [More on navigation drawers](/m3/pages/navigation-drawer/overview) | Available |
| Expanded behavior | Hide when collapsed | -- | Available |

## Placement

<!-- sources: guidelines (single-source) -->

Position the navigation rail along the window's leading edge, ensuring it stays external to all panes in adaptive layouts. Avoid putting it inside body content. If the navigation rail is concealed, the body content may occupy the leftover area, provided the menu icon remains reachable. To add another level of apparent navigation, you can employ Tabs in conjunction with a navigation rail.

[Video: Expanded navigation rails can open from menu buttons on mobile](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmapifwv9-GM3_Expressive_Nav-Rail_Guidelines_32_IA_V10.mp4?alt=media)

## Behavior

<!-- sources: guidelines (single-source) -->

### Scrolling

When moving vertically, the destinations within the navigation rail must stay fixed and in view.

[Video: Rail destinations remain fixed while on-screen content scrolls vertically](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm5v1vvd7-J%20-%20Scrolling%20RENDER%20-%202x.mp4?alt=media)

When a layout has horizontal scrolling, the rail may stay fixed or move off-screen. To indicate that content is moving behind the rail, apply elevation or include a divider.

[Video: A divider and color fill change create visual distinction between the rail and horizontally scrolling content](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0gtjndl-K%20-%20Side%20Scroll%20RENDER%20-2x_240821.mp4?alt=media)

[Video: Elevating the rail to level 1 creates visual distinction between the rail and horizontally scrolling content](<https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmbs2jj48-GM3_Expressive_Nav-Rail_Guidelines_30_IA_v01%20(1).mp4?alt=media>)

### Selection

A [top level](https://m3.material.io/m3/pages/motion-transitions/transition-patterns#f852afd2-396f-49fd-a265-5f6d96680e16) transition pattern is employed by the destination screen once a destination is tapped. Furthermore, the active indicator grows from the icon's center and the icon changes to a filled state.

[Video: Tapping a destination uses a top level transition pattern](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fvmjbe-L%20-%20NAV%20Selection%20-%20RENDER%202x_240821.mp4?alt=media)

### Back

Predictive back is an Android gesture that lets users dismiss modal components or return to a previous screen by swiping right or left.

- A preview shows the prior screen to indicate where the user is going
- The **modal expanded** navigation rail is the only one where predictive back works.

You can find components that work with this on the [gestures page](https://m3.material.io/m3/pages/gestures/).

[Video: The nav rail pops off the edge of the window during the predictive back gesture](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmapifi58-GM3_Expressive_Nav-Rail_Guidelines_PredictiveBack_IA_V02.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

![Padding and measurements for expanded and collapsed navigation rails.](https://lh3.googleusercontent.com/RTqY8bTqiMpwcsU_pJkWy9rMeFIjRoSs3m15t8w64kdPnvtTTTE6_Dklo68o5dm4vNj_CA14xM6FrVZkyBtYlf4hcPjBAMOTQ3rvBDY60BrmGw=s0)

Dimensions for Navigation rail size and padding

## Common layouts

<!-- sources: specs (single-source) -->

![4 common layouts of collapsed navigation rail.](https://lh3.googleusercontent.com/Q7TK1on1e6Srj9rXvfTaKHDKgYKSh07xaPRGq0zatThZiQkiwf-UMR1-H60g1esYikZSHRedr3h-lkPoU4ICPljobiH8pOBRjSINWIs7ANcD=s0)

![4 common layouts of expanded navigation rail.](https://lh3.googleusercontent.com/z_uzDW3EjZiO_WRnWUJem6qKFygJFreR0EX_C_F4b4gyUdaq1KV9KFpJqgJpBWstqQ1O-CdNp0N6b7mAK8Xp6CkIKHupoRyeHFQkqfLEpnI=s0)

1. A trio of navigation items
2. A menu plus three navigation items
3. A FAB plus three navigation items
4. A FAB and a menu with three navigation items

---

## Baseline navigation rail

<!-- sources: specs (single-source) -->

![8 elements of baseline navigation rail.](https://lh3.googleusercontent.com/ADBFvMHXuRRv0_6Z-N3tRHlMrh88FQQszAdMrNhAM-p2IdU_v8QQRA0cezT6n2vPpVmhQ7R8saOYcTsI1okUonFMqT8GzmCfjymxB9hHPv8=s0)

1. Container
2. Menu icon (optional)
3. Icon
4. Active indicator
5. Label text
6. Large badge label (optional)
7. Large badge (optional)
8. Badge (optional)

### Tokens & specs

#### Navigation rail (baseline)

**Enabled / Container**

| Name | Token | Value |
| --- | --- | --- |
| Navigation rail container color | md.comp.navigation-rail.container.color | md.sys.color.surface |
| Navigation rail container shape | md.comp.navigation-rail.container.shape | md.sys.shape.corner.none |
| Navigation rail container width | md.comp.navigation-rail.container.width | 80dp |
| Navigation rail container elevation | md.comp.navigation-rail.container.elevation | md.sys.elevation.level0 |

**Enabled / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Navigation rail label font | md.comp.navigation-rail.label-text.font | md.sys.typescale.label-medium.font |
| Navigation rail label line height | md.comp.navigation-rail.label-text.line-height | md.sys.typescale.label-medium.line-height |
| Navigation rail label size | md.comp.navigation-rail.label-text.size | md.sys.typescale.label-medium.size |
| Navigation rail label weight | md.comp.navigation-rail.label-text.weight | md.sys.typescale.label-medium.weight |
| Navigation rail active label weight | md.comp.navigation-rail.active.label-text.weight | md.sys.typescale.label-medium.weight.prominent |
| Navigation rail label tracking | md.comp.navigation-rail.label-text.tracking | md.sys.typescale.label-medium.tracking |
| Label text type style | md.comp.navigation-rail.label-text.type | Aa |
| Navigation rail label active text color | md.comp.navigation-rail.active.label-text.color | md.sys.color.on-surface |
| Navigation rail label inactive text color | md.comp.navigation-rail.inactive.label-text.color | md.sys.color.on-surface-variant |
| Navigation rail label font family | md.comp.navigation-rail.label-text.font-family | md.sys.typescale.label-medium.font |
| Navigation rail label font size | md.comp.navigation-rail.label-text.font-size | md.sys.typescale.label-medium.size |
| Navigation rail label letter spacing | md.comp.navigation-rail.label-text.letter-spacing | md.sys.typescale.label-medium.tracking |

**Enabled / Icon**

| Name | Token | Value |
| --- | --- | --- |
| Navigation rail icon size | md.comp.navigation-rail.icon.size | 24dp |
| Navigation rail active icon color | md.comp.navigation-rail.active.icon.color | md.sys.color.on-secondary-container |
| Navigation rail inactive icon color | md.comp.navigation-rail.inactive.icon.color | md.sys.color.on-surface-variant |
| Navigation rail menu icon color | md.comp.navigation-rail.menu.icon.color | md.sys.color.on-surface-variant |
| Navigation rail menu icon size | md.comp.navigation-rail.menu.icon.size | 24dp |

**Enabled / Active indicator**

| Name | Token | Value |
| --- | --- | --- |
| Navigation rail active indicator color | md.comp.navigation-rail.active-indicator.color | md.sys.color.secondary-container |
| Navigation rail active indicator height | md.comp.navigation-rail.active-indicator.height | 32dp |
| Navigation rail no label active indicator height | md.comp.navigation-rail.no-label.active-indicator.height | 56dp |
| Navigation rail active indicator shape | md.comp.navigation-rail.active-indicator.shape | md.sys.shape.corner.full |
| Navigation rail no label active indicator shape | md.comp.navigation-rail.no-label.active-indicator.shape | md.sys.shape.corner.full |
| Navigation rail active indicator width | md.comp.navigation-rail.active-indicator.width | 56dp |

**Hovered / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Navigation rail active hover label text color | md.comp.navigation-rail.active.hover.label-text.color | md.sys.color.on-surface |
| Navigation rail inactive hover label text color | md.comp.navigation-rail.inactive.hover.label-text.color | md.sys.color.on-surface |

**Hovered / State layer**

| Name | Token | Value |
| --- | --- | --- |
| Navigation rail active hover state layer color | md.comp.navigation-rail.active.hover.state-layer.color | md.sys.color.on-surface |
| Navigation rail inactive hover state layer color | md.comp.navigation-rail.inactive.hover.state-layer.color | md.sys.color.on-surface |
| Navigation rail hover state layer opacity | md.comp.navigation-rail.hover.state-layer.opacity | md.sys.state.hover.state-layer-opacity |
| Navigation rail menu hover state layer color | md.comp.navigation-rail.menu.hover.state-layer.color | md.sys.color.on-surface |
| Navigation rail menu hover state layer opacity | md.comp.navigation-rail.menu.hover.state-layer.opacity | md.sys.state.hover.state-layer-opacity |

**Hovered / Icon**

| Name | Token | Value |
| --- | --- | --- |
| Navigation rail active hover icon color | md.comp.navigation-rail.active.hover.icon.color | md.sys.color.on-secondary-container |
| Navigation rail inactive hover icon color | md.comp.navigation-rail.inactive.hover.icon.color | md.sys.color.on-surface |
| Navigation rail menu hover icon color | md.comp.navigation-rail.menu.hover.icon.color | md.sys.color.on-surface |

**Focused / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Navigation rail focus label text color | md.comp.navigation-rail.active.focus.label-text.color | md.sys.color.on-surface |
| Navigation rail inactive focus label text color | md.comp.navigation-rail.inactive.focus.label-text.color | md.sys.color.on-surface |

**Focused / State layer**

| Name | Token | Value |
| --- | --- | --- |
| Navigation rail active focus state layer color | md.comp.navigation-rail.active.focus.state-layer.color | md.sys.color.on-surface |
| Navigation rail inactive focus state layer color | md.comp.navigation-rail.inactive.focus.state-layer.color | md.sys.color.on-surface |
| Navigation rail active focus state layer color | md.comp.navigation-rail.focus.state-layer.opacity | md.sys.state.focus.state-layer-opacity |
| Navigation rail menu focus state layer color | md.comp.navigation-rail.menu.focus.state-layer.color | md.sys.color.on-surface |
| Navigation rail menu focus state layer opacity | md.comp.navigation-rail.menu.focus.state-layer.opacity | md.sys.state.focus.state-layer-opacity |

**Focused / Icon**

| Name | Token | Value |
| --- | --- | --- |
| Navigation rail active focus icon color | md.comp.navigation-rail.active.focus.icon.color | md.sys.color.on-secondary-container |
| Navigation rail inactive focus icon color | md.comp.navigation-rail.inactive.focus.icon.color | md.sys.color.on-surface |
| Navigation rail menu focus icon color | md.comp.navigation-rail.menu.focus.icon.color | md.sys.color.on-surface |

**Pressed (ripple) / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Navigation rail active pressed label text color | md.comp.navigation-rail.active.pressed.label-text.color | md.sys.color.on-surface |
| Navigation rail inactive pressed label text color | md.comp.navigation-rail.inactive.pressed.label-text.color | md.sys.color.on-surface |

**Pressed (ripple) / State layer**

| Name | Token | Value |
| --- | --- | --- |
| Navigation rail active pressed state layer color | md.comp.navigation-rail.active.pressed.state-layer.color | md.sys.color.on-surface |
| Navigation rail inactive pressed state layer color | md.comp.navigation-rail.inactive.pressed.state-layer.color | md.sys.color.on-surface |
| Navigation rail pressed state layer opacity | md.comp.navigation-rail.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |
| Navigation rail menu pressed state layer color | md.comp.navigation-rail.menu.pressed.state-layer.color | md.sys.color.on-surface |
| Navigation rail menu pressed state layer opacity | md.comp.navigation-rail.menu.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |

**Pressed (ripple) / Icon**

| Name | Token | Value |
| --- | --- | --- |
| Navigation rail active pressed icon color | md.comp.navigation-rail.active.pressed.icon.color | md.sys.color.on-secondary-container |
| Navigation rail inactive pressed icon color | md.comp.navigation-rail.inactive.pressed.icon.color | md.sys.color.on-surface |
| Navigation rail menu pressed icon color | md.comp.navigation-rail.menu.pressed.icon.color | md.sys.color.on-surface |

---

#### Nav rail item - Horizontal

| Name | Token | Value |
| --- | --- | --- |
| Nav rail item horizontal label text | md.comp.nav-rail.item.horizontal.label-text.font | md.sys.typescale.label-large |
| Nav rail item horizontal active indicator height | md.comp.nav-rail.item.horizontal.active-indicator.height | 56dp |
| Nav rail item horizontal full width leading space | md.comp.nav-rail.item.horizontal.full-width.leading-space | md.sys.measurement.space200 |
| Nav rail item horizontal full width trailing space | md.comp.nav-rail.item.horizontal.full-width.trailing-space | md.sys.measurement.space200 |
| Nav rail item horizontal icon-label-space | md.comp.nav-rail.item.horizontal.icon-label-space | md.sys.measurement.space100 |

---

#### Nav rail item - Common

| Name | Token | Value |
| --- | --- | --- |
| Nav rail item icon size | md.comp.nav-rail.item.icon.size | 24dp |
| Nav rail item active indicator shape | md.comp.nav-rail.item.active-indicator.shape | md.sys.shape.corner.full |
| Nav rail item active indicator leading space | md.comp.nav-rail.item.active-indicator.leading-space | md.sys.measurement.space200 |
| Nav rail item active indicator icon label space | md.comp.nav-rail.item.active-indicator.icon-label-space | md.sys.measurement.space100 |
| Nav rail item active indicator trailing space | md.comp.nav-rail.item.active-indicator.trailing-space | md.sys.measurement.space200 |
| Nav rail item container height | md.comp.nav-rail.item.container.height | 64dp |
| Nav rail item short container height | md.comp.nav-rail.item.short.container.height | 56dp |
| Nav rail item container shape | md.comp.nav-rail.item.container.shape | md.sys.shape.corner.none |
| Nav rail item container vertical space | md.comp.nav-rail.item.container.vertical-space | md.sys.measurement.space75 |
| Nav rail item header space minimum | md.comp.nav-rail.item.header-space-minimum | md.sys.measurement.space500 |

---

#### Nav rail - Common

**Enabled**

| Name | Token | Value |
| --- | --- | --- |
| Nav rail item active indicator color | md.comp.nav-rail.item.active.indicator.color | md.sys.color.secondary-container |
| Nav rail item active label text color | md.comp.nav-rail.item.active.label-text.color | md.sys.color.secondary |
| Nav rail item inactive label text color | md.comp.nav-rail.item.inactive.label-text.color | md.sys.color.on-surface-variant |
| Nav rail item active icon color | md.comp.nav-rail.item.active.icon.color | md.sys.color.on-secondary-container |
| Nav rail item inactive icon color | md.comp.nav-rail.item.inactive.icon.color | md.sys.color.on-surface-variant |

**Hovered**

| Name | Token | Value |
| --- | --- | --- |
| Nav rail item active hovered state layer color | md.comp.nav-rail.item.active.hovered.state-layer.color | md.sys.color.on-secondary-container |
| Nav rail item active hovered state layer opacity | md.comp.nav-rail.item.active.hovered.state-layer.opacity | md.sys.state.hover.state-layer-opacity |
| Nav rail item inactive hovered state layer color | md.comp.nav-rail.item.inactive.hovered.state-layer.color | md.sys.color.on-secondary-container |

**Focused**

| Name | Token | Value |
| --- | --- | --- |
| Nav rail item active focused state layer color | md.comp.nav-rail.item.active.focused.state-layer.color | md.sys.color.on-secondary-container |
| Nav rail item active focused state layer opacity | md.comp.nav-rail.item.active.focused.state-layer.opacity | md.sys.state.focus.state-layer-opacity |
| Nav rail item inactive focused state layer color | md.comp.nav-rail.item.inactive.focused.state-layer.color | md.sys.color.on-secondary-container |

**Pressed**

| Name | Token | Value |
| --- | --- | --- |
| Nav rail item active pressed state layer color | md.comp.nav-rail.item.active.pressed.state-layer.color | md.sys.color.on-secondary-container |
| Nav rail item active pressed state layer opacity | md.comp.nav-rail.item.active.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |
| Nav rail item inactive pressed state layer color | md.comp.nav-rail.item.inactive.pressed.state-layer.color | md.sys.color.on-secondary-container |

---

#### Nav rail - Collapsed

| Name | Token | Value |
| --- | --- | --- |
| Nav rail collapsed container width | md.comp.nav-rail.collapsed.container.width | 96dp |
| Nav rail collapsed narrow container width | md.comp.nav-rail.collapsed.narrow.container.width | 80dp |
| Nav rail collapsed container elevation | md.comp.nav-rail.collapsed.container.elevation | md.sys.elevation.level0 |
| Nav rail collapsed container shape | md.comp.nav-rail.collapsed.container.shape | md.sys.shape.corner.none |
| Nav rail collapsed container color | md.comp.nav-rail.collapsed.container.color | md.sys.color.surface |
| Nav rail collapsed item vertical space | md.comp.nav-rail.collapsed.item.vertical-space | md.sys.measurement.space50 |
| Nav rail collapsed item top space | md.comp.nav-rail.collapsed.top-space | 44dp |

---

#### Nav rail - Expanded

| Name | Token | Value |
| --- | --- | --- |
| Nav rail expanded container width minimum | md.comp.nav-rail.expanded.container.width.minimum | 220dp |
| Nav rail expanded container width maximum | md.comp.nav-rail.expanded.container.width.maximum | 360dp |
| Nav rail expanded top space | md.comp.nav-rail.expanded.top-space | 44dp |
| Nav rail expanded container elevation | md.comp.nav-rail.expanded.container.elevation | md.sys.elevation.level0 |
| Nav rail expanded modal container elevation | md.comp.nav-rail.expanded.modal.container.elevation | md.sys.elevation.level2 |
| Nav rail expanded container color | md.comp.nav-rail.expanded.container.color | md.sys.color.surface |
| Nav rail expanded modal container color | md.comp.nav-rail.expanded.modal.container.color | md.sys.color.surface-container |
| Nav rail expanded container shape | md.comp.nav-rail.expanded.container.shape | md.sys.shape.corner.none |
| Nav rail expanded modal container shape | md.comp.nav-rail.expanded.modal.container.shape | md.sys.shape.corner.large |
| Nav rail expanded between item space | md.comp.nav-rail.expanded.between-item-space | 0dp |
| Nav rail expanded vertical trailing space | md.comp.nav-rail.expanded.vertical.trailing-space | 20dp |

---

#### Nav rail item - Vertical

| Name | Token | Value |
| --- | --- | --- |
| Nav rail item vertical active indicator height | md.comp.nav-rail.item.vertical.active-indicator.height | 32dp |
| Nav rail item vertical active indicator width | md.comp.nav-rail.item.vertical.active-indicator.width | 56dp |
| Nav rail item vertical label text | md.comp.nav-rail.item.vertical.label-text.font | md.sys.typescale.label-medium |
| Nav rail item vertical icon label space | md.comp.nav-rail.item.vertical.icon-label-space | md.sys.measurement.space50 |
| Nav rail item vertical icon leading-space | md.comp.nav-rail.item.vertical.leading-space | md.sys.measurement.space200 |
| Nav rail item vertical icon trailing space | md.comp.nav-rail.item.vertical.trailing-space | md.sys.measurement.space200 |

### Color

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![8 color roles of baseline navigation rail.](https://lh3.googleusercontent.com/bYdm_ngSm_bDBlh7cCiignDkbte5hHytBrpjYGp_9BfBLH1hF2zPxV-Oqdm6nn8fSHRROojsHBUwN5etdowcM8IHoq2XH1Qy7rRFtshsl5ca=s0)

1. On secondary container
2. Secondary container
3. On surface
4. On surface variant
5. On surface variant
6. Error
7. On error
8. Error

### States

Visual cues called states convey the current condition of an interactive element or component.

![8 states of baseline navigation rail.](https://lh3.googleusercontent.com/q4Ce0kmHkUU63AUNns9xbrnQx2UlJBT9dfmW-RzlP1iM5biz8sOwR4G7BU8pEmGTbMSy2nnmyYzPFBNwQdyM6b8tJ20dhgkmDEF86WcUpVE=s0)

1. Enabled (on active destination)
2. Hovered (on active destination)
3. Focused (on active destination)
4. Pressed (on active destination)
5. Enabled (on inactive destination)
6. Hovered (on inactive destination)
7. Focused (on inactive destination)
8. Pressed (on inactive destination)

### Measurements

![Baseline nav rail size measurements.](https://lh3.googleusercontent.com/PsBusqTr-OE5bCxYRV_i7_t-UpABd6wh-bbKu-mzMDv5-O3eoKvh-B144jLbqI5sf4B63G0hAv5k0m_hf7qTNA6ktxvfRVdk0cILpP3kghqk=s0)

Dimensions for the Navigation rail

![Baseline nav rail padding and margin measurements.](https://lh3.googleusercontent.com/HCDSa0-MhFtUTT-jj2x4OG8rghWPku3boxc3_KKZzParDgXb2n-nNyXxh-eq8DyOgLXlqmxFHoc2sShKRMWf8m2DKVLHdtpCfsY9_7GGTFA=s0)

Dimensions for Navigation rail margins and padding

### Configurations

Typical ways to organize components inside a navigation rail.

![5 configurations of the baseline navigation rail.](https://lh3.googleusercontent.com/0ArxFOIUj1oF4bmcdt98kcylfvstmfHlWXRI2sVpFC5UG246qn6yr4185ERKim5I5IYDjTqDnWX_fMqGE_nrXr_7dJj5H7sCznQWP5SfkX4h=s0)

1. Including a menu
2. Including a FAB
3. Featuring a FAB and menu, but no labels
4. Text labels for every destination
5. Featuring a menu, FAB, and text labels for every destination

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This implies that designers utilize color values linked to tokens, while developers use tokens that point to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![Color roles of 9 elements of collapsed and expanded navigation rails in light and dark color schemes.](https://lh3.googleusercontent.com/d3PlE8MkpZrvAvwFNjnOiUQXi8R7ep0qmhurwSRvAq_yf3Eb44NIbzr78sGxD1gNgCLxhWdlVv_Mti8eRMPEi3Nn0WQRUnjZNO_XRFQt6Yan=s0)

1. Surface container (optional)
2. On secondary container
3. Secondary container
4. Secondary (vertical), On secondary container (horizontal)
5. On surface variant
6. On surface variant
7. Error
8. On error
9. Error

## Tokens

Moved to `navigation-rail.tokens.json`. The current rows are in `navigation-rail.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens navigation-rail`.

## Interaction states

<!-- sources: specs (single-source) -->

Visual cues called states convey the current condition of an interactive element or component. Regardless of whether the item container fits its content, the target area for a navigation item consistently covers the entire width of the nav rail.

![4 states of collapsed navigation rails.](https://lh3.googleusercontent.com/1IxCo2XIMga54ROSNhrWET0gIRcndin6fwUN_DdJMu2VZ4PFpdW1-c-vio2nIOXxmj3p_tGkbBc1N0KGdzg6iuqMCS1_ZsgFG1FfzS6Fppk=s0)

![4 states of expanded navigation rails.](https://lh3.googleusercontent.com/uvOYTNSaWtfWdqdoR0tVR9eCjmd4f-AEfdMVEacZJc0VwURGK8_8FeAvzOY4Kr3sV9YzZfIF-gguMC8haBwaeJB7tgykjwBvSFhlQtuC4AzahA=s0)

1. Enabled
2. Hovered
3. Focused
4. Pressed

## Responsive

<!-- sources: guidelines (single-source) -->

Refer to [adaptive design](https://m3.material.io/m3/pages/layout-overview/adaptive-design/) for further details.

### Resizing

A navigation rail may change into a navigation bar during a transition from a large screen to a small screen, offering identical rapid entry via a layout better suited for compact displays. Avoid employing both the navigation bar and navigation rail at once.

Employ navigation rails exclusively on medium breakpoints or bigger. Avoid the navigation bar. When destinations exceed five, a modal expanded nav rail is a better option.

**Compact:** Because of limited room, avoid employing a standard navigation rail in compact layouts. Opt for a navigation bar instead.

**Medium:** Opt for a navigation rail, particularly when you value a constant vertical menu more than expanding the area for vertical content.

**Expanded to extra-large:** Opt for a navigation rail instead of a navigation bar. When deciding between modal and standard, take into account the quantity of destinations and the horizontal space provided.

![Navigation bar on a phone screen and navigation rail on a tablet screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fupcvd-26.png?alt=media)

Employ a navigation rail for larger displays, but utilize a navigation bar on smaller devices.

### Presentation

Page elements must resize themselves when a navigation rail changes from collapsed to expanded. Simultaneously, the navigation rail's internal items grow to occupy the area. An extended FAB, for instance, should replace the FAB. A nav rail in its expanded state can display additional destinations.

[Video: Use a standard expanded rail when there are secondary destinations or actions that have lower priority than the main navigation items](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalqalnw-GM3_Expressive_Nav-Rail_Guidelines_27_IA_V07.mp4?alt=media)

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must enable users to perform these actions:

- Move from one navigation destination to another
- Pick a specific navigation destination out of a group
- Receive suitable responses depending on the kind of input

### Interaction & style

The active indicator shows up once a navigation item is pressed, giving the user this signal that it has been picked:

- An indicator is traversed by a ripple
- The filled version of the icon replaces the outlined one
- Both the text and icon shift in color

The hover state is shown during a hover, which gives a visual signal that the target can be interacted with.

![Colorful, purple navigation rail shown collapsed and expanded.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0guemtv-01-static.png?alt=media)

Touch: Tap

![Tap indicator on a collapsed nav rail.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0guep9g-02-static.png?alt=media)

Pointer: Hover, Click

Although the active indicator appears to cling to the content, the touch zone for expanded navigation rails covers the entire container width.

![Touch indicator on a nav rail.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0gud02c-03-static.png?alt=media)

Touch: Tap

For destinations that are active, employ a filled icon, while outlined icons should represent those that are inactive. Ensure that the colors of both active and inactive icons provide enough contrast relative to the container.

![Navigation rail with filled element.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fut28q-04.png?alt=media)

✓ **Do:** To maintain correct emphasis and contrast for the active destination, employ the default color scheme.

![Nav rail with multiple navigation destinations and multi-colored contrast.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fut791-05.png?alt=media)

✗ **Don’t:** Avoid employing low-contrast hues or exceeding two colors for destinations within the navigation rail. Doing so complicates the identification of active items.

Employ the semibold icon weight when a filled style is unavailable for an icon.

![Icon button with semibold weight, without filled options.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2kvazns-09.png?alt=media)

When active, a semibold weight is required for icons lacking a filled option

#### Text scaling and truncation

Navigation rail items must expand in height to fit increased label sizes when a user enables larger text on their device, though the default padding remains. Text that has been scaled may wrap within these navigation items.

Keep the entire label seen on the display at text sizing of 2x or less for accessibility. Truncation may occur if the size exceeds this.

![Nav rail with text scaled to 1.5x size. All labels are on one line.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm36brxfu-04.png?alt=media)

Text with a 1.5 scale

![Nav rail with text scaled to 2x size. Some labels wrap to two lines.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm36bs1jw-05.png?alt=media)

Text enlarged by 2x

#### Initial focus

The first focusable element, such as the first navigation item, the FAB, or the menu, receives initial focus. A person uses **Tab** to move from the menu or FAB toward the navigation items. Then, **Arrows** or **Tab** allow for movement among those items.

![Arrows help people move between pages.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0futkj8-07.png?alt=media)

Navigate through items by utilizing arrows

![Space/enter help people choose a navigation destination.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0futowb-08.png?alt=media)

Press Space or Enter for activating the navigation item that has focus

#### Visual indicators

The current navigation state is primarily indicated by icons. To create a distinction, employ a filled icon for the active destination and outlined icons for those not selected.

![Nav bar with an active, filled icon button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0futxf6-09.png?alt=media)

✓ **Do:** To distinguish the active navigation item from those that are inactive, employ a filled icon variant.

![Selected navigation item without filled icon style.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fv1bxc-10.png?alt=media)

✗ **Don’t:** Refrain from applying an identical unfilled icon style to items regardless of whether they are selected or unselected, as this removes a critical visual feedback cue

### Keyboard navigation

| Keys          | Actions                                    |
| ------------- | ------------------------------------------ |
| Tab / Arrows  | Move through elements that are interactive |
| Space / Enter | Chooses a clickable item                   |

### Labeling elements

Usually, the text label next to a navigation item matches its accessibility label. If the displayed UI text lacks clarity, the accessibility label should provide more detail. For instance, if a navigation item is marked **Recent**, its accessibility label could include extra context to explain where it leads. Note: The role is not spoken and a more detailed accessibility label cannot be used on Android Views (MDC-Android).

![“Maps” is both the icon label text and the accessibility label.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fuvxlx-11.png?alt=media)

Although the displayed label says Recent, the accessibility label for this switch explains its purpose: Recent images

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Functionality: Predictive back interaction
- Palette: Updated color mappings and support for dynamic color
- Statuses: A contrasting color pill shape may mark the active destination

![M2 navigation rail with 1 colored and filled icon showing the active state and 3 inactive icons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dtdapc-3.png?alt=media)

M2: To indicate the current destination, the navigation rail employs fill, weight, and icon color.

![M3 navigation rail with 1 icon surrounded by a pill shape in contrasting color to show the active state.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fszcgl-4.png?alt=media)

M3: To show the current destination, the navigation rail employs an active indicator with a pill shape.

