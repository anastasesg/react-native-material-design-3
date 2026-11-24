---
name: cards
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in cards.rewrites.json
sources:
  - page: components/cards/overview.md
    url: https://m3.material.io/components/cards/overview
    lastmod: 2026-07-24
  - page: components/cards/guidelines.md
    url: https://m3.material.io/components/cards/guidelines
    lastmod: 2026-07-24
  - page: components/cards/specs.md
    url: https://m3.material.io/components/cards/specs
    lastmod: 2026-07-24
  - page: components/cards/accessibility.md
    url: https://m3.material.io/components/cards/accessibility
    lastmod: 2026-07-24
---

# Cards

Sources: [Overview](https://m3.material.io/components/cards/overview) · [Guidelines](https://m3.material.io/components/cards/guidelines) · [Specs](https://m3.material.io/components/cards/specs) · [Accessibility](https://m3.material.io/components/cards/accessibility)

Contents:

- Overview
- Availability & resources
- Anatomy
- Cards in a collection
- Usage
- Behavior
- Measurements
- Tokens
- Elevated card
- Filled card
- Outlined card
- Responsive
- Accessibility
- Focus
- M2 to M3 differences

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

A single topic's actions and content are shown by Cards

- Group connected items using cards
- Available in three styles: elevated , filled , and outlined
- Elements like headlines, images, lists, buttons , and supporting text may be inside
- Other components can be placed within them
- Depending on what is inside, cards possess adaptable sizes and layouts

![3 variants of cards](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuilyza-1.png?alt=media)

1. Elevated card
2. Filled card
3. Outlined card

![3 variants of cards: elevated, filled, and outlined.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwujy207-1.png?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/Card-class.html) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/Card.md) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/card) | Available |
|  | Web | Unavailable |

## Anatomy

<!-- sources: guidelines (single-source) -->

A card needs only its card container to function. Depending on the content, card layouts may change. A typical arrangement of elements is shown below.

![Diagram labeling the 6 parts of card anatomy.](https://lh3.googleusercontent.com/-eiTnWJl-s5HUIjPs1tfHU9HJp4izquC1-CiHPmdGA3Eq1YAw82dWNDHWYoQN1aUiXKSQm1jkq8uHW8i2aR_xg8kUxVMmHW-tyV93R8gmc0=s0)

1. Container
2. Image
3. Button
4. Supporting text
5. Subhead
6. Headline

### Container

All card elements are housed within Card containers. The area these components take up defines their dimensions. The container conveys the Card elevation.

Only the card container must be present in a card. Every other part is optional.

![3 card containers with various elements: 1 with all elements except a button. 1 with a container, headline, supporting text, button. 1 with a container, headline, supporting text, 2 buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuk4ddn-12.png?alt=media)

The contents of a Card dictate its size

### Content blocks

Items within a Card are organized in blocks. Based on their significance, content may exhibit varying degrees of visual prominence.

Depending on the content they hold, Card layouts differ.

![Diagram of card content blocks.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuk4w24-13.png?alt=media)

<!-- incomplete: components/cards/guidelines#23 -->

### Dividers

Use [Dividers](https://m3.material.io/m3/pages/divider/specs) to mark expandable sections of a card or to partition its different zones.

![A divider running the entire width of the card.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuk5dl8-14.png?alt=media)

1. For material that is expandable, employ dividers that span the entire width

![An inset divider indented from the edge of card.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuk5r9g-15.png?alt=media)

1. To partition connected information, employ inset dividers that avoid spanning the entire card width

### Media

**Thumbnail** Cards may feature logos or avatars as thumbnails.

**Image** Cards may feature graphics like weather icons, as well as illustrations and photos.

**Video** Cards may contain video.

![A mobile chat app with: 5 cards with images, 1 card with a thumbnail avatar, and 1 card with a video. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuk7ixf-16.png?alt=media)

Video, images, and thumbnails may be included in Cards

### Text

**Headline** The subject of a card, like an article or photo album title, is frequently conveyed by Headline text.

**Subhead** These are compact text components, like a location tag or a byline for an article.

**Supporting text** This category encompasses body material, like a description of a restaurant or a summary of an article.

![card container with several elementsA tablet email app with an email summary card with multiple text elements.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwukrum6-17.png?alt=media)

Supporting text, subhead, and headline within a card

#### Layering text, icons, and images

Avoid putting icons or text over images. Should you need to, verify that the image in the background has enough contrast so that accessibility standards for the text are satisfied.

To guarantee adequate contrast, place a bounding shape or translucent scrim under the icon or text.

![Layered text contrasts with the background image.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuke2rr-18.png?alt=media)

exclamation Caution Make sure image text follows accessibility rules for contrast

![Icon within a bounding shape, placed on an image.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwukejwa-19.png?alt=media)

exclamation Caution To maintain adequate contrast, think about employing a bounding shape if you put icons or text over images

### Actions

#### **Primary action area**

A single large touch target can be a Card that opens a detailed expanded screen.

![The action area of a card contains rich media and supporting text.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwukf67i-20.png?alt=media)

A primary action area may be part of Cards, which can grow to a full-screen view

**Buttons** For tasks like **Add to cart** or **Learn more**, Cards may feature buttons.

**Icon buttons** For tasks like **Save**, **Heart**, or **Leave a 4-star review**, cards may feature icon buttons.

**Selection controls** Other selection controls, such as checkboxes, sliders, and chips, may be part of Cards.

**Linked text** A card's supporting text may contain a link.

![Supplemental text and actions at the top and bottom of the card.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwukfjtw-21.png?alt=media)

Various controls, links, and buttons may be placed within several action areas in Cards

![Album card with an option to give a star rating.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwukg62l-22.png?alt=media)

Icon buttons, such as stars for content rating, may be placed inside Cards

![Card to purchase tickets with choice chips for 3 event times.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwukgix5-23.png?alt=media)

Choice chips may be placed within the action area of Cards

![Card with slider to control a song’s volume.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwukgu3i-24.png?alt=media)

A slider control may be placed within the action area of Cards

**Overflow menu** Grouped actions are held within overflow menus. Usually, these are located at the bottom-right or top-right of a card.

![2 cards: 1 with an overflow menu in the upper-right corner, the other with it in the lower right.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwukh83p-25.png?alt=media)

Typically, a card's top-right or bottom-right area contains the Overflow menus.

## Cards in a collection

<!-- sources: guidelines (single-source) -->

Collections can hold several cards, which are then shown as a carousel, list, or grid.

Cards within a group are coplanar normally. Unless they are dragged or picked up, they maintain an identical resting elevation.

![9 cards in a grid layout.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwukhv18-26.png?alt=media)

A common resting elevation can be used to group several cards into collections

#### Filtering and sorting

You can sort Card collections using different methods, such as alphabetical order or date. Every card within a collection must be affected by the filter if one is available.

Position choices for sorting or filtering beyond the card collection.

![A sort-by-date option placed above a card collection.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwukig38-27.png?alt=media)

There are several methods to filter Card collections, such as using dates:1. Position a sort-by-date choice external to the card collection

Arrange groups of card components to ensure usability. The way they are positioned influences user perception.

![A template for an 8-card collection layout.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwukiwuu-28.png?alt=media)

Arrange cards within a group using a simple, intuitive method

### Grid

A grid may be used to show Cards collectively.

[Video: Cards displayed in a grid](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwumleea-GM3-Components-Cards-Guidelines-1-v01.mp4?alt=media)

You can modify the standard grid via code so that cards appear in mosaic or staggered grids.

![5 menu item cards in a mosaic grid.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwukjfiq-30.png?alt=media)

A personalized mosaic grid

![4 menu item cards in a staggered grid.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwukk75c-31.png?alt=media)

A staggered grid that is custom

### Vertical list

A vertical list may be used to show Cards together.

[Video: Cards can be shown in a vertical list](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwummhcq-GM3-Components-Cards-Guidelines-2-v01.mp4?alt=media)

### Carousel

A carousel or a horizontal row can be used to show Cards together.

[Video: Cards displayed together in a horizontal row or carousel](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwumodmh-GM3-Components-Cards-Guidelines-3-v01.mp4?alt=media)

## Usage

<!-- sources: guidelines (single-source) -->

Employ a card for showing actions and content related to one topic.

Relevant and actionable data should be simple to scan within Cards.

Arrange components such as images and text on cards to make the hierarchy obvious.

![Example card containing an image, title, text, and button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwujyk5p-2.png?alt=media)

A single subject's actions and content may be shown using Cards

Acting as gateways to further navigation or more extensive information, Cards might represent things like a music album or specifics regarding a future vacation.

![Example world tour card.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwujz8zw-3.png?alt=media)

A distinct order is visible in Card text and image

![Card displaying connected details about a world tour.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwujzmmd-4.png?alt=media)

Employ cards for showing connected data about one topic

You can arrange Cards within a carousel, a vertical list, or a grid.

![4 cards together in a grid layout.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuk08jk-5.png?alt=media)

✓ **Do:** You may display Cards in groups

![5 albums in a vertical list of cards.  ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuk0pob-6.png?alt=media)

✗ **Don’t:** Avoid using cards to contain content if dividers, headlines, or spacing could establish a more straightforward visual hierarchy

Three versions of the card exist:

- Elevated
- Filled
- Outlined

Since they offer identical utility and clarity, your choice of variant is based solely on style.

![3 variants of cards.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuk16p3-7.png?alt=media)

1. Elevated card
2. Filled card
3. Outlined card

![Example elevated card.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuk25nc-8.png?alt=media)

A drop shadow is present on Elevated cards, which creates a greater distance from the backdrop compared to filled cards, though not as much as outlined cards.

![Example filled card.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuk2m44-9.png?alt=media)

A slight distinction from the backdrop is offered by filled cards. Compared to outlined or elevated cards, these possess lower prominence.

![Example outlined card.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuk337j-10.png?alt=media)

A visual border surrounds Outlined cards. This style may offer more prominence than alternative versions.

## Behavior

<!-- sources: guidelines (single-source) -->

### Expanding

To show more information, Cards may employ a [container transform](https://m3.material.io/m3/pages/motion-transitions/transition-patterns#b67cba74-6240-4663-a423-d537b6d21187) transition. Use this approach only for expressive, hero moments.

[Video: A card expands to fill the full screen using a parent-child transition](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwunn86t-GM3-Components-Cards-Guidelines-6-v01.mp4?alt=media)

[Video: check Do Expand a card to reveal information](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwumvwvk-GM3-Components-Cards-Guidelines-7-1-v01.mp4?alt=media)

[Video: close Don’t Don’t scroll within a card to reveal information](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwumwjkp-GM3-Components-Cards-Guidelines-7-2-v01.mp4?alt=media)

### Navigation

To move across screens in sequential hierarchical levels, Cards may employ a [forward and backward](https://m3.material.io/m3/pages/motion-transitions/transition-patterns#df9c7d76-1454-47f3-ad1c-268a31f58bad) transition. Because its motion style is less complex than container transform, this approach is ideal for typical navigation transitions.

[Video: Cards can use a forward and backward transition pattern to navigate between screens](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwumxklj-GM3-Components-Cards-Guidelines-8-v01.mp4?alt=media)

### Gestures

#### Swipe

Users may execute a swipe gesture on any part of one card at a time.

Its purposes include:

- Remove a card
- Modify a card's status, for example by archiving or flagging it

[Video: check Do A card should only have one swipe action assigned to it](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwumypwh-GM3-Components-Cards-Guidelines-9-1-v01.mp4?alt=media)

[Video: close Don’t Cards shouldn’t contain content that can be swiped, such as an image carousel or pagination. Also, swipe gestures shouldn’t cause portions of cards to detach upon swiping.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwumzbld-GM3-Components-Cards-Guidelines-9-2-v01.mp4?alt=media)

#### Pick up & move

By using the pick-up-and-move gesture, people can rearrange or shift cards within a collection.

[Video: check Do When moving a card, increase its elevation](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwun0601-GM3-Components-Cards-Guidelines-10-1-v01.mp4?alt=media)

[Video: close Don’t Don’t let cards bump other elements out of the way. When a card is picked up, it appears in front of all elements, except app bars and navigation.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwun0v03-GM3-Components-Cards-Guidelines-10-2-v01.mp4?alt=media)

#### Scrolling

If the material inside a Card exceeds the maximum card height, it is cut off rather than scrolling, though increasing the card's height reveals it. When a card grows larger than the maximum height of the screen, the card itself becomes scrollable on that screen.

[Video: check Do On a mobile device, cards can expand to reveal more content, scrolling within the screen. Content within cards doesn’t scroll.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwun21j4-GM3-Components-Cards-Guidelines-11-1-v01.mp4?alt=media)

[Video: close Don’t On a mobile device, cards can't internally scroll, as it could cause two scroll bars to be displayed](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwun2kqe-GM3-Components-Cards-Guidelines-11-2-v01.mp4?alt=media)

#### Scrolling on desktop

Content inside a card may scroll and grow when viewed on a desktop device.

[Video: On a desktop, content can expand and scroll within a card](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwun3hn1-GM3-Components-Cards-Guidelines-12-v01.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

![Diagram with card layout measurements.](https://lh3.googleusercontent.com/el_YhKWDFNMsVV51gm6oChPgPeNh4NiZU7_jdajUv38w5rT3nVlzDXfArepuPH38d1er7SCslFJyrf-KaBtIap102w7_CFnOj_BVu43S-ds=s0)

Dimensions for Card size and padding

| Attribute             | Value              |
| --------------------- | ------------------ |
| Shape                 | 12dp corner radius |
| Left/right padding    | 16dp               |
| Padding between cards | 8dp max            |
| Label text alignment  | Start-aligned      |

## Tokens

Moved to `cards.tokens.json`. The current rows are in `cards.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens cards`.

## Elevated card

<!-- sources: specs (single-source) -->

![Diagram indicating elevated card container.](https://lh3.googleusercontent.com/E3Vi9qZnejfvkANGxN7TTmb5Utn3gzxXo8tbngvR9A83WXhpvV-mK_p9erAn4wBXMFmFRXpw2SmD7N-mIEq_5nOkXuKc8LOzoFXj6Oa8G1lv=s0)

1. Container

### Elevated card color

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview/)

![Color diagram indicating elevated card surface color.](https://lh3.googleusercontent.com/gOvzxWalOCyRSRq6I8AqYgS6Y-XJlhBZ7VW82pxtb3dFUccU5LHnNcaccQ4BVnHcQflh6KOXqswxajoIj-v_9S6huJlw4kvNscb4UZN6Zb0=s0)

1. Surface container low

### Elevated card states

To convey the current condition of an interactive element or component, visual representations called states are employed. [Read further on interaction states](https://m3.material.io/m3/pages/interaction-states)

![Diagram of 5 elevated card states.](https://lh3.googleusercontent.com/8OD9zWeF6hOtcHP-XQEqSVrCYSmtOFcwnb19h4zkqIDtpszCMXho0opgebc5B_ukqbsOiK-Q_iMQoDf1Iz94KTS5kg3zH3qXyF8Ki9kZAo0_=s0)

1. Hovered
2. Focused
3. Pressed
4. Dragged
5. Disabled

## Filled card

<!-- sources: specs (single-source) -->

![Diagram indicating filled card container.](https://lh3.googleusercontent.com/RbaHdHqyYyeHjx_eq4Kbjc4e3WWtYoHRrwqEg2mnQUhLVLjtwyp3KtjjaHrV6kdyFRPu5O26lbeXiQwSA3kQSGeiiggAit3rHjrWhadLuwCU=s0)

1. Container

### Filled card color

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview/)

![Color diagram indicating filled card surface color.](https://lh3.googleusercontent.com/28sRV5HrMfndGdrvcX_VHMHcm9rf_kk7W_LC3Jom8_R9rtsrEJAMjjPVT552KXBmxiaMKszeZ5QenLT1ejk3anom5NgsKHr-02mDyG4VEuzl=s0)

1. Surface container highest

### Filled card states

To convey the current condition of an interactive element or component, visual representations called states are employed. [Read further on interaction states](https://m3.material.io/m3/pages/interaction-states)

![Diagram of 5 filled card states.](https://lh3.googleusercontent.com/dyvw6FZH2BO4dAPsybP7VtJyu3dvPM_SK6YtHcXcFOSbUXx2KFiOganJcT29S4R85p3ZNem11PKaAFjRQLg4nGHjca0CLE2MF2N4t9vUn0E=s0)

1. Hovered
2. Focused
3. Pressed
4. Dragged
5. Disabled

## Outlined card

<!-- sources: specs (single-source) -->

![Diagram indicating outlined card container and outline.](https://lh3.googleusercontent.com/mwuwAzgNXs1xArEeUNQ5ayKXGbsLGzverYdD2EPiqL9Nk2EoZb5LEVop_RyeltCreY-py6o6B5Ry1lndyG6bQ-7p8AvUYtNNmlu1D10dwqSU=s0)

1. Container
2. Outline

### Outlined card color

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview/)

![Outlined card color roles in light and dark themes.](https://lh3.googleusercontent.com/X8jbeHzsvv736FiatKGB2IOlsdiGVljvmrVCHUTgi0Au8RPx_aVvF1UMhbbjcAu--WnKD3LAWI4hLZiLmW9Q4oO0BkuSR4HpsAmpqleifMA=s0)

1. Surface
2. Outline variant

### Outlined card states

To convey the current condition of an interactive element or component, visual representations called states are employed. [Read further on interaction states](https://m3.material.io/m3/pages/interaction-states)

![Diagram of 5 outlined card states.](https://lh3.googleusercontent.com/knnDmfc6SIH-85gkuLOhQRHJhvHpPRGu_OzMgaQMMtDnloC-fCR1jJl1PGG0AP72kt6sqmBKlZgIbQ80HKeubSnxa5_zUOYcA0-Ip1hiQV4=s0)

1. Hovered
2. Focused
3. Pressed
4. Dragged
5. Disabled

## Responsive

<!-- sources: guidelines (single-source) -->

Their alignment and placement might shift as cards resize for various [breakpoints](https://m3.material.io/m3/pages/breakpoints).

Depending on how the layout expands, elements within Cards and the Cards themselves may be centered, right-aligned, or left-aligned.

![2 cards on a mobile screen row expand to 4 cards on a tablet screen row. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwukkvy8-34.png?alt=media)

As screen dimensions shift, the alignment and position of the Card adjust

### Ergonomics

Modify card arrangements to suit the ergonomic requirements of big displays. As an illustration, a card oriented horizontally at a compact breakpoint might transform into a bigger, vertically-oriented card at an expanded breakpoint, providing additional room for text and images on the larger screen.

![Card sizes change from mobile to tablet, with larger images in the tablet layout.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuklb57-35.png?alt=media)

Modify the card layout to ensure that content stays the primary emphasis on large screens

### Visual presentation

Start by modifying spacing to change how content-focused components are displayed.

Enable images, cards, and lists to make the most of available area by occupying screen sections that align with the ergonomic requirements of a device breakpoint.

![2 cards with optimized space: 1 narrow rectangle, 1 wide square.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwukluzj-36.png?alt=media)

For elements like images, lists, and cards, spacing is modified

![2 examples of the same card: 1 vertical with an image at the top, 1 horizontal with an image on the left.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwukmfqz-37.png?alt=media)

A card shown in two distinct layouts and orientations as an example

### Column-based layouts

For mobile layouts, items like cards or lists expand to occupy the entire screen width while maintaining user experience and visual quality. Utilize several columns for content presentation when creating for an expanded breakpoint on large screens.

Try not to stretch UI elements across the entire display. For bigger screens, organize sets of linked cards into carousels or horizontal rows to improve how content is structured.

![3 related cards in a carousel.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwukn6ma-38.png?alt=media)

Employ several columns for content presentation when creating layouts for large screens

### Small screens

When using the compact breakpoint on tiny displays, you might replace cards with lists to show text and images in a tighter layout.

Ensure you preserve actions, controls, and various elements specific to the component.

[Video: Certain devices or user contexts require different components to meet platform expectations](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwumrs3a-GM3-Components-Cards-Guidelines-4-v01.mp4?alt=media)

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must enable users to perform these actions:

- Move through a card and its internal components
- Receive the correct response according to the input variety described in [Interaction & style](https://m3.material.io/m3/pages/cards/accessibility#ce764d54-6b59-42db-807f-b3cb370eecdb)

### Interaction & style

Either a card serves as a passive shell for links and buttons, or the entire component is interactive on its own. This prevents the layering of interactive parts. Do not put an action atop a surface that is already actionable.

![2 possible card interaction behaviors.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuobzmz-1.png?alt=media)

1. A card containing buttons that is not actionable
2. A card that is actionable directly and lacks buttons

#### Touch

A touch ripple spreads over a card that a user taps to perform an action, providing visual feedback.

Cards without actions lack ripples.

[Video: Touch: Tap](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuonrmp-GM3-Components-Cards-Accessibility-1-v01%203.21.14%E2%80%AFPM.mp4?alt=media)

#### Dragging and dismissing

A single-pointer option, such as picking identical tasks via a menu, is required for all swiping and dragging behaviors to satisfy Material accessibility rules. For instance, a menu for adjusting a card's list placement should appear when the user holds it down or taps it. This same menu might include a way to remove the card.

[Video: Use containers like bottom sheets or menus to show single-pointer options](<https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm6gok77f-Components-Cards-Accessibility-1-v01%20(1).mp4?alt=media>)

Avoid putting menus over a card while it is in the draggable state. Should you need to, make sure the interaction remains possible.

![A menu over a card that doesn't totally obscure the card.](https://lh3.googleusercontent.com/UtnmXzj_hGKzI5R_xHaZroWQFz8QVFP84FZQS0iNVQIeJqE0-5q6CQGAszShyOylV59mHPIT3kyfXHFxAmJ34OD3CcE0yO1anFh0UoEwXXo=s0)

exclamation Caution Make sure the card is not obscured by the menu

#### Cursor

A visual signal indicates interactivity to users when they hover over a card that can be acted upon directly. Cards that are non-actionable lack this hover state.

A ripple shows up to give feedback once a user clicks a directly actionable card.

[Video: Cursor: Hover, Click](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuoolew-GM3-Components-Cards-Accessibility-2-v01%203.24.03%E2%80%AFPM.mp4?alt=media)

#### Keyboard

When navigating cards via the Tab key, a focus indicator surrounds interactive items. This signals visually to the user that the current element is selected and ready for interaction.

Users may use **Tab** for moving through interactive card parts. When cards lack actionability, **Tab** jumps straight to the links or actionable buttons inside them.

Pressing **Enter** or **Space** while a focused element or actionable card is active triggers an action or opens a secondary option, like a menu.

Users can navigate menu items using **Arrow**, choose one via **Space** or **Enter**, or leave the menu by pressing **Tab**.

[Video: Keyboard: Tab, Arrows](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuop9fg-GM3-Components-Cards-Accessibility-3-v01.mp4?alt=media)

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Tab | Shift focus to the following interactive item; for cards that are directly actionable: jump to the subsequent card container; for cards that are not actionable but contain interactive parts: shift to the next actionable element |
| Space or Enter | Confirm action |

### Labeling elements

Screen readers speak the descriptive data of a card during navigation. You should conceal images from screen readers if they serve only as decoration. Every actionable element needs to be reachable via keyboard focus and screen reader focus.

Depending on their application, cards that are directly actionable may function as a **link** or a **button**.

Because cards that cannot be acted upon serve only as containers, a role is not required.

![Card elements annotated in the order that a screen reader tabs through them.](https://lh3.googleusercontent.com/kRZc33v7W2dec-MuK-hHKuYiBNxg2bd94Nl5lLgVpvf6JgZqUcU41USNzujmZqRUy3FjNddyFflMj37GqpyDMartw2BuUumFsfwjSxepog_T=s0)

1. Heading
2. Image
3. Body text
4. Primary button
5. Secondary button

## Focus

<!-- sources: accessibility (single-source) -->

Every card element that is interactive must have a tab stop to allow focusing. Cards that are directly actionable serve as tab stops.

Cards that lack actions are not tab stops. Conversely, each actionable element within a card serves as a tab stop, ensuring they are all accessed prior to the focus moving to the following card.

![The focus areas of a card with interactive elements.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuodgu3-5.png?alt=media)

Cycle across every button within a card by pressing Tab

![Cards forming a list on mobile and cards forming a gallery on tablet.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuoeob6-6.png?alt=media)

Depending on the device, Card layouts may vary

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Color: Updated color associations and support for dynamic color
- Elevation: Reduced elevation and a default lack of shadow
- Variants: Three formal card variants – elevated , filled , and outlined

![M3-style card](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuimnd8-2.png?alt=media)

Revised variants, elevation, and colors are used for Cards
