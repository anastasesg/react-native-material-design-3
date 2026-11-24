---
name: badges
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in badges.rewrites.json
sources:
  - page: components/badges/overview.md
    url: https://m3.material.io/components/badges/overview
    lastmod: 2026-07-17
  - page: components/badges/guidelines.md
    url: https://m3.material.io/components/badges/guidelines
    lastmod: 2026-07-17
  - page: components/badges/specs.md
    url: https://m3.material.io/components/badges/specs
    lastmod: 2026-07-17
  - page: components/badges/accessibility.md
    url: https://m3.material.io/components/badges/accessibility
    lastmod: 2026-07-17
---

# Badges

Sources: [Overview](https://m3.material.io/components/badges/overview) · [Guidelines](https://m3.material.io/components/badges/guidelines) · [Specs](https://m3.material.io/components/badges/specs) · [Accessibility](https://m3.material.io/components/badges/accessibility)

Contents:

- Overview
- Availability & resources
- Anatomy
- Container
- Usage
- Placement
- Measurements
- Configuration
- Color
- Tokens
- Accessibility
- Visual indicators
- M2 to M3 differences

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Badges provide status updates, counts, or notifications for icons and navigation items. They follow these rules:

- They come in two versions: small and large.
- Content is restricted to four characters, which may include a **+**.
- They can hold numbers or labels.
- Position them at the upper trailing edge, anchored within the icon bounding box.
- Use the standard color mapping.

Examples include a small badge on a navigation item, a large badge on a navigation item, a large badge with max characters on a navigation item, and both large and small badges within a navigation bar.

![3 icons with badges. 1 is a small dot. 2 is a larger circle with a 1 digit number. 3 is an oval with a 4 digit number.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme8hopxl-01.png?alt=media)

![Diagram of 4 badges in different configurations on a navigation bar's destination icons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0wmkr4-01.png?alt=media)

![5 aspects of badge anatomy on a navigation bar.](https://lh3.googleusercontent.com/1c2wjkW2_C9l1HmNkRT8GpeQ7WqSDcJdMKdNym4xk_wPBfFSgVP3NhSXBwBV52vI3L-Z7CAmnY7c-1WM1I9xfyj4EfI_ucXRgOhWSRvfLy5E=s0)

1. Small badge
2. Large badge container
3. Large badge label
4. Large badge maximum character count container
5. Large badge maximum character count label

![5 aspects of badge anatomy on a navigation rail.](https://lh3.googleusercontent.com/9yjKmecr7ZJh2Tm71DBDcwftLy2cMEpCW2yl73CCr7kUctUtmKaW78yFdO-0ZUSBXShJh9CDLZtQhcOyVt9CmdNhywVGvneguYneZMeui26j=s0)

1. Small badge
2. Large badge container
3. Large badge label
4. Large badge maximum character count container
5. Large badge maximum character count label

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/Badge-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/badges) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/BadgeDrawable.md) | Available |
|  | Web | Unavailable |

## Anatomy

<!-- sources: guidelines (single-source) -->

![Small and large badges on 2 icon buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvm8fkil-7.png?alt=media)

1. Small badge
2. Large badge container
3. Large badge label

## Container

<!-- sources: guidelines (single-source) -->

Two choices exist for the badge container:

- A small badge lacking text
- A large badge containing text

![A small badge on a navigation item.
](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0womos-07.png?alt=media)

To signal a fresh notification or a shift in status, a small badge relies solely on its shape.

![Number 10 displayed within large badge on a navigation item.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme8jybps-08.png?alt=media)

To show a measurable shift in status for a specific destination, a large badge puts a number inside a container.

The bounding box of the icon contains the anchored Badge containers. For large badges, the width grows as the number count rises, though the position remains constant.

A hue meant to be distinct from navigation elements, icons, and labels is utilized by Badges. To prevent problems with color conflict, employ the default color mapping.

![Small and large badges on the left side of 2 navigation items in a right-to-left language.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme8k2962-9-do.png?alt=media)

✓ **Do:** For languages that read from right to left, adjust where the badge is placed

![Small and large badges at random positions on 3 icon buttons on a navigation rail.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme8k2vet-10-dont.png?alt=media)

✗ **Don’t:** Badge locations are set. Avoid putting the badge on top of the icon or altering its placement randomly.

![Small and large badges in default red color on 3 navigation items.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0wr0gz-11_do.png?alt=media)

✓ **Do:** Apply the standard badge color

![Small and large badges in custom colors on 3 navigation items.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0wr4mw-12_dont.png?alt=media)

✗ **Don’t:** Refrain from applying unique color roles to the label text and badge container. Should you require custom roles, ensure a minimum contrast of 3:1.

### Label text

Use large badges to display a status or counts. For the label text, the limit is four characters, which includes a + used for indicating more.

![4 icons with increasing number badges. The badges represent quantities, using a "+" symbol for quantities over 999.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme8ks60f-13.png?alt=media)

Badges of a large size containing one to four characters

To prevent labels from overflowing the badge container, follow the suggested maximum character count.

![4-digit numbers condensed to a 3-digit badge with "+" to fit the badge container's width.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0wrqi2-14_do.png?alt=media)

✓ **Do:** Shorten the text of badge labels when necessary

![4-digit and 5-digit number badges on navigation items exceed the badge container's width and get cut off at the edge.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0wru4w-15_dont.png?alt=media)

✗ **Don’t:** Avoid allowing the badge to overlap other elements or be clipped

## Usage

<!-- sources: guidelines (single-source) -->

To signal an item count, a notification, or additional data about a navigation destination, use Badges. These are usually situated inside other components, positioned at the icons' ending edge.

Two versions exist:

1. Small badge
2. Large badge

![Diagram of 4 badges in different configurations on a navigation bar's destination icons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0wmphl-02.png?alt=media)

Four badges on a Navigation bar

To signal a notification that has not been read, use a **small badge**, which is a basic circle.

Label text in a **large badge** conveys data about item counts.

![A small badge is a circle with no characters.](https://lh3.googleusercontent.com/Xnibw8kAnTzaV0TmLVU5oOfL5xZTO6E8gxqFFo843YlClRZ3TI3eTR7cGtDL76c7_3oQ6xVKU3l7NV0PxnLeYgRw3ATNSz91ytruFjCWBNSIhw=s0)

Small badge

![A large badge holds 4 characters and expands its container's width but not height.](https://lh3.googleusercontent.com/UiES3FVbu4QTgh3y8L-WfQz6q2u2ao86ZpjIGDu6CxAIgDLxmu7zM-RC33uLQPuDaUJtgI1qqck8tM_bdeOfiZYNPg-PBiIsJD-7QV6gyc3a=s0)

Large badge

### With other components

It is typical to place Badges inside different components, including tabs , app bars , navigation rail , and navigation bar .

![Navigation bar with 3 icon buttons. 2 icons buttons have badges and 1 doesn't.
](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvm8dp3k-5.png?alt=media)

Remove the badge from navigation bars after a destination is picked

## Placement

<!-- sources: guidelines (single-source) -->

![Large badge to the right of a navigation rail item.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0wsl1o-16_do.png?alt=media)

✓ **Do:** When a navigation rail is used and visual collisions are not a concern, employ a large badge for displaying count data.

![Small badge on an icon button in an app bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme8kxkle-17_caution.png?alt=media)

exclamation Caution In areas where room is limited, like app bars, employ a small badge. This prevents small badges from hitting the screen boundary.

![Large badge placed at the end of a tab.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme8kyp7i-18_do.png?alt=media)

✓ **Do:** Position a large badge on the trailing side if text or a different element follows an icon with a badge.

![Large badge overlapping the icon and text in a tab.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme8kzbcm-19_dont.png?alt=media)

✗ **Don’t:** Refrain from employing a large badge if it could obstruct a trailing element. Opt for a small badge or position it on the trailing edge.

## Measurements

<!-- sources: specs (single-source) -->

![Annotation of badge sizes, padding, and measurements from the corner of the icon to the badge opposite corner.](https://lh3.googleusercontent.com/_9tsQOYHX4YH6bQJJwi1ylkI-nu2RJBNb84ivjXE8ksTqqpuE4w-riSO17Sh2gclSOMxjzlDHS_B2zKmb7uBo3Y1ZBPiLWi6UoHlHOAK9Zw=s0)

Dimensions for Badge size and padding

| Attribute | Value |
| --- | --- |
| Small badge shape | 3dp corner radius |
| Small badge size (HxW) | 6dp |
| Large badge shape | 8dp corner radius |
| Large badge one digit size (HxW) | 16dp |
| Large badge max character count size (HxW) | 16x34dp |
| Small badge: distance from top trailing icon corner to bottom leading badge corner (HxW) | 6x6dp |
| Large badge: distance from top trailing icon corner to bottom leading badge corner (HxW) | 14x12dp |
| Large badge padding between badge and text container | 4dp |

## Configuration

<!-- sources: specs (single-source) -->

Depending on the state, navigation destinations display a variety of badges.

![Diagram of 3 badge variations shown on navigation destinations in various states.](https://lh3.googleusercontent.com/dmnjAmE1Ol38Ijd8REgLVSvLNv733cEX_WngU88yFKfiKjSdwanYmhHnCGueyMQAzJRxRMrvdgtC2KPaNzyG_B4Rn3ptMP-22440icqyFFKmFA=s0)

1. small badge, inactive, has label
2. large badge, inactive, has label
3. large badge, inactive, has label, maximum characters
4. small badge, inactive
5. large badge, inactive
6. large badge, inactive, maximum characters
7. small badge, active, has label
8. large badge, active, has label
9. large badge, active, has label, maximum characters
10. small badge, active nav bar, lacks label
11. large badge, active nav bar, lacks label
12. large badge, active nav bar, lacks label, maximum characters
13. small badge, active nav rail, lacks label
14. large badge, active nav rail, lacks label
15. large badge, active nav rail, lacks label, maximum characters

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![5 applications of badge color on light and dark theme navigation bars.](https://lh3.googleusercontent.com/GXqQAaWohBPLwvJAZUGaxFwy8CI_R4BLcAXPDq-e4P67CObmbEHL-GzwJbo6hBOmuqFuoV8QrPMXhmL2Zfca9_o5bTyMbxGhVxeM1Fwf7KU=s0)

1. Error
2. Error
3. On error
4. On error
5. Error

![5 applications of badge color on light and dark theme navigation rails.](https://lh3.googleusercontent.com/8-bcqHO-CggN9L5OTiWVxPDT-wPzcurO0xXI7dZeo5htfXRjDwMnoMl_Qco9Z8NGG9CE2_5qrO2QdLV-nmieRVopeqNZeeHavE0GJqJpLRA=s0)

1. Error
2. On error
3. Error
4. On error
5. Error

## Tokens

Moved to `badges.tokens.json`. The current rows are in `badges.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens badges`.

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must be usable by individuals to :

- Grasp the shifting data shown in badges, including labels or counts
- Respond to badge notifications by picking the related navigation destinations

### Interaction & style

It is typical to place Badges inside components like tabs, app bars, navigation rail, and navigation bar. If a badge signals an unread notification, it disappears after being selected.

[Video: An animation of a badge disappearing once it's tapped.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp03lg1-GM3-Components-Badges-Accessibility-1-v01.mp4?alt=media)

### Labeling elements

Following the navigation destination, the accessibility label of a badge item is spoken. For badges with counts, the digit is read; otherwise, non-counting badges state **New notification** .

![Navigation bar highlighting numerical badge.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme8l8lhl-04.png?alt=media)

The digit in numerical badges is read

![Navigation bar highlighting non-counting badge.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme8l9na6-05.png?alt=media)

Badges without counts just signal "New notification"

## Visual indicators

<!-- sources: accessibility (single-source) -->

A hue meant to be distinct from navigation elements, icons, and labels is utilized by Badges. To prevent problems with color conflict, employ the default color mapping.

![Diagram of large and small badges showing that they need to pass 3 to 1 contrast.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0x2h51-02_do.png?alt=media)

✓ **Do:** A minimum 3:1 contrast is required for Badges using the default color

![Diagram of large and small badges not passing 3 to 1 contrast.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmg0x2kti-03_dont.png?alt=media)

✗ **Don’t:** Refrain from applying unique color roles to the label text and badge container. Should you require custom roles, ensure a minimum contrast of 3:1.

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Color: Updated color associations and support for dynamic color

![Navigation bar showing 4 icons with different badge variants in a bright red color.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fme8hz0r2-02.png?alt=media)

Updated color assignments are used for Badges
