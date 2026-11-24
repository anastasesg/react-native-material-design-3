---
name: switch
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in switch.rewrites.json
sources:
  - page: components/switch/overview.md
    url: https://m3.material.io/components/switch/overview
    lastmod: 2026-07-17
  - page: components/switch/guidelines.md
    url: https://m3.material.io/components/switch/guidelines
    lastmod: 2026-07-17
  - page: components/switch/specs.md
    url: https://m3.material.io/components/switch/specs
    lastmod: 2026-07-17
  - page: components/switch/accessibility.md
    url: https://m3.material.io/components/switch/accessibility
    lastmod: 2026-07-17
---

# Switch

Sources: [Overview](https://m3.material.io/components/switch/overview) · [Guidelines](https://m3.material.io/components/switch/guidelines) · [Specs](https://m3.material.io/components/switch/specs) · [Accessibility](https://m3.material.io/components/switch/accessibility)

Contents:

- Overview
- Availability & resources
- Anatomy
- Usage
- Configurations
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

Switches allow users to toggle an item's selection between on and off. They are ideal for modifying settings or other options, which update immediately. Use switches instead of radio buttons when list items require independent control. Ensure the current state is clearly visible at a glance.

![A switch in two states, off and on.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwa9bnl5-1.png?alt=media)

![A switch in 2 states, off and on.](https://lh3.googleusercontent.com/x0AqjOgoDcYjaJyG017Y59vOzTxcqS5NfZ761rJ-Utb8JVw8_RZskFZTYAbBECIFqE23WBpO0Xufv97hXyAerK4lcsli48s_czxN65LlMLk=s0)

![3 elements of a switch.](https://lh3.googleusercontent.com/a4JkZitJC-KZ1qxKfHvM-B2tuC0JqMsA08tY-fRrBhlXDf6JpvjpQD9IAZ0_zg-R1E0tvzAst-VwpSYDGUkfGABeKMCgHcAtXPwan6iiuNILhA=s0)

1. Track
2. Handle (formerly "thumb")
3. Icon

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/ThemeData/useMaterial3.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/switch) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/Switch.md) | Available |
|  | [Web](https://github.com/material-components/material-web/blob/main/docs/components/switch.md) | Available |

## Anatomy

<!-- sources: guidelines (single-source) -->

![3 elements of a switch. ](https://lh3.googleusercontent.com/3lI8U8eFaJEBDsf5YJz4e07h87cub5XTw2qWR3w7BbarbCWicdNE9AF4ewEp_r3qh_evjs105-t5KwM0OdO-ZEeC4-HFV75DIrHi3PyJE1-J=s0)

1. Track
2. Handle
3. Icon (optional)

### Icon (optional)

An icon may optionally be placed inside the switch handle.

[Video: The icon within the handle should always communicate the switch's selection](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwabkmev-GM3-Components-Switch-2-v01.mp4?alt=media)

To highlight the switch’s state, you may employ icons. These symbols must be obvious and distinct so users can easily tell if the switch is off or on.

![2 switches, the unselected state icon is an X, and the selected state is a checkmark.](https://lh3.googleusercontent.com/n_YcGWfROt1o6Ig3SUMsoD2AJnR1ONaC0AjgVUR9CIQ0_zAlMNw-wWfpshgAv5mru4RBPlzTym7BIW8-QZy0ZJMGqXwQ-mMXWP8suAgNL19G=s0)

✓ **Do:** Employ symbols like a checkmark or an X to explicitly signal if the switch is off or on

![A switch’s unselected handle icon is a moon and the selected state icon is a pencil.](https://lh3.googleusercontent.com/LPCQ-Do-7xjhcg4Q-ocCdWlGZiku8V4RY86JpOCxYReqXVAswVegZ-TLmgF7ogz6UjS_zysFsBwyASHQbI4urmMnrKpdXxV0EEq4p8922SLRGQ=s0)

✗ **Don’t:** Refrain from employing icons that are non-binary or more vague, like an edit icon or a moon

### Label text

An inline label that explains the function of the switch when it is active must always accompany Switches.

![Switch label text: 1. Permission manager, App has access to your data. 2. Camera access, app has access to your camera. 3. Show password.](https://lh3.googleusercontent.com/A3Tr_ujhshFdU05BqNPGYMK-n-IYTjRkYIMgLkKqGfjYI5H3uU5oMweusuojA6wu8Xzn9TWID_iSe30uoYweAvECisDP0YKVG-ZEGHKUaT4=s0)

✓ **Do:** Use concise and straightforward labels. The text must explain the control's function while the switch is on.

![On a mobile screen’s privacy settings, 2 switches have “On” label text and checkmark icons. The last switch has “Off” label text and no icon.](https://lh3.googleusercontent.com/Yeafv6eDK5lXb6MUK2aXoRw6D8bo7TFoO62JYzQjQDdojRTeYEDf5iCU8M_MdA67qDGCoaqrAke1B0V_AQYSQy1ISTpT8kykUIKhjk2FvYcSzw=s0)

✗ **Don’t:** Avoid placing label text inside the switch, as the font size would lack accessibility. Instead, employ a suitable icon.

## Usage

<!-- sources: guidelines (single-source) -->

For standalone options and adjusting settings, Switches are the ideal choice.

A binary choice is made by them :

- On and off
- True and false

A switch must trigger its results instantly, bypassing any requirement to save.

[Video: Use a switch to turn an option on and off](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwa9phy3-GM3-Components-Switch-1-v01.mp4?alt=media)

Employ switches for:

- Switch one element between off and on
- Trigger an instant activation or deactivation

![Switch used in notification settings to turn on and off the "play over notifications" function.](https://lh3.googleusercontent.com/1tz8VDpVt3FDyf3v9iiqdxIEuIffJuOaXLSfHDYAN83CaPiKc_YZfO7KnZ2yVTmLNA-gmvxmdsHyXEjArew74BAk5HzKiM350ZagEXfzQ4qaWw=s0)

On mobile, Switches frequently serve to toggle settings between off and on

Binary choices, rather than conflicting ones, are managed by Switches. A single pick that is either off or on is what a binary option signifies.

When a user can pick just one choice from a group, such as a map view or a list, these are opposing options. Instead, employ a connected button group.

![A connected button group with options of List View and Map View.](https://lh3.googleusercontent.com/jH1Tkfo_kEijiXDqUqQIT2VMLZB213Hl414Jrmsh6jr0o_QYlwgLsm_8ikjo_XqhgeRa4wI5FrbMcdpLLgCx33GAabL-wWRJaNJDLSyPs5aV=s0)

✓ **Do:** Select contrasting choices by employing a connected button group

![A switch with non-binary options of List View and Map View.](https://lh3.googleusercontent.com/muDDs8mxZm8vsI9Bu335VCwdRY6E9Yx8mEUNab4_4FlUdRbaNPSFJCfWKOHTEcH6qj6R8p_E0wTt9xfp3nrbvXx0k_NWqpJYp97ZkEAoiMz_2Q=s0)

✗ **Don’t:** Refrain from employing switches for selecting between contradictory choices

### Alternate selection controls

Three primary types of selection controls include switches, radio buttons, and Checkboxes. These allow users to pick items or toggle settings between off and on.

Pick several connected choices from a list by employing checkboxes.

Pick one item from a group by employing radio buttons.

For lists such as settings, employ switches to pick verbose or standalone choices.

![2 checkboxes, 1 unchecked and 1 checked.](https://lh3.googleusercontent.com/xAewYZioxNc7YhmPjwIC4XEG7_8tdA6130j_66kfuFM3H3h2HH0wx8U1kVxPeNz4StMXWMJG0ICxNai-woryizyuiGfJyFBrvUfFqh2DrQ33=s0)

Checkboxes

![2 radio buttons, 1 in an enabled state, 1 in a disabled state.](https://lh3.googleusercontent.com/Xcgd1ZKjqsdww-in_mgrJ56JkF9t5rIVuJGByhtHWgjPDKPGYFRHlV_UU-HKcBCYbW3F9L9mZEwkmXlRl0JdLwUpTsklLQpiVfw_-dWEi80=s0)

Radio buttons

![Mobile screen with checkboxes to select list items and call to action button to update the list.](https://lh3.googleusercontent.com/EeKlgEcp1KJ-9NfC7YPlsc0sQITFitnLnF1iY76rHsZKNPmeu0J5-a3xlnpj_tPlVvoEuQjX2pVze8dqv2WknsVejVR5idvAltny8CMraed79w=s0)

✓ **Do:** For picking multiple items from a set, employ checkboxes instead of switches.

![Mobile screen with checkboxes to select list items and call to action switch to update the list.](https://lh3.googleusercontent.com/wjSLtGs-C59hMUplsvCnFm1IjCYlMNcNUGUsnKoR28RxhApBz0YhW6AlO257nPdJ48NIUTezejDl3h3B3ZbgE4iBHQPMdu39mDkcLZ2VGze3=s0)

✗ **Don’t:** Use a switch instead of a button. Users anticipate that a call to action will be a button rather than a switch.

![Radio buttons used to select a language for a mobile app.](https://lh3.googleusercontent.com/RP-OY6cXjDCXhDkZfdNQmY4crSy5rLCujf8DCTUaNSByNPt1XJYvpWHOZm0d5hLprgl_wfU9YZBGoh8ciq38frIAqP64CddYsZWCLQ4tHGA=s0)

✓ **Do:** Opt for radio buttons instead of switches if a list allows for just one selection

![Mobile screen with switches to select list items and call to action button to update the list.](https://lh3.googleusercontent.com/qhcoEcCH8obBM4P2DNuKMOOKaOgdApSQW-0OZVSc5UD46Ttzdkb_GproXkVIIVsl7jOklP8-8RZf0EzaIOZTUhOi16ruTe4LpFgQwPDnrvLQqQ=s0)

✗ **Don’t:** Refrain from employing a switch for picking several items that need saving. A switch must be instantaneous. Opt for checkboxes instead.

## Configurations

<!-- sources: specs (single-source) -->

1. Without icons
2. Icon on selected switch
3. Icon on selected and unselected switch

![3 example switches with and without icons in on and off states. ](https://lh3.googleusercontent.com/yZbAEZRgNI6uOkunAfaXCx8NAExJ8RsY6DkIjWJMH0DanJdyakTEzO8YFyw1bd3AZdvfJv229_maPQKBRGGddH4NZm7PsouKM_oTEBs3-Bin=s0)

## Placement

<!-- sources: guidelines (single-source) -->

Stacked layouts are frequently used to organize Switches.

![Screen showing labels and stacked switches in varying on/off modes.](https://lh3.googleusercontent.com/ZsqrkLA9mtmq2b2QpUDR2rtnKj9uidOEDais9zRVYzpypNMDiPrcugFoM26TU2BfwIEU2f8ayFkOCJTuuor-EnkTfcRC5AhzhoeJl0_5QK3OBg=s0)

Switches are frequently utilized within Settings screens

## Behavior

<!-- sources: guidelines (single-source) -->

Once an interaction occurs, a switch is considered toggled if its handle moves across the track to the opposite end.

[Video: When selected, the switch handle slides to the opposite end of the track](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwabqhfg-GM3-Components-Switch-3-v01.mp4?alt=media)

The handle size of a switch shifts and the linked action happens right away once a person toggles it.

[Video: The on state of the switch is indicated by a larger handle size](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwabqzdx-GM3-Components-Switch-4-v01.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

![Measurements of switches without icons.](https://lh3.googleusercontent.com/QjZaSle3gkHOtKy1j-YDhEIIdbjF3_Uy3kVXdJnmx7F4Gt-Af66rcmJpNFIKXrGIUg2NSEb9U4UAJ8kx1s50G9oIbfq_7fphlO8MoJd15uLp=s0)

Switches lacking icons

![Measurements of pressed switches without icons.](https://lh3.googleusercontent.com/vFaJZa1Ic9jL9_q6ayhWZw_21xhx2LeDKKJpLRhHisCUpo7tFW-cIHTOdD0mj75_m3ov2BhZQavFK8SqEkAm04X8rP8hE2YynD5so_vjZeev=s0)

Switches in a pressed state lacking icons

![Measurements of switches with icons.](https://lh3.googleusercontent.com/pOvYPjVd1P1HEOyZPLp4jziQmmbT5uMefs4zGCMSHg-fiRFgzXIeAz75RDSyfyZSu3yObf70vL6iiPgRVQtzDTWj8rZVaCR87l-gWjdz66Pr=s0)

Icons within Switches

![Measurements of pressed switches with icons.](https://lh3.googleusercontent.com/wZm_0fDk5iJbWdd6SZL2P6FkEw8Q94mZ9g0laAAb99hOsR4dk08iyhObA6p4OuqUuf8azFV_9Th006NHGZu2A8nw71qCl-DB_SRYOMAeIN4bHQ=s0)

Switches featuring icons in a pressed state

| Element | Attribute | Value |
| --- | --- | --- |
| Track | Height | 32dp |
|  | Width | 52dp |
|  | Outline width | 2dp |
|  | Shape | [md.sys.shape.corner.full](/m3/pages/shape/corner-radius-scale#56e2bfb5-4bec-49bd-b3a3-bd822c8ab88e) |
| Handle | Height (unselected) | 16dp |
|  | Height - with icon | 24dp |
|  | Height (selected) | 24dp |
|  | Height (pressed) | 28dp |
|  | Width (unselected) | 16dp |
|  | Width - with icon | 24dp |
|  | Width (selected) | 24dp |
|  | Width (pressed) | 28dp |
|  | Shape | [md.sys.shape.corner.full](/m3/pages/shape/corner-radius-scale#56e2bfb5-4bec-49bd-b3a3-bd822c8ab88e) |
| State layer | Size | 40dp |
|  | Shape | [md.sys.shape.corner.full](/m3/pages/shape/corner-radius-scale#56e2bfb5-4bec-49bd-b3a3-bd822c8ab88e) |
| Target | Size | 48dp |
| Icon | Size (selected) | 16dp |
| Icon | Size (unselected) | 16dp |

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview/)

![6 color roles of a switch in light and dark themes.](https://lh3.googleusercontent.com/0fyIBhV6SPL8tV1Vk7CtpveaYQ1-am9tJ41EVA-QaywC5FoZ6CmY7Cevkh6gG8HklU2Ojaj4r0d4Po-J0MEVg2VLPzYo1R2FUey0lcFBTu-0=s0)

1. Surface container highest
2. Outline
3. Outline
4. Primary
5. On primary
6. On primary container

### Adjacent text label color

Apply the **on surface** color role to text labels that are nearby. This persists regardless of whether the component or label is being interacted with.

![The large body text adjacent to switches uses "on surface" color and the body text uses "on surface variant."](https://lh3.googleusercontent.com/0Xmcv7IiazLYf6Bpg_WWIU0Cnp32mkTymcUwcgN2QxXbvz2KyCIvTMXDW4sOR-m-jzDd4IO3aHqdSxaX4k73lKiVHr3mTXpkCBztSv60pJTM=s0)

on surface is used for the text label. on surface variant can be used for supporting text.

## Tokens

Moved to `switch.tokens.json`. The current rows are in `switch.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens switch`.

## Interaction states

<!-- sources: specs (single-source) -->

To convey the current condition of an interactive element or component, visual representations called states are employed. [Read further on interaction states](https://m3.material.io/m3/pages/interaction-states)

![5 states of a switch shown in light and dark themes.](https://lh3.googleusercontent.com/PnpKeMQPpfXYol0STNFLWY--Fet6iOSy9Skw-SxaiktaHsBbPbHkXNl2RX7aLYHsrUbIN8LwPshZzNEQF4AM1vqbj70iiVmdzzvwC69U64M=s0)

1. Enabled
2. Hovered
3. Focused
4. Pressed
5. Disabled

Refer to the preceding token module for [state specifications](https://m3.material.io/m3/pages/switch/specs#3708644e-b4d7-4237-bb0a-7afeeae4a9b0).

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Users utilizing assistive technology must have the capacity to perform these actions:

- Use a switch input or keyboard to reach a switch
- Flip the switch between off and on
- Receive the correct response for your input method as described in [Interaction & style](https://m3.material.io/m3/pages/switch/accessibility#c0e9fae1-48df-428b-b028-4f7be071ada3)

### Interaction & style

To signal that touch and cursor control can interact with it, the switch handle grows larger.

**Touch** Interaction feedback is given by the handle size increasing during a drag or tap.

**Cursor** The hover area expands during hover (regardless of whether it is on or off), which visually signals that the handle can be interacted with. The handle itself increases in size upon being clicked.

![The switch handle increases in size when tapped and dragged.](https://lh3.googleusercontent.com/W9k8FZDab4FlAZdkKblIJVtCzjSJ48pu4wxgFourwAHfPsYc5RPK8gTPW4H7hVTj-hJNoR4iqQpZwdnoE14XBpGYLSk2_zBG7hWDC5YNt3r2ew=s0)

Interaction via Touch: Drag, Tap

![The cursor changes from an arrow to a hand pointer when hovering over and clicking the switch.](https://lh3.googleusercontent.com/1waGLXuMxUHtjHjDVCcLWQF2ioH5mGvSRVlVJn9IO1rTSeiTTUE6pG2zQ6VskRok4RHejMQHucCfuiTKcoczKrjuyWT_hsyrERdMS7fJmp5P=s0)

Pointer: Hover, Click

#### Avoid applying density by default

Avoid using density for switches initially, as it reduces their touch areas to less than the 48x48 CSS pixels recommended. Rather, offer users options to opt into increased density, such as through theme adjustments or picking a denser layout.

Maintain a minimum size of 48x48 CSS pixels for every target used to toggle this density setting, so it remains simple to undo.

### Initial focus

Because the handle is the main part of the component for interaction, the focus starts there.

![The focus is on the switch handle, which is toggled on.
](https://lh3.googleusercontent.com/ncRMKB_fQpAaCrlUNBYQ-UXNOAdAP-bmIlZy3hiiGoTic1gTMurPu6wqzFLKBTWIMrhDa3bhrLT4J9Ppg8OLP7BOxKLEKLWvo5egYkDEL8Gw=s0)

The switch handle receives focus

![Space or Enter is used to toggle the switch off.](https://lh3.googleusercontent.com/zJYFK9dmp7xQR83LnteRstjk0HCH3wuryW_dm29AYmjj3K4U6GM91uuwHh9CLjlV49GMndpgnSlYNMgXwR5_OCNySgR7eHvBJgU2MmWXjofVfw=s0)

Press Enter or Space to toggle the switch

### Keyboard navigation

| Keys           | Actions                                                |
| -------------- | ------------------------------------------------------ |
| Tab            | The switch handle receives focus                       |
| Space or Enter | Switches the handle between active and inactive states |

### Labeling elements

When set up properly, the switch's accessibility label relies on the nearby label text.

A screen reader or similar assistive tech announces the UI text and then the role of the component.

![“Dark theme” is the switch’s adjacent label text and the accessibility label.](https://lh3.googleusercontent.com/uQCgvmrYgUn5jsyprqaHwVc9uV4Jgg0cJR11xFDTeF-WdA4w1h72Cm-S3xtz6IwTdRUEpj7rt3vloFZFENV8Q1FVUjffGOptoHDsJYVpQKcqUg=s0)

The nearby UI text may be included in a switch’s accessibility label

Accessibility labels should provide more detail if the text shown in the UI is unclear. A switch that says **Photo album** is an instance where extra context would help explain what the switch does.

Try to use more detailed wording for the nearby label text if you can. Doing so minimizes the requirement for varied accessibility text.

![The accessibility label for the switch is “Photo album access” though the label text is “photo album.”](https://lh3.googleusercontent.com/RL42kRexZDwly3y3IIMPDdcDUEkd7C4jOQuq9me0IQa3vkWH9zl08KjI5yLcp6KCZIM7S8f56Oa4q3FHDC6TgTCJUVngGOWBalNaMtkAJekq=s0)

Although the displayed label says "Photo album", the accessibility label for this switch explains its purpose: "Photo album access"

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Accessibility: The visual look is improved for accessibility
- Color: Updated color maps support dynamic color and satisfy Material's non-text-contrast standards
- Icons: An optional icon can now be placed inside the switch handle
- Layout: The track has increased width and height

![M2 switches in off and on states.](https://lh3.googleusercontent.com/8Q9gMTX5nAY3wJyezAw1JEzmJ6MbTAT3FkVUc7BIO9RUJ485PUwFFlXz7pAutMPh1eI0ScCnGFUd3nuAEfSb_Uo89uV3wfTPotf3njzsUwfo=s0)

M2: A round handle on Switches reaches past the track's border

![M3 switch shown toggled off and toggled on. When switched on, it has a checkmark icon.](https://lh3.googleusercontent.com/P_nhLNZtpt8oAPTScTR_d6oBLsidBWX0xG96t9fCkTURwNMReQpP9Etrpw4rc439wBfOAJBUeGZ39O8goRmRcPk_Ehhnq_wj7qNKFR4Sf70=s0)

M3: The track of Switches is now broader and higher, utilizes updated color mappings, and can display an icon within the handle
