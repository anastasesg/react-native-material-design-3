---
name: checkbox
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in checkbox.rewrites.json
sources:
  - page: components/checkbox/overview.md
    url: https://m3.material.io/components/checkbox/overview
    lastmod: 2026-08-12
  - page: components/checkbox/guidelines.md
    url: https://m3.material.io/components/checkbox/guidelines
    lastmod: 2026-08-12
  - page: components/checkbox/specs.md
    url: https://m3.material.io/components/checkbox/specs
    lastmod: 2026-08-12
  - page: components/checkbox/accessibility.md
    url: https://m3.material.io/components/checkbox/accessibility
    lastmod: 2026-08-12
---

# Checkbox

Sources: [Overview](https://m3.material.io/components/checkbox/overview) · [Guidelines](https://m3.material.io/components/checkbox/guidelines) · [Specs](https://m3.material.io/components/checkbox/specs) · [Accessibility](https://m3.material.io/components/checkbox/accessibility)

Contents:

- Overview
- Availability & resources
- Anatomy
- Usage
- Behavior
- Measurements
- Color
- Tokens
- Checkbox
- Interaction states
- Responsive
- Accessibility
- Avoid applying density by default
- M2 to M3 differences

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Checkboxes allow for the activation or deactivation of a single item, or the selection of several items within a list.

- Choose checkboxes over radio buttons or switches when a list permits multiple selections.
- Ensure labels are easy to scan.
- Make selected items stand out more than those not selected.

These components exist in indeterminate, selected (hover), and unselected states. They are utilized for items in a list.

![3 checkboxes in a diagram demonstrating all three states.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmcyjgb31-01.png?alt=media)

![A list of burger additions represented with checkboxes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0yt1n6-1.png?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/Checkbox-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/checkbox) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/Checkbox.md) | Available |
|  | [Web](https://github.com/material-components/material-web/blob/main/docs/components/checkbox.md) | Available |

## Anatomy

<!-- sources: guidelines (single-source) -->

![Diagram of checkbox indicating the 2 parts of its anatomy.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmcypfx6t-7.png?alt=media)

1. Container2. Icon

## Usage

<!-- sources: guidelines (single-source) -->

Employ checkboxes for:

- Pick several or a single choice from a menu
- Show a collection that includes nested choices
- Toggle a setting's state within a desktop environment
- Cluster related choices visually

![List of 80's songs indicating choice through checkbox selection.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0vnl39-2.png?alt=media)

Use Checkboxes to pick several connected choices

When a list contains several connected choices that can be picked, employ Checkboxes rather than switches. These components occupy less room than switches and provide a clear visual grouping for comparable elements.

![List indicating choice with checkbox selection.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0vok05-3_do.png?alt=media)

✓ **Do:** Use Checkboxes so that users can pick multiple items from a set. All options can be quickly toggled on or off via a parent checkbox.

![A list with multiple switches selected.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0vwf9n-4_dont.png?alt=media)

✗ **Don’t:** Avoid switches when a list contains several options. Use checkboxes instead. These suggest a connection between items and occupy less visual space.

### Alternate selection controls

Three primary selection controls include switches, radio buttons, and Checkboxes. These tools assist users in making decisions, such as toggling settings or picking options.

- For picking several connected choices from a list, employ checkboxes.
- For choosing only one item from a list, employ radio buttons.
- For picking independent or detailed list items, such as settings, employ switches.

![Diagram of 2 radio buttons, one selected and one unselected.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmcypcjyf-5.png?alt=media)

Radio buttons

![Diagram of 2 switches, one selected and one unselected.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0vwj88-6.png?alt=media)

Switches

## Behavior

<!-- sources: guidelines (single-source) -->

Users can pick several checkboxes within a list.

[Video: Selecting multiple items in a list using checkboxes](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwj3f7ot-GM3-Components-Checkbox-Guidelines-1-v01.mp4?alt=media)

A parent-child connection may exist between different Checkboxes.

- Every child checkbox is selected once the parent checkbox is checked
- All child checkboxes are deselected if the parent checkbox is unchecked
- A parent checkbox turns into an indeterminate checkbox when only a few child checkboxes are selected. Selecting an indeterminate checkbox marks all child items as checked.

[Video: Use a parent checkbox to make it more efficient to select many items](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwj3h4ri-GM3-Components-Checkbox-Guidelines-2-v01.mp4?alt=media)

A checkbox conveys its selected status in a distinct and immediate manner once it is selected.

When an action is for toggling a state, it must be performed instantly.

[Video: Turning an item on or off using a checkbox](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwj3iba1-GM3-Components-Checkbox-Guidelines-3-v01.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

![Diagram of a selected checkbox with a container width and height of 18dp and a state-layer width and height of 40dp.](https://lh3.googleusercontent.com/CcUqIZiHlrkBXYmqL54pCjCjsNpVnHsMf6QdUXITGzV89PkHrNbV84_w9I5ZgcNPlMFcCVbTxYhZzVbMESebqg2wWiSlqbYaRNstFOLT5P-s=s0)

| Attribute              | Value          |
| ---------------------- | -------------- |
| Container size         | 18dp           |
| Container corner shape | 2dp            |
| Icon size              | 18dp           |
| Icon alignment         | Center-aligned |
| Target size            | 48dp           |
| State-layer size       | 40dp           |

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![Checkbox color roles in light and dark themes.](https://lh3.googleusercontent.com/tRScc_0bS1gM7jai2Ojj3qDzyhE696wedzZNPry2Pson8ONvZ_S_IoRUO6RwZBC5-YQUmgqLKG0xWldIJ5y_DT6lfRcty3F0JPY7pJvbqkZG=s0)

1. Checkbox
2. State-layer
3. Icon

### Adjacent text label color

Apply the **on surface** color role to text labels that are nearby. This persists regardless of whether the component or label is being interacted with.

![Checkboxes with text labels. The text color is the same for checked and unchecked checkboxes.](https://lh3.googleusercontent.com/712ygEoSMR9tGvygN9LKJ8DZ7BhOWkzxv1y86AilaXmqdTa30fz5WP68koUEZThkz30akxDDI3CUbIxJh6PeEKIj2HK48__RTspIhYMIFFeX=s0)

Whether the checkbox is checked or not, the color of the text does not change

## Tokens

Moved to `checkbox.tokens.json`. The current rows are in `checkbox.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens checkbox`.

## Checkbox

<!-- sources: specs (single-source) -->

![Diagram of checkbox indicating the 2 parts of its anatomy.](https://lh3.googleusercontent.com/o7Jd5nbugG-76fMDJwv-WD-ardrEfZF5Nxfq_8Pikz0V6pnzJXvDA6C4NPzOpZ3z39Rjb6tb1yxxQs8GBhn0L11_ozezB4FsTlSHGIQrRFcz=s0)

1. Container
2. Icon

## Interaction states

<!-- sources: specs (single-source) -->

To convey the current condition of an interactive element or component, visual representations called states are employed. [Read further on interaction states](https://m3.material.io/m3/pages/interaction-states/overview)

![Side by side view of states in light and dark themes.](https://lh3.googleusercontent.com/Yor59BqmDg2qk4vgXtDVI9FzkAcqUFQZ4EjWrwLc_rYafcVTgirLkf-bt1t7JbvpRyPYQYvrP8ZM_ZgYUA17VWtk1h9UJcckiG_W0NPLDled=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed

## Responsive

<!-- sources: guidelines (single-source) -->

Grouping available actions and linked controls is easier in expanded breakpoints by putting checkboxes inside a contained area, like a side sheet.

![Desktop screen showing music albums and a side sheet containing checkboxes for filtering music genres.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0vp83b-8.png?alt=media)

On bigger displays, a side sheet is able to cluster connected controls

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must enable users to:

- Move focus to a checkbox
- Switch the checkbox state between on and off
- Receive the correct response according to the input method described in [Interaction & style](https://m3.material.io/m3/pages/checkbox/accessibility#6a2f55e5-2fa0-4204-b6d1-62362dda89c7)

### Interaction & style

An option can be chosen by users clicking on the checkbox or the text label.

![In a list, checkboxes for 2 items are selected via their text labels.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0vkh7s-1.png?alt=media)

Selecting a checkbox by clicking its text label

Three states exist for the parent checkbox: indeterminate, unselected, and selected.

Whether other Checkboxes in a group are active or not does not affect if a Checkbox is selected or unselected.

A parent checkbox enters an indeterminate state when only a few of its child checkboxes are selected. All child checkboxes are checked if an indeterminate parent checkbox is selected.

![In a list, a child checkbox for 1 item is selected and the parent checkbox is in indeterminate state.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmcyq4z51-2.png?alt=media)

A state of indeterminate selection showing that a group contains at least one selected checkbox

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Tab | [Further details regarding enabled state](/m3/pages/interaction-states/applying-states#39b2fc90-01db-41b5-b6f8-47be61ed1479) |
| Space or Enter | Toggles the selection state of the chip that has focus |
| Backspace or Delete | [Further details regarding focused state](/m3/pages/interaction-states/applying-states#bc6d6853-48ef-490e-8076-448e89e69f0f) |
| Arrows | Shifts the focus from chip to chip |

### Labeling elements

When UI text is properly associated with the checkbox, tools for accessibility (like a screen reader) announce the UI text and then the role of the component.

Usually, the text label next to a checkbox serves as that checkbox's accessibility label.

![Accessibility labels of a checkbox.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0vlqi0-3.png?alt=media)

The checkbox text label is explicitly described by the accessibility label

## Avoid applying density by default

<!-- sources: accessibility (single-source) -->

Avoid using density for checkboxes initially, as it reduces their touch areas to less than the 48x48 CSS pixels recommended. Rather, offer users options for increased density, such as switching the theme or picking a more compact layout.

Maintain a minimum size of 48x48 CSS pixels for every target used to toggle this density setting, so that users can undo the change simply.

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Color: Updated dynamic color support and fresh color associations
- States : Added error conditions for indeterminate, selected, and unselected, plus new indeterminate states

![Color mapping of a checkbox in M2.
](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmab66psf-2.png?alt=media)

M2

![Color mapping of a checkbox in M3 with new color.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmab66tlq-3.png?alt=media)

M3
