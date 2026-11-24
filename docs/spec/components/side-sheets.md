---
name: side-sheets
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in side-sheets.rewrites.json
sources:
  - page: components/side-sheets/overview.md
    url: https://m3.material.io/components/side-sheets/overview
    lastmod: 2026-07-28
  - page: components/side-sheets/guidelines.md
    url: https://m3.material.io/components/side-sheets/guidelines
    lastmod: 2026-07-28
  - page: components/side-sheets/specs.md
    url: https://m3.material.io/components/side-sheets/specs
    lastmod: 2026-07-28
  - page: components/side-sheets/accessibility.md
    url: https://m3.material.io/components/side-sheets/accessibility
    lastmod: 2026-07-28
---

# Side sheets

Sources: [Overview](https://m3.material.io/components/side-sheets/overview) · [Guidelines](https://m3.material.io/components/side-sheets/guidelines) · [Specs](https://m3.material.io/components/side-sheets/specs) · [Accessibility](https://m3.material.io/components/side-sheets/accessibility)

Contents:

- Overview
- Availability & resources
- Anatomy
- Usage
- Behavior
- Tokens
- Standard side sheet
- Modal side sheet
- Responsive
- Accessibility
- Labeling
- M2 to M3 differences

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Secondary information is displayed in side sheets, which are fixed to the screen's edge.

- Employ side sheets for presenting secondary tasks or information so the primary content remains undisturbed
- Available in two forms: modal and standard
- Users are able to move between different areas inside the sheet
- A back icon may be included in side sheets to assist with navigation

![The 2 variants of side sheets.](https://lh3.googleusercontent.com/5DQn6-h3w6BIR9DoXAncCck22WNg-86e7uh4meG22SsqcvVMb966220Fp-Ooiwui3eekiqk8p_Uq9BpNZ4wUYSQFPwovt6b_fOdpiU008vQ0Lw=s0)

1. Standard side sheet
2. Modal side sheet

![Side by side comparison of a standard and a modal side sheet.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmeqqqohk-01.png?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](http://goo.gle/m3-design-kit) | Available |
| Implementation | Flutter | Unavailable |
|  | Jetpack Compose | Unavailable |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/SideSheet.md) | Available |
|  | Web | Unavailable |

## Anatomy

<!-- sources: guidelines (single-source) -->

![4 elements of a standard side sheet.  ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmeqrqfpt-06.png?alt=media)

1. Divider (optional)
2. Headline
3. Container
4. Close icon button

![7 elements of a modal side sheet.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmeqrrjh7-07.png?alt=media)

1. Back icon button (optional)
2. Headline
3. Container
4. Close icon button
5. Divider (optional)
6. Action buttons (optional)
7. Scrim

### Container

All side sheet components are housed within side sheet containers. The amount of room these components take up defines the container's dimensions. A side sheet needs only this container to exist.

![A modal side sheet’s container.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmeqsampe-08.png?alt=media)

1. Container

### Back icon button (optional)

Ways to leave a side sheet or transition to another experience can be offered via Icon buttons. Since the main content located next to or behind a side sheet remains seen, offering means to exit the side sheet and go back to the primary content is essential.

![Back icon button on the upper left of a modal side sheet.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmeqsgqgs-09.png?alt=media)

1. Back icon button

### Close icon button (optional)

To exit a side sheet, a close affordance offers a uniform way.

Using a close icon button is strongly advised to improve accessibility and simplify the closing of focused side sheets.

![Close icon button on the upper right of a modal side sheet.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmeqsns8t-10.png?alt=media)

1. Close icon button

### Action buttons (optional)

Available side sheet operations are shown by Buttons. Some instances include: **Save** , **Edit** , **Download**

Highlight particular actions by employing tone, fill, and elevation.

![Save and cancel buttons at the bottom of a modal side sheet.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmeqsw3fe-11.png?alt=media)

1. Action buttons

### Divider (optional)

In a side sheet, dividers help distinguish various content types and establish separate areas.

Employ a divider for separating:

- Content-based action buttons
- System-produced content versus user-created content

![Horizontal divider on a modal side sheet.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmeqsz2ma-12.png?alt=media)

1. Divider

### Content (optional)

A broad array of layouts and content, such as tabular supplemental data or a list of actions, can be shown in side sheets.

![2 side sheets with different content displayed side by side.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmeqt0pai-13.png?alt=media)

App settings side sheet displaying form controls

[Video: Modal side sheets on smaller screens can transition to standard side sheets at larger screen sizes](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw8ytzch-GM3-Components-SideSheets-Guidelines-1-v01.mp4?alt=media)

## Usage

<!-- sources: guidelines (single-source) -->

Used primarily on desktop and tablet, standard side sheets are extra surfaces for expanded to medium breakpoints. A predictable, uniform area for information and contextual actions is what they offer. Content that supports the main screen's focus is shown in standard side sheets. These stay on screen as users engage with primary content.

Typical applications are:

- Showing filters or other actions that modify the main content of the page
- Presenting additional features and content

![Standard side sheet showing supplementary information about a photo.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmeqr6mnd-02.png?alt=media)

A standard side sheet displaying details regarding an image

Because of restricted display areas, Modal side sheets are the better choice for compact breakpoints, such as mobile.

While supporting identical content types as standard side sheets, these require dismissal before the content beneath them can be accessed.

![Modal side sheet showing filter controls.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmeqrab5f-03.png?alt=media)

Filter controls within a Modal side sheet

A constant width defines Side sheets, which usually cover the full screen height.

The size of these elements is determined by the way UI regions divide the layout of the app.

![A modal sheet at the right of a screen, with the correct inset.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmeqrlvws-04-do.png?alt=media)

✓ **Do:** Position side sheets at the screen's perimeter, typically on the right, so they do not obstruct navigational components located on the left. An inset of 16dp is permissible.

![A modal side sheet at the right of the screen with the wrong inset.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmeqrngv8-05-don't.png?alt=media)

✗ **Don’t:** Avoid placing a side sheet too far from the screen boundaries compared to the suggested margin. Doing so hides main content and creates confusion regarding how the sheet scrolls or where it is located.

## Behavior

<!-- sources: guidelines (single-source) -->

Independent vertical scrolling is possible for Side sheets, separate from other UI elements.

Because of this, content and scroll position remain fixed as the page moves, and the opposite is also true. Horizontal scrolling is not supported by Side sheets.

[Video: check Do Side sheets can vertically scroll internally when their content exceeds the screen height](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw8yz6fq-GM3-Components-SideSheets-Guidelines-3-v01.mp4?alt=media)

![A side sheet appears to scroll horizontally.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw8z3x56-19_don't.png?alt=media)

✗ **Don’t:** Avoid permitting horizontal scrolling or arranging the side sheet to imply it is possible. Because a side sheet has a narrow width, there is not much room to see items completely.

### Predictive back

A [predictive back](https://github.com/material-components/material-components-android/blob/master/docs/foundations/PredictiveBack.md) gesture enables users to perform left or right swipes on the side sheet when using Android.

In cases where predictive back is employed:

- To indicate it is closing, the side sheet separates from the screen's lower and upper boundaries
- A glimpse of the prior screen becomes visible
- The side sheet, along with its internal elements, consistently scales following the gesture's path

[View components that are compatible](https://m3.material.io/m3/pages/gestures#22462fb2-fbe8-4e0c-b3e7-9278bd18ea0d)

[Video: Preview of the result of the gestures: release to commit, fling to commit, and cancel](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw8z7v0k-GM3-Components-SideSheets-Guidelines-4-v02.mp4?alt=media)

## Tokens

Moved to `side-sheets.tokens.json`. The current rows are in `side-sheets.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens side-sheets`.

## Standard side sheet

<!-- sources: specs (single-source) -->

![4 elements of a standard side sheet.](https://lh3.googleusercontent.com/lg2svhv9DuP5FMVqxsmnsLS5m2S1aSqU4fcUuQacBh9lHSy2DiPpaUpGpphS0iiVcuOJvSHp95mF9Z55dmy9F9KeGE5I-_-OOsgSuKRp_feW=s0)

1. Divider (optional)
2. Headline
3. Container
4. Close icon button

### Standard side sheet color

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview/)

![4 color roles applied to a side sheet in light and dark themes.](https://lh3.googleusercontent.com/LqFhUoIZJCxI-xrg-swaOn2vwlyswPNvs2JQfS2oNHhVms4yvkJE1tCBaFLUxKH_B-NWUoZ9Wo5QF2x437thBA0uzYeoBxeJ2NMWg2jmqbgL=s0)

1. Outline variant
2. On surface variant
3. Surface
4. On surface variant

### Standard side sheet measurements

![Standard side sheet padding and size measurements.](https://lh3.googleusercontent.com/2LAblBbcF_ZBcupC3Q2aXZlYse3imp3Y1ePIVfC3DY5iefsYPzFRDPu20wDJmkgcAxlpprO9NpnBwJdHjBTiA32q7BduBlHaREVzxLLbrKkDwA=s0)

Dimensions and padding for the Side sheet

| Attribute                             | Value |
| ------------------------------------- | ----- |
| Start/end padding                     | 24dp  |
| Padding between top elements          | 12dp  |
| Bottom actions height                 | 72dp  |
| Bottom actions top padding            | 16dp  |
| Bottom actions bottom padding         | 24dp  |
| Bottom actions alignment (horizontal) | Left  |
| Max-width                             | 400dp |
| Margins (when detached)               | 16dp  |

## Modal side sheet

<!-- sources: specs (single-source) -->

![7 elements of a modal side sheet.](https://lh3.googleusercontent.com/mCkCbKeP2EQNehrmAoIhTh8csAxLh6TS5YKqEtZWs-p6OhXjXK3OQ-8GxAiPRoDu7tQQ_qh6pdkkvtk5LLT2ACRvlqzzCn6QkW5TORe1go6W=s0)

1. Back icon button (optional)
2. Headline
3. Container
4. Close icon button
5. Divider (optional)
6. Action buttons (optional)
7. Scrim

### Modal side sheet color

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview/).

![4 color roles applied to a modal side sheet in light and dark themes.](https://lh3.googleusercontent.com/MCbwK4pOf-VBkCt3qXBvBVReNnD3TzDuwLJdajh_CvxUT_TN3_5Ho5v3QyV0SHhv5IHbZP0V5UbCSy8rXaQFJ79cocKme0PSXGWzZT5HUvU=s0)

1. On surface variant
2. On surface variant
3. Surface container low
4. On surface variant

### Modal side sheet measurements

![Modal side sheet padding and size measurements](https://lh3.googleusercontent.com/ggmDZsvw6x0ei4ktaEtZbG_D-SvR-dKw59udjcKCr7KdED37SNpjgIxFdBL6ySJrdglC7AeXbchojJM7pgxlhcVmcXVp26aCBCmnQ1utyjDL=s0)

Dimensions for size and padding of the Modal side sheet

| Attribute                             | Value |
| ------------------------------------- | ----- |
| Start/end padding                     | 24dp  |
| Start padding with icon               | 16dp  |
| Padding between top elements          | 12dp  |
| Bottom actions height                 | 72dp  |
| Bottom actions top padding            | 16dp  |
| Bottom actions bottom padding         | 24dp  |
| Bottom actions alignment (horizontal) | Left  |
| Max-width                             | 400dp |
| Margins (when detached)               | 16dp  |

## Responsive

<!-- sources: guidelines (single-source) -->

While side sheets possess a standard width, layout requirements may necessitate resizing them. The body region contracts to make room for the sheet's width upon the opening of a standard side sheet, though a margin remains at the body's trailing edge.

[Video: Entrance of standard side sheets will cause the body area to adjust and accommodate the new content](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flw8yw08l-GM3-Components-SideSheets-Guidelines-2-v01.mp4?alt=media)

### RTL language support

For languages that read from right to left (RTL), side sheets must be positioned at the window's left border, and every element should be mirrored.

![Side sheet along the left edge of a screen. All buttons and icons are reversed.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmeqwb27c-16.png?alt=media)

In RTL languages, the components of the Side sheet are mirrored

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must allow users to close the side sheet.

### Interaction & style

A side sheet must constantly include a way to close it, like a close icon button, per Material rules.

![Side sheet correctly designed with close icon in upper right corner.](https://lh3.googleusercontent.com/0LSf0hnC19HAyDDf88fqzUUo62971bFb2XWjHguURc3jJbZpy8ejGuIyFR-2MSFM27gLA3LjupVjSj8E5kEuDJG7IqeHD17NaXUOXKsEHdP8=s0)

✓ **Do:** Use a close icon button so that the side sheet is simple to close

![Side sheet incorrectly designed with no close icon button.](https://lh3.googleusercontent.com/bGugN52A6j4bvI4smHp21cQzZbZv4qaF9YBYdKZDD51XL6yAkHSY_KVtpUF7HkL6G04T2w61MQeJo-E8SqmPJx6OuO9YMeBqpjP7AOhc_yNi=s0)

✗ **Don’t:** Users cannot anticipate how side sheets open and close, nor distinguish between permanent and transient sheets, if a close icon button is missing.

### Initial focus

Using a switch control or keyboard, a user can navigate to side sheet actions via tab order.

![Side sheet diagram showing the focus order of headline, close, save, cancel.](https://lh3.googleusercontent.com/MuS9aCeC3P_ukbbopUpL7M9rV8VhBbirg3UofV-_SA7g-v4ABLSE8zgMWQOlHo7WP5XEd7s-KyR15aPB360mGPFofc_F3uKb1Sy7iQ8iOZ0dGA=s0)

1. Headline
2. Close
3. Cancel
4. Save

### Keyboard navigation

| Keys           | Actions                                               |
| -------------- | ----------------------------------------------------- |
| Tab            | The (non-disabled) icon button receives focus         |
| Space or Enter | Triggers the icon button, provided it is not disabled |

## Labeling

<!-- sources: accessibility (single-source) -->

A side sheet uses **Dialog** as its accessibility role.

![Side sheet showing the accessibility role as dialog.](https://lh3.googleusercontent.com/ogti7RlWzhZNIER0PGHxR2hM--wMncqBhexq_aLUiY6OPM1C5NeuaWV29SOOqi5gjdr7dGbCFrlPMnQ2hX5pgrWhVUrQVhUmESeeg09ZQhdB=s0)

Dialog is the role assigned to side sheets

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Left side sheet functionality for right-to-left (RTL) languages
- Color: Updated color associations and support for dynamic color
- Shape: A corner radius of 16dp is used for Modal side sheets

![A modal side sheet showing the 16dp corner radius.](https://lh3.googleusercontent.com/NcjJRXvRM56DuF0hrulvw3eixw8QXtodshjuhM6OgLXuC54E06Ov7JGxPSynfQiwGnaQspHgMps2all60Y81-oRaznUym7yDF1bg53VC-so8ag=s0)

To enable dynamic color, updated color mappings are used for Side sheets
