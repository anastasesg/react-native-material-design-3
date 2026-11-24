---
name: lists
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in lists.rewrites.json
sources:
  - page: components/lists/overview.md
    url: https://m3.material.io/components/lists/overview
    lastmod: 2026-08-06
  - page: components/lists/guidelines.md
    url: https://m3.material.io/components/lists/guidelines
    lastmod: 2026-08-06
  - page: components/lists/specs.md
    url: https://m3.material.io/components/lists/specs
    lastmod: 2026-08-06
  - page: components/lists/accessibility.md
    url: https://m3.material.io/components/lists/accessibility
    lastmod: 2026-08-06
---

# Lists

Sources: [Overview](https://m3.material.io/components/lists/overview) · [Guidelines](https://m3.material.io/components/lists/guidelines) · [Specs](https://m3.material.io/components/lists/specs) · [Accessibility](https://m3.material.io/components/lists/accessibility)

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
- List (baseline)
- Color
- Tokens
- Interaction states
- Responsive
- Accessibility
- Indicate selection with more than color
- Focus
- M2 to M3 differences

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Lists serve as vertical, continuous indexes containing images and text. They assist users in locating and interacting with particular items. To optimize these, follow these practices:

- Arrange items using numerical or alphabetical logic.
- Ensure items remain brief for quick scanning.
- Maintain a uniform layout for actions, text, and icons.
- Select either segmented or standard styles.

Lists can be varied by modifying the image, trailing icon, supporting text, and label text of an item. Components may include:

1. Avatars, icons, videos, or images in the leading position
2. Icon buttons, icons, or text in the trailing position

![1 list contains 3 items, each with a label text, supporting text, and trailing text. A music app shows list items with leading images.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmi8nxjh0-01.png?alt=media)

![3 list items show different layout options, with varying sizes of elements in the leading slot.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiewlynz-01.png?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/ListTile-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/lists) | Available |
|  | [Jetpack Compose: Expressive](https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#ListItem%28kotlin.Function0,androidx.compose.ui.Modifier,kotlin.Function0,kotlin.Function0,kotlin.Function0,kotlin.Function0,androidx.compose.material3.ListItemColors,androidx.compose.ui.unit.Dp,androidx.compose.ui.unit.Dp%29) | Available |
|  | [Android Views (MDC-Android)](https://developer.android.com/develop/ui/views/layout/recyclerview) | Available |
|  | [Android Views (MDC-Android): Expressive](https://github.com/material-components/material-components-android/blob/master/docs/components/List.md#m3-expressive) | Available |
|  | [Web](https://github.com/material-components/material-web/blob/main/docs/components/list.md) | Available |
|  | Web: Expressive | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

A fresh segmented look, better selection handling, and slot compatibility are now available for Lists. [Further details about M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

**December 2025**

Variants:

- An **expressive** list was introduced
  - Suggested for fresh designs
- The baseline List remains accessible

Updated aesthetic looks:

- Standard or segmented
- Highlighted selection states
- Flexible slots

Supported platforms:

- [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/List.md#m3-expressive)
- [Jetpack Compose](https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#ListItem%28kotlin.Function0,androidx.compose.ui.Modifier,kotlin.Function0,kotlin.Function0,kotlin.Function0,kotlin.Function0,androidx.compose.material3.ListItemColors,androidx.compose.ui.unit.Dp,androidx.compose.ui.unit.Dp%29)

![2 party planning lists with 2 completed list items each. In 1 list, the selected items are highlighted.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmi8pwbjv-02.png?alt=media)

Enhanced selection states are part of expressive lists

## Variants

<!-- sources: specs (single-source) -->

### Expressive lists

For adaptable styling, slots that can be modified, and selection states that stand out, employ the expressive list variant.

![2 expressive lists: a photos list on a tablet, and a song list on mobile.](https://lh3.googleusercontent.com/za34_v9MVYFLgx4_LMophxugdmjrYW0gWSPfWtA_ntmDC74Lx_qID9YyOa7IEqJ73xCrYnCAXghjFmDugBK86DdvpEUUKbkfWTYCA2pV5iwt=s0)

Round edges and a segmented look characterize an expressive list

### Baseline lists

You can still employ baseline lists, although they lack current slot functionality, selection treatment, and visual style. For web, expressive lists are constructed using baseline lists as a foundation.

[View the specifications for baseline lists](https://m3.material.io/m3/pages/lists/specs#94cf7f4d-fe29-4fab-9aae-a99e9b754329)

![3 baseline list items with square corners.](https://lh3.googleusercontent.com/N4Dqm-y0qh8NW2KuKAqcRAmf_oyfUyeY2HgR3cHvoCwL-cM6j7fuAg97gGrX73Rs25WTv-POEG1ZSlXeyFPRkjhexmngaaSJMDJV0azeZXhV=s0)

Standard colors and square corners characterize baseline list items

| Variants | M3 | M3 Expressive |
| --- | --- | --- |
| Lists (expressive) | -- | Available |
| Lists (baseline) | Available | Not recommended., Use expressive lists instead. |

## Anatomy

<!-- sources: guidelines, specs (multi-source) -->

![List diagram with 10 elements.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiewsyte-06.png?alt=media)

1. Container
2. Label text
3. Supporting text
4. Trailing text
5. Trailing icon
6. Trailing selection control - checkbox, radio button, switch
7. Leading avatar container
8. Leading avatar text
9. Leading icon
10. Leading media - image or video

### Container

All elements and items of a list are contained by list containers. The height of a list item depends on its tallest internal element. [Check layout measurements](https://m3.material.io/m3/pages/lists/specs#1824b94d-7d17-4a29-889f-d277037a1313)

If an image is part of a list item, you might want to adjust the container color by employing a content-based color scheme. Use this for an interaction or the enabled state.

[Video: A list item can include a leading image and a vibrant color](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiewwh4p-GM3%20-%20Expressive%20-%20Guidelines%2007%20-%20v02.mp4?alt=media)

### Label & supporting text

Maintain concise label text. For better scannability of list items:

- Keep supporting text between one and three lines
- Cut off supporting text based on the size of the screen

[Refer to adaptive guidance](https://m3.material.io/m3/pages/lists/guidelines#561cc637-aa43-4055-be1e-0716faeef7af)

![A list item with a leading image, concise label text “Art events”, and 2 lines of truncated supporting text.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiex0v5m-08.png?alt=media)

Keep supporting text between one and three lines

### Icons

**Leading icon** To assist users in scanning lists, a leading icon must offer a brief visual hint connected to the label text of the item.

**Trailing icon** To signal an action, such as **Show more**, or to convey status, a trailing icon is frequently employed.

![Leading icons should relate to the label text 
A list of items with leading and trailing icons on a mobile device.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiexc5t2-9.png?alt=media)

1. Icons at the start must be relevant to the label text
2. Icons at the end may signal an action

### Leading media

A leading video, image, or avatar may be included in list items. To make scanning easier, place these visuals at the leading edge of the list.

A video player might launch from leading video thumbnails, or they could play inside the list.

![A list of plants with images at leading edge.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiexhs7r-10.png?alt=media)

✓ **Do:** Put helpful imagery, such as thumbnails, on the leading side of a row for better scannability

![A list of plants with an image in the middle of the row makes it difficult to align the name and price.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiexip9k-11.png?alt=media)

exclamation Caution To prevent scanning issues within the list, do not put visuals in the middle of a row

#### Avatars

To depict an entity or individual, list items may feature images with expressive or circular forms.

For different materials, like videos or products, employ rectangular or square images.

![List of contacts with avatars with a circular, expressive crop to indicate a person.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiexkoay-12.png?alt=media)

Represent an entity or individual by employing a circular, expressive avatar

#### Primary & secondary actions

Employ spacing so that the main content or the primary action area, which are typically the most vital parts of the list item, are highlighted.

![A folder icon in the primary action area takes up the full height of the list item.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiexnuvs-13.png?alt=media)

A larger region is used for the main task:1. Primary action area2. Secondary action area

![A list item has an avatar in the more distinguishing content position on the left, and “15 min” trailing text on the right.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiexoaw7-14.png?alt=media)

Order elements based on significance:1. Content that is more distinguishing2. Content that is less distinguishing

### Trailing text

Extra data like a count, price, or various other specifics regarding a list item may be shared via trailing text.

![The date “Nov 17” as trailing text in a concert ticket list item.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiextt91-15.png?alt=media)

For extra info, such as a date, count, or price, employ trailing text

### Selection controls

List item actions are shown via selection controls. Place these controls at the trailing or leading edge of a list item:

- Pick several options by using checkboxes
- Turn settings on or off with switches
- Choose one item by using radio buttons

![3 lists with different selection controls.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiexzfsy-16.png?alt=media)

1. Checkboxes
2. Switches
3. Radio buttons

### Gaps & dividers

Dividers or gaps may be used to split lists into groups and items:

- For lists that are contained, employ **gaps**. These utilize containment strategies and expressive shape.
- Only apply **dividers** to complex or uncontained lists, and solely if a more potent visual distinction is required.

![Filled list items in an inbox separated by gaps.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiezuscb-17_do.png?alt=media)

✓ **Do:** Create a list group by employing filled list items and segmented gaps

![An uncontained list with city names separated by dividers.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiezvi6d-18caution.png?alt=media)

exclamation Caution Restrict dividers to lists that are uncontained

![Diagram with 10 elements that can be included in lists.](https://lh3.googleusercontent.com/Sa8xghsBnkEPnF8eS5BsRjuohsdTmqbkr_f1sENLSXj6Vvj60a-fAE32n9nUI8ErJeIbxkQPPl7wExD8qwxOM1aUbjPPV60s-E5vfR6EN6i7=s0)

1. Container
2. Overline
3. Label text
4. Trailing text
5. Supporting text
6. Trailing icon
7. Divider
8. Leading avatar
9. Leading icon
10. Leading media - image or video

### Flexibility & slots

Flexible item layouts can be created using lists with custom slots found in the [M3 Design Kit](https://www.figma.com/community/file/1035203688168086460). Imagine a custom list as a vessel containing three distinct slots: trailing, content, and leading. A separate element may occupy each slot.

#### **Slot accessibility**

By default, slots lack accessibility. Keep these points in mind:

- Adhere to the interaction models, organization, and guidelines of lists
- Apply the typical padding for list items
- Ensure a minimum target area of 48x48dp
- Avoid including interactive components that hinder list item navigation, particularly for screen reader users

[Further details regarding mandatory accessibility standards](https://m3.material.io/m3/pages/lists/accessibility#538f23f7-689c-4516-bfc8-5f6933a43f5e)

![A diagram with leading, content, and trailing slots.](https://lh3.googleusercontent.com/xpDca9BbXlTiv20zpU4gfBwt6MkKXaY5ZNLRcxAljGC5QsVXgH3mKaHiaEI6okSs2gUhacnLEdM2zCIC5raKpqBZl476yJ8Qchx5bxvt6Kywwg=s0)

1. Leading slot
2. Content slot
3. Trailing slot

⚠ **Caution:**: You are responsible for building and supporting the custom code needed for Slots

The **content** area needs to be wider than the **leading** and **trailing** slot locations.

1. **Leading slots** can contain:

- Sight-based components: video thumbnail, image, icon, or Avatar
- Options for picking: switch, radio button, or Checkbox
- Personalizations: larger image or Badge

2. **Content slots** are required to have the greatest width and may hold:

- Standard elements: Label text, supporting text
- Extra components: Badge, icon, in-line label, or additional text items
- Keep text lines short for better legibility

3. **Trailing slots** can contain:

- Text or action items: trailing text, icon button, or Icon
- Controls for selection: switch, radio button, or Checkbox

![Slot diagram showing slot placement in the middle of the list.](https://lh3.googleusercontent.com/jx4zxtSR4RN6N-1sCYapnbcg_EJOMuolnJBIPdx5aR9tEJ3PB1VtfNmemVGd-IKUMyPhpg1xj2FOUwBYzeekhv1rOIX4bE33jmMPNbV10RTL8w=s0)

Position the content slot centrally within the list item, ensuring it remains the most expansive area.

#### Selection lists

Limit each list item to a single selection interaction when creating selection lists.

![A selected list item with a checkmark in the leading slot.](https://lh3.googleusercontent.com/_cCLtqaTv3_VJ2Su5-NcT91PPqYvyAFZeK-5w0av-NbLChQrKPvD3HSBWsc6adlc9M1DQGkIVd_eisASsmoVyA_2nO23ObPXfcuLp6O9sMU=s0)

✓ **Do:** Limit each list item to a single selection interaction

![A selected list item with both a checkmark in the leading slot and a bookmark in the trailing slot.](https://lh3.googleusercontent.com/7ikqKMFSD3KqUsrjy_D0FguVESN7UimX34YCtDgR8Cqm5sbof9nysVBBnBgjQukuuXjAQooDRC5mtopWMuGcpNL6TIQDNjGzQ3fkSDJVFfLZrg=s0)

✗ **Don’t:** Avoid putting several selection interactions within a single item

## Usage

<!-- sources: guidelines (single-source) -->

Designed to improve how users understand content, Lists consist of vertical arrangements of images, text, icons, and various other components.

Various actions, such as overflow menus, icon buttons, selection, and others, may be included within list items simultaneously.

![3 list items with avatars using different expressive shapes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiewcuoc-02.png?alt=media)

Lists are simpler to read and scan when a distinct visual hierarchy is used

When picking from distinct options, like a group of colors, employ lists.

![A list of colors with Periwinkle selected.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiewi9tz-03.png?alt=media)

To include supporting components and visuals within a selection, lists provide a structured method. This specific color selection instance features a checkbox action, color names, and color swatches.

Scanning a list must be simple. Content within list items can be aligned and anchored using any element.

Ensure that primary text and supporting visuals occupy identical spots within every list item.

Maintain a consistent placement for items inside a list.

![4 versions of the same list highlighting avatar and text alignment.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiewmxat-04.png?alt=media)

1. Example list
2. Positioning content within a row
3. Visual aids are positioned to simplify scanning
4. Main text is positioned to simplify scanning

Text of varying lengths can be accommodated by list items:

**Label text only** A single line of label text may be used for a list item. Text that exceeds one line may be truncated or wrap.

**Label text with supporting text** Supporting text may be placed underneath the label text within a list item. Truncation or wrapping is possible for both the supporting text and the label.

![3 lists show items with label text only, label text with 1-line of supporting text, and label text with 2-lines of supporting text.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiewpdzm-05.png?alt=media)

1. Just the label text
2. Label text plus supporting text occupying a single line
3. Label text and supporting text spanning two lines

## Configurations

<!-- sources: specs (single-source) -->

### Styles

Choosing between segmented and standard styles is purely aesthetic; it does not change how a list functions.

![A standard list and segmented list in dark mode.](https://lh3.googleusercontent.com/AjWZ3hS3wVVBYsai8chTl-DhNYum8MkyLgX24Q1dLLV43O6P2gRIbTqcrvQMXwyFG9Jai3R-zExVwkBZ5A3QZGW4EryAzfylOS6N0FB1brD8=s0)

1. Standard
2. Segmented

### List selection

Only one selection mode is permitted for a list simultaneously. As an illustration, a multi-select list may replace a single-action list, though it cannot function as both concurrently.

![A single-action list with 4 items and no additional actions.](https://lh3.googleusercontent.com/b5GgNFwCct9zCo3T-5FIclsjz95tsQWzwwptHqyfIs9ooGmMg8C4FLlknKKmivn_ho5bbYRLRnaxophUvZLmKrLqm1bkGF4tEyHNR4_CObV0og=s0)

Every element within a single-action list consists of one tappable region

![A list with 4 items. Each item has 2 trailing icons for additional actions.](https://lh3.googleusercontent.com/YZNJPefhDxEZHejO2AZtRcJlJmExP5SKLT5whDkHInauUNxfIgYBOXhlhXukAnjNfZRDhVUlk5fRz8QNgGAWqUaDPYkKANg3ZJ1vyK0GXZA=s0)

List items with multiple actions contain a primary action plus at least one secondary action

![A list with 1 item selected.](https://lh3.googleusercontent.com/N1XQO63f9X32oDtv-OfmhY2QXVt4JpIIbZVk7BmB_2FcLR7QDWORgKJOQkA81-R5pujkxNiZHTMRgjMuAcytlrMERtLFsohNDJDu888bY3g=s0)

A list for single-select

![A list with 2 items selected.](https://lh3.googleusercontent.com/ANybLHYX4h2Z9SkeL_p_Pp1K3Wg9plho_Lbg3-Z5d7NwszrsXTlRm434BJIm0mbM1Km5s9XFun2jYrYZqVcj3vRF0rRY-Dk3ZpeQLYrzooMq=s0)

A list for multi-select

### List interactions

Lists can:

- [Expand and collapse](https://m3.material.io/m3/pages/lists/guidelines#90a236ee-b587-4361-8911-34006f25a6f1)
- [Swipe to reveal](https://m3.material.io/m3/pages/lists/guidelines#01204f7d-ce32-4739-aece-e95db24858c9) *

[Further details regarding accessibility for list interaction](https://m3.material.io/m3/pages/lists/accessibility#a6f937f5-3e1f-4db4-ba35-ac6dd9fef140)

[Video: A list can expand to include multiple items](<https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmshrflwe-GM3%20-%20Expressive%20-%20Specs%2008%20-%203P%20-%20v01%20(2).mp4?alt=media>)

![A list item is swiped, and reveals 3 more actions.](https://lh3.googleusercontent.com/7CIUKy6Fim2680D81iGn6XanxNoVlnFioAJfyYiwtTyF2xh2_RvyyLsLSFZoUj6LRfn6MVEyvaHyv_W0q2Al0pNkZL2JYjKuWHfF8q1vLvk=s0)

Additional actions are shown when a list item is swiped

| Category | Configuration | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Styles | Standard | Available | Available |
|  | Segmented | -- | Available |
| Selection modes | Single-action, multi-action,, single-select, multi-select | Available | Available |
| Interactions | Expand, swipe* | Available | Available |

- Android Views are the sole platform supporting swipe-to-reveal interactions

## Behavior

<!-- sources: guidelines (single-source) -->

### List selection modes

A selected state is used for the whole list item. If a checkbox is present in a selected item, both that checkbox and the list item display a selected state.

#### Single-select

A radio button is an example of a single-selection component that lists may include.

Items in a single-select list:

- Don’t support multi-actions
- Can’t have secondary nested actions
- Shouldn’t use checkboxes

![A 3-item list with radio buttons, with 1 item selected.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmielqxgm-29.png?alt=media)

Enable picking one item from a list by employing radio buttons

#### Multi-select

Users can activate several list items using multi-select lists.

Items in a multi-select list:

- Work effectively alongside switches and checkboxes
- Secondary actions cannot be nested
- Avoid using radio buttons

![A 3-item list with checkboxes and 2 items selected.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmielw5u4-30.png?alt=media)

For lists allowing multiple selections, employ switches or checkboxes

#### Single-action

For a single-action list, one action is triggered by the whole list item, like moving to another page.

List items with one action:

- Secondary actions cannot be nested
- A persistent selected state cannot be toggled

![A 3-item list where each item is a single tappable area.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmielzpxu-31.png?alt=media)

For a main task, such as navigation, employ a single-action list

#### Multi-action

A list item may contain several nested actions when using multi-action lists.

Most of the area within the content and leading spots ought to be occupied by the primary action.

Position secondary options, such as a menu or bookmark, at the trailing end.

[Further details regarding multi-action accessibility](https://m3.material.io/m3/pages/lists/accessibility#b69b89a9-7ca0-4249-b25b-2d0c85a41dc0)

![A 3-item song list where each item has 2 trailing icons: a bookmark and overflow menu.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiem2107-32.png?alt=media)

Put additional actions at the end of a list item

#### Non-interactive

Information can be arranged for easy scanning using non-interactive lists. These cannot be selected and do not trigger actions.

![A 3-item non-interactive list showing a historic timeline of space travel.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiem457u-33.png?alt=media)

Employ lists that aren't interactive for simpler information scanning

### List interactions

#### Expand & collapse

Nested list items may open or close like folders, allowing content to be shown or concealed.

A container transform transition pattern is used to vertically expand a list item across the full screen when it is tapped.

[Video: To expand a list item, display a parent-child transition](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiem9cox-GM3%20-%20Expressive%20-%20Guidelines%2034%20-%20v02.mp4?alt=media)

#### Swipe

Swiping list items on Android may uncover buttons. To create hierarchy and visual appeal, employ various button styles.

Position the primary action as the last option, aligned to the end. This action is activated by a full swipe, which removes the list item and any remaining actions from view.

Provide other methods, like a more icon, to reach actions that are concealed on swipeable list items.

[Further details regarding swipe accessibility](https://m3.material.io/m3/pages/lists/accessibility#32f5115c-b15e-4af6-8c1a-4807bee2bf7a)

![List of recipes with “Fresh baked breads” swiped to reveal a archive icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmshq8qm6-35-key03.png?alt=media)

Swiping a list item may uncover additional actions or archive it

## Measurements

<!-- sources: specs (single-source) -->

![Size and padding measurements for list items.](https://lh3.googleusercontent.com/i93JWmCnwH8J71-rjNfpGP1SCy_v1gjfHOkLAph3y86kvhmpo9uT_x75vfDsKz_NxDbnt9C5GWA4xX0rba-hRzTmxtfWPw-zncFBcbmzKiLm=s0)

Dimensions for size, padding, and alignment of list items. The height of the icon button is fluid, scaling itself to match the list item height.

### Shape morphing

To emphasize the active element, the corner shape of a list item transforms upon selection:

- Corner radius when not selected: 4dp inner, 16dp outer
- Corner radius when selected: 16dp

![A 3-item list. The middle item is unselected, with a 4dp corner radius.](https://lh3.googleusercontent.com/ZP5JjdhEst35JLSuCdpnHvXs58yyjQdBREYdsNON0wtg-iHRjNtjvaPF6ekO3e3ceRrJWfJrP0ZfMVZ2EKbIqmfaRTuupnuHkDOkn1zwGORY=s0)

For list items not selected, the outer corner radius is 16dp, while the inner corner radius is 4dp

![A 3-item list. The middle item is selected, with a 16dp corner radius.](https://lh3.googleusercontent.com/UeCgyEiHh76y34mk1S7ebdWal471s5Yjj34uWFbNb0sEgl-iICDps6JeHuje-47Lb8h1F1ii1GsWSra-8nEeqSH5Mp1R4KVCD_ff9IU9Bagi=s0)

A 16dp corner radius is applied to all sides of selected list items

## List (baseline)

<!-- sources: specs (single-source) -->

Existing products can still utilize the baseline list variant. For fresh designs, though, the [expressive list](https://m3.material.io/m3/pages/lists/specs#ebf87f58-d5bf-4cb5-a856-d2bb104eec4d) version is suggested.

### Tokens & specs

The **common** token set contains baseline list tokens. Be aware that various expressive tokens are also part of this group.

#### List - Common

**Color / Enabled**

| Name | Token | Value |
| --- | --- | --- |
| List list item container color | md.comp.list.list-item.container.color | md.sys.color.surface |
| List list item segmented container color | md.comp.list.list-item.segmented.container.color | md.sys.color.surface |
| List list item label text color | md.comp.list.list-item.label-text.color | md.sys.color.on-surface |
| List list item supporting text color | md.comp.list.list-item.supporting-text.color | md.sys.color.on-surface-variant |
| List list item overline color | md.comp.list.list-item.overline.color | md.sys.color.on-surface-variant |
| List list item divider color | md.comp.list.divider.color | md.sys.color.outline |
| List list item divider height | md.comp.list.divider.height | 1dp |
| List list item container height | md.comp.list.list-item.container.height | 56dp |
| One line list item container height | md.comp.list.md.comp.list.list-item.one-line.container.height | 56dp |
| Three lines list item container height | md.comp.list.md.comp.list.list-item.three-line.container.height | 88dp |
| Two lines list item container height | md.comp.list.md.comp.list.list-item.two-line.container.height | 72dp |
| List list item leading icon color | md.comp.list.list-item.leading-icon.color | md.sys.color.on-surface-variant |
| List list item trailing icon color | md.comp.list.list-item.trailing-icon.color | md.sys.color.on-surface-variant |
| List list item unselected trailing icon color | md.comp.list.list-item.unselected.trailing-icon.color | md.sys.color.on-surface |
| List list item trailing supporting text color | md.comp.list.list-item.trailing-supporting-text.color | md.sys.color.on-surface-variant |
| List list item leading avatar color | md.comp.list.list-item.leading-avatar.color | md.sys.color.primary-container |
| List list item leading avatar label color | md.comp.list.list-item.leading-avatar-label.color | md.sys.color.on-primary-container |
| List list item container elevation | md.comp.list.list-item.container.elevation | md.sys.elevation.level0 |

**Color / Enabled - Selected**

| Name | Token | Value |
| --- | --- | --- |
| List list item selected container color | md.comp.list.list-item.selected.container.color | md.sys.color.secondary-container |
| List list item selected label text color | md.comp.list.list-item.selected.label-text.color | md.sys.color.on-secondary-container |
| List list item selected supporting text color | md.comp.list.list-item.selected.supporting-text.color | md.sys.color.on-secondary-container |
| List list item selected trailing supporting text color | md.comp.list.list-item.selected.trailing-supporting-text.color | md.sys.color.on-secondary-container |
| List list item selected leading icon color | md.comp.list.list-item.selected.leading-icon.color | md.sys.color.on-secondary-container |
| List list item selected trailing icon color | md.comp.list.list-item.selected.trailing-icon.color | md.sys.color.on-secondary-container |
| List list item selected overline color | md.comp.list.list-item.selected.overline.color | md.sys.color.on-secondary-container |

**Color / Disabled**

| Name | Token | Value |
| --- | --- | --- |
| List list item disabled state layer color | md.comp.list.list-item.disabled.state-layer.color | md.sys.color.on-surface |
| List list item disabled state layer opacity | md.comp.list.list-item.disabled.state-layer.opacity | 0.1 |
| List list item disabled label text color | md.comp.list.list-item.disabled.label-text.color | md.sys.color.on-surface |
| List list item disabled label text opacity | md.comp.list.list-item.disabled.label-text.opacity | 0.38 |
| List list item disabled supporting text color | md.comp.list.list-item.disabled.supporting-text.color | md.sys.color.on-surface |
| List list item disabled supporting text opacity | md.comp.list.list-item.disabled.supporting-text.opacity | 0.38 |
| List list item disabled overline color | md.comp.list.list-item.disabled.overline.color | md.sys.color.on-surface |
| List list item disabled overline opacity | md.comp.list.list-item.disabled.overline.opacity | 0.38 |
| List list item disabled leading icon color | md.comp.list.list-item.disabled.leading-icon.color | md.sys.color.on-surface |
| List list item disabled leading icon opacity | md.comp.list.list-item.disabled.leading-icon.opacity | 0.38 |
| List list item disabled trailing icon color | md.comp.list.list-item.disabled.trailing-icon.color | md.sys.color.on-surface |
| List list item disabled trailing icon opacity | md.comp.list.list-item.disabled.trailing-icon.opacity | 0.38 |

**Color / Disabled - Selected**

| Name | Token | Value |
| --- | --- | --- |
| List list item selected disabled container color | md.comp.list.list-item.selected.disabled.container.color | md.sys.color.on-surface |
| List list item selected disabled container opacity | md.comp.list.list-item.selected.disabled.container.opacity | 0.38 |
| List list item selected disabled label text color | md.comp.list.list-item.selected.disabled.label-text.color | md.sys.color.on-surface |
| List list item selected disabled label text opacity | md.comp.list.list-item.selected.disabled.label-text.opacity | 0.38 |
| List list item selected disabled supporting text color | md.comp.list.list-item.selected.disabled.supporting-text.color | md.sys.color.on-surface |
| List list item selected disabled supporting text opacity | md.comp.list.list-item.selected.disabled.supporting-text.opacity | 0.38 |
| List list item selected disabled trailing supporting text color | md.comp.list.list-item.selected.disabled.trailing-supporting-text.color | md.sys.color.on-surface |
| List list item selected disabled trailing supporting text opacity | md.comp.list.list-item.selected.disabled.trailing-supporting-text.opacity | 0.38 |
| List list item selected disabled overline color | md.comp.list.list-item.selected.disabled.overline.color | md.sys.color.on-surface |
| List list item selected disabled overline opacity | md.comp.list.list-item.selected.disabled.overline.opacity | 0.38 |
| List list item selected disabled state layer color | md.comp.list.list-item.selected.disabled.state-layer.color | md.sys.color.on-surface |
| List list item selected disabled state layer opacity | md.comp.list.list-item.selected.disabled.state-layer.opacity | 0.1 |
| List list item selected disabled leading icon color | md.comp.list.list-item.selected.disabled.leading-icon.color | md.sys.color.on-surface |
| List list item selected disabled leading icon opacity | md.comp.list.list-item.selected.disabled.leading-icon.opacity | 0.38 |
| List list item selected disabled trailing icon color | md.comp.list.list-item.selected.disabled.trailing-icon.color | md.sys.color.on-surface |
| List list item selected disabled trailing icon opacity | md.comp.list.list-item.selected.disabled.trailing-icon.opacity | 0.38 |

**Color / Hovered**

| Name | Token | Value |
| --- | --- | --- |
| List list item hover state layer color | md.comp.list.list-item.hover.state-layer.color | md.sys.color.on-surface |
| List list item hover state layer opacity | md.comp.list.list-item.hover.state-layer.opacity | md.sys.state.hover.state-layer-opacity |
| List list item hover label text color | md.comp.list.list-item.hover.label-text.color | md.sys.color.on-surface |
| List list item hover leading icon color | md.comp.list.list-item.hover.leading-icon.icon.color | md.sys.color.on-surface-variant |
| List list item hover trailing icon color | md.comp.list.list-item.hover.trailing-icon.icon.color | md.sys.color.on-surface-variant |

**Color / Hovered - Selected**

| Name | Token | Value |
| --- | --- | --- |
| List list item selected hover state layer color | md.comp.list.list-item.selected.hover.state-layer.color | md.sys.color.on-surface |
| List list item selected hover state layer opacity | md.comp.list.list-item.selected.hover.state-layer.opacity | md.sys.state.hover.state-layer-opacity |
| List list item selected hover label text color | md.comp.list.list-item.selected.hover.label-text.color | md.sys.color.on-secondary-container |
| List list item selected hover leading icon color | md.comp.list.list-item.selected.hover.leading-icon.color | md.sys.color.on-surface |
| List list item selected hover trailing icon color | md.comp.list.list-item.selected.hover.trailing-icon.color | md.sys.color.on-surface |

**Color / Focused**

| Name | Token | Value |
| --- | --- | --- |
| List list item focus state layer color | md.comp.list.list-item.focus.state-layer.color | md.sys.color.on-surface |
| List list item focus state layer opacity | md.comp.list.list-item.focus.state-layer.opacity | md.sys.state.focus.state-layer-opacity |
| List list item focus label text color | md.comp.list.list-item.focus.label-text.color | md.sys.color.on-surface |
| List list item focus leading icon color | md.comp.list.list-item.focus.leading-icon.icon.color | md.sys.color.on-surface-variant |
| List list item focus trailing icon color | md.comp.list.list-item.focus.trailing-icon.icon.color | md.sys.color.on-surface-variant |

**Color / Focused / Focus indicator**

| Name | Token | Value |
| --- | --- | --- |
| List list item focus indicator color | md.comp.list.focus.indicator.color | md.sys.color.secondary |
| List list item focus indicator thickness | md.comp.list.focus.indicator.thickness | md.sys.state.focus-indicator.thickness |
| List list item focus indicator offset | md.comp.list.focus.indicator.outline.offset | md.sys.state.focus-indicator.inner-offset |

**Color / Focused - Selected**

| Name | Token | Value |
| --- | --- | --- |
| List list item selected focus state layer color | md.comp.list.list-item.selected.focus.state-layer.color | md.sys.color.on-surface |
| List list item selected focus state layer opacity | md.comp.list.list-item.selected.focus.state-layer.opacity | md.sys.state.focus.state-layer-opacity |
| List list item selected focus label text color | md.comp.list.list-item.selected.focus.label-text.color | md.sys.color.on-secondary-container |
| List list item selected focus leading icon color | md.comp.list.list-item.selected.focus.leading-icon.color | md.sys.color.on-surface |
| List list item selected focus trailing icon color | md.comp.list.list-item.selected.focus.trailing-icon.color | md.sys.color.on-surface |

**Color / Pressed (ripple)**

| Name | Token | Value |
| --- | --- | --- |
| List list item pressed state layer color | md.comp.list.list-item.pressed.state-layer.color | md.sys.color.on-surface |
| List list item pressed state layer opacity | md.comp.list.list-item.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |
| List list item pressed label text color | md.comp.list.list-item.pressed.label-text.color | md.sys.color.on-surface |
| List list item pressed leading icon color | md.comp.list.list-item.pressed.leading-icon.icon.color | md.sys.color.on-surface-variant |
| List list item pressed trailing icon color | md.comp.list.list-item.pressed.trailing-icon.icon.color | md.sys.color.on-surface-variant |

**Color / Pressed - Selected**

| Name | Token | Value |
| --- | --- | --- |
| List list item selected pressed state layer color | md.comp.list.list-item.selected.pressed.state-layer.color | md.sys.color.on-surface |
| List list item selected pressed state layer opacity | md.comp.list.list-item.selected.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |
| List list item selected pressed label text color | md.comp.list.list-item.selected.pressed.label-text.color | md.sys.color.on-secondary-container |
| List list item selected pressed trailing icon color | md.comp.list.list-item.selected.pressed.trailing-icon.color | md.sys.color.on-surface |
| List list item selected pressed leading icon color | md.comp.list.list-item.selected.pressed.leading-icon.color | md.sys.color.on-surface |

**Color / Dragged (baseline only)**

| Name | Token | Value |
| --- | --- | --- |
| List list item dragged container color | md.comp.list.list-item.dragged.container.elevation | md.sys.elevation.level4 |
| List list item dragged label text color | md.comp.list.list-item.dragged.label-text.color | md.sys.color.on-surface |
| List list item selected dragged label text color | md.comp.list.list-item.selected.dragged.label-text.color | md.sys.color.on-secondary-container |
| List list item dragged state layer color | md.comp.list.list-item.dragged.state-layer.color | md.sys.color.on-surface |
| List list item dragged state layer opacity | md.comp.list.list-item.dragged.state-layer.opacity | md.sys.state.dragged.state-layer-opacity |
| List list item selected dragged state layer color | md.comp.list.list-item.selected.dragged.state-layer.color | md.sys.color.on-surface |
| List list item selected dragged state layer opacity | md.comp.list.list-item.selected.dragged.state-layer.opacity | md.sys.state.dragged.state-layer-opacity |
| List list item dragged leading icon color | md.comp.list.list-item.dragged.leading-icon.icon.color | md.sys.color.on-surface-variant |
| List list item selected dragged leading icon color | md.comp.list.list-item.selected.dragged.leading-icon.color | md.sys.color.on-surface |
| List list item dragged trailing icon color | md.comp.list.list-item.dragged.trailing-icon.icon.color | md.sys.color.on-surface-variant |
| List list item selected dragged trailing icon color | md.comp.list.list-item.selected.dragged.trailing-icon.color | md.sys.color.on-surface |

**Spacing**

| Name | Token | Value |
| --- | --- | --- |
| List list item leading space | md.comp.list.list-item.leading-space | md.sys.measurement.space200 |
| List list item trailing space | md.comp.list.list-item.trailing-space | md.sys.measurement.space200 |
| List list item top space | md.comp.list.list-item.top-space | md.sys.measurement.space125 |
| List list item bottom space | md.comp.list.list-item.bottom-space | md.sys.measurement.space125 |
| List list item between space | md.comp.list.list-item.between-space | md.sys.measurement.space150 |
| List list item divider leading space | md.comp.list.divider.leading-space | md.sys.measurement.space200 |
| List list item divider trailing space | md.comp.list.divider.trailing-space | md.sys.measurement.space200 |
| List list item divider top space | md.comp.list.divider.top-space | md.sys.measurement.space0 |
| List list item divider bottom space | md.comp.list.divider.bottom-space | md.sys.measurement.space0 |
| List segment gap | md.comp.list.segmented.gap | md.sys.measurement.space25 |

**Shape**

| Name | Token | Value |
| --- | --- | --- |
| List container shape | md.comp.list.container.shape | md.sys.shape.corner.large |
| List list item container shape | md.comp.list.list-item.container.shape | md.sys.shape.corner.none |
| List list item container expressive shape | md.comp.list.list-item.container.expressive.shape | md.sys.shape.corner.extra-small |
| List list item container disabled expressive shape | md.comp.list.list-item.disabled.container.expressive.shape | md.sys.shape.corner.extra-small |
| List list item container hovered expressive shape | md.comp.list.list-item.hovered.container.expressive.shape | md.sys.shape.corner.medium |
| List list item container focused expressive shape | md.comp.list.list-item.focused.container.expressive.shape | md.sys.shape.corner.large |
| List list item container pressed expressive shape | md.comp.list.list-item.pressed.container.expressive.shape | md.sys.shape.corner.large |
| List list item container dragged expressive shape | md.comp.list.list-item.dragged.container.expressive.shape | md.sys.shape.corner.large |
| List list item container selected expressive shape | md.comp.list.list-item.selected.container.expressive.shape | md.sys.shape.corner.large |
| List list item container selected disabled expressive shape | md.comp.list.list-item.selected.disabled.container.expressive.shape | md.sys.shape.corner.large |
| List list item container selected hovered expressive shape | md.comp.list.list-item.selected.hovered.container.expressive.shape | md.sys.shape.corner.large |
| List list item container selected focsued expressive shape | md.comp.list.list-item.selected.focused.container.expressive.shape | md.sys.shape.corner.large |
| List list item container selected pressed expressive shape | md.comp.list.list-item.selected.pressed.container.expressive.shape | md.sys.shape.corner.large |
| List list item container selected dragged expressive shape | md.comp.list.list-item.selected.dragged.container.expressive.shape | md.sys.shape.corner.large |
| List list item leading avatar shape | md.comp.list.list-item.leading-avatar.shape | md.sys.shape.corner.full |
| List list item leading video shape | md.comp.list.list-item.leading-video.shape | md.sys.shape.corner.small |
| List list item leading image shape | md.comp.list.list-item.leading-image.shape | md.sys.shape.corner.none |
| List list item leading image expressive shape | md.comp.list.list-item.leading-image.expressive.shape | md.sys.shape.corner.small |
| List list item selected container shape | md.comp.list.list-item.selected.container.shape | md.sys.shape.corner.large |

**Size and typography**

| Name | Token | Value |
| --- | --- | --- |
| List list item leading avatar label type | md.comp.list.list-item.leading-avatar-label.type | Aa |
| List list item leading avatar size | md.comp.list.list-item.leading-avatar.size | 40dp |
| List list item leading avatar label font | md.comp.list.list-item.leading-avatar-label.font | md.sys.typescale.title-medium.font |
| List list item leading avatar label line height | md.comp.list.list-item.leading-avatar-label.line-height | md.sys.typescale.title-medium.line-height |
| List list item leading avatar label size | md.comp.list.list-item.leading-avatar-label.size | md.sys.typescale.title-medium.size |
| List list item leading avatar label tracking | md.comp.list.list-item.leading-avatar-label.tracking | md.sys.typescale.title-medium.tracking |
| List list item leading avatar label weight | md.comp.list.list-item.leading-avatar-label.weight | md.sys.typescale.title-medium.weight |
| List list item leading icon size | md.comp.list.list-item.leading-icon.size | 24dp |
| List list item leading icon expressive size | md.comp.list.list-item.leading-icon.expressive.size | 20dp |
| List list item leading image width | md.comp.list.list-item.leading-image.width | 56dp |
| List list item leading image height | md.comp.list.list-item.leading-image.height | 56dp |
| List list item leading video width | md.comp.list.list-item.leading-video.width | 100dp |
| List list item small leading video width | md.comp.list.list-item.small.leading-video.width | 100dp |
| List list item small leading video height | md.comp.list.list-item.small.leading-video.height | 56dp |
| List list item large leading video width | md.comp.list.list-item.large.leading-video.width | 114dp |
| List list item large leading video height | md.comp.list.list-item.large.leading-video.height | 64dp |
| One line list item container height | md.comp.list.list-item.one-line.container.height | 56dp |
| Two lines list item container height | md.comp.list.list-item.two-line.container.height | 72dp |
| Three lines list item container height | md.comp.list.list-item.three-line.container.height | 88dp |
| List list item trailing icon size | md.comp.list.list-item.trailing-icon.size | 24dp |
| List list item trailing icon expressive size | md.comp.list.list-item.trailing-icon.expressive.size | 20dp |
| List list item label text type | md.comp.list.list-item.label-text.type | Aa |
| List list item label text font | md.comp.list.list-item.label-text.font | md.sys.typescale.body-large.font |
| List list item label text line height | md.comp.list.list-item.label-text.line-height | md.sys.typescale.body-large.line-height |
| List list item label text size | md.comp.list.list-item.label-text.size | md.sys.typescale.body-large.size |
| List list item label text tracking | md.comp.list.list-item.label-text.tracking | md.sys.typescale.body-large.tracking |
| List list item label text weight | md.comp.list.list-item.label-text.weight | md.sys.typescale.body-large.weight |
| List list item trailing supporting text type | md.comp.list.list-item.trailing-supporting-text.type | Aa |
| List list item trailing supporting text font | md.comp.list.list-item.trailing-supporting-text.font | md.sys.typescale.label-small.font |
| List list item trailing supporting text line height | md.comp.list.list-item.trailing-supporting-text.line-height | md.sys.typescale.label-small.line-height |
| List list item trailing supporting text size | md.comp.list.list-item.trailing-supporting-text.size | md.sys.typescale.label-small.size |
| List list item trailing supporting text tracking | md.comp.list.list-item.trailing-supporting-text.tracking | md.sys.typescale.label-small.tracking |
| List list item trailing supporting text weight | md.comp.list.list-item.trailing-supporting-text.weight | md.sys.typescale.label-small.weight |
| List list item supporting text type | md.comp.list.list-item.supporting-text.type | Aa |
| List list item supporting text font | md.comp.list.list-item.supporting-text.font | md.sys.typescale.body-medium.font |
| List list item supporting text line height | md.comp.list.list-item.supporting-text.line-height | md.sys.typescale.body-medium.line-height |
| List list item supporting text size | md.comp.list.list-item.supporting-text.size | md.sys.typescale.body-medium.size |
| List list item supporting text tracking | md.comp.list.list-item.supporting-text.tracking | md.sys.typescale.body-medium.tracking |
| List list item supporting text weight | md.comp.list.list-item.supporting-text.weight | md.sys.typescale.body-medium.weight |
| List list item overline type | md.comp.list.list-item.overline.type | Aa |
| List list item overline font | md.comp.list.list-item.overline.font | md.sys.typescale.label-small.font |
| List list item overline line height | md.comp.list.list-item.overline.line-height | md.sys.typescale.label-small.line-height |
| List list item overline size | md.comp.list.list-item.overline.size | md.sys.typescale.label-small.size |
| List list item overline tracking | md.comp.list.list-item.overline.tracking | md.sys.typescale.label-small.tracking |
| List list item overline weight | md.comp.list.list-item.overline.weight | md.sys.typescale.label-small.weight |

### Color

Design tokens are used to apply color values. This requires designers to utilize values linked to tokens. During development, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![9 baseline list element color roles in light and dark mode.](https://lh3.googleusercontent.com/c7bwcYNZe1HFiYuQW2r1uEEhDr_8PMPrgH911ney_P2AQnEZ64a34YKs47JbQnNjPbrtMfhw0FA7oQ3T1Euqx9HQ45ItoppUNl_7LUN5dX8=s0)

1. Surface
2. On surface
3. On surface variant
4. On surface variant
5. On surface variant
6. Outline variant
7. Primary container
8. On primary container
9. On surface variant

### States

Visual cues called states convey the current condition of an interactive element or component.

![6 baseline list states in light and dark mode.](https://lh3.googleusercontent.com/5lf9R5VeSpT9MZ52tQ1Gr9G6LJSo3T61BAkwRTHYYL4e0_ymdXq3TFfAieV8fBpokbyEkAP1dql3Z23YsmOgHwTzZclYa1v5eLG9J7lTYcJu=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed
6. Dragged

### Layout

#### One-line lists

![Alignment, padding, and size specifications for baseline list items with 1 line of text.](https://lh3.googleusercontent.com/z9QvwXHZzQCURyxwHxCKWIzN9bFCueiLYqnmwebzTymL8CQV6SfHPmE39ptDMlyCdxfAYa3ymS7TFM3eWfJEHnzXOq7ndUBAoqGr211VXq-K=s0)

Dimensions for size, padding, and alignment of a baseline one-line list

![Measurements for a 3-item list with 1 line each.](https://lh3.googleusercontent.com/khpu5JdGUDNFXqPEgOJ5ZWoXXvptYxD57jKRlck-ECQ1ge8a4pIcPdajOsbR3theeOCNLC8HoON7F71IWL5LsM5dFl_74zbveiiwPsZnriIqtQ=s0)

Standard padding and dimensions for list item

#### Two-line lists

![Alignment, padding, and size specifications for baseline list items with 2 lines of text.](https://lh3.googleusercontent.com/LxLM2jQt0STwJFF6mM7jaAxeP09Gu8KXxM8a2gg_tCprAziEoUSMbqhONXIWU-yKoahTjXATtmhpqTaSxfe7x7UoAhhTD157g0YkJwJS-tse=s0)

Dimensions for size, padding, and alignment of a baseline two-line list

![Measurements for a 3-item list with 2 lines each.](https://lh3.googleusercontent.com/UIM_5cKOrqy1Jgy2wF6ND6qMT0cXmrXlqkqpSr1hUtJoShVECpFJt1jn39e7aoczco9L3ABwR7O4gd366Fdwg7tfQnWGas_8LRAM0LWM7z0NRg=s0)

Standard padding and dimensions for list item

#### Three-line lists

![Alignment, padding, and size specifications for baseline list items with 3 lines of text.](https://lh3.googleusercontent.com/eoubrmM-Nl9VlpagzZuJBlQ7Ze1c-LjzmdIfk2sIxw16gjTgSUXdPTTLa1P1o1klSZk9SP6JZjG3BrVkBCnvatvekRTyo1Qkq2SoN5eSHEWy=s0)

Dimensions for size, padding, and alignment of a baseline three-line list

![Measurements for a 3-item list with 3 lines each.](https://lh3.googleusercontent.com/mX9bAsTDGyRcmgR60R9k2JBak4FqR4Iq5BHj_D9vHhsd3GwzcWjsnjvUzz4UDdrcd4KZE27gqKYtovW1ejGeDrnmqzdeoUULLnR8dLqTLZsf=s0)

Standard padding and dimensions for list item

| Attribute                                                           | Value  |
| ------------------------------------------------------------------- | ------ |
| Label alignment                                                     | Center |
| Label alignment when height is 88dp or taller                       | Top    |
| Label left padding                                                  | 16dp   |
| Leading element alignment (vertical)                                | Center |
| Leading element alignment (vertical) when height is 88dp or taller  | Top    |
| Leading element left padding                                        | 16dp   |
| Leading icon alignment (vertical)                                   | Top    |
| Leading icon top padding                                            | 8dp    |
| Leading icon top padding when height is 88dp or taller              | 12dp   |
| Trailing element alignment (vertical)                               | Center |
| Trailing element alignment (vertical) when height is 88dp or taller | Top    |
| Trailing element left padding                                       | 16dp   |
| Trailing element right padding                                      | 24dp   |
| Padding above/below divider                                         | 0dp    |
| Targets                                                             | 48dp   |
| Divider full-width                                                  | 100%   |
| Divider inset left padding                                          | 16dp   |
| Divider inset right padding                                         | 24dp   |

### Configurations

#### Leading avatar

![1, 2, and 3-line list items with and without a leading avatar and trailing checkbox, in dark mode.](https://lh3.googleusercontent.com/YtV6g40j9-XQCPCAVu67QZhyyBxdzXse8Aq4zgVnIWxg5eL0YP-62b5XRWhoQFLGZ77XDbPLnnLnc6cQrbdVy0vdd5Qop9rt2L0vbVMrGlw=s0)

1. Featuring a leading avatar
2. Including a leading avatar plus a trailing checkbox

#### Leading image or thumbnail

![1, 2, and 3-line list items with and without a leading image and trailing checkbox, in dark mode.](https://lh3.googleusercontent.com/7K4R5eQvQLtvBGZ8iDlPrwl6-HftUdcPx0S6MRj8QLMuQMLlHQXj0EYkvlawvcIQOlaTsf1CAq8GIXC-zPanjI8B5o0Wznt8P_Os0Bir_Fq92A=s0)

1. Featuring a leading image
2. Including a leading image plus a trailing checkbox

#### Leading video

![1, 2, and 3-line list items with and without a leading video and trailing checkbox, in dark mode.](https://lh3.googleusercontent.com/811g1L2vKGQ0BTtqAoZPO-jApLgGPEDiV-7oi308iwDk-GrwrWTuQmCkNSok5-5XqCp7iNaldpc6cnpOL2Xe1RfUSfURXuucBF8O5k5WUomf=s0)

1. Featuring a video at the start
2. Featuring a video at the start and a checkbox at the end

#### Leading icon

![1, 2, and 3-line list items with and without a leading icon and trailing checkbox, in dark mode.](https://lh3.googleusercontent.com/F_D2HGWtWYSMxDVgfkIRpfgvy8O26m5Gq1uzE8tvEuo9m9sMLfRhcnuVfZSE6hyxoICYNuSzjIfA1yRVpcXvaJG1b02lEpkYn-l0scGCQTmt=s0)

1. Including a leading icon
2. Featuring a leading icon plus a trailing checkbox

#### Text-only

![1, 2, and 3-line text only list items with and without a trailing checkbox, in dark mode.](https://lh3.googleusercontent.com/0D-xONvUbyoPV0EMlMrBItgWHQXbW1IV2dBVpIslSFeHc0mUoHbJsP3y9on5ym7Ch1ICbFcFH7026UzSdnQvTABrsRQhYe8yRiG2imFaK00=s0)

1. With text only
2. With text and trailing checkbox

#### Leading checkbox

![1, 2, and 3-line list items with and without a leading checkbox and trailing text, in dark mode.](https://lh3.googleusercontent.com/3pOgKx-2m1N3ewCJ-joHRZ0IFwf-GHaxzimTyF_4-SYx_80TL6UnaBywa7ogFoCCil_KQgEFXoNmwKuXP_6dGsFC0uMqCLGE5qQpUqHOGdrxZQ=s0)

1. Featuring a leading checkbox
2. Featuring a leading checkbox plus trailing text

#### Leading radio button

![1, 2, and 3-line list items with and without a leading radio button and trailing text, in dark mode.](https://lh3.googleusercontent.com/-Eph6i5PJ8k8D5ABIpITkh-WLe2a-gMsM-sq2qCDM1cFBVfQN3FGAYAwiryrXRkrF8-8Q3Exypco2Ir4iP0s0IRbZ_n-ZvFI2ZTuNUzz7bs=s0)

1. Featuring a leading radio button
2. Featuring a leading radio button plus trailing text

#### Trailing switch

![1, 2, and 3-line list items with and without a leading icon and trailing switch, in dark mode.](https://lh3.googleusercontent.com/6qcPlbTkPuUN2vByfw3QiZU3_haTWYgitgstbbYGI9ugO1r8LknZ2RPovveQ18B9EOKQNu5robyVqrQs0AvZchLuQXeckUeWZEn2meby2vkA=s0)

1. Including a trailing switch
2. Featuring a leading icon plus a trailing switch

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This requires designers to utilize values linked to tokens. During development, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![10 list element color roles in light mode and dark mode.](https://lh3.googleusercontent.com/ARd2jFHJp7QY8tjQqnTd9qITF5sD6WqWXpapVsC25_-ej0okbpB1kkGYkJ8V7jSl-iFv0cW18ZGseOUM3x1CqZflXxkdU7T4znEQ0bJ3qCvx=s0)

1. Surface
2. On surface variant
3. On surface
4. On surface variant
5. On surface variant
6. On surface variant
7. Outline variant
8. Primary container
9. On primary container
10. On surface variant

## Tokens

Moved to `lists.tokens.json`. The current rows are in `lists.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens lists`.

## Interaction states

<!-- sources: specs (single-source) -->

To convey the current condition of an interactive element or component, visual representations called states are employed. [Read further regarding interaction states](https://m3.material.io/google-material-3/pages/interaction-states/overview) [Additional details on list focus](https://m3.material.io/m3/pages/lists/accessibility#f7e067e1-722f-40c5-a95a-63929869bf3e)

### Default list items

![6 default list states in light and dark mode.](https://lh3.googleusercontent.com/WfsQdzz9ydTMtaG8lRdHEb8GmuDilZ3RVX7fNys6QemgIc3Euv0bnB2eKnFMZNxvApj-l2ZNNVTtCrgdS3CfuR6FmBFEv8ppLObmmykaM6yO=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed
6. Dragged

### Selected list items

![6 selected list states in light and dark mode.](https://lh3.googleusercontent.com/plktb9RXA8a9SyxyQIpnF8qX_hMwZP0_SIXh-vuSRreRX9e8DbpLs90qXW4rIrtZyNyTmEbJTYmenlpK0EjS_q6HyaoZmb4ERojsZU2trNc=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed
6. Dragged

## Responsive

<!-- sources: guidelines (single-source) -->

### Line length

When containers and text-heavy components grow in fluid layouts, prevent text lines from becoming too long. This frequently requires adjusting typography properties and margins during scaling.

![4 list items with 2-line supporting text have adjusted margins to preserve readability.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiezxs4c-19_do.png?alt=media)

✓ **Do:** Modify the margins so that the length of lines is more pleasant to read

Modify the list container width to match the length of a line, or utilize a multi-column layout instead.

![List items in a 2-column layout, with each item showing text preview.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmiezzrzc-20_do.png?alt=media)

✓ **Do:** Use a layout with multiple columns to divide content if it is necessary

Usually, text lines are best when they span 40 to 60 characters, though devices with large screens may support as many as 120 characters per line. To make reading easier, think about raising the line height when a line reaches nearly 120 characters.

![List items with elongated line length.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmif01yxf-21_dont.png?alt=media)

✗ **Don’t:** Avoid resizing components unless you also modify related screen elements, like text length. Doing so might create line lengths that hinder readability.

When moving to an expanded breakpoint, a list that used a compact breakpoint might shift into a two-column layout, modifying how much data is displayed per list item.

[Video: Reduce the amount of information shown at compact breakpoints](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmif043uk-GM3%20-%20Expressive%20-%20Guidelines%2022%20-%20v02.mp4?alt=media)

### Adapt list elements & layout

To suit various breakpoints, lists may modify their layout. Content positioning and dimensions are impacted by this.

As an illustration, a list might modify its density, spacing, or margins when at a compact breakpoint to suit a window that has expanded.

[Video: On larger screens, lists can show more content, like supporting text and larger imagery](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmif0dffm-GM3%20-%20Expressive%20-%20Guidelines%2023%20-%20v02.mp4?alt=media)

### Swap components

Images, text, and actions are combined concisely to form Lists. Components such as carousels and cards employ these identical parts but occupy a larger area.

When breakpoints are bigger, you might replace a list with another component that serves a comparable function to utilize the open area.

[Video: Information displayed in list items on mobile can change to cards on tablet and desktop](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmif0fb1t-GM3%20-%20Expressive%20-%20Guidelines%2024%20-%20v02.mp4?alt=media)

### Compact breakpoints

In compact windows, lists must span from edge to edge. A page showing the details should appear when a list item is selected.

[Video: On small screens, people can navigate between lists and full-screen detailed views](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmif0hg20-GM3%20-%20Expressive%20-%20Guidelines%2025%20-%20v01.mp4?alt=media)

### Medium & expanded breakpoints

Primary and secondary content may be shown within a single view on expanded and medium breakpoints, including desktop and tablet screens.

As an illustration, detailed data and a list might be shown next to each other.

![A larger screen displays list items and a detailed expansion of one item on the same screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmif0jzwl-26.png?alt=media)

A list-detail view might be better suited for bigger screens

A carousel might replace a list when a larger breakpoint is reached.

[Video: Lists can transform into carousels in expanded windows](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmif0mtl7-GM3%20-%20Expressive%20-%20Guidelines%2027%20-%20v02.mp4?alt=media)

Depending on how they resize, lists may display a smaller or larger amount of content.

As an illustration, expanding the component might uncover additional information within a list item.

[Video: List items reveal supporting text at expanded breakpoints](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmif0onle-GM3%20-%20Expressive%20-%20Guidelines%2028%20-%20v02.mp4?alt=media)

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Users utilizing assistive technology must have the capacity to perform these actions:

- Go to an item in the list
- Choose a list item

### Interaction & style

#### Touch

A touch ripple shows up to provide interaction feedback once a user taps a list item.

[Video: A ripple appears when a person taps on a list item to select it](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmif1hthv-GM3%20-%20Expressive%20-%20Accessibility%2002%20-%20v01.mp4?alt=media)

#### Cursor

A visual signal indicating that a list item can be interacted with is given by the hover state during a hover.

![A list with the second item visually altered while hovered over, with a cursor and darker fill.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmif1lpwx-03.png?alt=media)

Cursor: Hover

![Selected list item with cursor, colored fill, and checked box.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmif1n85t-04.png?alt=media)

Cursor: Selected

#### Keyboard & switch

A focus indicator shows up when someone uses Tab to navigate to a single-action list, signaling visually that the initial list item has focus and is ready for action.

The action triggers once a user uses **Enter** or **Space** to engage with the list item that has focus.

[Video: Tab key navigates to the list. Space or Enter keys activate items.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmif1rzoz-GM3%20-%20Expressive%20-%20Accessibility%2005%20-%20v01%20with%20Keyboards.mp4?alt=media)

#### Swipe

Provide other methods, like a **more** icon, to reach concealed functions for list entries that support swiping. These substitutes for swiping might be:

- Single tap
- Double tap
- Long press
- Other single-point interactions

![A list item has a “more” button selected to reveal additional actions.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmshqfb4p-07-key04.png?alt=media)

By swiping or employing an accessible secondary action like a double tap, users can uncover additional actions for list items.

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Tab | Shift focus toward the initial list entry, the final list entry, or away from the list component |
| Down and right arrow keys | Shifts focus to the following item; should the current selection be the final one, it returns to the start of the list |
| Up and left arrow keys | Shifts focus to the preceding item; should the current selection be the first, it cycles to the list's end |
| Space or Enter | For picking an unselected item from a list |

### Labeling elements

Assistive tools, such as screen readers, utilize accessibility labels.

Usually, the **label text** and **supporting text** together form the accessibility label of a list item.

Certain states, roles, and labels [vary by platform](https://m3.material.io/m3/pages/lists/accessibility#09e32b7d-78a1-45c1-be12-4c6646cfe1d1).

![List item selected to show label of “Bread, sourdough or wheat”.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmif3ecf9-16.png?alt=media)

For the accessibility label of a list item, the supporting text and label text are utilized.

#### Platform-specific labels

##### Single-select lists

| Trait | Web | Android Views (MDC-Android) | Jetpack Compose |
| --- | --- | --- | --- |
| Aria label | Container label: Should describe selection type, List item: Should match the visible label text | List item: Should match the visible label text | List item: Should match the visible label text |
| Role | Container: List box  List item: Option | List item: Radio button | List item: Radio button |
| State | Selected or Not-selected | Checked or Not-checked | Checked or Not-checked |

##### Multi-select lists

| Trait | Web | Android Views (MDC-Android) | Jetpack Compose |
| --- | --- | --- | --- |
| Aria label | Container label: Should describe selection type, List item: Should match the visible label text | List item: Should match the visible label text | List item: Should match the visible label text |
| Role | Container: List box  List item: Option | List item: Checkbox | List item: Checkbox |
| State | Selected or Not-selected | Checked or Not-checked | Checked or Not-checked |

For web, the role is **List box**, while the accessibility label of a list container explains the selection variety available.

![A list container is selected, showing a label of “Select either bread, pita, or rice” and role of “List box.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmi8wfvkj-17.png?alt=media)

For web, the role of a list container is "List box"

The entire list item is assigned the role when using Jetpack Compose.

When a list lacks selectability, the label text is spoken without a role.

![A selected list item shows a label of “Bread, sourdough, or wheat” and role of “Checkbox.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmi8wgxsf-18.png?alt=media)

On Jetpack Compose, the Checkbox role covers the whole list item if it is selectable

For components inside the list on Android Views (MDC-Android), follow the particular labeling rules of each component:

- [Checkbox](https://m3.material.io/m3/pages/checkbox/accessibility)
- [Radio button](https://m3.material.io/m3/pages/radio-button/accessibility)

![Checkbox of a selected list item shows label of “Bread, sourdough or wheat” and role of “Checkbox.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmif3mprn-19.png?alt=media)

By default, the role and accessibility label are assigned to the interactive component within Android Views (MDC-Android).

## Indicate selection with more than color

<!-- sources: accessibility (single-source) -->

Avoid using color as your sole indicator to ensure that highlighted elements are obvious to all users.

Employ a supplementary signal to show item selection, for example:

- Checkboxes or Radio buttons
- Icons placed at the end or start
- Text that is underlined, or another visual style unrelated to color

![A selected list item with a colored background, and a check as the leading icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmif14iza-01.png?alt=media)

Employ a pair of visual indicators, such as a filled color and a leading checkmark, to signal that a list item has been selected.

## Focus

<!-- sources: accessibility (single-source) -->

### Single-action lists

Unless a list item is already selected, the initial element must be focused. Otherwise, the focus belongs on the selected list item. Once focus is established, arrow keys should enable navigation through the list.

![The first list item is automatically focused.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmif1yik5-08.png?alt=media)

The first or currently selected element receives focus when the Tab key is pressed

![A second list item focused using an arrow key.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmif1z0du-09.png?alt=media)

Use Arrow keys to move between list items vertically

The **Enter** or **Space** key should trigger every item in a list. [Further details regarding single-action lists](https://m3.material.io/m3/pages/lists/guidelines#3e45f939-457a-44a8-8551-a2354c521d26)

![List item with focus indicator and filled checkbox, selected using the Space or Enter key.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmif21ldt-10.png?alt=media)

An item within a list is triggered by the Enter or Space keys

### Multi-action lists

A primary action and no fewer than one additional action are found in multi-action list items. Selection is not possible for the entire list item, but only for its separate actions.

Keyboard access must allow a user to:

- Use **Tab** to reach the list, highlighting the initial item
- Navigate through every focusable part of the list via the **Up**, **Down**, **Left**, and **Right** arrow keys
- Press **Space** or **Enter** to trigger the element that has focus

[Further details regarding multi-action lists](https://m3.material.io/m3/pages/lists/guidelines#db85439b-0e67-43b0-a2dc-61395738af64)

![The first element in a multi-action list is focused automatically.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmi8um9bl-11-VQA.png?alt=media)

Focus moves to the initial action via Tab

![The list action, a bookmark, is focused using the Down or Right arrow.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmi8uomf0-12-VQA.png?alt=media)

Focus shifts to the subsequent action within a list item, or to the initial action of the following item, when using the Right and Down arrow keys.

![A trailing bookmark icon is focused in the second list item.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmi8uwmgu-13-VQA.png?alt=media)

Focus shifts to the preceding action within a list item when using the Left or Up arrow keys.

![Label text and supporting text of the second list item is in focus using the Up or Left arrow.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmi8v0dqs-14-VQA.png?alt=media)

When a list item's initial action has focus, pressing the Left or Up arrows shifts that focus to the final action of the preceding item.

![The Space or Enter key activates an overflow menu on a list item.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmi8v14y1-15-VQA.png?alt=media)

A chosen list item is triggered by pressing the Enter or Space key

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- **Color:** Dynamic color support and fresh color mappings
- **Layout:** Revised spacing and padding guidelines for better uniformity
- **Height:** A list item's height is set by its tallest internal component, being 56dp, 72dp, or 88dp
- **Alignment:**
  - Elements typically use middle-alignment inside a list item
  - Top-alignment is used when a list is 88dp or more, or has three or more lines of text

![3 variants of lists in M2.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmi8q1tdh-03.png?alt=media)

M2: Alignments and heights that are not standard

![3 variants of lists in M3 baseline.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmi8q2xsp-04.png?alt=media)

M3 (baseline): Uniform alignments and heights
