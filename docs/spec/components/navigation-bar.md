---
name: navigation-bar
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in navigation-bar.rewrites.json
sources:
  - page: components/navigation-bar/overview.md
    url: https://m3.material.io/components/navigation-bar/overview
    lastmod: 2026-07-28
  - page: components/navigation-bar/guidelines.md
    url: https://m3.material.io/components/navigation-bar/guidelines
    lastmod: 2026-07-28
  - page: components/navigation-bar/specs.md
    url: https://m3.material.io/components/navigation-bar/specs
    lastmod: 2026-07-28
  - page: components/navigation-bar/accessibility.md
    url: https://m3.material.io/components/navigation-bar/accessibility
    lastmod: 2026-07-28
---

# Navigation bar

Sources: [Overview](https://m3.material.io/components/navigation-bar/overview) · [Guidelines](https://m3.material.io/components/navigation-bar/guidelines) · [Specs](https://m3.material.io/components/navigation-bar/specs) · [Accessibility](https://m3.material.io/components/navigation-bar/accessibility)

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
- Baseline navigation bar
- Color
- Tokens
- Interaction states
- Responsive
- Accessibility
- Visual indicators
- M2 to M3 differences
- Deprecated tokens

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Navigation bars enable users to toggle between UI views on devices with medium or compact window sizes. These components adapt to various breakpoints and should hold between three and five destinations of equivalent significance. Such destinations must remain consistent and not vary across the screens of an app.

![Two navigation bars of different widths with 4 destinations.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fodjau-01.png?alt=media)

![A nav bar with vertical items in a compact window, and horizontal items in a medium window.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalqgvk7-01.png?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/NavigationBar-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/navigation-bar) | Available |
|  | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#NavigationBar(androidx.compose.ui.Modifier,androidx.compose.ui.graphics.Color,androidx.compose.ui.graphics.Color,androidx.compose.ui.unit.Dp,androidx.compose.foundation.layout.WindowInsets,kotlin.Function1)>) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/BottomNavigation.md) | Available |
|  | [Android Views (MDC-Android): Expressive](https://github.com/material-components/material-components-android/blob/master/docs/components/BottomNavigation.md) | Available |
|  | Web | Unavailable |
|  | Web: Expressive | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

**May 2025**

To substitute the baseline navigation bar, a versatile new navigation bar was added. It features a reduced height and allows for horizontal navigation items when used in medium windows. [Further details about M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

Naming and variants:

- The baseline navigation bar is not suggested anymore
- A **flexible** navigation bar was introduced
  - Reduced height
  - Compatible with medium window sizes using horizontal navigation items

Color:

- The **secondary** token now replaces **on-surface-variant** for the active label

![Navigation bar in M3 Expressive. It’s shorter than the baseline nav bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmae7qe43-02.png?alt=media)

For medium windows, the flexible navigation bar provides a more compact height and supports horizontal nav items.

## Variants

<!-- sources: specs (single-source) -->

![The recommended flexible navigation bar.](https://lh3.googleusercontent.com/UvjUYsyF9gAgVOmfiC9h3zFaS-jU0wYws-HjqFyeiABhm3ubP8ZtHn__4wPEPmw3eR3D4C4O6sUeHVmdJ_IX9zTrzi1GmuiTUcQlauA2Fs-B=s0)

1. Flexible navigation bar

### Baseline variants

You should use the flexible nav bar instead of the baseline nav bar, as the latter is not suggested anymore. The flexible nav bar is more compact and allows for horizontal navigation items when windows are medium. [Check baseline nav bar specs](https://m3.material.io/m3/pages/navigation-bar/specs#46dc2521-acf0-44e3-bbc0-78dc225b9749)

![1 baseline navigation bar.](https://lh3.googleusercontent.com/PmEPtOw84s8SQu9KJJ0EX-gTgEL5PDGneaQfz9OVdFSXWjLd7P41B6qpIiWnAOuSfGl7JnCQOqa3Lfx8hZfXRG7HzJJNam-HCDFV1lfKvLlw=s0)

1. Navigation bar (not recommended)

| Variant | M3 | M3 Expressive |
| --- | --- | --- |
| Flexible navigation bar | -- | Available |
| Navigation bar | Available | Not recommended., Use flexible navigation bar. |

## Anatomy

<!-- sources: guidelines, specs (multi-source) -->

![6 elements of the nav bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm3t918of-10.png?alt=media)

1. Container
2. Icon
3. Label text
4. Active indicator
5. Large badge (optional)
6. Small badge (optional)

### Container

Position the container at the product's base, ensuring it covers the entire window width. Within this container, navigation items are aligned to the center. A color fill is used for the container to distinguish it from different content.

![The nav bar at the bottom of a medium window has a color fill to differentiate from the background.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm3t91cku-11.png?alt=media)

Every element is contained within the navigation bar container

### Navigation items

Each destination's components—the active indicator, label text, and icon—are contained within navigation items. These may be **horizontal**, placing the text and icon side by side within the indicator, or **vertical**, where the indicator and icon sit above the text. Medium windows are ideal for horizontal items, while compact windows suit vertical items better. Outer margins are used to center horizontal items inside the nav bar.

![The nav bar in a medium window with padding on each side.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm3t91mur-12.png?alt=media)

Segments of identical width make up the navigation bar, which features padding away from the window edge

### Icons

Icons representing the page content are required for Navigation rail items. Explore [common icons](https://fonts.google.com/icons). For the current destination, employ a filled icon, while using outlined icons for those that are inactive. When a filled variant is unavailable, use a **semibold** weight for that icon.

![An active nav item with a filled icon compared to inactive items with outlined icons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fp9y48-13.png?alt=media)

✓ **Do:** Employ filled icons for an active navigation item

![An active nav item with a semibold icon compared to inactive items with outlined icons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fpa2te-14.png?alt=media)

exclamation Caution When a filled icon variant cannot be found, you must raise the icon’s weight

A contrast ratio of at least 3:1 is required between the container and icons that are inactive or active.

![4 nav items that are each different colors with low contrast with the background.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalqnpkt-15-dont.png?alt=media)

✗ **Don’t:** Avoid employing low-contrast or numerous colors within a navigation bar; such choices hinder a user's ability to identify the active item or move between destinations.

### Active indicator

An active indicator identifies the nav bar page that is presently visible.

![The current page in a nav bar has an active indicator.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalqo0n5-16-do.png?alt=media)

✓ **Do:** Apply the active indicator solely to the destination that is active

![All items in a nav bar have active indicators.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalqo7ag-17-dont.png?alt=media)

✗ **Don’t:** Avoid applying the active indicator to multiple destinations simultaneously

### Label text

Each navigation destination needs a brief, clear label text that also helps users interpret the icon. Every item in the navigation must have this text, which should consist of 1-2 words.

![A nav bar on a music app with clearly labelled destinations: home, browse, radio, library.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fpamvs-18.png?alt=media)

Keep label text concise and easy to understand

![A nav bar with 1-word labels for each page.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalqoweq-19-do.png?alt=media)

✓ **Do:** Employ concise text labels for clarifying a destination's intent

![A nav bar with “Music catalog” for a label. The label is truncated.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalqp27c-20-dont.png?alt=media)

✗ **Don’t:** Avoid using truncation or wrapping for text, since this might hinder label comprehension

![A nav bar with “Music catalog” for a label. The label is a smaller size to make the text fit.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalqpu1t-21-dont.png?alt=media)

✗ **Don’t:** Avoid reducing the size of extended text to make it fit one line

### Badges (optional)

Destination icons within Navigation bars may feature badges positioned at their top right. These badges are capable of showing changing data, like a count of fresh messages.

![A nav bar with a destination called “Go” with a small badge and one called “Saved” with a large badge saying “3.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalqqg5m-22.png?alt=media)

To signal an update, employ a small badge; for the quantity of updates, utilize a large badge.

![Horizontal nav items with the badges in the same place of the icon as vertical nav items.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalqqlk1-23.png?alt=media)

In navigation items, whether horizontal or vertical, badges are placed over the icon

![Seven elements of the navigation bar.](https://lh3.googleusercontent.com/NkOIeqvJB7WxPg28DI-4uEHBrBfN38qDD2CWuX-NM2tTrxYwRknjdhOMzMCD1D9d65WN-Lzfo1Zg_B3G8Zk7pjT7Os-D2EfYGXQPDxawqpA=s0)

1. Container
2. Icon
3. Label text
4. Active indicator
5. Small badge (optional)
6. Large badge (optional)
7. Large badge label

## Usage

<!-- sources: guidelines (single-source) -->

Three to five destinations are accessible via Navigation bars. For ease of use, the nav bar is located at the window bottom.

An icon and label text identify every destination. A single navigation destination remains active at all times.

Users reach the navigation destination linked to a navigation bar icon by focusing on it or tapping it.

![A nav bar for a music app with 4 destinations: Home, Browse, Radio, Library, It’s in a compact window.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalnqdza-02.png?alt=media)

Three to five destinations are possible for Navigation bars

Employ Navigation bars when you need to:

- Between three and five primary product pages
- Exclusively for tablet or mobile

Avoid employing Navigation bars to reach individual tasks, like checking a single email.

![A nav bar for a music app with 4 destinations: Home, Browse, Radio, Library. It’s in a medium window.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalqhln7-03.png?alt=media)

For tablet or mobile devices, employ navigation bars to reach top-level destinations

Items for navigation may be arranged **horizontally** or **vertically**.

- For small screens, such as mobile, employ vertical items
- For medium screens, such as tablets, employ horizontal items

![A nav bar with vertical items in a compact window, and horizontal items in a medium window.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalqhs7x-04.png?alt=media)

Compact windows are ideal for vertical navigation items. Medium windows are better suited for horizontal items.

Avoid a navigation bar if your product has more than five navigation items, as space for translated text might be lacking and elements could overlap. You should instead think about utilizing tabs for grouping related content on a page, or tucking the navigation away in a menu icon via a modal expanded navigation rail.

![A nav bar with 7 items in a compact window.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalqi614-05-don't.png?alt=media)

✗ **Don’t:** Limit the number of navigation items within a navigation bar to no more than five

![A nav bar with no labels for each page item.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalqimzs-06-dont.png?alt=media)

✗ **Don’t:** Avoid deleting labels for navigation items

![A nav bar with 2 page items.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalqir51-07-dont.png?alt=media)

✗ **Don’t:** Avoid employing a navigation bar when you have less than three destinations. Use tabs as an alternative.

![A nav bar is on the Library page of a music app. Tabs at the top of the page have secondary navigation for playlists, artists, albums, and songs.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fp4omq-08.png?alt=media)

Employ navigation to separate different pages and tabs to organize connected material on a single page

![Nav bar using horizontal items in a compact window. The items are too wide and flow off screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fp4ti0-09.png?alt=media)

✗ **Don’t:** Keep Navigation bar destinations in static spots. Avoid moving them or allowing them to scroll.

## Configurations

<!-- sources: specs (single-source) -->

Vertical items are utilized by navigation bars within compact windows. For medium windows, navigation bars ought to employ horizontal items.

![Two size configurations for navigation bar and items.](https://lh3.googleusercontent.com/p7YCl5pH99g_eM4-BCFHmEgxIdJxmb5UuE-CUwR8M9OjjPkNJpYAwQPZTAxamQBoiRr25F23T4mxDVNRUG3kESL--vZihbUkQWN04W9DAFiH=s0)

1. Vertical navigation items
2. Horizontal navigation items

| Category               | Configuration      | M3        | M3 Expressive |
| ---------------------- | ------------------ | --------- | ------------- |
| Navigation item layout | Vertical (default) | Available | Available     |
|                        | Horizontal         | --        | Available     |

![3 configurations of the baseline navigation bar.](https://lh3.googleusercontent.com/ALYNjmr0KKRFb33P4hKrUxeXha7V6L7eyz_izrbW4nGMgFfZtYjbLa7cHF3mxpWOr4TiAswFklndquusmv_dRJsruNjzu4ZSh7WgBrOCWDQ=s0)

1. 3 destinations
2. 4 destinations
3. 5 destinations

## Placement

<!-- sources: guidelines (single-source) -->

Position the floating action button (FAB) on top of the navigation bar. The window's base always contains the nav bars.

![The FAB should be right-aligned above the navigation bar](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalqqsyh-24-do.png?alt=media)

✓ **Do:** Position the FAB on the right side, situated over the navigation bar

![A mobile page with a FAB overlapping a nav bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalqqy0m-25-dont.png?alt=media)

✗ **Don’t:** Avoid placing a FAB over the navigation bar

Elements like navigation drawers, bottom sheets, dialogs, the on-screen keyboard, or other components required for a flow may briefly hide Navigation bars. No screen should have them blocked in a permanent way.

[Video: The search feature of the screen triggers the on-screen keyboard, temporarily covering the bottom navigation bar until the search flow is completed](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalo9ujs-GM3_Expressive_NavBar_Guidelines_26_IA_v01.mp4?alt=media)

## Behavior

<!-- sources: guidelines (single-source) -->

### Navigation

If a user picks a navigation bar item that isn't active, the app moves to the screen of that destination via a [top level](https://m3.material.io/m3/pages/motion-transitions/transition-patterns#f852afd2-396f-49fd-a265-5f6d96680e16) transition style. The system may either restore the previous state or return to the initial view.

1. **Preserve state** : The current tab, scroll position, and in-line search status are restored if a user previously visited this destination.
2. **Reset state** : Tab selection, scroll position, and in-line search, along with all other previous user interactions, are cleared.

Select the functionality most appropriate for the user and product requirements. As an illustration, a program needing constant transitions among areas ought to maintain the state of every section.

[Video: After selecting an item on the bottom navigation bar, the app navigates to that destination’s screen](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fpu2iy-C%20-%20Switch%20Destination%20-%20RENDER%202x_240821.mp4?alt=media)

If the active destination is selected again, the page scroll position must return to the top.

**Avoid swiping to change destinations** The navigation bar does not support swiping across the screen to move between destinations. Reserve swipe gestures for actions like archiving a list item or interacting with related items, such as cards in a carousel.

[Video: Selecting the already selected navigation item scrolls to the top of the screen](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalod84x-GM3_Expressive_Nav-Bar_Guidelines_Behavior_Scrolling_32_IA_V04.mp4?alt=media)

### Scrolling

The navigation bar may vanish or emerge when scrolling.

Avoid concealing the navigation bar during scrolling if a [screen reader](https://m3.material.io/foundations/overview/assistive-technology#ec6f3e84-a51c-4dc0-a353-6844f5bde698) is being used.

[Video: Scrolling downward can hide the navigation bar; scrolling upward reveals it](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmaloebec-GM3_Expressive_Nav-Bar_Guidelines_Behavior_Scrolling_33_IA_V04.mp4?alt=media)

### Selection

When moving among destinations, the icon fills in and the active indicator grows outward from its middle. To more accurately depict a shared, flat surface, the active indicator animation must occur along a single axis.

[Video: An active indicator appears when the item is selected.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalof0yh-GM3-Expressive_NavBar_Guidelines_34_IA_v01.mp4?alt=media)

A [top level](https://m3.material.io/m3/pages/motion-transitions/transition-patterns#f852afd2-396f-49fd-a265-5f6d96680e16) transition style is applied to destination screens upon being tapped. Furthermore, the active indicator grows outward from the icon's center, and the icon changes to a filled state.

[Video: Tapping a destination uses a top level transition pattern](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fq2m3b-G%20-%20CU%20Destination%20Change%20-%20RENDER%202x_240821.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

The window width is fully spanned by the navigation bar.

![Navigation bar padding and size measurements.](https://lh3.googleusercontent.com/zjuYI8XOBcjHmnNU2V9qHk9gbz3xJW9E2cEVE0Ov9Bh2fz8VI7RoISP5ykh9u5mqCXhF1nYKXT696Hfw-YIUMzX37jseGZdsA2bN_-YfErA=s0)

Dimensions for Navigation bar size and padding

Items in vertical navigation adjust their width automatically to fill the container evenly. Conversely, horizontal navigation items maintain a constant width, resulting in additional padding at the navigation bar edges.

![Navigation bar and item widths.](https://lh3.googleusercontent.com/VMRrzRH_T07zMqRPwp1sLZPmkAVJVwQDqqrhuD-synkhADa-mjbbjtbh_tWZ4QZ9ael3lvNq52dhMRNCMOTZRh5aISTWk7bvSEt-vud2RGvW=s0)

1. Vertical navigation item
2. Margin from window edge
3. Horizontal navigation item

---

![Baseline navigation bar padding and size measurements.](https://lh3.googleusercontent.com/yZAR82Wh75nazTTTOrRenBXPtuOb1BG45198tsOGQMOTUk0QS_Ety_wa_9wsQRVXkBVii9TYrwCmSAiwxxlvHY95EetWd78rd4DPR-qTy3X-4Q=s0)

Dimensions for Navigation bar size and padding

![Baseline navigation bar target size and margins.](https://lh3.googleusercontent.com/Cx_HLEfaqKx72AHNtDdP7raUEXmHCDKOWC40CCuYLkfYn6d93KRaJHBWdxVHOkoU22j4UAJJExrl3uQYnpFQ_wu895nHHKn8qNUXZVMtCwqT=s0)

Margins and target size for the Navigation bar

## Baseline navigation bar

<!-- sources: specs (single-source) -->

![7 elements of baseline navigation bar.](https://lh3.googleusercontent.com/DBrM1eLC6HN2CNBg9Gr9UjPRuBgV0C7N3JLMzR2Y3nemUs8z0I71LTJM36azNtt45cWQiwISFwjAGc2G8coCUD9vfnIi-30wBlBw7OB1rSk=s0)

1. Container
2. Icon
3. Label text
4. Active indicator
5. Small badge
6. Large badge
7. Large badge label

### Tokens & specs

The standard navigation bar utilizes these tokens.

#### Navigation bar (baseline)

**Enabled / Focus indicator**

| Name | Token | Value |
| --- | --- | --- |
| Navigation bar focus indicator color | md.comp.navigation-bar.focus.indicator.color | md.sys.color.secondary |
| Navigation bar focus indicator thickness | md.comp.navigation-bar.focus.indicator.thickness | md.sys.state.focus-indicator.thickness |
| Navigation bar focus indicator offset | md.comp.navigation-bar.focus.indicator.outline.offset | md.sys.state.focus-indicator.inner-offset |

**Enabled / Container**

| Name | Token | Value |
| --- | --- | --- |
| Color | md.comp.navigation-bar.container.color | md.sys.color.surface-container |
| Shape | md.comp.navigation-bar.container.shape | md.sys.shape.corner.none |
| Height | md.comp.navigation-bar.container.height | 80dp |
| Elevation | md.comp.navigation-bar.container.elevation | md.sys.elevation.level2 |
| Surface tint color | md.comp.navigation-bar.container.surface-tint-layer.color | md.sys.color.surface-tint |
| Navigation bar container shadow color | md.comp.navigation-bar.container.shadow-color | md.sys.color.shadow |

**Enabled / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Font | md.comp.navigation-bar.label-text.font | md.sys.typescale.label-medium.font |
| Line height | md.comp.navigation-bar.label-text.line-height | md.sys.typescale.label-medium.line-height |
| Size | md.comp.navigation-bar.label-text.size | md.sys.typescale.label-medium.size |
| Weight | md.comp.navigation-bar.label-text.weight | md.sys.typescale.label-medium.weight |
| Weight (active) | md.comp.navigation-bar.active.label-text.weight | md.sys.typescale.label-medium.weight.prominent |
| Tracking | md.comp.navigation-bar.label-text.tracking | md.sys.typescale.label-medium.tracking |
| Type style | md.comp.navigation-bar.label-text.type | Aa |
| Color (active) | md.comp.navigation-bar.active.label-text.color | md.sys.color.on-surface |
| Color (inactive) | md.comp.navigation-bar.inactive.label-text.color | md.sys.color.on-surface-variant |
| Color (active) | md.comp.navigation-bar.active.hover.label-text.color | md.sys.color.on-surface |
| Color (inactive) | md.comp.navigation-bar.inactive.hover.label-text.color | md.sys.color.on-surface |
| Color (active) | md.comp.navigation-bar.active.focus.label-text.color | md.sys.color.on-surface |
| Color (inactive) | md.comp.navigation-bar.inactive.focus.label-text.color | md.sys.color.on-surface |
| Color (active) | md.comp.navigation-bar.active.pressed.label-text.color | md.sys.color.on-surface |
| Color (inactive) | md.comp.navigation-bar.inactive.pressed.label-text.color | md.sys.color.on-surface |

**Enabled / Icon**

| Name | Token | Value |
| --- | --- | --- |
| Size | md.comp.navigation-bar.icon.size | 24dp |
| Size | md.comp.navigation-bar.active.icon.color | md.sys.color.on-secondary-container |
| Size | md.comp.navigation-bar.inactive.icon.color | md.sys.color.on-surface-variant |
| Color (active) | md.comp.navigation-bar.active.hover.icon.color | md.sys.color.on-secondary-container |
| Color (inactive) | md.comp.navigation-bar.inactive.hover.icon.color | md.sys.color.on-surface |
| Color (active) | md.comp.navigation-bar.active.focus.icon.color | md.sys.color.on-secondary-container |
| Color (inactive) | md.comp.navigation-bar.inactive.focus.icon.color | md.sys.color.on-surface |
| Color (active) | md.comp.navigation-bar.active.pressed.icon.color | md.sys.color.on-secondary-container |
| Color (active) | md.comp.navigation-bar.inactive.pressed.icon.color | md.sys.color.on-surface |

**Enabled / Active indicator**

| Name | Token | Value |
| --- | --- | --- |
| Color | md.comp.navigation-bar.active-indicator.color | md.sys.color.secondary-container |
| Height | md.comp.navigation-bar.active-indicator.height | 32dp |
| Width | md.comp.navigation-bar.active-indicator.width | 64dp |
| Shape | md.comp.navigation-bar.active-indicator.shape | md.sys.shape.corner.full |

**Enabled / State layer**

| Name | Token | Value |
| --- | --- | --- |
| Color (active) | md.comp.navigation-bar.active.hover.state-layer.color | md.sys.color.on-surface |
| Color (inactive) | md.comp.navigation-bar.inactive.hover.state-layer.color | md.sys.color.on-surface |
| Opacity | md.comp.navigation-bar.hover.state-layer.opacity | md.sys.state.hover.state-layer-opacity |
| Color (active) | md.comp.navigation-bar.active.focus.state-layer.color | md.sys.color.on-surface |
| Color (inactive) | md.comp.navigation-bar.inactive.focus.state-layer.color | md.sys.color.on-surface |
| Opacity | md.comp.navigation-bar.focus.state-layer.opacity | md.sys.state.focus.state-layer-opacity |
| Color (active) | md.comp.navigation-bar.active.pressed.state-layer.color | md.sys.color.on-surface |
| Color (active) | md.comp.navigation-bar.inactive.pressed.state-layer.color | md.sys.color.on-surface |
| Opacity | md.comp.navigation-bar.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |

---

#### Nav bar - Common

**Color / Enabled**

| Name | Token | Value |
| --- | --- | --- |
| Nav bar container elevation | md.comp.nav-bar.container.elevation | md.sys.elevation.level2 |
| Nav bar container shadow color | md.comp.nav-bar.container.shadow-color | md.sys.color.shadow |
| Nav bar container color | md.comp.nav-bar.container.color | md.sys.color.surface-container |
| Nav bar item indicator color | md.comp.nav-bar.item.active.indicator.color | md.sys.color.secondary-container |
| Nav bar item active label text color | md.comp.nav-bar.item.active.label-text.color | md.sys.color.secondary |
| Nav bar item inactive label text color | md.comp.nav-bar.item.inactive.label-text.color | md.sys.color.on-surface-variant |
| Nav bar item active icon color | md.comp.nav-bar.item.active.icon.color | md.sys.color.on-secondary-container |
| Nav bar item inactive icon color | md.comp.nav-bar.item.inactive.icon.color | md.sys.color.on-surface-variant |

**Color / Hovered**

| Name | Token | Value |
| --- | --- | --- |
| Nav bar item active hovered state layer color | md.comp.nav-bar.item.active.hovered.state-layer.color | md.sys.color.on-secondary-container |
| Nav bar item active hovered state layer opacity | md.comp.nav-bar.item.active.hovered.state-layer.opacity | md.sys.state.hover.state-layer-opacity |
| Nav bar item inactive hovered state layer color | md.comp.nav-bar.item.inactive.hovered.state-layer.color | md.sys.color.on-secondary-container |

**Color / Focused**

| Name | Token | Value |
| --- | --- | --- |
| Nav bar item active focused state layer color | md.comp.nav-bar.item.active.focused.state-layer.color | md.sys.color.on-secondary-container |
| Nav bar item active focused state layer opacity | md.comp.nav-bar.item.active.focused.state-layer.opacity | md.sys.state.focus.state-layer-opacity |
| Nav bar item inactive focused state layer color | md.comp.nav-bar.item.inactive.focused.state-layer.color | md.sys.color.on-secondary-container |

**Color / Pressed**

| Name | Token | Value |
| --- | --- | --- |
| Nav bar item active pressed state layer color | md.comp.nav-bar.item.active.pressed.state-layer.color | md.sys.color.on-secondary-container |
| Nav bar item active pressed state layer opacity | md.comp.nav-bar.item.active.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |
| Nav bar item inactive pressed state layer color | md.comp.nav-bar.item.inactive.pressed.state-layer.color | md.sys.color.on-secondary-container |

**Nav item**

| Name | Token | Value |
| --- | --- | --- |
| Nav bar space between items | md.comp.nav-bar.item.between-space | md.sys.measurement.space0 |
| Nav bar item shape | md.comp.nav-bar.item.active-indicator.shape | md.sys.shape.corner.full |
| Nav bar item space between icon label space | md.comp.nav-bar.item.active-indicator.icon-label-space | 4dp |
| Nav bar item icon size | md.comp.nav-bar.item.icon.size | 24dp |

**Container**

| Name           | Token                            | Value                    |
| -------------- | -------------------------------- | ------------------------ |
| Nav bar height | md.comp.nav-bar.container.height | 64dp                     |
| Nav bar shape  | md.comp.nav-bar.container.shape  | md.sys.shape.corner.none |

---

#### Nav bar - Item - Vertical

| Name | Token | Value |
| --- | --- | --- |
| Nav bar item vertical label text | md.comp.nav-bar.item.vertical.label-text.font | md.sys.typescale.label-medium |
| Nav bar item vertical active indicator height | md.comp.nav-bar.item.vertical.active-indicator.height | 32dp |
| Nav bar item vertical active indicator width | md.comp.nav-bar.item.vertical.active-indicator.width | 56dp |
| Nav bar item vertical container between space | md.comp.nav-bar.item.vertical.container.between-space | md.sys.measurement.space75 |
| Nav bar item vertical active indicator icon label space | md.comp.nav-bar.item.vertical.active-indicator.icon-label-space | md.sys.measurement.space50 |

---

#### Nav bar - Item - Horizontal

| Name | Token | Value |
| --- | --- | --- |
| Nav bar item horizontal label text text | md.comp.nav-bar.item.horizontal.label-text.font | md.sys.typescale.label-medium |
| Nav bar item horizontal active indicator height | md.comp.nav-bar.item.horizontal.active-indicator.height | 40dp |
| Nav bar item horizontal active indicator leading space | md.comp.nav-bar.item.horizontal.active-indicator.leading-space | md.sys.measurement.space200 |
| Nav bar item horizontal active indicator trailing space | md.comp.nav-bar.item.horizontal.active-indicator.trailing-space | md.sys.measurement.space200 |
| Nav bar item horizontal active indicator icon label space | md.comp.nav-bar.item.horizontal.active-indicator.icon-label-space | md.sys.measurement.space50 |

### Color

Design tokens are used to apply color values. This implies that designers utilize color values linked to tokens, while developers use tokens that point to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![6 color roles of baseline navigation bar.](https://lh3.googleusercontent.com/iFtbyGfchUzulQmxsrcS-I7WwK9b3AywZsdXqs8Z1jIytViyh4uD1UC9qpNKi44ejAswfg-jDNjzVCkq8diuRU4130swhkqbtGDL508M2zU=s0)

1. Surface
2. On secondary container
3. On surface
4. Secondary container
5. On surface variant
6. On surface variant

Refer to [badge specs](https://m3.material.io/m3/pages/badges/specs) for information regarding badge color roles.

### States

Visual cues called states convey the current condition of an interactive element or a component.

![4 states of baseline navigation bar.](https://lh3.googleusercontent.com/Tz8X4rigXztIPIhpYB584wZpWuKYAEz4C4mIBNVQksaN4sRvl_eXy8dk9cwcWhM3iOfOJVLvlckzcDdPOScuGYJVhjvzuSAMRwpvZk2mdNOpTw=s0)

1. Enabled
2. Hovered
3. Focused
4. Pressed

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This implies that designers utilize color values linked to tokens, while developers use tokens that point to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![Six color roles of the navigation bar.](https://lh3.googleusercontent.com/ec6ZkQGVtf5t0AOua9lhgucAZ31inD_mF4vm24sW2MeH8X2dK3xV1rpfoNuX6hlO5rU7wJVfCH0KMCt8Xqzl0qDIR668oCFEKb97YswmeuuC=s0)

1. Surface container
2. On-secondary container
3. Secondary
4. Secondary container
5. On-surface variant
6. On-surface variant

Refer to [badge specs](https://m3.material.io/m3/pages/badges/specs) for information regarding badge color roles.

## Tokens

Moved to `navigation-bar.tokens.json`. The current rows are in `navigation-bar.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens navigation-bar`.

## Interaction states

<!-- sources: specs (single-source) -->

Visual cues called states convey the current condition of an interactive element or a component.

![Four states of the navigation bar items.](https://lh3.googleusercontent.com/FTJk0MWbkT2YuqVJl3k8F57gmzTtSUKbQCovcet18WLLqbCMFFYds_DS65Sx8fzuFpEK6G_W5lmDc55s5ZUEpvBZIGM31aOI1psEFpn7GWnk=s0)

1. Enabled
2. Hovered (8% state layer)
3. Focused (10% state layer)
4. Pressed (10% state layer)

## Responsive

<!-- sources: guidelines (single-source) -->

An interface can adjust or react to circumstances like usage, device, and the user through adaptive design. Read further about [adaptive design](https://m3.material.io/m3/pages/layout-overview/adaptive-design).

### Resizing

Restrict navigation bars to medium and compact breakpoints.

**Compact** : Employ a modal navigation rail or a navigation bar when windows are narrow.

**Medium** : Select between a navigation rail or a navigation bar. Your choice depends on if vertical or horizontal space takes priority.

**Expanded and extra-large** : Opt for a navigation rail. Your choice should depend on the quantity of navigation destinations and the window space provided.

[Video: Navigation bars are best suited for compact and medium breakpoints](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalo6njn-GM3-Expressive_NavBar_Guidelines_Responsive%20Layout_27_IA_v04.mp4?alt=media)

A width of 100% of the window is covered by the navigation bar container.

![Navigation bar spanning the full width of a compact window.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalo8a44-28.png?alt=media)

The full width of the screen, 100%, is utilized by Navigation bars

Smaller devices utilize the navigation bar. It is not meant for desktop.

![Navigation bar spanning the full width of an expanded window size.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalqsfoq-29.png?alt=media)

✗ **Don’t:** Avoid employing navigation bars when designing for desktop. Use tabs or a navigation rail as alternatives.

### Presentation

Utilize horizontal nav items for medium breakpoints to optimize the space provided.

Across every breakpoint, horizontal nav items must stay centered and maintain identical padding.

![Horizontal nav items have the same width in medium and expanded windows. Only the padding changes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fpt5k2-30.png?alt=media)

Destinations maintain identical gaps when a navigation bar is oriented horizontally

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must enable users to perform these actions:

- Navigate from one destination to another
- Pick a specific navigation destination out of several
- Receive suitable responses depending on the kind of input

### Interaction & style

**Touch**

- An active indicator shows up when a navigation item is pressed, signaling its selection
- The indicator is traversed by a touch ripple
- Filled replaces outlined for the icon
- The icon's color shifts

[Video: Touch: Tap](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7paivnz-GM3-Accessibility_Expressive_NavBar_a11y_01_V03.mp4?alt=media)

**Cursor**

- A smaller active indicator shows up during hover to signal that the target is interactive
- A ripple flows across the indicator upon being clicked (regardless of active or inactive states)
- Filled replaces outlined for the icon
- The icon's hue shifts to a darker shade

[Video: Cursor: Hover, Click](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7paj7kh-GM3_Expressive_Accessibility_NavBar_a11y_02_V04.mp4?alt=media)

#### Text scaling and truncation

If a user chooses a bigger font size for their device, the navigation bar must expand in height to fit the increased label size, but the default padding should remain. Navigation items can have text that wraps when scaled.

Keep the entire label seen on the display at text sizing of 2x or less for accessibility. Truncation may occur if the size exceeds this.

![Nav bar with text scaled to 1.5x size. Some labels are on two lines, others are on one line.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2kua3ge-03.png?alt=media)

Text with a 1.5 scale

![Nav bar with text scaled to 2x size. Some labels wrap to two lines.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2kuaeol-04.png?alt=media)

Text enlarged by 2x

### Initial focus

Because it is the component's primary interactive part, the first navigation item receives the starting focus.

![Focus order and keyboard navigation of a nav bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fr7kb3-03.png?alt=media)

The initial navigation item receives focus

![Activating a nav item with space on a keyboard.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fr7nd7-04.png?alt=media)

Pressing Enter/Space selects the navigation item

### Keyboard navigation

| Keys          | Actions                                    |
| ------------- | ------------------------------------------ |
| Tab           | Shift from one navigation item to another  |
| Space / Enter | Chooses the navigation item that has focus |

### Labeling elements

Usually, the name of the destination serves as the accessibility label for a navigation item.

![Accessibility label and role defined for a Home icon on a navigation bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fr861i-08.png?alt=media)

UI text located nearby may be included in the accessibility label of a navigation bar

Accessibility labels should provide more detail if the text shown in the UI is unclear. A navigation destination that says **Library** is an instance where the accessibility label could include extra context to explain the goal of that destination. Note: The role is not spoken and a more detailed accessibility label cannot be used on Android Views (MDC-Android).

![Accessibility labels of a navigation bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fr8a8y-09.png?alt=media)

Although the displayed label says Library, the accessibility label for this destination provides more detail: "Music library"

## Visual indicators

<!-- sources: accessibility (single-source) -->

For destinations that are selected, employ a bold label and a filled icon. Outlined icons paired with medium labels should be used for destinations that are not selected. In cases where a filled style is unavailable for an icon, utilize a heavier or thicker variant instead.

![A nav bar with a filled icon for the selected nav item.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fr7qqu-05.png?alt=media)

✓ **Do:** To make the chosen navigation destination stand out against others, employ a filled icon.

![A nav bar with an outlined icon for the selected nav item.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fr7ugl-06.png?alt=media)

✗ **Don’t:** Avoid placing outlined icons within nav items that are selected

![2 nav items, one selected, one unselected.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fr7yfn-07.png?alt=media)

An active indicator shape supports the icon, which becomes filled and darker upon selection

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Color: Updated color associations and support for dynamic color
- Elevation: Shadows are removed
- Layout: The container has increased height
- States: A contrasting pill shape may mark the active destination
- Name: **navigation bar** is the new name for Bottom navigation

![M2 nav bar with a drop shadow and no active indicator.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0ddmjvm-03.png?alt=media)

M2: Content positioned above other elements is shown by a drop shadow. Active states are represented by regular weight and filled icons.

![M3 nav bar with a surface color and active indicator.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmae7pvz8-04.png?alt=media)

M3: Increased height without a drop shadow. An active indicator and filled icons signal the active state.

