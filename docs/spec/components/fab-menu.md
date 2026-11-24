---
name: fab-menu
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in fab-menu.rewrites.json
sources:
  - page: components/fab-menu/overview.md
    url: https://m3.material.io/components/fab-menu/overview
    lastmod: 2026-07-17
  - page: components/fab-menu/guidelines.md
    url: https://m3.material.io/components/fab-menu/guidelines
    lastmod: 2026-07-17
  - page: components/fab-menu/specs.md
    url: https://m3.material.io/components/fab-menu/specs
    lastmod: 2026-07-17
  - page: components/fab-menu/accessibility.md
    url: https://m3.material.io/components/fab-menu/accessibility
    lastmod: 2026-07-17
---

# FAB menu

Sources: [Overview](https://m3.material.io/components/fab-menu/overview) · [Guidelines](https://m3.material.io/components/fab-menu/guidelines) · [Specs](https://m3.material.io/components/fab-menu/specs) · [Accessibility](https://m3.material.io/components/fab-menu/accessibility)

Contents:

- Overview
- Availability & resources
- M3 Expressive update
- Variants
- Anatomy
- Adaptive layout
- Usage
- Configurations
- Behavior
- Measurements
- Color
- Tokens
- Interaction states
- Accessibility
- M2 to M3 differences

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

A floating action button (FAB) menu provides a prominent and expressive way to present two–6 related actions that float on the screen. This component opens from a floating action button, though it is not used with extended FABs. There is one FAB menu size regardless of the FAB size used. It is available in tertiary, secondary, and primary color sets.

![3 FAB menus in different color schemes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0aj37mw-01.png?alt=media)

![On a page of music albums, a FAB menu shows options to make a new playlist, collection, or station.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0al2scq-01.png?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#FloatingActionButtonMenu(kotlin.Boolean,kotlin.Function0,androidx.compose.ui.Modifier,androidx.compose.ui.Alignment.Horizontal,kotlin.Function1)>) | Available |
|  | Android Views (MDC-Android): Expressive | Unavailable |
|  | Web: Expressive | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

**May 2025**

Additional choices are provided by the FAB menu. This component is intended to substitute stacked small FABs and the speed dial. [Further details regarding M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

The catalog now includes a fresh component:

- A single menu dimension compatible with every FAB
- Substitutes all instances of small FABs that are stacked

Color:

- Item and close button hues that contrast
- Dynamic color is supported
- Works with every FAB color style

![4 screens. The FAB menu is on the first, and 3 FABs of different sizes are on the others.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0aj3ip6-02.png?alt=media)

To draw the eye, the FAB menu employs big elements and colors that contrast. Any FAB size can trigger it.

## Variants

<!-- sources: specs (single-source) -->

![The FAB menu in its single variant.](https://lh3.googleusercontent.com/aEJrDU0HXKoBxMGFWOq1I7O6QB2fl6EPJGEDSP0L7CVDgvAjMdaM_LX10txGb1GDquvp0R-IiszOHSY23xw1qRcCit1YcAxSgB4P3HKa4wGs=s0)

A single FAB menu version exists

| Variant  | M3  | M3 Expressive |
| -------- | --- | ------------- |
| FAB menu | --  | Available     |

## Anatomy

<!-- sources: guidelines, specs (multi-source) -->

![2 elements of a FAB menu.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0alqq5m-11.png?alt=media)

1. Close button
2. List item

A FAB menu may contain as many as six items.

- Every item must include label text and an icon to ensure they are distinguishable, though the icon may be omitted if it is essential.
- Maintain uniform padding among the container, icon, and text.
- Ensure all FAB menu components are rounded and that the list item fits its content closely.
- Avoid the following:
  - Removing labels
  - Modifying FAB menu shapes
  - Increasing the size of containers
  - Using fixed widths or truncating text

![A FAB menu with 3 options for selecting Food, People, or Nature. There are no icons next to the text.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0alqzgn-12.png?alt=media)

![A FAB menu with 3 options for selecting Food, People, or Nature. The options are only icons, no text.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0feodak-13.png?alt=media)

![A FAB menu used out of the box with no configurations.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0alssof-14.png?alt=media)

![FAB menu items are equal width despite having different lengths of text.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0alt3lp-15.png?alt=media)

![FAB menu items are square instead of round.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0altd3s-16.png?alt=media)

![2 elements of a FAB menu.](https://lh3.googleusercontent.com/CsC2u7L3QL6svcrFzmZM2foCzJxzUjF93lwZuZ-oJW7RK-lKsp4Ei0iNdLiNhbFST2y9U34PClKaRDJVJK8dT582gl98nYYhiCGKAwXNSKO6=s0)

1. Close button
2. Menu item

![5 FAB menus showing the range of 2–6 items.](https://lh3.googleusercontent.com/KIWWfbv6JG0LIK8rzUSHcalH5BrNbW8_o8_U3uLqVkUDcdZNw4VS_nwoQ33DaomQXt95s6R_EY49aEQsWTQhxxDn2aYrDvU4ZSv4_arxasPc=s0)

## Adaptive layout

<!-- sources: guidelines (single-source) -->

Regardless of the FAB size, the FAB menu is capable of opening. Select a FAB size that fits the window size class. As an illustration, bigger windows suggest using larger FABs.

[Video: The FAB menu works in any window size. Pair it with the FAB suitable for that window size.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmc0tzxol-GM3_Expressive_FAB_Guidelines_FAB-Menu%20D_v01.mp4?alt=media)

No matter the dimensions of the window, the FAB menu must stay fixed to that specific edge or corner.

For windows that are extra large or large, the margins for the FAB menu and FAB must grow from 16dp to 24dp.

![A FAB menu with 24dp margins from the edge of the window.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0alwg82-18.png?alt=media)

Employ expanded margins and FABs when on desktop

To ensure it feels like other desktop apps, the FAB menu employs a menu component when on web.

![A FAB menu using menu component on web and traditional FAB menu on compact screen.](https://lh3.googleusercontent.com/JR39TV-vwPs6mYgmYNupLSLvGTNxo5S0wG8x-r0qVa89Q8qAGCVWxuhQLATpYedNHvIvXtfJrhfK7HIHn99Hr2LR1_hqchcKnNdofvRXj2lL=s0)

Identical FAB menu choices displayed on a large window (left) as well as an Android compact window (right)

## Usage

<!-- sources: guidelines (single-source) -->

To display several connected tasks, a FAB menu emerges from a FAB. This menu must consistently be positioned where the FAB that triggered it is located.

By hiding functions until they are required, the UI remains tidy while ensuring tasks are instantly available.

Avoid launching a FAB menu using an extended FAB or different components.

![1 mobile screen with a FAB, 1 with a FAB menu. Both are right aligned.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0al39xa-02.png?alt=media)

A FAB must always be the origin of the FAB menu

Position the FAB menu along the window's trailing edge.

For languages that read from right to left (RTL), the FAB menu and FAB must be positioned against the left border, while the arrangement of components is flipped.

![1 mobile screen with a FAB, 1 with a FAB menu. Both are left aligned and mirrored for a right-to-left language.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0al3tfx-03.png?alt=media)

For RTL languages, mirror the position of text and icons, and align the FAB menu to the left.

Between two and six items may be held within FAB menus. A single action, such as **Share**, should unify these closely linked options.

Do not put disconnected tasks together within a single FAB menu.

![A FAB menu with 5 options on a photo gallery UI.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0al46l0-04.png?alt=media)

✓ **Do:** Between two and six items may be included in FAB menus

![A FAB menu with 1 option on a photo gallery UI.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0al4jux-05.png?alt=media)

✗ **Don’t:** Avoid employing a FAB menu that contains only one item

Avoid employing the FAB menu if a FAB is combined with components such as the navigation rail or floating toolbar. Doing so reduces interface clutter and cognitive overload.

![A toolbar with a FAB directly next to it.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0al73q3-06.png?alt=media)

✓ **Do:** You may position FABs beside other components or toolbars

![A toolbar with a FAB menu next to it.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0al7run-07.png?alt=media)

✗ **Don’t:** Avoid pairing a navigation rail or toolbar with a FAB menu

### Color sets

Three color sets—tertiary, secondary, and primary—are available for FAB menus. Select the set that most closely aligns with the FAB color style.

Apply the **primary container** or **primary** FAB color styles when utilizing the primary FAB menu color set.

![A FAB menu using the primary color set. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0al91ki-08.png?alt=media)

A primary FAB menu is coupled with a primary FAB

Apply the secondary FAB menu color set when utilizing **secondary container** or **secondary** FAB color styles.

![A FAB menu using the secondary color set.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0alljh0-09.png?alt=media)

A secondary FAB menu is coupled with a secondary FAB

Apply the tertiary FAB menu color set when utilizing **tertiary container** or **tertiary** FAB color styles.

![A FAB menu using the tertiary color set.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0almfyg-10.png?alt=media)

A tertiary FAB menu accompanies a tertiary FAB

## Configurations

<!-- sources: specs (single-source) -->

![3 color configurations of FAB menus.](https://lh3.googleusercontent.com/ysJ9Ea896_EYwed_YofScZMv_HuE8BH4IJVkWyw4v2Xw-KInaEtXmOyWaaQNTTAZw0oLB9neXbgOnHTv2rPWRCii81v_hwh0ZkDiyQp2seY=s0)

1. Primary
2. Secondary
3. Tertiary

| Category | Configuration                            | M3  | M3 Expressive |
| -------- | ---------------------------------------- | --- | ------------- |
| Color    | Primary set, secondary set, tertiary set | --  | Available     |

## Behavior

<!-- sources: guidelines (single-source) -->

### Appearing

The FAB menu's close button should be the result of the FAB transforming. Use the [enter and exit](https://m3.material.io/m3/pages/motion-transitions/transition-patterns#e1c2a650-d7a4-4a6d-9025-e6b7845291ed) transition for the appearance of menu items.

Start the animation at a trailing corner of the FAB, ideally the one aligned to the top.

[Video: Animate FAB menus from the top-aligned corner of FABs](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm23g9t73-FAB-Menu-A-1.mp4?alt=media)

Prevent the FAB menu from fully hiding the focus indicator of an interactive item to maintain web accessibility for those using a keyboard. It is acceptable to overlap the element slightly, provided that the focus indicator remains seen.

![FAB menu doesn’t obscure actionable element and its focus indicator.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm4hkgdmm-21.png?alt=media)

✓ **Do:** Make sure that the FAB menu does not hide the focus indicator or the actionable element

![FAB menu obscures both an actionable element and its focus indicator.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm4hkgqnr-22.png?alt=media)

✗ **Don’t:** Ensure the FAB menu does not fully obscure a focus indicator or any actionable element

### Scrolling

FAB menu items may be scrollable if the window height is restricted, such as during horizontal phone usage.

The close button should remain on top as items scroll underneath it.

[Video: FAB menus can scroll if the window height is too short to contain all the options](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fevuhp-FAB-Menu-B.mp4?alt=media)

### Expanding

A [container transform](https://m3.material.io/m3/pages/motion-transitions/transition-patterns#b67cba74-6240-4663-a423-d537b6d21187) transition pattern allows every FAB menu item to adjust and grow into any form. This applies to surfaces covering the whole screen or those integrated into the app structure.

[Video: FAB menu items can transition into any kind of shape when selected](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0few8ot-FAB-Menu-C.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

The dimensions for medium button specs are also used by FAB menu items.

Maintain a 56dp size for the close button.

![FAB menu size measurements.](https://lh3.googleusercontent.com/6K5OibGh_d83LTRduhambKrHPD8JMVCHm19eHlen8e58fVWnoLyh8wWGZyLrdCPSO8Q3m01icndNcp7uuA0LLzeHzKWk60mGzGS3wrlB78o=s0)

Dimensions for the FAB menu size

To provide a fluid transition, the FAB menu emerges from the FAB's top trailing edge.

![FAB on a mobile screen with 16dp margins annotated.](https://lh3.googleusercontent.com/WhBYTHZseZ9EfjdiU3CqPLeEC36wFENc3fV_9h5eR9T5ze6ooQya6w3-f1JWj7bBOkJnQHFL3LpbcmG_N1zDZC9RT3dkok2EOHrbxNP5-rQ=s0)

Maintain 16dp margins around the FAB at all times

![FAB menu opened from a FAB has matching margins of 16dp.](https://lh3.googleusercontent.com/HWYLNxfsd_aBEZRMazrMRxUthRgVqeA8_evmV1IZrkKg878uq7DK0dg5EZaR8q7n-QP_kLrEaYALuBpmKtQjnBiVXhjfz_1-yYZw-CG0MTQ=s0)

Both the FAB and the close button are positioned in the same spot, using the top trailing corner for anchoring.

The FAB menu is positioned a bit higher when using larger FABs, which increases the bottom margins.

![Medium FAB on a mobile screen with 16dp margins annotated.](https://lh3.googleusercontent.com/gce3Kgv0OcZSOCiWq672oYOzAE9YJhGCC0oGLAcdxJ59BPnVhlV3HdjJPyrHiJy1LgUNnQkTKyOc9d6e2N7EL7hyrzOoMq8kRrAZwtFYUDJz=s0)

Margins of 16dp are used for the medium FAB placement

![FAB menu opened from the medium FAB has a 40dp margin from bottom of screen.](https://lh3.googleusercontent.com/kfovl3xRwL77xd7_XYJlFsLMybMdv16Nd0U9T5f87iZTyW3lo8gU72nkr81ZLumjSbxXIYnkvJX7ea84B8WmUtmukv4fhG1Wppp4IGnOgENn=s0)

To match the medium FAB top edge, the close button is positioned further up.

![Large FAB on a mobile screen with 16dp margins annotated.](https://lh3.googleusercontent.com/_9hh4PDq9vnfiJ2AAOX8VKeIFe9De47Av_acmKjjFbTkWQOGjZTLOqGY5cWqLsxkDLWjG4bgquVe81njJP9pL12nQlj_F7iNMl7KTugTGLWP=s0)

Margins of 16dp are used for the large FAB placement

![FAB menu opened from the large FAB has a 56dp margin from bottom of screen.](https://lh3.googleusercontent.com/zGkr1v4xtHihId5hAGO-4ESfqwzsweXE2xqXba2w8m0zl9Hswn3RWimV53apAvslPo7y0G2yrUchBqCB8sR1_96IAzSaJyALM8gE8GshfO85=s0)

To match the large FAB top edge, the close button is positioned further up.

For web, the FAB menu is triggered by the FAB, utilizing the baseline menu component for its specs and states.

A 4dp distance is suggested, although the space separating the menu and the FAB may differ.

![FAB menu on web states and specifications.](https://lh3.googleusercontent.com/EvVSXxIPCIQmi5H_Tf238AlVWE4QCT1NNKDXE9IYMtRbF3FF7S-t0Y_sxaQ1dCGsRSQGM6EkWT2LI5yHx3lpiF-agl1JQ8D670U0NjvwG8Jd=s0)

1. Enabled
2. Hovered
3. Selected

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This requires designers to utilize values linked to tokens. During development, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![12 colors of the FAB menu.](https://lh3.googleusercontent.com/tZxH6WCjbJBIqPlpd4_nt_npacUlh9WWyrIqJWs6Z1BCdGKbGFPt_BaW0CrG9HHNVQzBFYxxGU4hYm8LnEeWldCP9dezTNn3BwRy0uvJR2FoEw=s0)

1. On primary container
2. Primary container
3. On primary
4. Primary
5. On secondary container
6. Secondary container
7. On secondary
8. Secondary
9. On tertiary container
10. Tertiary container
11. On tertiary
12. Tertiary

## Tokens

Moved to `fab-menu.tokens.json`. The current rows are in `fab-menu.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens fab-menu`.

## Interaction states

<!-- sources: specs (single-source) -->

To convey the current condition of an interactive element or component, visual representations called states are employed. [Read further on interaction states](https://m3.material.io/m3/pages/interaction-states)

### Close button

![4 states of the FAB menu close button.](https://lh3.googleusercontent.com/IBxWcDPavbWf55MsedxQZnCouJM3OZfbOudsfZQNrILcXhsyU_EI9iIEZ1UeKo-BwB7btsT0_0ZApQFHjZA4TOMjuOaY7TDtozX-qV09ssI=s0)

1. Enabled
2. Hovered
3. Focused
4. Pressed

### Menu item

![4 states of the FAB menu items.](https://lh3.googleusercontent.com/GHST3WLAtYjpsKWjXfoTtSy1pybwjIFPYgrw1GBjynLRHHSxmZWT-t8VhnSMGbOvYWG0O65po5ceeOVrqt5KKtMzyxazm1PLFiTj4KMgg-CB=s0)

1. Enabled
2. Hovered
3. Focused
4. Pressed

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must enable users to perform these actions:

- Use the FAB menu to move around and engage
- Verify that focus remains accurate while browsing the menu

### Interaction & style

A minimum target size of 48dp is met by FAB menu elements.

![FAB menu measurement annotations. All elements are larger than the minimum target size.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0am5xpn-01.png?alt=media)

By default, FAB menus possess a minimum width of 48x48dp and adequate spacing

Ensure that the close button stays on top of the items if the FAB menu is scrollable.

Ensure the close button remains unobstructed and simple to reach at all times.

![FAB menu items are scrolling behind the close button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0am8l9a-02.png?alt=media)

✓ **Do:** Let the close button stay on top as menu items scroll underneath it

![FAB menu items are scrolling in front of the close button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0am8ym2-03.png?alt=media)

✗ **Don’t:** Avoid blocking the close button when using short screens, such as in horizontal orientation

### Initial focus

Once a user selects the FAB, the FAB menu appears; the close button replaces the FAB and retains the starting focus.

Afterward, the focus shifts from the upper menu item toward the lower one.

![4 FAB menus with the focus order labelled. Focus moves from the close button at the bottom to the topmost menu item next.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmaejeaf9-04.png?alt=media)

1. Close button
2. First menu item
3. Second menu item
4. Third menu item

### Keyboard navigation

| Keys           | Actions                                       |
| -------------- | --------------------------------------------- |
| Tab            | Move toward the following interactive element |
| Space or Enter | Trigger the item or button that has focus     |

### Labeling elements

#### Android

For Android, the close button of a FAB menu needs a state that informs screen readers about the result of toggling it. Use this label for the close button:

- Label: Toggle menu
- Role: Button
- State: Expanded or collapsed

![Accessibility labels for the close button on an Android device.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmmksaup-05.png?alt=media)

For Android, accessibility labels for the close button must contain a button role, a toggle menu label, and whether the state is collapsed or expanded

Labels are required for FAB menu items:

- Label: Use the UI text of the item, for example **Reply all**
- Role: Button

![Accessibility labels for a FAB menu item on an Android device.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmmksh30-06.png?alt=media)

Assign the button role to FAB menu items and ensure their labels correspond to the UI text, such as "Reply all".

#### Web

A FAB menu on web merges a menu component with a FAB. The menu is triggered by the FAB. Adhere to the [accessibility guidelines for FABs](https://m3.material.io/m3/pages/fab/accessibility) as well as those for [menus](https://m3.material.io/m3/pages/menus/accessibility).

A description of the menu opened by the FAB should be used for its accessibility label.

## M2 to M3 differences

<!-- sources: overview (single-source) -->

![M2 speed dial.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0aj3w24-Diff%20GM2.png?alt=media)

M2: small round FABs were utilized for the speed dial

![GM3 FAB menu.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0aj42vs-Diff%20GM3%20Expressive.png?alt=media)

M3: A bigger size for items and dynamic color are utilized by the FAB menu
