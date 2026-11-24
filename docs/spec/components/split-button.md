---
name: split-button
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in split-button.rewrites.json
sources:
  - page: components/split-button/overview.md
    url: https://m3.material.io/components/split-button/overview
    lastmod: 2026-09-08
  - page: components/split-button/guidelines.md
    url: https://m3.material.io/components/split-button/guidelines
    lastmod: 2026-09-08
  - page: components/split-button/specs.md
    url: https://m3.material.io/components/split-button/specs
    lastmod: 2026-09-08
  - page: components/split-button/accessibility.md
    url: https://m3.material.io/components/split-button/accessibility
    lastmod: 2026-09-08
---

# Split buttons

Sources: [Overview](https://m3.material.io/components/split-button/overview) · [Guidelines](https://m3.material.io/components/split-button/guidelines) · [Specs](https://m3.material.io/components/split-button/specs) · [Accessibility](https://m3.material.io/components/split-button/accessibility)

Contents:

- Overview
- Availability & resources
- M3 Expressive update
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

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Split buttons provide a menu of associated choices for a specific action. They are available in various colors and the same size range as icon buttons and buttons: XS, S, M, L, and XL.

[Video: Split buttons are made of a common button and a menu icon button](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm4ilqvqh-Split-Button-B.mp4?alt=media)

![Split buttons of many colors and sizes scattered. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm36akp9w-1.png?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#SplitButtonLayout(kotlin.Function0,kotlin.Function0,androidx.compose.ui.Modifier,androidx.compose.ui.unit.Dp)>) | Available |
|  | [Android Views (MDC-Android): Expressive](https://github.com/material-components/material-components-android/blob/master/docs/components/Button.md#split-button) | Available |
|  | Web: Expressive | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

**May 2025**

A menu button, which rotates and alters its form upon activation, is part of the split button. This component works in tandem with other buttons sharing its dimensions. [Further details about M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

A fresh component was included in the catalog. Dimensions:

- Extra small
- Small
- Medium
- Large
- Extra large

Color styles:

- Elevated
- Filled
- Tonal
- Outlined

![5 sizes of split buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dmjd8r-2.png?alt=media)

The five suggested sizes for label and icon buttons are also used for Split buttons

## Variants

<!-- sources: specs (single-source) -->

![1 type of split button.](https://lh3.googleusercontent.com/F2kUnhi2ZrsjiRH1K8Vru69-_x8fiFll-_4x9F4Nn-Y2X-KktX3SGtz5KBK4EkCQx5So3aXSeDexmjR-VUeVsm7EfqLTcZ5TKCRA9NwTSNlUNg=s0)

| Variant      | M3  | M3 Expressive |
| ------------ | --- | ------------- |
| Split button | --  | Available     |

## Anatomy

<!-- sources: guidelines, specs (multi-source) -->

![4 elements of a split button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dp22eb-8.png?alt=media)

1. Leading button
2. Icon
3. Label text
4. Trailing button

For split buttons, the leading button may contain a label, an icon, or both. This label should be short, consisting of one or two words, and the icon should align with the action. The trailing button must always feature a menu icon, which rotates upon selection; do not alter this icon. In languages that read from right to left, the layout and element sequence are mirrored.

![A split button for starting driving directions has a label “32 minutes away” and a refresh icon instead of a menu icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dxuxjz-9.png?alt=media)

![The split button elements are reversed in a right-to-left language.](https://lh3.googleusercontent.com/43s7j0gcA5ez0PmFtHcj6TNeZLo7IqSGHqlOTKi2whopiRe66fXmJylV_V3M7SUNoFR4NtxZoeAqCATEMI3ACWzbwWg8dvl1R7ueH32Vt2U=s0)

![4 elements of a split button.](https://lh3.googleusercontent.com/y1PQA-NhEihuhB7tNeqbtGZu6b_yL6_kxPmh2Hghbj4dahZfyaxnimD4KhbRfGdnXlsy0NKEyxaMuWbrlq4Lq-YHo4BMsGJkg3zOnahM--N7=s0)

![3 customizations of the leading button in the split button.](https://lh3.googleusercontent.com/136pHVBxZ_A3wzi6-X1sKmbfnuqeUu_FIMeP4lGM3iVNjPqQH-SA62_w0wEZPalIigsfGp_6G4V08WZH8fY1REmGTJzfISQTJCdyIJdQjQam=s0)

1. Label + icon
2. Label
3. Icon

## Usage

<!-- sources: guidelines (single-source) -->

To include a list of tasks next to a primary one, employ split buttons. Extra choices are concealed to lower visual clutter. These split buttons function effectively by themselves or paired with icon buttons and common buttons.

![A split button applied a filter of “Canada” to a list of activities. Three narrow buttons are next to it to share, favorite, and bookmark.](https://lh3.googleusercontent.com/9UfkZE4_cZigzNlvBgN4B7ahe-tzvOBPxn_pzLUChLFUIKQitLU2y7pNJTXoW-K4aM2tVthNrk3BNxSYV5fVllZJH7GucTZT7TYcqGAu7_VISw=s0)

Attention can be drawn by Split buttons alone

Five suggested dimensions exist for Split buttons. These options align with those provided for icon buttons and buttons:

- Extra small
- Small (default)
- Medium
- Large
- Extra large

Increase the split button size for larger breakpoints, or to add more prominence within smaller windows.

![A large split button in a compact window draws attention to buying an enamel mug in an online store.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dosrjf-3.png?alt=media)

For hero moments, employing large split buttons on small screens provides additional prominence

You may employ split buttons in conjunction with button groups or other buttons.

![A vibrant split button for starting a car drive is next to 2 muted icon buttons for bookmarking and sharing the trip.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmaehs3k3-4_ALT.png?alt=media)

Regular buttons and split buttons function well together

Because they occupy additional room, Split buttons might differ in size compared to other buttons throughout the page.

![A media player has a split button for changing the speed quickly, or opening a menu of options.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmaehumyk-5-alt.png?alt=media)

Primary controls may have a larger size, whereas a split button's secondary controls can be smaller.

A menu is usually what a split button triggers, though it is possible to configure it to launch different elements, such as cards.

![A split button opens a menu with a vibrant color scheme.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm4il1tni-6-alt.png?alt=media)

✓ **Do:** Use a split button to launch a menu

![A split button opens a menu with an irregular shape highlighting the selected item.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm4il1xwy-7-alt.png?alt=media)

✗ **Don’t:** Refrain from making atypical changes to the menu

## Configurations

<!-- sources: specs (single-source) -->

![4 colors and 5 sizes of split buttons.](https://lh3.googleusercontent.com/1yQajxz3WCQRMH3AdX8Tg7OPVxOT2Lcj8f3T7pDYmRcVZhFzkHR55JK8u7zD0did-AL95AJrs_xn2391HKaueEvxnZKkfV6Z_rC5C7T5YPE5=s0)

1. Options for color: Elevated, filled, tonal, outlined
2. Options for size: XS, S, M, L, XL

| Category | Configuration                     | M3  | M3 Expressive |
| -------- | --------------------------------- | --- | ------------- |
| Size     | XS, S, M, L, XL                   | --  | Available     |
| Color    | Elevated, filled, tonal, outlined | --  | Available     |

## Behavior

<!-- sources: guidelines (single-source) -->

When the menu button rotates, the split button employs the standard motion scheme rather than the expressive motion scheme.

A rotation of 180° occurs inwards for the menu button during its opening and closing.

[Video: Selecting the menu button rotates the icon inwards and applies shape morph](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm4ilqjvz-Split-Button-B.mp4?alt=media)

### Menu placement

If a menu is paired with a split button, try to position the menu so it aligns with the trailing button.

![A split button with an open menu. The leading edge of the menu is aligned to the leading edge of the menu button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm4il8isz-12.png?alt=media)

Position the menu to match the trailing button

Position the menu against a button edge when space is limited.

![A split button with an open menu. The trailing edge of the menu is aligned to the trailing edge of the menu button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm4ilatqh-13.png?alt=media)

Position the menu next to the trailing or leading button when other options fail.

The menu might be placed in different spots near the button, based on things like scroll position or breakpoint. Ensure it stays aligned to a button edge.

A 4dp gap must separate the split button and the menu.

![6 other ways the menu can align to the split button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm4iz4b9v-14.png?alt=media)

1. Top aligned to trailing button
2. Bottom aligned to trailing button
3. Top right-aligned
4. Top left-aligned
5. Bottom right-aligned
6. Bottom left-aligned

## Measurements

<!-- sources: specs (single-source) -->

For asymmetrical buttons, icons and text use optical centering. Normal centering is applied if they are symmetrical.

![Padding and size measurements of the split button.](https://lh3.googleusercontent.com/e6qwxAXA90nObGQBZ7-_IkTOn31Iw8LdEp8ua6AHcsG-8wRtfxpgADUbK2qbkwUwJkNad-EAPoVxOhilJKArd9vUhHVkesOXbCjlGTK-8tF4jw=s0)

1. XS: -1dp from center
2. S: -1dp from center
3. M: -2dp from center
4. L: -3dp from center
5. XL: -6dp from center

Button dimensions dictate the inner corner radius. A 2dp gap must be maintained.

![Inner padding and inner corner measurements of the split button.](https://lh3.googleusercontent.com/JOPyvu0AZccMCkuvHxbfK-M5B8_rVrEfV4GQ0Zgy0heMSDFJWtwU20dCLmW2HU4SM4JiEu-AfEg7BxqAHXYNCc58ehjVESFTlqZFhhYYuyD1=s0)

1. Extra small 4dp
2. Small 4dp
3. Medium 4dp
4. Large 8dp
5. Extra large 12dp

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This implies that designers utilize color values linked to tokens, while during implementation, a token serves as the color value by pointing to a specific value.

Standard buttons and split buttons share identical color schemes. In contrast to toggle buttons, the color of a split button remains constant upon selection, with only a state layer being added.

The token module below displays the state layers and colors that split buttons share with buttons. For further information, [visit buttons](https://m3.material.io/m3/pages/common-buttons/overview).

![4 color roles of the split button when unselected and selected in light and dark theme.](https://lh3.googleusercontent.com/ocKi_dfwn4Uv_N5ArrzqUKti6uAj79S5f8KVg0BvXDI_BLYgT1-VC55NzHO8NHePXEQ6ygQevbqAq8rZdMxm9hcJF63fW-UjWnfPjpoynjQC=s0)

1. Elevated
2. Filled
3. Tonal
4. Outlined

#### Button - Color - Elevated

**Enabled**

| Name | Token | Value |
| --- | --- | --- |
| Button elevated container color | md.comp.button.elevated.container.color | md.sys.color.surface-container-low |
| Button elevated container color - toggle (unselected) | md.comp.button.elevated.unselected.container.color | md.sys.color.surface-container-low |
| Button elevated container color - toggle (selected) | md.comp.button.elevated.selected.container.color | md.sys.color.primary |
| Button elevated shadow color | md.comp.button.elevated.container.shadow-color | md.sys.color.shadow |
| Button elevated elevation | md.comp.button.elevated.container.elevation | md.sys.elevation.level1 |
| Button elevated label color | md.comp.button.elevated.label-text.color | md.sys.color.primary |
| Button elevated label color - toggle (unselected) | md.comp.button.elevated.unselected.label-text.color | md.sys.color.primary |
| Button elevated label color - toggle (selected) | md.comp.button.elevated.selected.label-text.color | md.sys.color.on-primary |
| Button elevated icon color | md.comp.button.elevated.icon.color | md.sys.color.primary |
| Button elevated icon color - toggle (unselected) | md.comp.button.elevated.unselected.icon.color | md.sys.color.primary |
| Button elevated icon color - toggle (selected) | md.comp.button.elevated.selected.icon.color | md.sys.color.on-primary |

**Disabled**

| Name | Token | Value |
| --- | --- | --- |
| Button elevated disabled container color | md.comp.button.elevated.disabled.container.color | md.sys.color.on-surface |
| Button elevated disabled container opacity | md.comp.button.elevated.disabled.container.opacity | 0.1 |
| Button elevated disabled container elevation | md.comp.button.elevated.disabled.container.elevation | md.sys.elevation.level0 |
| Button elevated disabled label color | md.comp.button.elevated.disabled.label-text.color | md.sys.color.on-surface |
| Button elevated disabled label opacity | md.comp.button.elevated.disabled.label-text.opacity | 0.38 |
| Button elevated disabled icon color | md.comp.button.elevated.disabled.icon.color | md.sys.color.on-surface |
| Button elevated disabled icon opacity | md.comp.button.elevated.disabled.icon.opacity | 0.38 |

**Hovered**

| Name | Token | Value |
| --- | --- | --- |
| Button elevated hovered container state layer color | md.comp.button.elevated.hovered.state-layer.color | md.sys.color.primary |
| Button elevated hovered container state layer color - toggle (unselected) | md.comp.button.elevated.unselected.hovered.state-layer.color | md.sys.color.primary |
| Button elevated hovered container state layer color - toggle (selected) | md.comp.button.elevated.selected.hovered.state-layer.color | md.sys.color.on-primary |
| Button elevated hovered container state layer opacity | md.comp.button.elevated.hovered.state-layer.opacity | md.sys.state.hover.state-layer-opacity |
| Button elevated hovered container elevation | md.comp.button.elevated.hovered.container.elevation | md.sys.elevation.level2 |
| Button elevated hovered label color | md.comp.button.elevated.hovered.label-text.color | md.sys.color.primary |
| Button elevated hovered label color - toggle (unselected) | md.comp.button.elevated.unselected.hovered.label-text.color | md.sys.color.primary |
| Button elevated hovered label color - toggle (selected) | md.comp.button.elevated.selected.hovered.label-text.color | md.sys.color.on-primary |
| Button elevated hovered icon color | md.comp.button.elevated.hovered.icon.color | md.sys.color.primary |
| Button elevated hovered icon color - toggle (unselected) | md.comp.button.elevated.unselected.hovered.icon.color | md.sys.color.primary |
| Button elevated hovered icon color - toggle (selected) | md.comp.button.elevated.selected.hovered.icon.color | md.sys.color.on-primary |

**Focused**

| Name | Token | Value |
| --- | --- | --- |
| Button elevated focused container state layer color | md.comp.button.elevated.focused.state-layer.color | md.sys.color.primary |
| Button elevated focused container state layer color - toggle (unselected) | md.comp.button.elevated.unselected.focused.state-layer.color | md.sys.color.primary |
| Button elevated focused container state layer color - toggle (selected) | md.comp.button.elevated.selected.focused.state-layer.color | md.sys.color.on-primary |
| Button elevated focused container state layer opacity | md.comp.button.elevated.focused.state-layer.opacity | md.sys.state.focus.state-layer-opacity |
| Button elevated focused container state layer elevation | md.comp.button.elevated.focused.container.elevation | md.sys.elevation.level1 |
| Button elevated focused label color | md.comp.button.elevated.focused.label-text.color | md.sys.color.primary |
| Button elevated focused label color - toggle (unselected) | md.comp.button.elevated.unselected.focused.label-text.color | md.sys.color.primary |
| Button elevated focused label color - toggle (selected) | md.comp.button.elevated.selected.focused.label-text.color | md.sys.color.on-primary |
| Button elevated focused icon color | md.comp.button.elevated.focused.icon.color | md.sys.color.primary |
| Button elevated focused icon color - toggle (unselected) | md.comp.button.elevated.unselected.focused.icon.color | md.sys.color.primary |
| Button elevated focused icon color - toggle (selected) | md.comp.button.elevated.selected.focused.icon.color | md.sys.color.on-primary |

**Pressed**

| Name | Token | Value |
| --- | --- | --- |
| Button elevated pressed container state layer color | md.comp.button.elevated.pressed.state-layer.color | md.sys.color.primary |
| Button elevated pressed container state layer color - toggle (unselected) | md.comp.button.elevated.unselected.pressed.state-layer.color | md.sys.color.primary |
| Button elevated pressed container state layer color - toggle (selected) | md.comp.button.elevated.selected.pressed.state-layer.color | md.sys.color.on-primary |
| Button elevated pressed container state layer opacity | md.comp.button.elevated.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |
| Button elevated pressed container state layer elevation | md.comp.button.elevated.pressed.container.elevation | md.sys.elevation.level1 |
| Button elevated pressed label color | md.comp.button.elevated.pressed.label-text.color | md.sys.color.primary |
| Button elevated pressed label color - toggle (unselected) | md.comp.button.elevated.unselected.pressed.label-text.color | md.sys.color.primary |
| Button elevated pressed label color - toggle (selected) | md.comp.button.elevated.selected.pressed.label-text.color | md.sys.color.on-primary |
| Button elevated pressed icon color | md.comp.button.elevated.pressed.icon.color | md.sys.color.primary |
| Button elevated pressed icon color - toggle (unselected) | md.comp.button.elevated.unselected.pressed.icon.color | md.sys.color.primary |
| Button elevated pressed icon color - toggle (selected) | md.comp.button.elevated.selected.pressed.icon.color | md.sys.color.on-primary |

---

#### Button - Color - Filled

**Enabled**

| Name | Token | Value |
| --- | --- | --- |
| Button filled container color | md.comp.button.filled.container.color | md.sys.color.primary |
| Button filled container color - toggle (unselected) | md.comp.button.filled.unselected.container.color | md.sys.color.surface-container |
| Button filled container color - toggle (selected) | md.comp.button.filled.selected.container.color | md.sys.color.primary |
| Button filled shadow color | md.comp.button.filled.container.shadow-color | md.sys.color.shadow |
| Button filled elevation | md.comp.button.filled.container.elevation | md.sys.elevation.level0 |
| Button filled label color | md.comp.button.filled.label-text.color | md.sys.color.on-primary |
| Button filled label color - toggle (unselected) | md.comp.button.filled.unselected.label-text.color | md.sys.color.on-surface-variant |
| Button filled label color - toggle (selected) | md.comp.button.filled.selected.label-text.color | md.sys.color.on-primary |
| Button filled icon color | md.comp.button.filled.icon.color | md.sys.color.on-primary |
| Button filled icon color - toggle (unselected) | md.comp.button.filled.unselected.icon.color | md.sys.color.on-surface-variant |
| Button filled icon color - toggle (selected) | md.comp.button.filled.selected.icon.color | md.sys.color.on-primary |

**Disabled**

| Name | Token | Value |
| --- | --- | --- |
| Button filled disabled container color | md.comp.button.filled.disabled.container.color | md.sys.color.on-surface |
| Button filled disabled container opacity | md.comp.button.filled.disabled.container.opacity | 0.1 |
| Button filled disabled container elevation | md.comp.button.filled.disabled.container.elevation | md.sys.elevation.level0 |
| Button filled disabled label color | md.comp.button.filled.disabled.label-text.color | md.sys.color.on-surface |
| Button filled disabled label opacity | md.comp.button.filled.disabled.label-text.opacity | 0.38 |
| Button filled disabled icon color | md.comp.button.filled.disabled.icon.color | md.sys.color.on-surface |
| Button filled disabled icon opacity | md.comp.button.filled.disabled.icon.opacity | 0.38 |

**Hovered**

| Name | Token | Value |
| --- | --- | --- |
| Button filled hovered container state layer color | md.comp.button.filled.hovered.state-layer.color | md.sys.color.on-primary |
| Button filled hovered container state layer color - toggle (unselected) | md.comp.button.filled.unselected.hovered.state-layer.color | md.sys.color.on-surface-variant |
| Button filled hovered container state layer color - toggle (selected) | md.comp.button.filled.selected.hovered.state-layer.color | md.sys.color.on-primary |
| Button filled hovered container state layer opacity | md.comp.button.filled.hovered.state-layer.opacity | md.sys.state.hover.state-layer-opacity |
| Button filled hovered container elevation | md.comp.button.filled.hovered.container.elevation | md.sys.elevation.level1 |
| Button filled hovered label color | md.comp.button.filled.hovered.label-text.color | md.sys.color.on-primary |
| Button filled hovered label color - toggle (unselected) | md.comp.button.filled.unselected.hovered.label-text.color | md.sys.color.on-surface-variant |
| Button filled hovered label color - toggle (selected) | md.comp.button.filled.selected.hovered.label-text.color | md.sys.color.on-primary |
| Button filled hovered icon color | md.comp.button.filled.hovered.icon.color | md.sys.color.on-primary |
| Button filled hovered icon color - toggle (unselected) | md.comp.button.filled.unselected.hovered.icon.color | md.sys.color.on-surface-variant |
| Button filled hovered icon color - toggle (selected) | md.comp.button.filled.selected.hovered.icon.color | md.sys.color.on-primary |

**Focused**

| Name | Token | Value |
| --- | --- | --- |
| Button filled focused container state layer color | md.comp.button.filled.focused.state-layer.color | md.sys.color.on-primary |
| Button filled focused container state layer color - toggle (unselected) | md.comp.button.filled.unselected.focused.state-layer.color | md.sys.color.on-surface-variant |
| Button filled focused container state layer color - toggle (selected) | md.comp.button.filled.selected.focused.state-layer.color | md.sys.color.on-primary |
| Button filled focused container state layer opacity | md.comp.button.filled.focused.state-layer.opacity | md.sys.state.focus.state-layer-opacity |
| Button filled focused container state layer elevation | md.comp.button.filled.focused.container.elevation | md.sys.elevation.level0 |
| Button filled focused label color | md.comp.button.filled.focused.label-text.color | md.sys.color.on-primary |
| Button filled focused label color - toggle (unselected) | md.comp.button.filled.unselected.focused.label-text.color | md.sys.color.on-surface-variant |
| Button filled focused label color - toggle (selected) | md.comp.button.filled.selected.focused.label-text.color | md.sys.color.on-primary |
| Button filled focused icon color | md.comp.button.filled.focused.icon.color | md.sys.color.on-primary |
| Button filled focused icon color - toggle (unselected) | md.comp.button.filled.unselected.focused.icon.color | md.sys.color.on-surface-variant |
| Button filled focused icon color - toggle (selected) | md.comp.button.filled.selected.focused.icon.color | md.sys.color.on-primary |

**Pressed**

| Name | Token | Value |
| --- | --- | --- |
| Button filled pressed container state layer color | md.comp.button.filled.pressed.state-layer.color | md.sys.color.on-primary |
| Button filled pressed container state layer color - toggle (unselected) | md.comp.button.filled.unselected.pressed.state-layer.color | md.sys.color.on-surface-variant |
| Button filled pressed container state layer color - toggle (selected) | md.comp.button.filled.selected.pressed.state-layer.color | md.sys.color.on-primary |
| Button filled pressed container state layer opacity | md.comp.button.filled.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |
| Button filled pressed container state layer elevation | md.comp.button.filled.pressed.container.elevation | md.sys.elevation.level0 |
| Button filled pressed label color | md.comp.button.filled.pressed.label-text.color | md.sys.color.on-primary |
| Button filled pressed label color - toggle (unselected) | md.comp.button.filled.unselected.pressed.label-text.color | md.sys.color.on-surface-variant |
| Button filled pressed label color - toggle (selected) | md.comp.button.filled.selected.pressed.label-text.color | md.sys.color.on-primary |
| Button filled pressed icon color | md.comp.button.filled.pressed.icon.color | md.sys.color.on-primary |
| Button filled pressed icon color - toggle (unselected) | md.comp.button.filled.unselected.pressed.icon.color | md.sys.color.on-surface-variant |
| Button filled pressed icon color - toggle (selected) | md.comp.button.filled.selected.pressed.icon.color | md.sys.color.on-primary |

---

#### Button - Color - Tonal

**Enabled**

| Name | Token | Value |
| --- | --- | --- |
| Button tonal container color | md.comp.button.tonal.container.color | md.sys.color.secondary-container |
| Button tonal container color - toggle (unselected) | md.comp.button.tonal.unselected.container.color | md.sys.color.secondary-container |
| Button tonal container color - toggle (selected) | md.comp.button.tonal.selected.container.color | md.sys.color.secondary |
| Button tonal shadow color | md.comp.button.tonal.container.shadow-color | md.sys.color.shadow |
| Button tonal elevation | md.comp.button.tonal.container.elevation | md.sys.elevation.level0 |
| Button tonal label color | md.comp.button.tonal.label-text.color | md.sys.color.on-secondary-container |
| Button tonal label color - toggle (unselected) | md.comp.button.tonal.unselected.label-text.color | md.sys.color.on-secondary-container |
| Button tonal label color - toggle (selected) | md.comp.button.tonal.selected.label-text.color | md.sys.color.on-secondary |
| Button tonal icon color | md.comp.button.tonal.icon.color | md.sys.color.on-secondary-container |
| Button tonal icon color - toggle (unselected) | md.comp.button.tonal.unselected.icon.color | md.sys.color.on-secondary-container |
| Button tonal icon color - toggle (selected) | md.comp.button.tonal.selected.icon.color | md.sys.color.on-secondary |

**Disabled**

| Name | Token | Value |
| --- | --- | --- |
| Button tonal disabled container color | md.comp.button.tonal.disabled.container.color | md.sys.color.on-surface |
| Button tonal disabled container opacity | md.comp.button.tonal.disabled.container.opacity | 0.1 |
| Button tonal disabled container elevation | md.comp.button.tonal.disabled.container.elevation | md.sys.elevation.level0 |
| Button tonal disabled label color | md.comp.button.tonal.disabled.label-text.color | md.sys.color.on-surface |
| Button tonal disabled label opacity | md.comp.button.tonal.disabled.label-text.opacity | 0.38 |
| Button tonal disabled icon color | md.comp.button.tonal.disabled.icon.color | md.sys.color.on-surface |
| Button tonal disabled icon opacity | md.comp.button.tonal.disabled.icon.opacity | 0.38 |

**Hovered**

| Name | Token | Value |
| --- | --- | --- |
| Button tonal hovered container state layer color | md.comp.button.tonal.hovered.state-layer.color | md.sys.color.on-secondary-container |
| Button tonal hovered container state layer color - toggle (unselected) | md.comp.button.tonal.unselected.hovered.state-layer.color | md.sys.color.on-secondary-container |
| Button tonal hovered container state layer color - toggle (selected) | md.comp.button.tonal.selected.hovered.state-layer.color | md.sys.color.on-secondary |
| Button tonal hovered container state layer opacity | md.comp.button.tonal.hovered.state-layer.opacity | md.sys.state.hover.state-layer-opacity |
| Button tonal hovered container elevation | md.comp.button.tonal.hovered.container.elevation | md.sys.elevation.level1 |
| Button tonal hovered label color | md.comp.button.tonal.hovered.label-text.color | md.sys.color.on-secondary-container |
| Button tonal hovered label color - toggle (unselected) | md.comp.button.tonal.unselected.hovered.label-text.color | md.sys.color.on-secondary-container |
| Button tonal hovered label color - toggle (selected) | md.comp.button.tonal.selected.hovered.label-text.color | md.sys.color.on-secondary |
| Button tonal hovered icon color | md.comp.button.tonal.hovered.icon.color | md.sys.color.on-secondary-container |
| Button tonal hovered icon color - toggle (unselected) | md.comp.button.tonal.unselected.hovered.icon.color | md.sys.color.on-secondary-container |
| Button tonal hovered icon color - toggle (selected) | md.comp.button.tonal.selected.hovered.icon.color | md.sys.color.on-secondary |

**Focused**

| Name | Token | Value |
| --- | --- | --- |
| Button tonal focused container state layer color | md.comp.button.tonal.focused.state-layer.color | md.sys.color.on-secondary-container |
| Button tonal focused container state layer color - toggle (unselected) | md.comp.button.tonal.unselected.focused.state-layer.color | md.sys.color.on-secondary-container |
| Button tonal focused container state layer color - toggle (selected) | md.comp.button.tonal.selected.focused.state-layer.color | md.sys.color.on-secondary |
| Button tonal focused container state layer opacity | md.comp.button.tonal.focused.state-layer.opacity | md.sys.state.focus.state-layer-opacity |
| Button tonal focused container state layer elevation | md.comp.button.tonal.focused.container.elevation | md.sys.elevation.level0 |
| Button tonal focused label color | md.comp.button.tonal.focused.label-text.color | md.sys.color.on-secondary-container |
| Button tonal focused label color - toggle (unselected) | md.comp.button.tonal.unselected.focused.label-text.color | md.sys.color.on-secondary-container |
| Button tonal focused label color - toggle (selected) | md.comp.button.tonal.selected.focused.label-text.color | md.sys.color.on-secondary |
| Button tonal focused icon color | md.comp.button.tonal.focused.icon.color | md.sys.color.on-secondary-container |
| Button tonal focused icon color - toggle (unselected) | md.comp.button.tonal.unselected.focused.icon.color | md.sys.color.on-secondary-container |
| Button tonal focused icon color - toggle (selected) | md.comp.button.tonal.selected.focused.icon.color | md.sys.color.on-secondary |

**Pressed**

| Name | Token | Value |
| --- | --- | --- |
| Button tonal pressed container state layer color | md.comp.button.tonal.pressed.state-layer.color | md.sys.color.on-secondary-container |
| Button tonal pressed container state layer color - toggle (unselected) | md.comp.button.tonal.unselected.pressed.state-layer.color | md.sys.color.on-secondary-container |
| Button tonal pressed container state layer color - toggle (selected) | md.comp.button.tonal.selected.pressed.state-layer.color | md.sys.color.on-secondary |
| Button tonal pressed container state layer opacity | md.comp.button.tonal.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |
| Button tonal pressed container state layer elevation | md.comp.button.tonal.pressed.container.elevation | md.sys.elevation.level0 |
| Button tonal pressed label color | md.comp.button.tonal.pressed.label-text.color | md.sys.color.on-secondary-container |
| Button tonal pressed label color - toggle (unselected) | md.comp.button.tonal.unselected.pressed.label-text.color | md.sys.color.on-secondary-container |
| Button tonal pressed label color - toggle (selected) | md.comp.button.tonal.selected.pressed.label-text.color | md.sys.color.on-secondary |
| Button tonal pressed icon color | md.comp.button.tonal.pressed.icon.color | md.sys.color.on-secondary-container |
| Button tonal pressed icon color - toggle (unselected) | md.comp.button.tonal.unselected.pressed.icon.color | md.sys.color.on-secondary-container |
| Button tonal pressed icon color - toggle (selected) | md.comp.button.tonal.selected.pressed.icon.color | md.sys.color.on-secondary |

---

#### Button - Color - Outlined

**Enabled**

| Name | Token | Value |
| --- | --- | --- |
| Button outlined outline color | md.comp.button.outlined.outline.color | md.sys.color.outline-variant |
| Button outlined container color - toggle (selected) | md.comp.button.outlined.selected.container.color | md.sys.color.inverse-surface |
| Button outlined label color | md.comp.button.outlined.label-text.color | md.sys.color.on-surface-variant |
| Button outlined label color - toggle (unselected) | md.comp.button.outlined.unselected.label-text.color | md.sys.color.on-surface-variant |
| Button outlined label color - toggle (selected) | md.comp.button.outlined.selected.label-text.color | md.sys.color.inverse-on-surface |
| Button outlined icon color | md.comp.button.outlined.icon.color | md.sys.color.on-surface-variant |
| Button outlined icon color - toggle (unselected) | md.comp.button.outlined.unselected.icon.color | md.sys.color.on-surface-variant |
| Button outlined icon color - toggle (selected) | md.comp.button.outlined.selected.icon.color | md.sys.color.inverse-on-surface |

**Disabled**

| Name | Token | Value |
| --- | --- | --- |
| Button outlined disabled outline color | md.comp.button.outlined.disabled.outline.color | md.sys.color.outline-variant |
| Button outlined disabled outline color (unselected) | md.comp.button.outlined.unselected.disabled.outline.color | md.sys.color.outline-variant |
| Button outlined disabled container color (selected) | md.comp.button.outlined.selected.disabled.container.color | md.sys.color.on-surface |
| Button outlined disabled container opacity | md.comp.button.outlined.disabled.container.opacity | 0.1 |
| Button outlined disabled label color | md.comp.button.outlined.disabled.label-text.color | md.sys.color.on-surface |
| Button outlined disabled label opacity | md.comp.button.outlined.disabled.label-text.opacity | 0.38 |
| Button outlined disabled icon color | md.comp.button.outlined.disabled.icon.color | md.sys.color.on-surface |
| Button outlined disabled icon opacity | md.comp.button.outlined.disabled.icon.opacity | 0.38 |

**Hovered**

| Name | Token | Value |
| --- | --- | --- |
| Button outlined hovered state layer color | md.comp.button.outlined.hovered.state-layer.color | md.sys.color.on-surface-variant |
| Button outlined hovered state layer color - toggle (unselected) | md.comp.button.outlined.unselected.hovered.state-layer.color | md.sys.color.on-surface-variant |
| Button outlined hovered state layer color - toggle (selected) | md.comp.button.outlined.selected.hovered.state-layer.color | md.sys.color.inverse-on-surface |
| Button outlined hovered state layer opacity | md.comp.button.outlined.hovered.state-layer.opacity | md.sys.state.hover.state-layer-opacity |
| Button outlined hovered outline color | md.comp.button.outlined.hovered.outline.color | md.sys.color.outline-variant |
| Button outlined hovered outline color - toggle (unselected) | md.comp.button.outlined.unselected.hovered.outline.color | md.sys.color.outline-variant |
| Button outlined hovered label color | md.comp.button.outlined.hovered.label-text.color | md.sys.color.on-surface-variant |
| Button outlined hovered label color - toggle (unselected) | md.comp.button.outlined.unselected.hovered.label-text.color | md.sys.color.on-surface-variant |
| Button outlined hovered label color - toggle (selected) | md.comp.button.outlined.selected.hovered.label-text.color | md.sys.color.inverse-on-surface |
| Button outlined hovered icon color | md.comp.button.outlined.hovered.icon.color | md.sys.color.on-surface-variant |
| Button outlined hovered icon color - toggle (unselected) | md.comp.button.outlined.unselected.hovered.icon.color | md.sys.color.on-surface-variant |
| Button outlined hovered icon color - toggle (selected) | md.comp.button.outlined.selected.hovered.icon.color | md.sys.color.inverse-on-surface |

**Focused**

| Name | Token | Value |
| --- | --- | --- |
| Button outlined focused container state layer color | md.comp.button.outlined.focused.state-layer.color | md.sys.color.on-surface-variant |
| Button outlined focused container state layer color - toggle (unselected) | md.comp.button.outlined.unselected.focused.state-layer.color | md.sys.color.on-surface-variant |
| Button outlined focused container state layer color - toggle (selected) | md.comp.button.outlined.selected.focused.state-layer.color | md.sys.color.inverse-on-surface |
| Button outlined focused container state layer opacity | md.comp.button.outlined.focused.state-layer.opacity | md.sys.state.focus.state-layer-opacity |
| Button outlined focused outline color | md.comp.button.outlined.focused.outline.color | md.sys.color.outline-variant |
| Button outlined focused outline color - toggle (unselected) | md.comp.button.outlined.unselected.focused.outline.color | md.sys.color.outline-variant |
| Button outlined focused label color | md.comp.button.outlined.focused.label-text.color | md.sys.color.on-surface-variant |
| Button outlined focused label color - toggle (unselected) | md.comp.button.outlined.unselected.focused.label-text.color | md.sys.color.on-surface-variant |
| Button outlined focused label color - toggle (selected) | md.comp.button.outlined.selected.focused.label-text.color | md.sys.color.inverse-on-surface |
| Button outlined focused icon color | md.comp.button.outlined.focused.icon.color | md.sys.color.on-surface-variant |
| Button outlined focused icon color - toggle (unselected) | md.comp.button.outlined.unselected.focused.icon.color | md.sys.color.on-surface-variant |
| Button outlined focused icon color - toggle (selected) | md.comp.button.outlined.selected.focused.icon.color | md.sys.color.inverse-on-surface |

**Pressed**

| Name | Token | Value |
| --- | --- | --- |
| Button outlined pressed container state layer color | md.comp.button.outlined.pressed.state-layer.color | md.sys.color.on-surface-variant |
| Button outlined pressed container state layer color - toggle (unselected) | md.comp.button.outlined.unselected.pressed.state-layer.color | md.sys.color.on-surface-variant |
| Button outlined pressed container state layer color - toggle (selected) | md.comp.button.outlined.selected.pressed.state-layer.color | md.sys.color.inverse-on-surface |
| Button outlined pressed container state layer opacity | md.comp.button.outlined.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |
| Button outlined pressed outline color | md.comp.button.outlined.pressed.outline.color | md.sys.color.outline-variant |
| Button outlined pressed outline color - toggle (unselected) | md.comp.button.outlined.unselected.pressed.outline.color | md.sys.color.outline-variant |
| Button outlined pressed label color | md.comp.button.outlined.pressed.label-text.color | md.sys.color.on-surface-variant |
| Button outlined pressed label color - toggle (unselected) | md.comp.button.outlined.unselected.pressed.label-text.color | md.sys.color.on-surface-variant |
| Button outlined pressed label color - toggle (selected) | md.comp.button.outlined.selected.pressed.label-text.color | md.sys.color.inverse-on-surface |
| Button outlined pressed icon color | md.comp.button.outlined.pressed.icon.color | md.sys.color.on-surface-variant |
| Button outlined pressed icon color - toggle (unselected) | md.comp.button.outlined.unselected.pressed.icon.color | md.sys.color.on-surface-variant |
| Button outlined pressed icon color - toggle (selected) | md.comp.button.outlined.selected.pressed.icon.color | md.sys.color.inverse-on-surface |

## Tokens

Moved to `split-button.tokens.json`. The current rows are in `split-button.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens split-button`.

## Interaction states

<!-- sources: specs (single-source) -->

Visual cues called states convey the current condition of an interactive element or a component.

The colors and state layers for buttons and icon buttons are also utilized by split button states. Refer to those specs for more information.

### Leading button shape

For states like pressed, focused, and hovered, the shape of the inner corners is modified.

![5 states of the leading button in the split button.](https://lh3.googleusercontent.com/HXNWWohWOFX1IuFh8xMMnWtDczymOUA8I7CDja4WgwY3y_9LL-Ns0MjX2KsGanjBtco9oWxaL-tY3t7Vw50DPpdpKhM71bj7uUSY01gKkxiIAg=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed, pressed with focus

### Trailing button shape

When pressed, focused, or hovered, the internal corners shift their form, while the icon moves to the center upon being selected.

![6 states of the trailing menu button in the split button.](https://lh3.googleusercontent.com/h_N1go5ViA5xTyg6nI2IBVOYKAqFx_-KIIRe4x3G3zHumq0gfQTZ3RUz1nUquSZJgSjeTLW5cRqDjcCAvuV2O6yCpoft71pelUWNsxAbTys=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed, pressed with focus
6. Selected, selected with focus

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must enable users to perform these actions:

- Move to every button and engage with them
- Go to any item that the trailing button opens
- Grasp the button's present selection state

### Interaction & style

A minimum target area of 48x48dp is required for every button within the split button. Because small and extra small split buttons possess a height under 48dp, their surrounding target areas must be at least 48dp in height.

![Diagram showing extra small and small split buttons with visible 48x48dp target areas.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dpv69h-1.png?alt=media)

1. Extra small
2. Small

### Initial focus

The leading button should receive focus first, followed by the trailing button. OS settings might influence this behavior.

![Focus on the leading button and trailing button for both LTR and RTL languages.](https://lh3.googleusercontent.com/Hxb_s-kioHaVoJt_tb0g2lLobKLWCPoTiVio9TRl21G3_8Ss0_qrmvpKS-bFeozlGusX8XxyQlG8s9rBSF2VaA_n569tXLPN4Qq9n93ibtBO=s0)

1. Left to right
2. Right to left

### Keyboard navigation

| Keys           | Actions                  |
| -------------- | ------------------------ |
| Tab            | Navigate between buttons |
| Space or enter | Activate focused button  |

### Labeling elements

Buttons share the same accessibility label as the leading button.

![“Watch later” is both the button label text and the accessibility label.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dq2sfs-3.png?alt=media)

Labels for leading buttons must match those used for common buttons

An additional state or comparable label must be used for the trailing icon button to show whether the menu is collapsed or expanded. Use a label that makes it obvious that further options exist. The secondary button's label needs to show it offers extra selections linked to the primary button's function. For example, a secondary button might be titled "More watch options" if the primary one is "Watch later." Follow the [menu accessibility guidance](https://m3.material.io/m3/pages/menus/accessibility/) when labeling the open menu.

![Collapsed state indicated for the trailing button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dq40tg-4.png?alt=media)

Buttons at the end must indicate the menu's current status and signal that additional choices exist
