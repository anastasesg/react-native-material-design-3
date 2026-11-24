---
name: button-groups
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in button-groups.rewrites.json
sources:
  - page: components/button-groups/overview.md
    url: https://m3.material.io/components/button-groups/overview
    lastmod: 2026-09-16
  - page: components/button-groups/guidelines.md
    url: https://m3.material.io/components/button-groups/guidelines
    lastmod: 2026-09-16
  - page: components/button-groups/specs.md
    url: https://m3.material.io/components/button-groups/specs
    lastmod: 2026-09-16
  - page: components/button-groups/accessibility.md
    url: https://m3.material.io/components/button-groups/accessibility
    lastmod: 2026-09-16
---

# Button groups

Sources: [Overview](https://m3.material.io/components/button-groups/overview) · [Guidelines](https://m3.material.io/components/button-groups/guidelines) · [Specs](https://m3.material.io/components/button-groups/specs) · [Accessibility](https://m3.material.io/components/button-groups/accessibility)

Contents:

- Overview
- Availability & resources
- M3 Expressive update
- Variants
- Anatomy
- Selection & activation
- Usage
- Configurations
- Behavior
- Measurements
- Density
- Tokens
- Interaction states
- Responsive
- Accessibility

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Interactions among buttons are added and buttons are arranged by Button groups

- Available in **standard** or **connected** styles
- Changes shape during selection or press events
- Segmented button is substituted by connected button groups
- Compatible with every button size: XS, S, M, L, and XL
- Allows for selection-required, multi-select, and single-select

![A standard button group and a segmented button group.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm4sskpfx-1_alt.png?alt=media)

Both icon buttons and buttons may be part of Button groups

[Video: Standard button groups add interaction between adjacent buttons](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm34lmgn1-Button-Group-Hero-alt-2.mp4?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#ButtonGroup(androidx.compose.ui.Modifier,kotlin.Float,androidx.compose.foundation.layout.Arrangement.Horizontal,kotlin.Function1)>) | Available |
|  | [Android Views (MDC-Android): Expressive](https://github.com/material-components/material-components-android/blob/master/docs/components/Button.md#button-groups) | Available |
|  | Web: Expressive | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

To increase interactivity, button groups modify the width, motion, and shape of icon buttons and buttons. [Further details about M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

**May 2025**

The catalog now includes a fresh component. Its naming and variants are:

- Included a standard button group
- Included a connected button group
  - Employ this rather than a segmented button , as that is no longer suggested

Configurations:

- Compatible with every button size: XS, S, M, L, and XL
- Sets a standard shape for every button: square or round

![Standard button group in 3 of 5 available sizes, and segmented button group with just icon buttons and just common buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0ca0qix-1.png?alt=media)

Containers for buttons of various sizes and shapes are called Button groups

## Variants

<!-- sources: specs (single-source) -->

![Various colors and shapes of standard and connected button groups.](https://lh3.googleusercontent.com/Zlys4Fta71zY-GAiCcT-oqug62NMk2muBeMcrPxVq_ZyoZhWxZrY5QlyYMHMI8wb6GSstakH8BmszYQQIEMg14U8WI6cX4v1uKZ_jSFIIYJGZA=s0)

1. Standard button group
2. Connected button group

| Variant | M3 | M3 Expressive |
| --- | --- | --- |
| Standard button group | -- | Available |
| Connected button group | [More on segmented buttons](/m3/pages/segmented-buttons/overview) | Available |

## Anatomy

<!-- sources: guidelines, specs (multi-source) -->

![1 element of a button group.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm4sznpeh-5.png?alt=media)

1. Container

### Container

To prevent product layout shifts during shape and width animations, the default button group container includes padding between buttons. This standard button group fits the width of its internal buttons.

![The container hugs the buttons. Inner padding is highlighted.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0diztnf-6.png?alt=media)

Surrounding elements remain undisturbed when Button groups animate

Button widths within a connected button group must grow so that the group fills the entire surface or page width.

To prevent a connected group from becoming excessively broad on bigger windows, think about applying a maximum width.

![2 connected button groups, with 2 and 4 buttons respectively, spanning the same width on a screen, with margins from the edge.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dj3wcm-18-1.png?alt=media)

Each button within connected button groups grows wider, filling the entire width of their container.

Invisible containers known as Button groups adjust the shape of buttons and provide padding between them. By default, no buttons are inside them.

![The container outlined on both variants of button groups.](https://lh3.googleusercontent.com/909fUN1vEim33Fg-tzKVqEEl_EQRq_GsNWP9dPCSA181-jk63D2BmlLmh8pisBn2zBlyE581QGQUAggrzVLnD1e2dAv10jtBVs8_BMY5XsItOQ=s0)

1. Container

### Common layouts

Combine icon buttons and buttons depending on the situation.

![4 common layouts of button groups.](https://lh3.googleusercontent.com/mB9JxUhRXlbUJhjAnZciD7yqHtJQpwyqJME-B-dTSOz6AQVQbdOHskFsAM7E60jDTOOPx9qjA7YiJt_46pxLrbnr8_wHmIAWBts0Nl1sd0IloA=s0)

1. Label buttons
2. Label buttons and icon buttons
3. Extra small icon buttons
4. Large icon buttons

### Color

Color properties are not available for Button groups. Instead, they utilize toggle button or default button color styles, such as outlined, tonal, and filled. Since they lack container treatment, do not employ text buttons or standard icon buttons.

![The container outlined on both variants of button groups.](https://lh3.googleusercontent.com/9hbmv_ziBEblvbLNhjPIK994tZijzcHgGhHBn_z-e52FBeulOHrdGeVlk4y0G8YWkUVABgf5EvmfpWPJnsSxad4N_QjZ5bW-x3LJ4xRqO0s=s0)

1. Filled
2. Tonal
3. Outlined
4. Elevated

## Selection & activation

<!-- sources: specs (single-source) -->

**Standard button groups** create a relationship among neighboring buttons during selection or activation. The width, padding, and shape of the active button shift, which in turn modifies the width of the buttons beside it.

[Video: A selected button changes shape, and briefly changes the width of itself and adjacent buttons](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmack7ok2-GM3_Expressive_Button%20Group_Selection%20activation_Standard_3P_AI_v01.mp4?alt=media)

**Connected button groups** provide no mutual interaction among buttons during activation or selection.

These solely modify the form of the button that is activated or selected.

[Video: A selected button changes shape without affecting adjacent buttons](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmack8xlo-GM3_Button-group_Specs_Selection-%26-activation_Connected_IA_v01.mp4?alt=media)

## Usage

<!-- sources: guidelines (single-source) -->

Button groups come in two styles: **connected** and **standard**. Interaction is added between neighboring buttons in **standard button groups** to make them react to one another. If a button within a standard group is selected:

- Shape and width are modified for the selected button
- Color also shifts for a selected toggle button
- Buttons that are adjacent shift position and their width changes briefly

![A welcome screen with a colorful standard button group. 2 pink icon buttons are narrow, and 1 purple button is labelled “Get started".](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0di4v84-1.png?alt=media)

A product gains further expressiveness through Button groups

Combine various colors, widths, and button variants to highlight key elements and create visual associations between linked buttons. Typically, every button within a normal group must share the same shape (square or round) and size (XS to XL).

- Reserve various sizes within one group for hero moments
- Refrain from often blending sizes
- Employ a distinct shape in a group solely to provide contrast, convey meaning, or indicate a selected button

![A standard button group with 3 buttons of different colors but the same square shape.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0diaau3-same%20shapes.png?alt=media)

✓ **Do:** Maintain consistent button shapes within a group, while varying attributes such as color and width

![A standard button group with 3 buttons, including a round primary button. A square button is used to add items.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dibcom-different%20shapes.png?alt=media)

exclamation Caution For primary actions, maintain distinct shapes within button groups

**Connected button groups** assist users when they need to pick choices, change perspectives, or organize items on a screen.

Their function mirrors typical groups, but they have no impact on neighboring buttons.

Instead of the baseline segmented button, which is now discouraged, use connected groups.

[Video: Connected button groups can be used to toggle between similar actions](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm34llls1-Button-Group-B-2.mp4?alt=media)

Employ connected button groups for buttons that are selectable and share related content.

![A shopping app with an option to choose the volume of an item using a connected button group.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dijxcq-16.png?alt=media)

A connected button group is effective for actions that are tightly linked

For toggle buttons in multi-select or single-select layouts, employ connected button groups.

Do not employ a connected group if no buttons are capable of being toggled.

![2 filters using connected button groups of 2 and 4 items. The group with 4 items has multiple buttons selected.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0diog82-18.png?alt=media)

Apply single or multi-select styles to the connected button group

### Color

Do not combine different color styles within connected button groups, as this may obscure which item is emphasized or selected.

![Selecting a button in a connected button group labelled “My files,” “Shared,” and “Computers.”](https://lh3.googleusercontent.com/eUF5jkygvsUgcQm3ey4C4f3n04x79AaJvSz9AmeLk9FBserFzb7VbHkTo316YyrAMQAv62NxJdQy0p7LWIONggFliGMGnjLUbSuFjulASYcx=s0)

✗ **Don’t:** Avoid combining different color styles when using connected button groups

## Configurations

<!-- sources: specs (single-source) -->

![Five sizes of button groups and two shapes of button groups.](https://lh3.googleusercontent.com/tXvGi5QNHXaEdYS0QIwTTJHGUdhlUv1s8dzEvt3yvdhs0CCvXGe3Y3bBOTJvHKv2VA3DPdHEWmLb9UAY_h5Gls6mTe6ihCadt0qIZbdLS7SY2g=s0)

1. Extra small
2. Small
3. Medium
4. Large
5. Extra large
6. Single-select and multi-select
7. Round and square

| Category | Configuration | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Size | XS, S, M, L, XL | -- | Available |
| Default shape | Round, square | -- | Available |
| Selection | Single-select, multi-select, selection-required | [More on segmented buttons](/m3/pages/segmented-buttons/overview) | Available |

## Behavior

<!-- sources: guidelines (single-source) -->

### Pressed

Pressing a button alters its shape and width. For a standard button group, the width of neighboring buttons is also modified when one is pressed. Only the shape of the pressed button is updated in a connected button group.

[Video: Pressing buttons in a standard group changes the width of adjacent buttons](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fljnt9-Button-Group-D.mp4?alt=media)

### Selected

When a button is selected, its form must shift between square and round, or round and square.

[Video: Selected buttons should change shape](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm34lm16p-Button-Group-Hero-alt-2.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

### Standard button group

Padding is placed between every button in standard groups. To maintain a target size of at least 48dp for accessibility, this padding varies by button size. For further information regarding padding, see [Button specs](https://m3.material.io/m3/pages/common-buttons/specs) and [icon button specs](https://m3.material.io/m3/pages/icon-buttons/specs).

![Standard button group padding measurements.](https://lh3.googleusercontent.com/RGY_WzbLD07B3K6DGITtC-0NcW5LQI1HS1L-g0O4Lt0wttv2BWMZQWR2LqpG39dzWUHBNqCx12noXUfNGg2PKUhJVJcW-ndLNWd0LJ-H8wVW=s0)

1. XS: 18dp
2. S: 12dp
3. M: 8dp
4. L: 8dp
5. XL: 8dp

### Connected button group

Apply 2dp padding to every connected button group. Doing so ensures a consistent look across the system.

![Connected button group padding and corner radius measurements.](https://lh3.googleusercontent.com/tyj4mLRYzA86JWOUFPOV0mFMQxD7ckw1kX2zjPh0iOs4KV_jy6SCEtBmeQASzBTE9ULLNl0NY_jT32BX76pcZDRzLsRJ4PQgdvoi0IfOyLs=s0)

1. XS: 4dp
2. S: 8dp
3. M: 8dp
4. L: 16dp
5. XL: 20dp

![Connected button group padding and corner radius measurements for square buttons.](https://lh3.googleusercontent.com/DiysV2VqS8bJV3jH34XtaPeeGGi2Svo6ZIFJhmjAeYH0zOw7-6P-5qgZeRy2A6CoXA2mgQ0WMXanpp3k0FqLX7ez6AhGTGnztpRBRiqQzND0=s0)

1. XS: 4dp
2. S: 8dp
3. M: 8dp
4. L: 16dp
5. XL: 20dp

### Minimum widths

A minimum width of 48dp and target areas of 48dp are required for small and extra small connected button groups.

![48x48dp accessible target areas on the XS and S connected button groups.](https://lh3.googleusercontent.com/3YpaF7-0WXRLTv6vxHgKCSJBsLTOFIaTw5JZ5795oi7393Y_y8hlC-gNbJh57zwFbM8SJ6VsaQMH9dVZW3E6RTF2ZtysUXJaufAilOko_hZV=s0)

1. Extra small
2. Small

## Density

<!-- sources: specs (single-source) -->

The density of internal buttons is reflected in how Button groups adjust. [Further details on density](https://m3.material.io/m3/pages/grids-spacing/density)

![Connected button groups at 0, -1, -2, and -3 density.](https://lh3.googleusercontent.com/yW6GJfPC6vob2O0uaXXiMDGwKXMv7majvHsxv9MEQGBjXCtZg0YERe27DGduNwB1ofpRLw4evKy_CZWsciavxwo6bvOHrDwnL_tjvUGXmB6t=s0)

The height of internal buttons, even with density, determines how Button groups adjust.

## Tokens

Moved to `button-groups.tokens.json`. The current rows are in `button-groups.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens button-groups`.

## Interaction states

<!-- sources: specs (single-source) -->

### Standard button group

Standard button groups adjust the shape and width of the pressed button as well as those next to it.

![5 states of a standard button group.](https://lh3.googleusercontent.com/gQSD-N83stSwtNWu4Vgei7se_1vFmSqc8L7QyZ_u66ja9ZsX_71o7I8800O7qg8TBICKzr6L2vBtv09cuWq4NAzoND8_lIYAS0DqxkrOh6tM=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed

For a standard button group, the shape of a selected toggle button must shift from square to round. Its hue should be updated based on the [button specs](https://m3.material.io/m3/pages/common-buttons/specs).

![5 states of a standard button group with toggle buttons.](https://lh3.googleusercontent.com/81FApYiTXho8D7eyhKVzVF5qhIRk02bF6rEp6QoLXRtnuW94g2EoBt1EQLLK7h2vRiKsRbNHUyYa3OCvVQRVW3jGBVlkBqaiNrK6oiVZEIad1w=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed

### Connected button group

Shape modifications for connected button groups differ from those of standard button groups. Adjacent buttons are not influenced when a button is selected.

![5 states of a segmented button group.](https://lh3.googleusercontent.com/zh7Dh6_ChlGUt5mWmhDpY_dTPHFXlFOmdfy2AJEpn013_utxmX5it3VZuG3iyveqk3N3Pj07dV4a2XtWhOkmn4FbvwvuPHUVa0YYRuTa6WJ3vw=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed

![4 states of a segmented button group with toggle buttons.](https://lh3.googleusercontent.com/N09iT9pfuy2j_ZfeAqJIUzPo31zdiKwWd0P-BH5eVSj3QR3JWxULGnjVnTbavy0VNZX5lhBc9Dyw1NTBThW5rbaOUcJ25kePIXmYaKTB0Ikx=s0)

1. Enabled
2. Hovered
3. Focused
4. Pressed

## Responsive

<!-- sources: guidelines (single-source) -->

An interface can adjust or react to circumstances like usage, device, and the user through adaptive design. [Learn more about adaptive design](https://m3.material.io/m3/pages/layout-overview/adaptive-design/)

### Resizing

Keep Button groups on one line as they shift across layouts. Avoid letting them wrap onto a second line. To maintain proximity between elements, you can stack several button groups. Nevertheless, vertical interaction is not supported for button groups.

You can configure single buttons or Button groups to use **flexible** or **fixed** resizing:

- **Fixed** : Set the padding, size (XS to XL), or button width (narrow to wide) by hand for every breakpoint.
- **Flexible** : The button group and buttons adjust their width automatically. Button groups expand until every flexible button reaches its maximum width.

When you manually change the width of a button, do not expand icon buttons past the wide configuration.

![Two button groups, each with distinct width, size, and padding adjusted to fit two different window sizes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0djrht4-1.png?alt=media)

To accommodate various breakpoints, the padding, size, and width of Buttons may be modified by hand

When windows are compact, try employing narrower, smaller buttons to ensure the entire button group fits. For extra large and large windows, try using wider, larger buttons to occupy the open space more effectively.

Button groups or flexible buttons resize their width automatically.

[Video: Set the size, shape, and padding to manually adjust the button group at different breakpoints](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fma2ph39h-GM3_Expressive_Button-Groups_Guidelines_12_IA_v01.mp4?alt=media)

Ensure that attributes such as size and color maintain the visual hierarchy of every button as you scale for larger breakpoints. As an illustration, the primary action must stay the most visually prominent, widest, or largest button across all breakpoints.

[Video: Maintain hierarchy across layouts and devices](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fma2pii3g-Gm3_Expressive_Button-groups_Guidelines_13_IA_v01.mp4?alt=media)

### Presentation

For smaller breakpoints, buttons located at the trailing edge of the button group may be set to fold into an overflow menu, reappearing when sizes increase. Position this overflow menu at the group's trailing end.

Button group behavior does not influence Buttons located externally.

[Video: Buttons should become hidden in an overflow menu or visible again, depending on screen size. Buttons outside the button group, like the end call button, will not be affected.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fma2pjcic-GM3_Expressive_Button-Groups_Guidelines_14_IA_v01.mp4?alt=media)

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Users utilizing assistive technology must have the capacity to perform these actions:

- Use and move through every button within the group
- Recognize which buttons have been selected

### Interaction & style

A minimum 48x48dp target is required for every button within a group. To maintain accessible targets, larger inner padding is used for small and extra small button groups. Do not decrease the padding for these sizes.

![Extra small and small button groups with 48x48dp target areas annotated over top. The area is larger than the buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dgm57d-tap%20targets.png?alt=media)

1. Extra small button group
2. Small button group

#### Initial focus

Focus cannot be set on the button group container. The first button within the group should receive the starting focus, followed by the remaining buttons.

![Focus order lands on the first button, then the next buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dgsbc6-focus.png?alt=media)

The first button, rather than the container, must receive the starting focus

Navigate toward a button group by pressing **Tab**, move through the group's individual items using arrow keys, and pick a highlighted button with **Enter** or **Space**.

![Button group with annotations for navigation with Tab and selecting with Space or Enter.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmu4dvwu6-03.png?alt=media)

1. Tab: The first button receives the starting focus
2. Arrow keys: Move through the list of items
3. Space or Enter: Activates the item that is focused

### Keyboard navigation

| Keys           | Actions                           |
| -------------- | --------------------------------- |
| Tab            | Navigate between buttons          |
| Arrow keys     | Move within the component         |
| Space or Enter | Trigger the button that has focus |

### Labeling elements

You do not have to provide a label for the button group container. Instead, follow the accessibility rules for icon buttons and buttons when labeling each one.

![In a messaging products, an email icon is labelled “email” with the role “button”.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dh20ef-label.png?alt=media)

Provide a label for every button in the button group
