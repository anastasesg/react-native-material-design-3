---
name: tooltips
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in tooltips.rewrites.json
sources:
  - page: components/tooltips/overview.md
    url: https://m3.material.io/components/tooltips/overview
    lastmod: 2026-07-17
  - page: components/tooltips/guidelines.md
    url: https://m3.material.io/components/tooltips/guidelines
    lastmod: 2026-07-17
  - page: components/tooltips/specs.md
    url: https://m3.material.io/components/tooltips/specs
    lastmod: 2026-07-17
  - page: components/tooltips/accessibility.md
    url: https://m3.material.io/components/tooltips/accessibility
    lastmod: 2026-07-17
---

# Tooltips

Sources: [Overview](https://m3.material.io/components/tooltips/overview) · [Guidelines](https://m3.material.io/components/tooltips/guidelines) · [Specs](https://m3.material.io/components/tooltips/specs) · [Accessibility](https://m3.material.io/components/tooltips/accessibility)

Contents:

- Overview
- Availability & resources
- Anatomy
- Usage
- Placement
- Behavior
- Tokens
- Plain tooltip
- Rich tooltip
- Accessibility
- Focus order
- M2 to M3 differences

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Tooltips provide short messages or labels. They offer extra context for UI elements or buttons in two forms: plain and rich.

- Plain tooltips are for describing actions or elements of icon buttons.
- Rich tooltips offer further information, such as explaining a feature's value, and may contain buttons, a link, or a title.

![2 variants of tooltips.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6q4295-01.png?alt=media)

1. Plain tooltip
2. Rich tooltip

![A plain tooltip labeling a button, and a rich tooltip announcing new settings available.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6qnzgx-01.png?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | Flutter | Unavailable |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/tooltip) | Available |
|  | Android Views (MDC-Android) | Unavailable |
|  | Web | Unavailable |

## Anatomy

<!-- sources: guidelines (single-source) -->

### Plain tooltip

![2 elements of a plain tooltip.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6r0a08-07.png?alt=media)

1. Container
2. Supporting text

### Supporting text

![Plain tooltip for an icon-only button shaped like a gear. The tooltip text is "Settings".](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6r2ci0-08-do.png?alt=media)

✓ **Do:** Provide a short explanation of a UI element

![Plain tooltip for the account switcher. The supporting text includes the user's name and email address on new lines.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6r3rse-09-caution.png?alt=media)

exclamation Caution Refrain from using several lines for text or adding too many details

### Rich tooltip

![4 elements of a rich tooltip.](https://lh3.googleusercontent.com/Qrg3y9UWvNZtKfeefdMriNm0BUWNB_4KL5lW4pDAdtSVGnRbdnJq_bOmpBVvYt7o6eS-pUOtaKvGpPpVvtZqoueoaGb3xCJjE1zXjuYvf1o3=s0)

1. Subhead (optional)
2. Container
3. Supporting text
4. Text button (optional)

### Subhead (optional)

Ensure subheads are concise, preferably fitting on one line. These should outline or encapsulate the rich tooltip content.

When a rich tooltip is shown automatically, such as during page loading, it is crucial to provide subheads.

![Rich tooltip with a brief subhead, supporting text, and a text button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6r9edz-11-do.png?alt=media)

✓ **Do:** Use a brief phrase to recap the message

![Rich tooltip with a subhead wrapping to multiple lines.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6ra39j-12-dont.png?alt=media)

✗ **Don’t:** Refrain from letting text span across two or more lines

### Text buttons (optional)

Up to two text buttons are permitted within rich tooltips. The supporting text's message should be closely linked to these concise buttons.

Ensure buttons remain brief to allow horizontal placement. Try not to stack them.

![Rich tooltip with 2 buttons stacked on each other.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6rdax0-13-Caution.png?alt=media)

exclamation Caution Do not stack buttons

## Usage

<!-- sources: guidelines (single-source) -->

Extra information regarding a UI element is offered by a tooltip.

**Plain tooltips** These provide short explanations of a UI element. For items lacking text, such as fields or icon-only buttons, they are the ideal choice for labelling.

**Rich tooltips** These components offer extra information regarding a UI element. A subhead, hyperlinks, and buttons may be included optionally.

For extended content such as explanations or definitions, rich tooltips are the ideal choice.

![2 variants of tooltips.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6qs96y-02.png?alt=media)

1. Plain tooltip
2. Rich tooltip

![Plain tooltip labeling an icon-only button in Google Meet as "Present now".](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6qu5gx-03-do.png?alt=media)

✓ **Do:** For buttons containing only icons, apply plain tooltips for labeling

![Button with an icon and label text saying "Edit". It has a plain tooltip on hover that also says "Edit".](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6quvhe-04-dont.png?alt=media)

✗ **Don’t:** Avoid using basic tooltips if label text is already present on the UI element

![Rich tooltip describing a new button for adding people. It has a subhead, description, and a button to learn more.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6qx7on-05-do.png?alt=media)

✓ **Do:** Employ rich tooltips for offering additional details or tasks regarding a new feature or UI element

![Rich tooltip explaining that an action is destructive and permanently deletes files.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6qywbu-6-dont.png?alt=media)

✗ **Don’t:** Avoid placing vital data inside tooltips because users might overlook it. Opt for an interruptive dialog instead.

## Placement

<!-- sources: guidelines (single-source) -->

### Plain tooltips

Standard tooltips are placed immediately over the parent element by default.

- A gap of 4dp is used when a visual boundary, such as a button, exists
- A gap of 8dp is used when no visual boundary is present, as seen with text baselines

When an app bar contains the element, the plain tooltip is shown underneath it using that same spacing.

![Plain tooltip appearing 4dp below a button with a clear visual boundary.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6rg1hz-14.png?alt=media)

A basic tooltip positioned 4dp away from its target

### Rich tooltips

Rich tooltips typically appear at the bottom right of their parent element. To prevent clipping at the screen edge, they shift their location. The parent element must not be obscured by tooltips.

**Dynamic positioning** To prevent it from leaving the screen, the tooltip's location shifts by 8dp steps.

**Desktop placement** For desktop, tooltips can be positioned in the center beneath the parent element and stay shown as the cursor moves inside the target region.

![A rich tooltip in 4 different corners. It   changes position to remain fully on screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6riq0z-15.png?alt=media)

Dynamic positioning allows for four distinct rich tooltip placements

## Behavior

<!-- sources: guidelines (single-source) -->

On desktop, hover over the parent element to display a tooltip; on mobile, use a tap and hold gesture. Rich tooltips that are persistent only show up after a tap or click.

### Transient by default

Whether they are rich or plain, tooltips vanish 1.5 seconds once the user leaves the target area.

Any active tooltip shuts down as soon as another tooltip is triggered.

[Video: Tooltips disappear after a 1.5 second delay when no other element is hovered](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwj9io0m-GM3-Components-ToolTips-Guidelines-1-v01.mp4?alt=media)

![2 buttons both showing plain tooltips at once.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6ro0ii-17-dont.png?alt=media)

✗ **Don’t:** Limit the screen to showing just one tooltip

### Persistent rich tooltips

Rich tooltips that persist are shown if either:

- A click occurs on the parent element
- A fresh feature is described as the page loads

Rich tooltips that are persistent stay visible after the target area is exited. These only vanish when a user engages with a different UI element. The tooltip is not activated by hovering.

Tooltips may be used to present and describe novel functionality across different parent elements upon the page loading.

Do not apply persistent rich tooltips to icon buttons.

![Persistent rich tooltip about a new sharing feature in the Photos app. The button says  "Learn more.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6rq50p-18-dont.png?alt=media)

✗ **Don’t:** Avoid placing a persistent rich tooltip over icon buttons

## Tokens

Moved to `tooltips.tokens.json`. The current rows are in `tooltips.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens tooltips`.

## Plain tooltip

<!-- sources: specs (single-source) -->

![2 elements of a plain tooltip.](https://lh3.googleusercontent.com/zHG-py73NpfFfT9V5YL21rpv8EdODG2H97qgSjjGF4IaiQlAmma5D47553mD-KCljwP7WL8j8lbyEr2zOU4jNeT5uIu4ySegOvopalEVZxQ1=s0)

1. Supporting text
2. Container

### Plain tooltip colors

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![2 color roles of a plain tooltip.](https://lh3.googleusercontent.com/Vf161JCMtFZVXhyzhmfRoDmGW_vYVmOm5QdZOy8djJu0aEPo-gylreVY1ooQuFsAy-VFBqzRHbt1Qp6eF6znt5fJM98s4F43QbuZlmm_NHqR=s0)

1. Inverse on surface
2. Inverse surface

### Plain tooltip measurements

![Measurements of a plain tooltip.](https://lh3.googleusercontent.com/abK2uBeEApgbWbQQrMibCEslnADu90AFpFRPbT9RVSeKZfO8baP5s6myVNJKPIUtmc_S-X99Pt046jQuk_MyMPv4IvvtWrRWieaqNLxR0SQ=s0)

Dimensions for size and padding of a plain tooltip

| Attribute        | Value |
| ---------------- | ----- |
| Container height | 24dp  |
| Padding          | 8dp   |

## Rich tooltip

<!-- sources: specs (single-source) -->

![4 elements of a rich tooltip.](https://lh3.googleusercontent.com/IP6aFfF9CPT86pHLyDQsPlpgpwRfiWWm4SrvrDszC_Mu_Y6iKdMcOlLuBrITk7y8afU-PxXvO26X0iRNTyF4uqvJjw6qmmyI2t7zUCsKbCUbEA=s0)

1. Subhead
2. Container
3. Supporting text
4. Text button

### Rich tooltip colors

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![4 color roles of a rich tooltip.](https://lh3.googleusercontent.com/WodvJBwtv0NFdfsgMkOfxWI698jM_8D6CP7cqU4CmxliBFAtsYOv1CqBQTgkHIP1gkYYLWMaTB9kISoEVnKcS3BCWCtOkm9pIkmmK91Z9yA=s0)

1. On surface variant
2. Surface container
3. On surface variant
4. Primary

### Rich tooltip measurements

![Measurements of a rich tooltip.](https://lh3.googleusercontent.com/pWZE_wQc3sD5MfnKWOQ1zSkmWFK-kLD9AHIu7iUz7DPUnF9xsNdzNhcOLz6f3jTBP-8BSkD-sKs32u3KB-9ButLnL3l_p4DJw-je_waZCy2cZw=s0)

Dimensions and padding for rich tooltip

| Attribute              | Value |
| ---------------------- | ----- |
| Top padding            | 12dp  |
| Bottom padding         | 8dp   |
| Left and right padding | 16dp  |

### Rich tooltip configurations

A headline, body, and as many as two buttons may be included in rich tooltips. You can customize the headline and the quantity of buttons.

![5 common configurations of a rich tooltip.](https://lh3.googleusercontent.com/ugboOBv4d02ZjiINyFUTI_S1IvPfMXxkgoCqYcmns1a23omQzQaAHWU5NzrwD7G96VQpAU3oi6sx14qtL_RTAIbZJXwCS9VAWV7m6NpCLlFm=s0)

1. Two buttons, supporting text, and a Subhead
2. One button, supporting text, and a Subhead
3. Supporting text and a Subhead
4. One button and supporting text
5. Two buttons and supporting text

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must enable users to perform these actions:

- Get a tooltip notification
- Trigger a tooltip using a switch input or keyboard

### Interaction & style

Both rich and plain tooltips that do not need user interaction must stay visible for a duration that lets users absorb the data without interrupting their current activity or process.

[Video: check Do Plain tooltips should remain on the screen temporarily after the cursor moves away](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm1i00uln-lwj9io0m-GM3-Components-ToolTips-Guidelines-1-v01.mp4?alt=media)

When a navigation rail or button, or any other actionable element, receives focus or is hovered, tooltips may be shown. These tooltips must not obscure vital data.

Selecting an item, rather than focusing on it or hovering, can also trigger rich tooltips.

![A cursor hovers over a favorite button producing text about finding this item later in favorites.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6ru5uh-02.png?alt=media)

To clarify what actions do, Tooltips may show up during focus or hover

![An information button in a selected state produces text about finding this item later in favorites.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6ruf33-03.png?alt=media)

Selecting an element may trigger the display of rich tooltips

### Keyboard navigation

| Keys           | Actions                                       |
| -------------- | --------------------------------------------- |
| Tab            | The button receives focus, provided it exists |
| Space or Enter | Triggers the element that has focus           |

### Labeling elements

Assign the **Tooltip** role, or an equivalent one, to Tooltips.

Follow the specific accessibility rules for each tooltip component when labeling them.

![A rich and plain tooltip with all elements matched to accessibility labels.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6ry9ry-05.png?alt=media)

Assign the Tooltip role to the tooltip container

## Focus order

<!-- sources: accessibility (single-source) -->

Crucial data must not be obscured by Tooltip containers, nor should they hinder a user's ability to finish a task.

Interactive elements inside the rich tooltip are navigated from top to bottom during focus order.

Ensure that keyboard and screen reader focus does not get stuck within rich tooltips.

Users must have the capacity to navigate the remaining part of the page in a linear fashion.

![Different elements of a rich tooltip are given a focus order, moving from parent element to inline link to text button.](https://lh3.googleusercontent.com/KCWqivAVbjIzMGBp1AVQbceVT02tQdKQSNJOd-FA_ARUYwMLQX2GUYZi55K0wxG_c2dYdGFnsBnB-_1n-m8thxhCgVavyU0W9_Dz5C9aVBLEdA=s0)

1. Parent element
2. Inline link
3. Text button

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- **Color** : Updated color associations and support for dynamic color
- **Shape** : More curved edges for rich tooltips

![GM2 rich tooltip.](https://lh3.googleusercontent.com/eJToL16cXcvuWuH7Ajb0sRtM7yFr6qMf_tbIdsR5hAfrIRinT4UfyLsr2Me5goaDHO1RAXuagPp28FvTXNegY6hZ64NOupwt14CTLHZZjsKk=s0)

M2: Corners on rich tooltips are rounded a bit

![GM3 rich tooltip.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme6q4dmm-03.png?alt=media)

M3: Dynamic color is supported by rich tooltips, which also feature more rounded corners
