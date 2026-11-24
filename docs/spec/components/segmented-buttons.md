---
name: segmented-buttons
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in segmented-buttons.rewrites.json
sources:
  - page: components/segmented-buttons/overview.md
    url: https://m3.material.io/components/segmented-buttons/overview
    lastmod: 2026-09-16
  - page: components/segmented-buttons/guidelines.md
    url: https://m3.material.io/components/segmented-buttons/guidelines
    lastmod: 2026-09-16
  - page: components/segmented-buttons/specs.md
    url: https://m3.material.io/components/segmented-buttons/specs
    lastmod: 2026-09-16
  - page: components/segmented-buttons/accessibility.md
    url: https://m3.material.io/components/segmented-buttons/accessibility
    lastmod: 2026-09-16
---

# Segmented buttons

Sources: [Overview](https://m3.material.io/components/segmented-buttons/overview) · [Guidelines](https://m3.material.io/components/segmented-buttons/guidelines) · [Specs](https://m3.material.io/components/segmented-buttons/specs) · [Accessibility](https://m3.material.io/components/segmented-buttons/accessibility)

Contents:

- Overview
- Availability & resources
- M3 Expressive update
- Anatomy
- Single-select
- Multi-select
- Usage
- Placement
- Behavior
- Measurements
- Color
- Tokens
- Interaction states
- Accessibility
- M2 to M3 differences

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Users can utilize Segmented buttons to choose between alternatives, change their perspective, or organize items.

> ★ **Note:** Segmented buttons are no longer recommended in the Material 3 expressive update. For those who have updated, use the [connected button group](https://m3.material.io/m3/pages/button-groups/overview/) instead, which has mostly the same functionality but with an updated visual design.

- Icons, text labels, or a combination of both may be used in Segmented buttons
- Available in two versions: multi-select and single-select
- Apply these for basic selections of two to five options (opt for chips when choices are complex or more numerous)

![Two variants of segmented buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7qvais-1.png?alt=media)

1. Single-select segmented button
2. Multi-select segmented button

![Two types of segmented buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7mlxdq-1.png?alt=media)

1. Single-select
2. Multi-select

![Diagram of segmented button indicating 3 parts of its anatomy.](https://lh3.googleusercontent.com/C6AHlXtNzhGMs8gghgCKSba6mwIpYO0fiDnecohrFF3YJraSvBsQL-eXZnCvQJIU9AqRNgtrrvetX0I4UXwI1JyPxy4_rLYmSlkmsr73D_o=s0)

1. Container
2. Icon (optional for unselected state)
3. Label text

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/SegmentedButton-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/segmented-button) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/Button.md#toggle-button) | Available |
|  | Web | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

**May 2025**

Avoid using the segmented button. Instead, employ the [connected button group](https://m3.material.io/m3/pages/button-groups/overview/). [Further details regarding M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

## Anatomy

<!-- sources: guidelines (single-source) -->

![Diagram of segmented button indicating 5 parts of its anatomy](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7n59nt-4.png?alt=media)

1. Segment
2. Container
3. Icon (optional)
4. Label text (optional)
5. Selected icon

### Segments

Between 2 and 5 segments may be used in Segmented buttons. Every segment is distinct and holds an icon, label text, or a combination of the two.

![Side by side view of segmented buttons each with additional segment starting from 2 to 5](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7nap4m-5.png?alt=media)

Segmented buttons, whether multi-select or single-select, may contain between two and 5 segments.

![Mobile UI of data usage screen with segmented button](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7ngd39-6_do.png?alt=media)

✓ **Do:** For picking among two to 5 options, Segmented buttons are the ideal choice

![Incorrect use of segmented button with 6 segments](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7o4u2i-7_dont.png?alt=media)

✗ **Don’t:** Avoid putting more than five segments inside one segmented button. Keep options limited. When you need more than five choices, think about employing a different component, like chips.

### Container

Segmented buttons, similar to standard buttons, feature completely circular corners as their default state.

![Close up detail of segmented button with fully rounded corners](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7o7un8-8.png?alt=media)

Corners of Segmented buttons are completely rounded

### Icons

Text can accompany icons, or icons can function as standalone labels.

When no label text accompanies an icon, that icon needs to convey its intended option unambiguously.

![Side by side view of segmented buttons with different configurations of icons and label text](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7okkk9-9.png?alt=media)

Icons may be part of Segmented buttons

### Label text

Keep labels brief and concise. When a label exceeds the space of its segment, think about employing only an icon.

![Mobile UI of music app showing a segmented button with options for music, albums, podcasts](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7omu8a-10.png?alt=media)

Keep labels brief and easy to understand

![Segmented button with options for day, week, month](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7pqz1e-11_do.png?alt=media)

✓ **Do:** Ensure labels remain brief and uniform in size

![Segmented button with 4 segments. 3 are next to each other. The 4th is wrapped on a new line.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7prory-12_dont.png?alt=media)

✗ **Don’t:** Avoid letting segments break across multiple lines

![Segmented button with text labels reading day, week, month](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7psieh-13_do.png?alt=media)

✓ **Do:** Maintain uniformity across label types

![Segmented button with icons only labels for walking, transit, driving](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7pt9gl-14_caution.png?alt=media)

Caution Icons may substitute for labels, provided that their intent is conveyed explicitly.

![Segmented button with 2 icon only options indicating favorite and bookmark and 3rd option with text label reading recent](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7ptzzf-15_dont.png?alt=media)

✗ **Don’t:** Refrain from combining text labels and icon-only labels. Pick a single label style and apply it to every segment.

## Single-select

<!-- sources: guidelines (single-source) -->

Pick one item from a group, toggle different views, or organize content using a single-select segmented button with a maximum of five options.

As an illustration, employ a single-select segmented button for picking one option from several sizes, like this beverage size selector.

![Mobile UI for ecommerce app with segmented button with 3 beverage size options](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7puwq3-16.png?alt=media)

A segmented button with single select for picking beverage size

## Multi-select

<!-- sources: guidelines (single-source) -->

For sorting or picking between two and five choices, employ a multi-select segmented button. In contrast to single-select, picking is optional, allowing a person to choose none, all, or any number of the options simultaneously.

As an illustration, multi-select segmented buttons might help a user filter price ranges while they search for a restaurant.

![Mobile UI for ecommerce app with multi-select segmented button with 4 price range options ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7pvpf7-17.png?alt=media)

A segmented button with multi-select for sorting restaurant search results

## Usage

<!-- sources: guidelines (single-source) -->

Users can utilize Segmented buttons to choose between alternatives, change their perspective, or organize items.

![A segmented button for switching between restaurants and bar options. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7mnnk2-2.png?alt=media)

Use a segmented button to toggle between bar and restaurant views

Segmented buttons come in 2 variants:

1. Single-select
2. Multi-select

![Side by side view of single and multi-select segmented buttons](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7mz9ev-3.png?alt=media)

1. Only 1 segment is permitted to be active in a single-select segmented button
2. A multi-select segmented button allows for several segments to be active

## Placement

<!-- sources: guidelines (single-source) -->

Ensure that Segmented buttons maintain sufficient spacing relative to the frame or viewport boundary.

For expansive displays, apply a limit to the padding of every button segment to prevent the group from spanning the entire screen.

![Mobile UI with 2-segment segmented button and 4-segment segmented button each with same margins to the viewport edge.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7pwh9i-18.png?alt=media)

✓ **Do:** Provide sufficient margin room. Ensure the button container does not touch the viewport boundary.

![Game store UI with a segmented button the proper width](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7pxu9q-18-a_do.png?alt=media)

✓ **Do:** To maintain usability when screens are larger, apply a maximum padding inside the segments

![Game store UI with a segmented button improperly spanning the entire width of the screen](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7pyzy1-18-b_dont.png?alt=media)

✗ **Don’t:** Avoid letting segmented buttons stretch across the entire width of panes or larger screens. Because this creates excessive padding around the segment label, the button's usability decreases.

Other components, including full-screen dialogs or bottom sheets, may house Segmented buttons.

![Mobile UI with segmented button in bottom sheet](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7q0vrm-19.png?alt=media)

Position a segmented button within a bottom sheet

## Behavior

<!-- sources: guidelines (single-source) -->

For segmented buttons featuring both label text and icons, the checkmark icon takes the place of the icon label once a segment is selected.

[Video: Icons become checkmarks when selected in buttons that also use label text](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmq6a9huq-GM3%20-%20Buttons%20-%20Segmented%20Buttons%20-%20Guidelines%2001%20-%20IA%20-%20v02.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

![Diagram indicating layout values, paddings, and target size for segmented buttons](https://lh3.googleusercontent.com/0shX8UYtu_19Pa79pXEjmEc2GW6UOTINXPAw9K9HoaRUWiUqDJsLbSBiPTvL3Nd315qjZapICkjO0AaTXM93Vx9H_0EOocZddx1YsbmzG38_=s0)

1. Padding and container size
2. Target size

| Attribute                | Value                                           |
| ------------------------ | ----------------------------------------------- |
| Container width          | Dynamic based on labels                         |
| Segment width            | Container width / total segments (Example: 1/3) |
| Height                   | 40dp                                            |
| Outline width            | 1dp                                             |
| Label alignment          | Center                                          |
| Left/right padding       | Min 12dp                                        |
| Padding between elements | 8dp                                             |
| Target size              | 48dp                                            |

### Density

For UIs with restricted space, Density is an option. This setting affects only the height.

![Side by side view of segmented buttons with 4 different density heights](https://lh3.googleusercontent.com/gaOReQpJgFqk-nmLLFHu7hpIFV9BQ6hqnVt8oSC0ZsgpMaeDzc9y-FIcDnkTciniAxMCpPfWD4RMFaEsz33-jSVweXp8mTxgiiL1tPiAATSUWw=s0)

A 4dp reduction in height occurs with every decrease in density

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![Diagram of segmented button indicating its color mappings](https://lh3.googleusercontent.com/YDundjWkMlYTm9ZC1RERNdV1PS0i86yel8Qe8OjWM7OEoMRC2frzBJzmqAywQu1BSW2eAP2ITtJk4A5aKZTS8GtaMqkR4uipO8VZMqGvMzAg=s0)

1. On surface
2. Outline
3. Secondary container
4. On secondary container

## Tokens

Moved to `segmented-buttons.tokens.json`. The current rows are in `segmented-buttons.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens segmented-buttons`.

## Interaction states

<!-- sources: specs (single-source) -->

To convey the current condition of an interactive element or component, visual representations called states are employed. [Read further on interaction states](https://m3.material.io/m3/pages/interaction-states/overview)

### Unselected

![Side by side view of segmented buttons with 5 unselected states.](https://lh3.googleusercontent.com/-uNJiGxEkqwavKi0rqCcQ6_NTV7HdAQ9_eZ9b40fw_6Ij00V60BU3iLu88EgzvFUO0prwPdmKRKoc6KiuVmTZLUTsStYc8PArd4Y2C6G6ts=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed

### Selected

![Side by side view of segmented buttons with 4 selected states.](https://lh3.googleusercontent.com/PMYMRAaXu4kiEdyI_9iuWFzh9CDRnmy7VqZ7H34w8Y2jeJy0KUUZekkTUR35ISHPJxnChOXSeLwkG2VHsL8vT3CayNNfqNbNr1ptUwhBbG4=s0)

1. Selected
2. Hovered on selected
3. Focused on selected
4. Pressed on selected

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

People must have the capacity to:

- Use assistive tech to find and trigger segmented buttons
- Grasp the result of picking any segment

#### Interaction & style

To move via keyboard, use **Tab** to reach the button, then use arrow keys to cycle through the separate segments.

When using single-select segments, the focused segment is toggled by pressing **Enter** or **Space**.

When using multi-select segments, **Space** or **Enter** shall:

- Pick a segment that is not selected
- Choose every segment
- Deselect a segment that is selected

![Tab moves the focus through segments of a segmented button.  Space or enter selects and unselects segments.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7q4935-1.png?alt=media)

Move between segments using Tab, then employ Enter or Space for selecting and deselecting

#### Color contrast

Because segmented buttons group related elements, the outline must maintain a contrast ratio of at least 3:1 against the surface or background. This ensures every button is clearly identifiable.

To indicate selection, employ a color shift along with a checkmark icon. Avoid relying solely on color for this purpose.

![The outline of segmented buttons on the surface passes the minimum contrast of 3:1.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7q6k39-2_do.png?alt=media)

✓ **Do:** Ensure the outline has a surface contrast of 3:1 or more

![The outline of segmented buttons on the surface fails the minimum contrast of 3:1.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7q87p2-3_dont.png?alt=media)

✗ **Don’t:** Avoid using a contrast outline for the segmented button that is below 3:1

#### Initial focus

The initial focus is placed on the first segment. This is the segment furthest to the right or furthest to the left, based on the language direction.

The initial segment receives focus for both multi-select and single select, no matter the selection state.

![Segmented button focus starts on the left for left-to-right languages and on the right for right-to-left languages.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7q9t4x-4.png?alt=media)

For languages read from left to right, focus starts on the left; for those read from right to left, it starts on the right.

#### Keyboard navigation

| Keys           | Actions                           |
| -------------- | --------------------------------- |
| Tab            | Navigate between buttons          |
| Arrow keys     | Move within the component         |
| Space or Enter | Trigger the button that has focus |

#### Labeling elements

Visible text like **Relevance** or **Distance** provides the accessibility label for a segmented button. When a segmented button uses icons instead of text, the accessibility label explains the button's intended action, such as **Inexpensive** for a single currency symbol.

![The the text and accessibility role for the left-most section of a segmented button following “sort by” is  is “relevance.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7qcq3h-5.png?alt=media)

The text label is identical to the segmented button label

Segmented buttons for single selection function as radio buttons, meaning a user picks just one choice. Its label is **Radiogroup**.

Buttons with multi-select functionality act as checkboxes, allowing the selection of several options. Their label is **Checkbox**.

![Selected price range segmented buttons range from $ to $$$$. The accessibility label of the $ button is “inexpensive.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7qpwe0-6.png?alt=media)

Checkbox is the role assigned to the multi-select segmented button

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- **Color:** Updated color associations and support for dynamic color
- **Icons:** A check icon may be used to show a selected state
- **Layout:** A container height of 40dp, which is taller
- **Name and variants:** Toggle buttons was the former name for Segmented buttons. Two official variants exist now: multi-select and single-select.
- **Shape:** Corners that are fully rounded
- **Typography:** Sentence case is used for labels rather than all caps

![Diagram indicating the fully rounded corner radius of a segmented button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwhr0fyz-2.png?alt=media)

A container height of 40dp is now used for Segmented buttons

![Segmented buttons with M2 color mappings, all caps text labels, boxy shape, and shorter height.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fl20oj7ju-example.png?alt=media)

M2: Label text was capitalized and the corner radius was small for Segmented buttons

![Segmented buttons with M3 color mappings, sentence case text labels, fully round shape, and taller height.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw7ruslm-4.png?alt=media)

M3: New color mappings, varied height, sentence-case text, and completely rounded corners characterize Segmented buttons
