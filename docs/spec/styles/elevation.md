---
name: elevation
category: styles
stage: composed
prose: rewritten in new words by a local model; the rewrites are in elevation.rewrites.json
sources:
  - page: styles/elevation/overview.md
    url: https://m3.material.io/styles/elevation/overview
    lastmod: 2026-07-17
  - page: styles/elevation/applying-elevation.md
    url: https://m3.material.io/styles/elevation/applying-elevation
    lastmod: 2026-07-17
  - page: styles/elevation/tokens.md
    url: https://m3.material.io/styles/elevation/tokens
    lastmod: 2026-07-17
---

# Elevation

Sources: [Overview](https://m3.material.io/styles/elevation/overview) · [Applying elevation](https://m3.material.io/styles/elevation/applying-elevation) · [Tokens](https://m3.material.io/styles/elevation/tokens)

Contents:

- Overview
- Applying elevation
- Tokens

## Overview

<!-- sources: overview (single-source) -->

The z-axis gap separating two surfaces is called elevation

- Every component and surface utilizes elevation
- To maintain uniform relative appearance, tokens define z-axis spacing
- Since tokens lack color or shadows, individual platforms decide which values and shadows fit every elevation level
- Shadows or tonal surface colors may represent elevation
- Do not modify the standard elevation for Material 3 components
- Use only a few elevation levels

The z-axis distance separating components, calculated in density-independent pixels (dps), defines elevation.

![1 diagram shows a light purple square and a darker purple square. A second one shows a side view of the squares in elevation, showing that the light square is lower in elevation than the dark square.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwykafum-1.png?alt=media)

1. A front perspective showing two surfaces, one with 1dp elevation and the other with 8dp elevation
2. A side perspective showing a 7dp elevation gap between these two surfaces

### Availability & resources

|  | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/ElevationOverlay-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/designsystems/material3?_gl=1*zh4ff1*_up*MQ..*_ga*MTQ4NTEwOTIzLjE3NDA0MDY2Njk.*_ga_6HH9YJMN9M*MTc0MDQwNjY2OC4xLjAuMTc0MDQwNjY2OC4wLjAuNjU3NTAyNDY.#elevation) | Available |
|  | [MDC - Android](https://github.com/material-components/material-components-android/blob/d56070586102b66486f7f8697de077c3d7689922/docs/theming/Color.md#using-surface-colors) | Available |
|  | [MWC - Web](https://github.com/material-components/material-web/blob/919fe12badcfee4dcd72c390c0869dd8f996b51c/docs/components/elevation.md) | Available |

### Differences from M2

- Shadows: Rather than giving every level a shadow automatically, employ them solely to prompt user engagement or to provide extra separation from a background
- Color: Updated color assignments and support for dynamic color
- Levels: The concept of levels now defines elevation

![Diagram of 2 concentric squares. The inner square is at 12dp and has a larger shadow than the outer square, which is at 3dp.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwykc8yv-2.png?alt=media)

M2: Every level utilizes shadows

![Diagram of 2 concentric squares without shadows. Instead, the inner square is at level and tonally darker than the outer square, which is at level 2.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwykckey-3.png?alt=media)

M3: Conveying elevation via color rather than shadows

### All surfaces and components have elevation values

These are the effects of surfaces with varying elevations:

1. Permit surfaces to shift ahead of or behind others, like when content slides under app bars
2. Show spatial links, for example, using a FAB's shadow to signal it is distinct from a card collection
3. Direct focus toward the peak elevation, such as a dialog that briefly pops up over other surfaces

[Video: Elevation can be depicted using shadows or other visual cues, such as surface fills with a tone difference](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwykjf69-GM3-Styles-Elevation-Overview-1-v01.mp4?alt=media)

#### Resting elevation (default)

Every component comes with a standard resting elevation. Refrain from modifying the default elevation for Material components.

![A floating action button with a shadow.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwykcxkh-5.png?alt=media)

Standard elevation is provided for every component and ought to be utilized

#### Changing elevation

When users interact with elements or system events occur, such as hovering, components must adjust their elevation. Such shifts in elevation need to remain uniform for all comparable elements.

As an illustration, a FAB's elevation rises by 1 level, moving from level 3 to level 4, during a hover. Every Material button gains 1 level of elevation upon being hovered.

[Video: Hovering over a button increases its elevation to show user interaction](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwykkk4p-GM3-Styles-Elevation-Overview-2-v01.mp4?alt=media)

## Applying elevation

<!-- sources: applying-elevation (single-source) -->

A small number of levels intentionally restrict the elevation system of Material 3. Because of this design limitation, you must carefully plan the elevation narrative for your UI.

![Diagram showing the 5 elevation levels and their respective dp values.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwyl8vgl-1.png?alt=media)

Six elevation tiers are utilized by Material, and every one has a linked dp value. These are designated by how far they sit above the surface of the UI: 0, +1, +2, +3, +4, and +5. While levels 0 to +3 can represent a resting state for an element, levels +4 and +5 are kept for states involving user interaction, like dragged and hover.

### Depicting elevation

Visual indicators like scrims, tone-shifted surface fills, or shadows may be employed to represent Elevation.

For elevation to be shown effectively, a surface needs to display:

- Borders of the surface, which distinguish it from the background
- Layering atop different surfaces, whether stationary or moving
- Spacing relative to other surfaces

![3 images. The first shows a violet square overlapping a white square. The second shows 2 overlapping squares with the same color, but with shadows beneath the top square. The third shows a violet square overlapping a dark gray square.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwyl9cz5-2.png?alt=media)

1. A pair of overlapping surfaces featuring different tonal values
2. A pair of overlapping surfaces sharing identical tonal values but divided by shadow
3. A pair of overlapping surfaces sharing identical tonal values but divided by scrim

#### Tonal difference

Material surfaces use tonal contrast to convey their physical feel. By dividing a UI into distinct components, these differences indicate where a surface terminates and another starts. An app bar's boundaries, for instance, signal its detachment from a grid list, informing the user that the grid list moves separately from the app bar.

Tonal contrast is the standard way Material 3 surfaces show they are distinct. You might instead employ different techniques to mark boundaries, including:

- Applying a drop shadow to surfaces
- Positioning a scrim underneath a surface

![Elevation, scrim, and tonal differences used to indicate separation.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwynetr7-3.png?alt=media)

1. Body content is distinguished from a FAB by its elevation
2. To signal priority, a modal is overlaid on a scrim
3. Distinct surfaces are shown by tonal variations between body content and a navigation bar

Interactive components require edges that provide enough contrast between surfaces (by reaching or surpassing accessible contrast ratios) so that they appear distinct from each other.

![FAB separated from the surface beneath it using a shadow.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwynhr1z-5_do.png?alt=media)

✓ **Do:** Make sure that elements that float possess enough contrast against the underlying surfaces

![FAB without shadows, insufficiently separated from the surface beneath it.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwyni1qa-4_dont.png?alt=media)

✗ **Don’t:** Avoid employing colors that lack enough contrast. Ensure that surface distinctions remain obvious.

#### Surface color roles & elevation

A variety of surface container and surface color roles are available for selection. Because these roles are independent of elevation, they offer versatile options for marking containment areas. To clearly signal a visual divide, distinct color roles must be used for components or containment areas that overlap. [Further details regarding surface color roles](https://m3.material.io/m3/pages/color-roles/tab-1#89f972b1-e372-494c-aabc-69aea34ed591)

![Diagram of email home screen with "1" indicating the list item background color and "2" indicating the navigation bar background color.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwynjnhh-6.png?alt=media)

1. Surface
2. Surface container

### Shadows

Ways that different methods cannot, shadows are able to convey the level of elevation among surfaces.

The gap between two surfaces is shown by the diffusion and size of a shadow. A surface appearing very near to the one behind it is indicated by a sharp, small shadow. More distance is conveyed through shadows that are softer and larger.

![Podcast app with each show displayed as a card separated from the background using small dark shadows.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwynkcgy-7.png?alt=media)

A surface is near the one beneath it when shadows are sharper and smaller

![Podcast app with each show displayed as a card separated from the background using more fuzzy and diffused shadows.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwynkpp5-8.png?alt=media)

Greater distance from a background surface is indicated by shadows that are softer and larger

Use shadows sparingly. Your UI's ability to guide user focus and behavior increases as you reduce the number of levels.

#### When to use visible shadows

##### **Protect elements**

If the backdrop is visually cluttered or patterned, the hairline style could fail to offer enough contrast. For such situations, apply elevation to highlight and distinguish components like buttons, chips, or cards.

![Buttons with shadows separating them from a background image.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwynle77-9.png?alt=media)

Elevation highlights components that are interactive

##### **Encourage interaction**

Components may briefly elevate during selection, focus, or different interactions, such as a swipe. An element that is raised might also drop if a more elevated one emerges.

[Video: Elevation encourages interaction](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwynmywr-GM3-Styles-Elevation-Applying_Elevation-1-v01.mp4?alt=media)

### Scrims

By boosting the visual contrast of an expansive layered surface, a scrim helps highlight particular elements. Place the scrim under components such as expanded navigation menus and modals.

An opacity of 32% is applied to the scrim color role for scrims.

![Large screen news app with a navigation rail separated from the body content by a scrim.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwynlv1e-11.png?alt=media)

To highlight key components such as the navigation rail, scrims are used.

## Tokens

Moved to `elevation.tokens.json`. The current rows are in `elevation.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens elevation`.

