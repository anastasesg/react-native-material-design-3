---
name: radio-button
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in radio-button.rewrites.json
sources:
  - page: components/radio-button/overview.md
    url: https://m3.material.io/components/radio-button/overview
    lastmod: 2026-07-17
  - page: components/radio-button/guidelines.md
    url: https://m3.material.io/components/radio-button/guidelines
    lastmod: 2026-07-17
  - page: components/radio-button/specs.md
    url: https://m3.material.io/components/radio-button/specs
    lastmod: 2026-07-17
  - page: components/radio-button/accessibility.md
    url: https://m3.material.io/components/radio-button/accessibility
    lastmod: 2026-07-17
---

# Radio button

Sources: [Overview](https://m3.material.io/components/radio-button/overview) · [Guidelines](https://m3.material.io/components/radio-button/guidelines) · [Specs](https://m3.material.io/components/radio-button/specs) · [Accessibility](https://m3.material.io/components/radio-button/accessibility)

Contents:

- Overview
- Resources & availability
- What’s new
- Anatomy
- Usage
- Placement
- Behavior
- Measurements
- Color
- Tokens
- Interaction states
- Accessibility

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Users can pick a single choice among several using Radio buttons

- Choose radio buttons instead of switches if a list allows just one selection
- Ensure the label is easy to scan
- Make selected items stand out more than those not selected

![1 radio button is selected from a list of 4 radio buttons of different ringtones.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmc92gkg1-01.png?alt=media)

Selection is possible for Radio buttons

![1 radio button is selected from a list of 4 radio buttons of different ringtones.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmc92xj30-01.png?alt=media)

Radio buttons

![Diagram of enabled radio button.](https://lh3.googleusercontent.com/dhK9o6CpKl0rU0nNthzBHEz_WjPB264BCIZiXJisj5qoYSGwynygzLH2JUgl2RyYjyArXkZNMdlpDOC6MEm1gY36QdhZED-VFVcPsQuff1rHZg=s0)

1. Radio button icon

## Resources & availability

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/ThemeData/useMaterial3.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/radio-button) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/RadioButton.md) | Available |
|  | [Web](https://github.com/material-components/material-web/blob/main/docs/components/radio.md) | Available |

## What’s new

<!-- sources: overview (single-source) -->

- Color: Updated color associations and support for dynamic color

![App screen with 1 active button selected from list of 3 buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0z3b8a-02.png?alt=media)

Updated color mappings are used for Radio buttons

## Anatomy

<!-- sources: guidelines (single-source) -->

![3 elements of a radio button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0z4md9-12.png?alt=media)

1. Selected icon
2. Adjacent label text
3. Unselected icon

### Adjacent label text

Ensure a label that explains the radio button selection is always placed next to it.

Every option requires a unique label since a user can pick just one radio button.

[Video: Radio button always need label text](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmcelh3zd-GM3_Radio-button_Guidelines_13_IA_v01.mp4?alt=media)

## Usage

<!-- sources: guidelines (single-source) -->

To let people pick one item from several choices, Radio buttons are the suggested method.

A single radio button is the only one that can be chosen simultaneously.

[Video: Radio buttons should always be accompanied by clear inline labels](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmcelfjb2-GM3_Radio-button_Guidelines_02_IA_v01.mp4?alt=media)

Employ radio buttons for:

- Pick one choice out of a group
- Show every possible option

![2 radio buttons are used for allowing or turning off notifications. 2 checkboxes are used for microphone and location access.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmc93t2tz-03.png?alt=media)

Unlike checkboxes, which allow multi-select, Radio buttons enable single-select

![Filter page with 4 sort by options as radio buttons. Relevance is selected.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmc93whon-04-do.png?alt=media)

✓ **Do:** Employ radio buttons if a list allows for just one selection

![Meal options page with the Additions item selected, along with 4 nested checkboxes for selecting various toppings. All checkboxes are selected.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmc93wr1q-05-do.png?alt=media)

✓ **Do:** Employ checkboxes if a list allows for the selection of several options

Do not place radio buttons inside one another or employ radio buttons for picking several choices.

![Selected radio button with 2 nested radio buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmc93ykkg-06_dont.png?alt=media)

✗ **Don’t:** Avoid nesting radio buttons

![2 radio buttons selected at once from a list of 3 buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmc93z4ss-07_dont.png?alt=media)

✗ **Don’t:** Avoid letting radio buttons pick more than one option

### Alternate selection controls

Among various selection controls, Radio buttons enable users to pick items, like toggling settings or choosing options.

To modify preferences or settings, checkboxes and Switches serve as optional selection controls.

![A selected and unselected switch.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmc942yik-08.png?alt=media)

Switches

![An unselected and selected checkbox.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmc942but-09.png?alt=media)

Checkboxes

Select radio buttons if the number of choices is five or fewer.

If screen real estate is limited, a drop-down menu might be a better choice than radio buttons. Nevertheless, these menus increase the user's cognitive load and the total count of clicks.

![A filter UI with 1 radio button selected from a list of 3 buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmc944w0k-10-do.png?alt=media)

✓ **Do:** Employ radio buttons if the number of choices is five or fewer

![A dropdown menu with a list of 4 options.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmc945hgt-11-do.png?alt=media)

✓ **Do:** If room is limited, think about employing a drop-down menu rather than radio buttons

## Placement

<!-- sources: guidelines (single-source) -->

Stacked layouts are frequently used to organize Radio buttons.

![Settings page with 3 stacked radio buttons for selecting a language.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmc949gf8-14.png?alt=media)

Always keep one choice active and arrange Radio buttons in a vertical list.

![3 radio buttons with 1 option selected.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmc94bpsi-16_do.png?alt=media)

✓ **Do:** Ensure that a single choice is always picked by default for Radio buttons

![2 radio buttons side by side with 1 option selected.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwg86p38-16_caution.png?alt=media)

exclamation Caution Refrain from employing radio button lists that are horizontal

## Behavior

<!-- sources: guidelines (single-source) -->

Selecting a radio button occurs if a user taps or clicks the label or the radio button icon.

[Video: Radio buttons should take effect immediately, unless they're in a dialog or page that needs to be saved](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmcelja73-GM3_Radio-button_Guidelines_17_IA_v01.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

![Diagram of radio button layout values.](https://lh3.googleusercontent.com/Mix21eJwewQUVsSEPZiI8V9QtuoPH_Fw_CYVBaXX1vwpGyYgkN0dC8tdrO6WXjS-ADSW8GMMsDP5MNkMUF1i4izhNjHk7lsA8tAHRlZZ-L8H=s0)

Dimensions for Radio button size

| Attribute        | Value |
| ---------------- | ----- |
| Icon size        | 20dp  |
| State layer size | 40dp  |
| Target size      | 48dp  |

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![Diagram of selected and unselected radio button colors.](https://lh3.googleusercontent.com/AiZMdjDtHEF9acx935WgjONj_Kvnb5Zl00C7Q1pxV56QjHx29o9tmyo4ACyJzafBGMDlrnOQBqScIiZY2mk205cbNAtBBqmtDAQR2ya7bcny=s0)

1. Primary
2. On surface variant

### Adjacent text label color

Apply the **on surface** color role to text labels that are nearby. This persists regardless of whether the component or label is being interacted with.

![Radio buttons with labels. The labels are the same color for both selected and unselected radio buttons.](https://lh3.googleusercontent.com/aFf7EK2cXKvdJegnbGx-u44UtDR9NZkQxw81UNCX4Q_D6_dvx_psq5rttJYfH9qytzYEkAxpFiNcej-7JO8Q0Mu6ySIq2h6sfDJN-BHFygZr=s0)

Whether the button is in a selected state or not, its text color does not change

## Tokens

Moved to `radio-button.tokens.json`. The current rows are in `radio-button.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens radio-button`.

## Interaction states

<!-- sources: specs (single-source) -->

To convey the current condition of an interactive element or component, visual representations called states are employed. [Read further on interaction states](https://m3.material.io/m3/pages/interaction-states/overview)

![Diagram of radio button states including enabled, hover, focus, pressed, and disabled.](https://lh3.googleusercontent.com/batG4K9NgonMPOe8NtbqKBf_5HbQhLrGbpIrPzKU2lPdbMfVm8nbualfdj3tFA5cfGE9OLgj4lxybNV6a8-d90gixbpw7mm11V6ky0s5-ik=s0)

1. Enabled
2. Hover
3. Focus
4. Pressed
5. Disabled

Refer to the preceding token module for [state specifications](https://m3.material.io/m3/pages/radio-button/specs#3eef19a6-cdcb-4ecf-b1af-2b8095d485ac).

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Users utilizing assistive technology must have the capacity to perform these actions:

- Move focus to a radio button
- Choose a radio button
- Receive the correct response according to the input method

### Interaction & style

Radio buttons exist in two states: selected or unselected. Picking a single radio button clears the selection of all others. Either zero or one radio button may be selected when a radio group is first initialized.

A group cannot be deselected after a radio button has been picked. To allow users to remove their choice, include a **No option** or **Not applicable** radio button, or offer a distinct method to uncheck every radio button, such as **Clear selection**.

Users must have the capacity to pick an option by clicking the radio button or its text label.

[Video: Only one radio button is selected at a time](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmcelaxg0-GM3_Radio-button_Accessibility_01_IA_v01.mp4?alt=media)

#### Avoid applying density by default

Avoid using density for radio buttons initially. Doing so makes their touch areas smaller than the 48x48 CSS pixels suggested by Material. Rather, offer users options for increased density, such as picking a more compact layout or adjusting the theme.

Maintain a minimum size of 48x48 CSS pixels for every target used to toggle this density setting, so that it remains simple to undo.

### Initial focus

If you are not within the radio group, pressing **Tab** shifts focus to the first radio button or the one currently selected.

**Shift+Tab** targets the final radio when no options have been picked.

Move through the choices by utilizing the **arrows**.

![The Tab key focuses on the first of 2 stacked radio buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmc94qafr-02.png?alt=media)

The focus moves to the first radio option or the item selected at the start when you press Tab

![The up and down arrow keys move through a list of stacked radio buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0z51u6-03.png?alt=media)

The Arrow keys shift focus to the following item within a list

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Tab | Shifts focus to the chosen radio button within the group, or to the first one if no selection exists |
| Shift + Tab | Shifts focus to the chosen radio button within the group, or to the final one if no selection exists |
| Arrows | Shifts focus to and picks the following or preceding radio button. Selection and focus cycle from the final radio button back to the initial one. |
| Space | Chooses the radio button that has focus. No action occurs if it is already selected. |

### Labeling elements

When a radio button is properly connected to its UI text, a screenreader or similar assistive tech announces the UI text first, then the role of the component.

Usually, the title of a radio button set serves as its accessibility label. Its role is **Radio group** .

![Accessibility tags for a radio button group.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd3jpo7w-04.png?alt=media)

Use the category title to label the radio group

Usually, the text label next to a radio button matches its accessibility label.

![Accessibility tags for a radio button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0z56zm-05.png?alt=media)

Use the label text to identify the radio button
