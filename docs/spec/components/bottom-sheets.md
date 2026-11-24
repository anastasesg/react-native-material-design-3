---
name: bottom-sheets
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in bottom-sheets.rewrites.json
sources:
  - page: components/bottom-sheets/overview.md
    url: https://m3.material.io/components/bottom-sheets/overview
    lastmod: 2026-07-28
  - page: components/bottom-sheets/guidelines.md
    url: https://m3.material.io/components/bottom-sheets/guidelines
    lastmod: 2026-07-28
  - page: components/bottom-sheets/specs.md
    url: https://m3.material.io/components/bottom-sheets/specs
    lastmod: 2026-07-28
  - page: components/bottom-sheets/accessibility.md
    url: https://m3.material.io/components/bottom-sheets/accessibility
    lastmod: 2026-07-28
---

# Bottom sheets

Sources: [Overview](https://m3.material.io/components/bottom-sheets/overview) · [Guidelines](https://m3.material.io/components/bottom-sheets/guidelines) · [Specs](https://m3.material.io/components/bottom-sheets/specs) · [Accessibility](https://m3.material.io/components/bottom-sheets/accessibility)

Contents:

- Overview
- Availability & resources
- Anatomy
- Standard bottom sheets
- Modal bottom sheets
- Usage
- Behavior
- Measurements
- Color
- Tokens
- Responsive
- Accessibility
- Labeling
- M2 to M3 differences

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Bottom sheets display secondary or additional information, rather than the primary app content, and are anchored at the screen bottom. They are intended for medium and compact breakpoints and can be closed to allow interaction with the main content.

There are two types:

- Modal bottom sheets, which appear over a scrim.
- Standard bottom sheets, which lack a scrim.

Aside from the scrim, these two variants share identical specs.

![Side by side view of standard bottom sheet modal bottom sheet](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp3m82k-1.png?alt=media)

1. Standard bottom sheet
2. Modal bottom sheet

![Two variants of bottom sheets.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp7eqa7-1.png?alt=media)

1. Standard bottom sheets
2. Modal bottom sheets

![Diagram of container, drag handle, scrim](https://lh3.googleusercontent.com/zukI3AJrMtdfLMWQT4wlAlMvIUfkIHpc5QmTQNqYJpxh-cV8QEJcVsy9Yc198HJsK1Od4d-cEiCfOKkcY5nhzjVVmtfGd9e3Wy75vUnWqSE=s0)

1. Container
2. Drag handle (optional)
3. Scrim

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/BottomSheet-class.html) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/BottomSheet.md) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/bottom-sheets) | Available |
|  | Web | Unavailable |

## Anatomy

<!-- sources: guidelines (single-source) -->

Only a container must be present in a bottom sheet. Because of the diverse content they hold, bottom sheet layouts may differ greatly.

![3 elements of a bottom sheet.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp7l25p-4.png?alt=media)

1. Container
2. Drag handle (optional)
3. Scrim (modal only)

### Container

All bottom sheet elements are housed within bottom sheet containers. The area these elements take up defines their size.

A bottom sheet must have a container, but every other part is optional.

![Empty bottom sheet container.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp7llpd-5.png?alt=media)

Containers that are flexible, Bottom sheets adjust based on the space they have and their content

### List items (optional)

A sequence of images or text forms a List. Elements such as text buttons, icons, and label text may be part of List items.

![A bottom sheet displaying a list of actions for a song.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp7m0a5-6.png?alt=media)

A list featuring icons inside a Bottom sheet

### Dividers (optional)

To partition connected material within bottom sheets, you may employ Dividers.

![Bottom sheet with image action buttons and contact list separated by an inset divider.
](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp7t324-7.png?alt=media)

A Bottom sheet utilizing a divider to distinguish between different action types

### Media (optional)

**Thumbnail** An avatar or logo may be featured as a thumbnail within Bottom sheets.

**Image** Graphics like weather icons, illustrations, or photos may be part of Bottom sheets.

**Video** content may be part of Bottom sheets.

![A bottom sheet displaying various media formats, including thumbnails, images, and video.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp7tqb3-8.png?alt=media)

Video, images, and thumbnails may be included in Bottom sheets

## Standard bottom sheets

<!-- sources: guidelines (single-source) -->

Regular bottom sheets operate alongside the primary UI area of the screen, enabling users to see and engage with both sections at once, particularly during frequent panning or scrolling of the main UI region.

For information that supports the main screen content, like a music app's audio player, employ a standard bottom sheet.

![Bottom sheet with music player controls visible while browsing albums.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp7ubva-9.png?alt=media)

Users can manage their audio via the music player within this standard bottom sheet as they look through albums

When they reach full-screen height, standard bottom sheets feature a collapse icon within an app bar for returning to their starting position.

Additional material, like map-based location data, may be placed in standard bottom sheets to extend past the visible display.

[Video: A bottom sheet can have preset positions from full-screen height to preview](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvpbsatl-GM3-Components-BottomSheets-Guidelines-1-v01.mp4?alt=media)

## Modal bottom sheets

<!-- sources: guidelines (single-source) -->

Similar to dialogs, modal bottom sheets overlay app content and block all other app features while active, staying visible until a user dismisses them, confirms, or completes a necessary action.

![A modal sheet with filter options to categorize files in the app. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp7yz9g-11.png?alt=media)

Users have to either engage with or close a modal bottom sheet. Because it obstructs other content, it works well for menus, like the one in this files app, to ensure users concentrate on the options provided.

For mobile devices, employ a modal bottom sheet instead of simple dialogs or inline menus, particularly if you have a lengthy set of action items or if icons and extended descriptions are needed for items.

Only mobile apps utilize Modal bottom sheets.

![A modal bottom sheet displayed as an alternative to a traditional menu, presenting a list of actions.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvqcnuc5-12.png?alt=media)

To show extra actions, Modal bottom sheets may replace menus

### Visibility

Modal bottom sheets have a starting vertical placement limited to 50% of the screen height so that their primary actions remain reachable.

When the material inside Modal bottom sheets takes up more than 50% of the screen height, users may expand them to fill the entire screen and scroll through the rest of the content.

![A modal bottom sheet covering half of the screen, so both images and actions are accessible.](https://lh3.googleusercontent.com/0hAPkL3uzyvqMvvRWFno-49bG4xDEWveRgFgP06QiwL9TTPtIatzwZnFBVZI70GmAn_NyU9lVQQ-8JkRQ8Zo7385AFopIBou3f5sD8YuZLIT=s0)

Modal bottom sheets are restricted from starting at a vertical location higher than 50% of the screen height.

When a person performs an act, like clicking an overflow icon or a button, Modal bottom sheets show up. These may be closed via:

- Selecting an action or menu item inside the bottom sheet
- Pressing the scrim
- Dragging the sheet downwards
- Clicking a close affordance in the app bar of the bottom sheet, when provided

Show a close affordance when using a full-screen modal bottom sheet.

![A modal bottom sheet disappearing by tapping the scrim.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp80k55-14.png?alt=media)

A modal bottom sheet closes when the scrim is tapped

![A modal bottom sheet disappearing by swiping the sheet down.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp81a31-Bottom_sheet_dismiss_swipe.png?alt=media)

Dragging the modal bottom sheet downwards allows for its dismissal

## Usage

<!-- sources: guidelines (single-source) -->

On mobile displays, Bottom sheets show additional actions and content.

![Photo sharing bottom sheet with contact list, app icons, and action buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp7jb72-2.png?alt=media)

A Bottom sheet that holds applications and contacts

A Bottom sheets component is flexible, supporting diverse layouts and data, such as supplemental content, actions, or menu items arranged in grid or list formats.

![Bottom sheet displaying 3 menu options.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp7jy07-3.png?alt=media)

A list of menu items inside a Bottom sheet

## Behavior

<!-- sources: guidelines (single-source) -->

An option for expansion exists for Bottom sheets, allowing them to be fully elevated and switched between expanded and collapsed states. This creates a more consistent sheet footprint, which the user can toggle or the system can define.

![Bottom sheet fully raised, showing photo actions, sharing options, and albums to add the photo to.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp87qvd-18.png?alt=media)

If required, a bottom sheet used for sharing may be shown completely expanded

![Collapsed bottom sheet, showing focused set of options.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp8870t-19.png?alt=media)

Alternatively, a sharing bottom sheet might be shown collapsed to highlight a smaller group of actions

### Custom positioning

Users may select or drag the drag handle to adjust the bottom sheet height. Without dragging, sheets must be capable of closing entirely or rotating through preset heights. Tapping the drag handle should either close the sheet or switch between preset heights, whereas tapping the scrim must always shut the bottom sheet. Material mandates a single-pointer alternative for height adjustment if a drag handle is unavailable but several preset heights exist.

![Bottom sheet with a visible drag handle that can be used to adjust its height.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp8argg-20.png?alt=media)

A bottom sheet can be shifted rapidly between predefined heights by using the drag handle.

![Bottom sheet resized using the visible drag handle.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp8b6u5-21.png?alt=media)

Once the drag handle is used, a bottom sheet may adjust its height automatically.

### Scrolling

Content within bottom sheets may scroll horizontally, separate from other elements on the screen.

![Bottom sheet that can be scrolled horizontally.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp8bo42-22.png?alt=media)

When the initial viewable height is surpassed by the content, Bottom sheets must allow scrolling

### Back

Users can perform a predictive back gesture on Android by swiping right or left across the bottom sheet.

- To indicate closing, the Bottom sheet separates from the screen's right and left boundaries
- A glimpse of the prior screen becomes visible

You can find which components are supported by visiting the [gestures article](https://m3.material.io/m3/pages/gestures).

[Video: Preview of the result of the gesture, release to commit, fling to commit, and cancel](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvpbtr1r-GM3-Components-BottomSheets-Guidelines-2-v01.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

![Bottom sheet on larger device with 56dp top and 56dp side margins](https://lh3.googleusercontent.com/gVNIjqiBu0DjSUv-lwnH3xIvACuZ6S4LWuUrUHe_KA0V_GlU3w-iwKPM-ka_6KfmjFuQJ1k6qrmm2b0y_6ZJcLd4alet31vP-0-nUdrpj_k=s0)

Dimensions for Bottom sheet size and padding

Up to 640dp, bottom sheets cover the entire width of the window. Once the window width is more than 640dp, bottom sheets shift to include side margins of 56dp and a top margin of 56dp.

| Attribute                               | Value                             |
| --------------------------------------- | --------------------------------- |
| Drag handle alignment (horizontal)      | Center                            |
| Drag handle padding top/bottom          | 22dp                              |
| Top margin                              | 72dp                              |
| Top margin (window width > 640dp)       | 56dp                              |
| Start/end margin (window width > 640dp) | 56dp                              |
| Width                                   | Full width, up to max-width 640dp |
| Height                                  | Variable                          |

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![Two diagrams featuring color opposites of scrim, container, drag handle](https://lh3.googleusercontent.com/DRToa14TKB2-AlRHwUn1aPr1fykKEPGlGiKLDxHYv9B9e5CeupNBR-mM7uQOfp_OK-ZHdqjgboBeyE7GhlNtsThqGvX87OLsiAoci2zkTRBo=s0)

1. Scrim*
2. On surface variant
3. Surface container low

## Tokens

Moved to `bottom-sheets.tokens.json`. The current rows are in `bottom-sheets.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens bottom-sheets`.

## Responsive

<!-- sources: guidelines (single-source) -->

### Compact breakpoint

Bottom sheets span the full screen width and sit atop the main content when using compact breakpoints, such as on mobile devices.

![A bottom sheet extended to the width of a mobile screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp86bt1-15.png?alt=media)

On mobile, Bottom sheets must span the full screen width

### Medium and expanded breakpoints

To avoid strange spacing and poor layouts, bottom sheets utilize a standard max-width on expanded and medium breakpoint larger screens. This setting is adjustable if necessary. You might use a floating sheet or another non-transient surface for flows and tasks that are more complex.

![A bottom sheet extended to its max-width on a large screen device, not spanning the full screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp86pgb-16.png?alt=media)

A maximum width exists for Bottom sheets when used on tablet or other larger screens, though this can be changed.

A side sheet displaying comparable information may replace a bottom sheet when using expanded breakpoints of a larger scale, such as desktop.

![A side sheet on desktop.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp877lp-17.png?alt=media)

Content identical to bottom sheets can be placed in side sheets, which might work better on desktop.

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

People must have the capacity to:

- Adjust the size of bottom sheets by avoiding a dependence on touch gestures

### Interaction & style

#### Touch target area

If a drag handle exists and the user can trigger resizing, the upper 48dp area of the bottom sheet becomes interactive.

![Touch target area of a bottom sheet.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp8g5p9-1.png?alt=media)

Resize interactions may be assigned to the upper part of a bottom sheet to maintain touch target accessibility.

#### Initial focus

Users may focus the optional drag handle via tab order and engage it through non-touch inputs, including switch controls or a keyboard.

![Focus on the drag handle of a bottom sheet.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp8gmd5-bottom-sheet-focus.png?alt=media)

The drag handle affordance displays a visible focus

#### Dragging

For every task achievable via dragging, provide an option using a single pointer.

When chosen, drag handles must rotate the bottom sheet among its possible heights. Provide a button for this function if a drag handle is unavailable.

![Bottom sheet with focused drag handle at lower preset height.](https://lh3.googleusercontent.com/oTYgjX2EiyzXtztzy6pKLtl4orLwt83InSn2nHXrJuSKwwBhO-R1pllkNzYnilWk-qI5_eNNob5zUMIP1SSUAOOPOspSu6g7aWhV4--hKz0=s0)

A bottom sheet can be shifted rapidly between predefined heights by using the drag handle.

![Bottom sheet with drag handle at higher preset height.](https://lh3.googleusercontent.com/Qbh70YFT_L81Y-982OVil6qLEB90imUJs9wbRQLdxVkcYIPlYik995maTieLEuP8Oc-T1-2WrcTuO_ZBCd2kwc9yD-9SgngSP2FvrpqzCubGcw=s0)

Once the drag handle is used, a bottom sheet may adjust its height automatically.

### Keyboard navigation

| Keys          | Actions                                       |
| ------------- | --------------------------------------------- |
| Tab           | The drag handle receives focus                |
| Space / Enter | Switches among the heights that are available |

## Labeling

<!-- sources: accessibility (single-source) -->

Assign a label solely to the drag handle, which uses the “button” accessibility role.

![Labeled drag handle with role of button.](https://lh3.googleusercontent.com/rQnID5aS5_ORuWh7Yp2LhBOLLPZQrEvPmowQpgTLFeBfTwyBEMJjvvOYIo991CA4BiA9o4uEZBALyTu1klLA5adv9b49GO3gJuCp_2IIQxsBVQ=s0)

Provide a label for the drag handle

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Color: Updated color associations and support for dynamic color
- Shape: A 28dp radius is used for the top corners of bottom sheets
- Layout: A 640dp maximum width is now used, plus a possible drag handle featuring a 48dp hit target for accessibility

![Diagram of floating sheet set on screen background](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp3mrmz-2.png?alt=media)
