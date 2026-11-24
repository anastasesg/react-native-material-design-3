---
name: carousel
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in carousel.rewrites.json
sources:
  - page: components/carousel/overview.md
    url: https://m3.material.io/components/carousel/overview
    lastmod: 2026-08-18
  - page: components/carousel/guidelines.md
    url: https://m3.material.io/components/carousel/guidelines
    lastmod: 2026-08-18
  - page: components/carousel/specs.md
    url: https://m3.material.io/components/carousel/specs
    lastmod: 2026-08-18
  - page: components/carousel/accessibility.md
    url: https://m3.material.io/components/carousel/accessibility
    lastmod: 2026-08-18
---

# Carousel

Sources: [Overview](https://m3.material.io/components/carousel/overview) · [Guidelines](https://m3.material.io/components/carousel/guidelines) · [Specs](https://m3.material.io/components/carousel/specs) · [Accessibility](https://m3.material.io/components/carousel/accessibility)

Contents:

- Overview
- Availability & resources
- Updates
- Anatomy
- Usage
- Behavior
- Color
- Tokens
- Interaction states
- Carousel item dynamic widths
- Multi-browse
- Uncontained
- Uncontained mutli-aspect ratio
- Hero
- Center-aligned hero
- Full-screen
- Responsive
- Accessibility
- Requirements on scrolling pages
- Reduced motion
- M2 to M3 differences
- Research

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Carousels display groups of elements that users scroll across the screen.

- They hold visual content such as video or images, and may include text labels.
- There are six layout options: Multi-browse, uncontained, uncontained multi-aspect ratio, hero, center-aligned hero, and full-screen.
- These layouts support center-aligned or start-aligned positioning.
- A parallax effect applies to visuals during scrolling.
- The size of items shifts as they transition through the carousel.

Depending on the breakpoint, Carousel items adjust dynamically.

[Video: Carousels can show items of various sizes](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuthdnj-GM3-Components-Carousel-Overview-1-v01.mp4?alt=media)

![Carousel items adapting dynamically to device size by shrinking and reducing in number.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwusb1kq-1.png?alt=media)

![4 elements of a carousel.](https://lh3.googleusercontent.com/Bfe7F5i-YHBu3MctH6XdfsSYD1VNZVWrAC2hTpG-vOuHgn1-npiiivwifJe1ddHkbRZxlXtKJuq0GV9ScQUHvelSAEkjsMkWnAUznOdSjSPG=s0)

1. Container
2. Large carousel item
3. Medium carousel item
4. Small carousel item

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/CarouselView-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/carousel) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/Carousel.md) | Available |
|  | Web | Unavailable |

## Updates

<!-- sources: overview (single-source) -->

**November 2025**

Updated carousel arrangement:

- Uncontained multi-aspect ratio

**2023**

Further setup options and layouts:

- Uncontained
- Full-screen
- Centered carousels
- Hero carousel layout
- Multi-browse layout

![Items of different widths in an uncontained multi-aspect ratio layout.](https://lh3.googleusercontent.com/fVj4DyPx6HxKN7gxkVrxReCeNppE22Favi2407XaDtWc5AiUxr-xvwqelWFXfRaQ2AayTCiBEwL06duEvTEptd1dEt1FWREyAV1d_2kMAf-MHQ=s0)

Updated carousel arrangement: uncontained multi-aspect ratio

## Anatomy

<!-- sources: guidelines (single-source) -->

![4 elements of a carousel.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwushw0z-11.png?alt=media)

1. Container
2. Large carousel item
3. Medium carousel item
4. Small carousel item

### Container

All carousel items are kept within the carousel container. Depending on the breakpoint and carousel layout, the quantity of carousel items shown inside the container may vary.

![An empty rectangle representing a carousel container.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwusikhn-12.png?alt=media)

A rectangle forms the carousel container. This element is flexible in size and supports various applications.

### Carousel items

Content is stored within Carousel items. Because their width varies based on the layout position or the breakpoint, Carousel items lack a set width. Three options exist for dynamic width: **small**, **medium**, and **large**.

![3 sizes of carousel items.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwusj1ii-13.png?alt=media)

1. Large carousel item
2. Medium carousel item
3. Small carousel item

You can modify the maximum width of large items. Doing so affects the screen layout for every small, medium, and large carousel item. It is necessary that large items stay sufficiently sized for clear recognition and comprehension.

The width of medium items changes automatically based on the space provided and the size of the carousel.

A width between 40–56dp is used for small items.

![2 sizes of carousel items for hero layouts.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwusjjti-14.png?alt=media)

1. Large item
2. Small item

Displaying additional items simultaneously is possible if the maximum width of the large item is sufficiently small. For compact breakpoints, this approach is suggested only for carousels featuring simple imagery.

![3 sizes of carousel items for multi-browse layouts. 2 large items are visible.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuslefr-15.png?alt=media)

1. Large item
2. Medium item
3. Small item

### Item text (optional)

Visuals are the main focus of Carousel items. You may include short text, though it is not required.

When carousel items need extensive text, you might opt for the **uncontained layout** to display additional details, or alternatively, employ a sequence of cards.

![Contained carousel items with 5 lines of content: a title, a description, and a label.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwusmns4-16.png?alt=media)

exclamation Caution For carousel items at compact breakpoints, do not use more than two lines of text, except when the background consists of a single color or is otherwise simple

Depending on the breakpoint and container, the material inside a carousel item may change dynamically.

Ensure that text remains legible regardless of its scale. For carousel items that are smaller, think about employing concise labels.

![A carousel item at 3 different sizes to show  how text changes at each size.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwusqbrm-17.png?alt=media)

1. A large carousel item displaying the complete label text and title
2. A medium carousel item where the title text is concealed
3. A small carousel item that shortens the label text

## Usage

<!-- sources: guidelines (single-source) -->

A scrollable sequence of elements is shown by Carousels. While Carousel items prioritize imagery, they may also include short text that adjusts based on the item size.

Four different carousel layouts exist:

- Multi-browse
- Uncontained
- Hero
- Full-screen

While any of these arrangements may be centered, the center-aligned hero represents the most frequent centered carousel.

Two methods exist for scrolling Carousels:

- **Default** : Normal scrolling. Use this for layouts that are not contained.
- **Snap-scrolling** : Items lock into the carousel's layout. Use this for full-screen, hero, and multi-browse layouts

![Contained carousel with a large, medium, and small item. Text is hidden on the small item.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwusbuoo-2.png?alt=media)

Items of varying sizes may be held within a carousel

Select the most suitable carousel layout for your product. Certain options prioritize visuals, whereas others offer greater customization.

| Layout | Best used for |
| --- | --- |
| [Multi-browse](/m3/pages/carousel/guidelines#d95cefa4-53df-45e2-bbb2-3aeeecbe9639) | Browsing many visual items at once (like photos), dynamic designs |
| [Uncontained](/m3/pages/carousel/guidelines#96c5c157-fe5b-4ee3-a9b4-72bf8efab7e9) | Highly-customized or text-heavy carousels, stacked imaged and text, traditional carousel behavior |
| [Hero](/m3/pages/carousel/guidelines#5991f961-79aa-4955-b86e-3e15432108e6) | Spotlighting very large visual items (like a movie or featured app) |
| [Center-aligned hero](/m3/pages/carousel/guidelines#a9f8dcde-e5c5-464f-b488-d9ded9ae4a4a) | Centered, large visual items |
| [Full-screen](/m3/pages/carousel/guidelines#ae0f1566-a956-4c4b-b153-d50ee20c32e7) | Vertically-scrolling video or image feeds, immersive experiences |

Unless using the uncontained layout, Carousel items need to be entirely seen on the screen. As they are scrolled, these items resize themselves and snap to keep the layout consistent.

![Multi-browse carousel with all images and text easily legible.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuscosc-3-do.png?alt=media)

✓ **Do:** Adjust the size of large carousel items so that text and images remain recognizable and legible

![Multi-browse carousel with a very thin small item, making the image unrecognizable.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwusd3wu-3-don't.png?alt=media)

✗ **Don’t:** Refrain from making carousel items too tiny for the image to be identified

### Accessibility requirements on scrolling pages

For pages that scroll vertically, carousels must provide an accessible method for seeing every item without needing to scroll horizontally. (Full-screen carousels are exempt from this rule.)

To view every item in a vertical list on a separate page, Material suggests placing a **Show all** button underneath the carousel.

An arrow icon button is a possible alternative when the carousel includes a header.

For further information and different options, check the [accessibility tab](https://m3.material.io/m3/pages/carousel/accessibility).

[Video: Make sure users can scroll vertically through all carousel items](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwutlc75-GM3-Components-Carousel-Guidelines-1-v01.mp4?alt=media)

### Multi-browse

For viewing numerous elements simultaneously, such as event feeds or photos, the multi-browse layout is ideal. To maintain uniform sizing and clear recognition of items, use snap-scrolling.

This layout displays a greater quantity of medium and large items when used on bigger screens.

Do not employ this arrangement when carousel items contain extensive text or intricate imagery.

[Video: A multi-browse layout has different sized items within the carousel](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwutm3x8-GM3-Components-Carousel-Guidelines-2-v01.mp4?alt=media)

When using compact breakpoints, limit the display to three carousel items provided they contain text.

Ensure that content and images remain recognizable and clear when displaying more than three items.

![Carousel on a phone. 2 large, 1 medium, and 1 small item are fully visible but thin. The items don't have text.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwusga4v-6.png?alt=media)

exclamation Caution When using compact breakpoints, display more than three items solely if they are simple to identify and comprehend

### Uncontained

A traditional carousel is most like the uncontained layout, in which elements have one size and extend beyond the screen boundary.

This layout supports snap-scrolling and default scrolling effectively.

Because the dimensions of items remain constant, you can modify this layout to display additional UI or text surrounding each item, ensuring nothing is cropped or masked.

[Video: Carousel items are all the same size in an uncontained layout](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwutpwf6-GM3-Components-Carousel-Guidelines-3-v01.mp4?alt=media)

### Uncontained multi-aspect ratio

Items of different dimensions are held within the uncontained multi-aspect ratio carousel, which shares a layout with the uncontained carousel.

Widths for items may vary from 9:16 at the minimum size up to 16:9 for the maximum.

Employ this carousel layout solely when items possess different widths.

[Video: Carousel items are of various sizes in an uncontained multi-aspect ratio layout](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmgtvndn1-GM3_Expressive_Carousel_Guidelines%2008_IA_v02.mp4?alt=media)

### Hero

To emphasize items requiring greater visibility, such as thumbnails for shows, movies, or various media, use the hero layout. It showcases a single prominent image for concentration and offers a glimpse of subsequent content.

Greater quantities of large items appear when screens are bigger.

Implement snap-scrolling to let users move through items individually with ease.

[Video: A hero carousel at a compact breakpoint should show one large item and one small item](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwutqti0-GM3-Components-Carousel-Guidelines-4-v01.mp4?alt=media)

### Center-aligned hero

A large carousel item becomes centered when the hero layout uses center-alignment, which places one more previewed item at the leading edge.

[Video: A centered hero carousel has two small carousel items, with a large item centered](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuts7ja-GM3-Components-Carousel-Guidelines-5-v01.mp4?alt=media)

### Full-screen

For visually dense content, such as featured headlines, video articles, or immersive encounters, the full-screen layout is ideal. UI elements and text may be placed over the image.

Vertical scrolling content that exceeds its width in height is ideal for this layout. It is compatible only with portrait orientation within medium and compact breakpoints. Avoid employing this layout when in landscape orientation.

For layouts that fill the screen, employ snap-scrolling. Avoid using default scrolling.

[Video: Full-screen carousels fill the entire content area of the screen](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwutt19y-GM3-Components-Carousel-Guidelines-6-v01.mp4?alt=media)

## Behavior

<!-- sources: guidelines (single-source) -->

### Scrolling

A parallax effect occurs for Carousel items during scrolling.

Items do not align to a layout grid when using the **default** scroll style. Instead, they may halt at any point within the container. This should be applied solely to the uncontained layout.

Carousel items are positioned to the layout grid following a scroll due to **snap-scrolling**. Once let go, items lock into the grid. Apply this to full-screen, hero, and multi-browse layouts.

[Video: Carousel items with snap-scrolling maintain the same layout when released](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwutupr4-GM3-Components-Carousel-Guidelines-7-v01.mp4?alt=media)

Ensure carousel items align with the carousel container boundaries when using full-screen layouts. Do not allow them to halt in the middle or scroll without snapping.

Snap-scrolling is required for layouts that fill the screen.

![Full-screen carousel with items stopping halfway off screen once scrolled.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuspl2g-20-don't.png?alt=media)

✗ **Don’t:** Refrain from allowing unrestricted scrolling within full-screen carousels

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview/)

![2 color roles of a carousel.](https://lh3.googleusercontent.com/Mzrpy7os0Evw3KGIkxaFfkon8IgFJgpyqGgYD2DIMMbywuPHponDXt8yaG9F6u0lJAhluoYHtJE1Sv2KYym2NJiXYSBSqOT6pMFsQMCdXZF77w=s0)

1. Container
2. Surface

## Tokens

Moved to `carousel.tokens.json`. The current rows are in `carousel.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens carousel`.

## Interaction states

<!-- sources: specs (single-source) -->

To convey the current condition of an interactive element or component, visual representations called states are employed. [Read further on interaction states](https://m3.material.io/m3/pages/interaction-states/overview)

![5 states of a carousel in light and dark schemes.](https://lh3.googleusercontent.com/D7QutV1hQsVv50Nbn-UkT_BAJ4JRYAHLcohN50l4y2t5BDjn0pSq5jHk29phmxHU4H-UZszf7UaQoCPDkjWvVki1t4vlhxzzHfBL9vabMqo=s0)

1. Enabled
2. Hovered
3. Focused
4. Pressed
5. Disabled

## Carousel item dynamic widths

<!-- sources: specs (single-source) -->

Every type of carousel item adjusts its width based on the container dynamically.

To best arrange carousel items within the open area, large items utilize a maximum width that can be adjusted.

For small carousel items, the width must be at least 40dp and no more than 56dp.

As elements shift across the carousel layout, their dimensions vary.

![Measurements for a small carousel item.](https://lh3.googleusercontent.com/l_O_4sY-OWT2K7Ot5jY_yhXxSErGV6Cu33URxwXPnt8D6oTDXh3oWlg5utAL2Iw0afdYNvkjpYZzLlsXjeONHtFJIqbO4dCEZO2xTzUvChjV=s0)

A minimum and maximum width apply to small carousel items

## Multi-browse

<!-- sources: specs (single-source) -->

A multi-browse layout displays a minimum of one small, medium, and large carousel item.

![4 elements of a multi-browse carousel layout.](https://lh3.googleusercontent.com/evx3sPQvpKArdG4MTkQQCOFPM387eGsABK9x_Ecv_LeJy23RGxJyVZU50_GThcTacMUgP5tuLoPOXRwk3s0QZgpKmJpiEj8pG_kZaAgertAC=s0)

1. Container
2. Large carousel item
3. Medium carousel item
4. Small carousel item

### Measurements

![Measurements of a multi-browse carousel layout.](https://lh3.googleusercontent.com/Py7GKPNbLAGSs7Zx0w19v21_MWZgZSX5ztGYvSQ8bDM4DeZ-ilsU5Ra3bR2_24qAgkiEn8j7dTfdKO7YGmz8Jfd-cFR80M3rtWzzDt3nwUHtaQ=s0)

Both edges of the container feature padding for multi-browse carousels

| Attribute                | Value                |
| ------------------------ | -------------------- |
| Alignment                | Vertically centered  |
| Leading/trailing padding | 16dp                 |
| Top/bottom padding       | 8dp                  |
| Padding between elements | 8dp                  |
| Large item width         | Dynamic, or user-set |
| Medium item width        | Dynamic              |
| Small item width         | 40–56dp, dynamic     |
| Item corner radius       | 28dp                 |

## Uncontained

<!-- sources: specs (single-source) -->

Items that reach the container's boundary are displayed by the uncontained layout.

![4 elements of an uncontained carousel layout.](https://lh3.googleusercontent.com/p9Q_QbNpwi3QeDBOCZ64MWO3Vm83NIV7SFc6IqJ7BPGlsGidp5FJdTOq4yVq6zCZkqkSf03SLJ2pSEU4vrj7udhaxrBi10bGrtfAWev8AZWU=s0)

1. Container
2. Large carousel item

### Measurements

![Measurements of an uncontained carousel layout.](https://lh3.googleusercontent.com/kHmHj0O9aT5Nlb2KyOQq6CWd8sRWmGjzg3TMKEzoHQLd9OG08KSdrH7g3vUxMkGebXOb17s3kAT6fh16dVWyzKDJrBkuFIedIZpi3H1rGBmtbg=s0)

Items in an uncontained carousel overlap the side padding during a scroll

| Attribute                | Value               |
| ------------------------ | ------------------- |
| Alignment                | Vertically centered |
| Leading padding          | 16dp                |
| Top/bottom padding       | 8dp                 |
| Padding between elements | 8dp                 |
| Item corner radius       | 28dp                |

## Uncontained mutli-aspect ratio

<!-- sources: specs (single-source) -->

Items with diverse widths are displayed in the uncontained multi-aspect ratio layout carousel.

![4 elements of an uncontained carousel layout](https://lh3.googleusercontent.com/FM3l_rU4tOFqCVj-gmDwOG9zyWk279AI0tz5aHQa5hRW5v3P4cS3ydvtXKwZMy_ClxODMX76POePAuI9k_ZsvZfZt3yxWISoKWkbSQhmw1M=s0)

1. Container
2. Carousel item (16:9)
3. Carousel item (9:16)
4. Carousel item (1:1)
5. Carousel item (3:4)

### Measurements

![Uncontained multi-aspect ratio carousels only have leading padding, with 8dp of padding between items.](https://lh3.googleusercontent.com/1SazYXoMFnNnFpmqXCe7pchjco1F_R03ws6GfweuJDv4cgafUAQ0l0P_8ELNDh-l8UEyycEhodtkGYJgG_s6Zn0GLzQ6IP4UwcSpCUW9O0N-=s0)

For uncontained multi-aspect ratio carousels, padding is only applied at the start, while 8dp of space separates each item.

| Attribute                | Value               |
| ------------------------ | ------------------- |
| Alignment                | Vertically centered |
| Leading padding          | 16dp                |
| Top/bottom padding       | 8dp                 |
| Padding between elements | 8dp                 |
| Item corner radius       | 28dp                |

## Hero

<!-- sources: specs (single-source) -->

A hero layout displays a minimum of one small item and one large item.

![3 elements of a hero carousel layout.](https://lh3.googleusercontent.com/I9ALEx4jwdluVMjRmR2zhTCFVHo3N05uccMHUOXxA1pAD-XMUdr9GNHJPfOT9mkNz862VyWH2ItNhseEOpdJsWv1RI-o6-sxxPuV4UG6coQdDg=s0)

1. Container
2. Large carousel item
3. Small carousel item

### Measurements

![Measurements of a hero carousel layout.](https://lh3.googleusercontent.com/LOm-yrGl6Hmuxn-eQ995_1ZlFqkd90so8hX-xPss8PWGCyXWDJECAupl-paVut_4taB6DVA7OENO39mxBfDAgXcPC_kZXCNlPTdnCQxBYZ4=s0)

Padding exists on each side of the container for Hero carousels

| Attribute                | Value               |
| ------------------------ | ------------------- |
| Alignment                | Vertically centered |
| Leading/Trailing padding | 16dp                |
| Top/bottom padding       | 8dp                 |
| Padding between elements | 8dp                 |
| Large item width         | Dynamic             |
| Small item width         | 40-56dp, dynamic    |
| Item corner radius       | 28dp                |

## Center-aligned hero

<!-- sources: specs (single-source) -->

At least two small items and one large item are displayed in the center-aligned hero layout.

![3 elements of a center-aligned hero carousel layout.](https://lh3.googleusercontent.com/4LmjbjezXxY7ctWR2bmLAa35m3No8ErHZO31L0jTLxRBc3ivUMC_DA5rDEEZRILu8VlJLE__deFfvXQxuvJ0hjhAuD4-MLc1D3RVqUF-7g=s0)

1. Container
2. Large carousel item
3. Small carousel item

### Measurements

![Measurements of a center-aligned hero carousel layout.](https://lh3.googleusercontent.com/SuFPyTcmkMVHYU4NubWqAMrraBaL0OAFzvUcuXPWlkmIsASj8fOjlwGNfNpl4LP9revB2iU8dc-oFBOXNlX3tfcFfD7ny6W2MrubF9hcGqH1=s0)

Padding exists on each side of the container for hero carousels that are center-aligned

| Attribute                | Value               |
| ------------------------ | ------------------- |
| Alignment                | Vertically centered |
| Leading/Trailing padding | 16dp                |
| Top/bottom padding       | 8dp                 |
| Padding between elements | 8dp                 |
| Large item width         | Dynamic             |
| Small item width         | 40-56dp, dynamic    |
| Item corner radius       | 28dp                |

## Full-screen

<!-- sources: specs (single-source) -->

A single large item that spans from edge to edge is displayed in the full-screen layout.

![2 elements of a full-screen carousel layout.](https://lh3.googleusercontent.com/bn-epGZhbTWJijBRurEco_OYDKB-s-DEYMJgCwj7OSBbLJMEm34yEZY1AaKy2gEKjnMCT--UTHHqR0IOGlwj2p8aaPNPW3zdAENXMy5BwpT0SA=s0)

1. Container
2. Large carousel item

### Measurements

![Measurements of a full-screen carousel layout.](https://lh3.googleusercontent.com/qo38AJlGFDaPzNKJX24tQG5PrvIQ_PRl0ZEmeh-7YE8FvikHGuh96N5ggGpDoOStYSzbhUAg0-36VmHVC9QmpqGifut7G4QG3G1RCtu13UKO=s0)

Carousels that occupy the full-screen span the window from edge-to-edge

| Attribute                | Value    |
| ------------------------ | -------- |
| Alignment                | Centered |
| Leading/Trailing padding | 0dp      |
| Top/bottom padding       | 0dp      |
| Padding between elements | 16dp     |

## Responsive

<!-- sources: guidelines (single-source) -->

The quantity of carousel items shown simultaneously grows as the carousel container size expands.

Up to three carousel items may be displayed simultaneously when using compact breakpoints.

As breakpoints grow, the size of carousel items increases and additional ones appear.

A single item is the only thing displayed at any time by full-screen carousels.

![8 carousel items visible at once on a tablet in landscape orientation.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuso0q8-18.png?alt=media)

On bigger displays, Carousels are able to exhibit a greater quantity of items simultaneously

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must allow people to perform these actions:

- Go to the carousel container
- Move among various carousel items
- Trigger a carousel item
- Bypass the carousel items

### Interaction & style

#### Touch

A touch ripple provides interaction feedback, and the shape of a carousel item alters a bit when tapped.

[Video: Touch: Tap](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuu2jae-GM3-Components-Carousel-Accesibility-3-v01.mp4?alt=media)

#### Cursor

A visual signal indicating the carousel item can be interacted with is given by the hover state.

A ripple provides visual confirmation of the interaction whenever a carousel item is selected, regardless of whether it is inactive or active.

[Video: Cursor: Hover, click](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuu32xk-GM3-Components-Carousel-Accesibility-4-v02.mp4?alt=media)

#### Initial focus

If assistive technology is used to reach a carousel, press **Tab** to focus on the first item. After that, move between carousel items by pressing the arrow keys or **Tab**.

Exit the carousel by pressing the down or up arrow keys to shift focus toward another page item, such as the **Show all** button.

![Diagram of how to navigate a carousel using assistive technology.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwut9phs-8.png?alt=media)

✓ **Do:** Place the starting focus on the initial carousel item, then employ arrows for item navigation

![Diagram of how not to navigate a carousel using assistive technology.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuta5uo-9.png?alt=media)

✗ **Don’t:** Refrain from centering your attention on the carousel container

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Tab or Arrows | Shifts between the following or preceding carousel item |
| Space or Enter | [Further details regarding focused state](/m3/pages/interaction-states/applying-states#bc6d6853-48ef-490e-8076-448e89e69f0f) |

### Labeling elements

The **container** role is assigned to the carousel container.

![Accessibility labels of a carousel.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwutav24-10.png?alt=media)

A container role and a correct label are assigned to the carousel container

Because the quantity of items can vary per carousel, the label announces the current focused item and the overall count.

![Accessibility labels of a carousel item.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwutbdy7-11.png?alt=media)

The total count of items and the one presently highlighted are shown by the carousel item label

## Requirements on scrolling pages

<!-- sources: accessibility (single-source) -->

For pages that scroll vertically, carousels must provide an accessible method for seeing every item without needing to scroll horizontally. (Full-screen carousels are exempt from this rule.)

To view every item in a vertical list on a separate page, Material suggests placing a **Show all** button underneath the carousel.

[Video: Carousels without headers should use a Show all button to view all carousel items](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwutxg2r-GM3-Components-Carousel-Accesibility-1-v01.mp4?alt=media)

![Measurements of a "show all" button added below a carousel.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwut0q8v-2.png?alt=media)

A padding of 4dp is required for the Show all button

An arrow icon button is a viable alternative when a header is present in the carousel. Position this arrow icon either beside the header or within that same row.

Ensure that every carousel item page also shows the header.

[Video: Carousels with headers should use an arrow to view all carousel items](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwutykt0-GM3-Components-Carousel-Accesibility-2-v01.mp4?alt=media)

![Measurements of an arrow icon button added next to a carousel header.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwut172a-4.png?alt=media)

Position headers at the leading edge, and ensure the arrow icon measures 48dp

Try not to modify the accessibility approach if you can. But, should your product require a different method, think about placing a **Show all** button within the adjacent navigation, or put different control buttons near the carousel.

Do not place icons, such as arrows, or any other UI elements next to or inside the carousel.

![Arrow icons on the left and right of the carousel, reducing container width.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwykx1vc-5a-don't.png?alt=media)

✗ **Don’t:** Refrain from putting buttons next to or inside the carousel container. Instead, position buttons either below or above the carousel.

![Arrow icons floating on top of the carousel edge, concealing items.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwykxhsn-5b-don't.png?alt=media)

✗ **Don’t:** Avoid placing other UI or buttons over the carousel

## Reduced motion

<!-- sources: accessibility (single-source) -->

If reduced motion settings are active, carousel items must not expand upon appearing and the parallax effect needs to be disabled. Every item maintains an identical size.

To prevent visual clipping, ensure that carousels using reduced motion extend to the window boundaries.

[Video: 1. Default carousel for multi-scroll 2. Carousel with reduced motion settings turned on](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuu4mjv-GM3-Components-Carousel-Accesibility-5-v01.mp4?alt=media)

When motion is decreased, the small carousel item in hero carousels appears only in part on the display.

[Video: 1. Default carousel for single-scroll 2. Carousel with reduced motion settings turned on](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuu5ddb-GM3-Components-Carousel-Accesibility-6-v01.mp4?alt=media)

## M2 to M3 differences

<!-- sources: overview (single-source) -->

Material 3 introduces this component.

- **Shape** : The form of dynamic carousel items shifts during scrolling
- **Motion** : A parallax sensation occurs because carousel items and their internal content shift at varying speeds
- **Interaction** : Carousel items lock into position after scrolling to preserve the layout. One item is swiped at a time in Hero carousels. Multi-browse carousels allow scrolling past several items simultaneously.

![Carousel in a contained layout with a large item and a small item.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwur4ddz-3.png?alt=media)

One big element is displayed per scroll in Hero carousels

## Research

<!-- sources: overview (single-source) -->

To grasp user views on five distinct carousel designs, the Material Research Team performed two studies (qualitative and quantitative) involving more than 200 participants. These evaluations assessed how users anticipated carousels would function, their guesses regarding the item count for every design, and their comprehension of the interaction methods.

**Overview of results:**

- Users felt that carousels provided an effective method for browsing various content types
- Seeing a partially visible or compressed element clearly signaled that additional content existed to be swiped
- For carousels scrolling several elements simultaneously, users anticipated roughly 10 items
- Every design was viewed as equally usable, although certain contexts suited specific carousel layouts better
