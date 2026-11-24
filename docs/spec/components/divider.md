---
name: divider
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in divider.rewrites.json
sources:
  - page: components/divider/overview.md
    url: https://m3.material.io/components/divider/overview
    lastmod: 2026-07-17
  - page: components/divider/guidelines.md
    url: https://m3.material.io/components/divider/guidelines
    lastmod: 2026-07-17
  - page: components/divider/specs.md
    url: https://m3.material.io/components/divider/specs
    lastmod: 2026-07-17
  - page: components/divider/accessibility.md
    url: https://m3.material.io/components/divider/accessibility
    lastmod: 2026-07-17
---

# Divider

Sources: [Overview](https://m3.material.io/components/divider/overview) · [Guidelines](https://m3.material.io/components/divider/guidelines) · [Specs](https://m3.material.io/components/divider/specs) · [Accessibility](https://m3.material.io/components/divider/accessibility)

Contents:

- Overview
- Availability & resources
- Anatomy
- Full-width dividers
- Inset dividers
- Vertical divider
- Usage
- Measurements
- Color
- Tokens
- M2 to M3 differences

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Dividers function as slender lines for grouping content within containers or lists. Follow these rules:

- Ensure they are not bold, but remain visible.
- Employ them for grouping rather than for isolating single items.
- Only apply them when open space is insufficient for grouping items.

These components can be full-width or used to divide list items. Because they are decorative elements, they do not have any contrast minimums.

![Screen shot of five stacked dividers](https://lh3.googleusercontent.com/nt6TfZJ1hPz6HX6Pn1Lvf2_jMgg3cnIGfttwCupUGgry6V5DHR1JvdSdkkWIUdVopwjJ_BRzYTaANVIo4AczkVo0jKYD3B1J8NShIWhVlYY=s0)

![Inbox app using full-width dividers to separate messages.](https://lh3.googleusercontent.com/Ocsunun7K_5J7rsyAVoml4Fe1sIK0wlHa_SkLJ9wy0hcw1BaPbhvAuL1bR01kH-CmpcwnkXQvcwvNJVS-XCElkMz85j1Ov25pxAzRykVBviG=s0)

![Diagram of divider set on horizontal line](https://lh3.googleusercontent.com/oj7KVyynAuq1UwXg5w1-mMew6K5ScAJ6p3N8AitVYbECX8ZoEZM6gDLGiHWOvokrG3F4SRpj-DAJNsg0AiWRxqvLfsoWAyCPYh6vi2B1pjl5=s0)

1. Divider

![Divider separating messages in an inbox that are already separated with type styles and spacing is annotated as decorative.](https://lh3.googleusercontent.com/OZaQfCJIkmhGm1J_JkXzYIWGRF0v5Iw-HUlrr30InFSeGfmwf4nksdVFgUdbht_b4-rCEarR8deQhOVO9UdlGZnAn8Kckwr2tlvt0EtyDatu=s0)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/Divider-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/divider) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/Divider.md) | Available |
|  | [Web](https://github.com/material-components/material-web/blob/main/docs/components/divider.md) | Available |

## Anatomy

<!-- sources: guidelines (single-source) -->

A divider consists of a basic line.

![Illustration of a divider.](https://lh3.googleusercontent.com/PWseJ13-mt9cW2123ZzekkPFAqLgB998Vjq2SYtjrWMPrU6GPe3cu5JHXhYm9FyBUe7FhVf5WtzVRXEwPvRWYDqBNZIwgnUzzXch9vlLOns1=s0)

1. Divider

## Full-width dividers

<!-- sources: guidelines (single-source) -->

To partition expansive areas of disconnected material, employ full-width dividers. These may be placed on a surface or within components such as lists or cards. Additionally, full-width dividers can distinguish non-interactive zones from interactive ones. They serve to cluster visual items and signal when elements share an interaction relationship.

![Inbox messages visually separated by full-width dividers for improved readability.](https://lh3.googleusercontent.com/_YTqmkqyO4zUBu2JzRnIRTQKqR-G3eVpUcSkIgZoEeAdrvF6IhcFv7zEkr_oheP2gc4IJLDWHpqZlMHQbknQHIHSiaf5oBdJmr0vjtr1bvzK=s0)

Dividers spanning the entire width to show where content is split

![Non-interactive information on a card and a clickable read more link separated by a full-width divider. ](https://lh3.googleusercontent.com/8qy1TKw_O4CDgg-I21yl5m3LqA-zovoSJRXPBmNZrpjKwJOndAzvtwYQ6Ygcv8r1ZgKvNOZ1LyCOhhrFsyOEB9_sG2N9RvbsJxLI9kpijq_U=s0)

✓ **Do:** For containers like a card, employ divider lines that span the entire width to distinguish between non-interactive and interactive sections

![Full-width dividers used after every piece of content on a page.](https://lh3.googleusercontent.com/73z9FMjAg3kPm-IYbmoPDJ6fOmuspGFNCtmQEWgt8JLmF5oT4bjAP-A5Tcj4MVQ7ELxoXajWECc4pdB2jjIia12AzJPS-4MMIa60IPmJdeg=s0)

exclamation Caution Avoid overusing full-width dividers. An interface can appear messy if there are too many divider lines.

## Inset dividers

<!-- sources: guidelines (single-source) -->

To partition connected material inside a section, employ inset dividers. By default, these inset dividers maintain an equal indentation from each screen edge.

![2 different content sections separated by an inset divider.  ](https://lh3.googleusercontent.com/uAlit0uWcMbAwUFNbD7Y8crsaxcYSRvlS-I_AR1iGqbOTa3nE8mVfIb0BHugHnsDP1tYEe6YClZbzNovc5GN9HnvQkeWlcJHfbr-m0xE8Llq=s0)

To distinguish connected items, like a list of emails, use inset dividers. These must be paired with anchoring elements, including avatars or icons, and stay aligned to the screen's leading edge.

![3 types of related content separated by inset dividers on a mobile screen.](https://lh3.googleusercontent.com/yRjwwhcfrgoa4HRyAnyy-06NN-uC6jQ232awWcwLrDqhqan4dM72d3fdBibiEqqPuQ0Y57iEPJjpsPd3wedgBdeqmxPzhB0KYgW8gaRBrGF9fQ=s0)

Dividers that are inset within a group of connected items

![Inset divider separating body text and selection chips.](https://lh3.googleusercontent.com/4XBmZ8OFNWayERiVW6Fdq8UFj6GsBuDAedl24YkYLxpx4fK3tpJ_nQbAmqkGmZZMRila9X3oBJ724e6wILbESRs6vscG6ssM7Xg6-a7l8N2isw=s0)

To distinguish components like selection chips from body text, you can put inset dividers within a layout's center.

### Using dividers both ways on the same screen

When a UI employs dividers in both directions, these elements should strengthen the informational hierarchy across various sections.

1. Employ a full-width divider when distinguishing between various content types
2. Utilize inset dividers for partitioning content that is nested

![Dividers used to show content hierarchy: full-width for sections, inset for related items.](https://lh3.googleusercontent.com/egzEzqVWWnBhzhHhro6zbSyUckQRrRFnJps3EwXXFbsN91CgCSkg9ZeDIccnwo_Btq7YJxUgt0UZy_SxBrMqJt9QuZAjL-tPtuBhU1naBcozDw=s0)

✓ **Do:** To show how information is prioritized, employ both full-width and inset dividers.

When list items share a recurring layout, an inset divider might be unnecessary, making it okay to rely solely on the spacing between them.

![List with repetitive item formats. Visual separation achieved through margins only.](https://lh3.googleusercontent.com/NSGvcJJazPdtNGNH-K6P-F91kufNOLf9qtNdySyBRGvYt1edvTYfXpo8Ig6-lOGNj4mtEGwJAp6rq2qvO8sR2hWt3wir_oKoIUAjNF5fj8s=s0)

✓ **Do:** A divider line might not be necessary for content

## Vertical divider

<!-- sources: guidelines (single-source) -->

To organize material on wide displays, a vertical divider might be employed, for instance by isolating imagery media or video from paragraph text.

![Image and text side-by-side, separated by a vertical divider on a large screen.](https://lh3.googleusercontent.com/INRwkh2QYMmX3bMlDSOkNkd4VkmiTdrtfSTugzZRjpXg8AJmwBetxY8X0J7R6tO4BDjrbfccqoIyk1HzoV1IQVUmWiClLOTi0XH_hPRTzTQpnA=s0)

A vertical divider used within a large screen environment

## Usage

<!-- sources: guidelines (single-source) -->

To establish hierarchy and visually cluster components, you can employ Dividers. These also suggest parent/child nesting. There are two ways to utilize the divider:

1. Full width
2. Inset

![Inbox app using full-width dividers to separate messages.](https://lh3.googleusercontent.com/WDF7BBHGj8yQ1azq5jKExXR0QzYBWIOu6yObWLR6w-aLYAjQLT7WWi3da0oMmSl5Nsc2UxhiE8YvMUJWJ8Ke0SmpzOXbQrVsjNwA5H_wolf0=s0)

Divider spanning the entire width

![Music app using inset dividers to separate songs in a playlist.](https://lh3.googleusercontent.com/FgHeBjA2pgAJv-fZVU1JhTuAme8am-qHRLp7yzskrVdd9FsFxrwNBh8Qix8daXPUoszK8MDaLd1vZNub_ZijOJjvLRdTIe856ts-LGKDz9nmlg=s0)

Inset divider

## Measurements

<!-- sources: specs (single-source) -->

![Divider's measurement.](https://lh3.googleusercontent.com/nlIs7BqldeOjL6zGRe-b05BxdussoGedN4o35xv0KouVO0agDSZ_X4Zza-CK00qaH3gG-EGfemhgjOYIpr5ikHHaXvlswDJPLMQpZXC6Q1q-hw=s0)

Measurements

| Attribute                               | Value |
| --------------------------------------- | ----- |
| Divider full-width                      | 100%  |
| Divider inset left margin               | 16dp  |
| Divider inset right margin              | 0dp   |
| Divider middle-inset left margin        | 16dp  |
| Divider middle-inset right margin       | 16dp  |
| Space between divider & supporting-text | 4dp   |
| Divider right margin                    | 8dp   |
| Divider bottom margin                   | 8dp   |

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview/825906c9-6eed-47d1-8812-450910c1356e)

![Divider on light background and dark background.](https://lh3.googleusercontent.com/nAdfpj-iAPZ7Zohh6rLalqf_NXmdrLUmqhQTZkfAgJdp7OJdRTb82SMH0U5GOJF-yTm3P8nRpycQDWiJVXBCuwNwgNRaqZ8Jf9tNNZFs0-1nBw=s0)

1. Outline variant

## Tokens

Moved to `divider.tokens.json`. The current rows are in `divider.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens divider`.

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Color: Updated color associations and support for dynamic color
- Configurations: Option to include vertical dividers

![Screen shot of three dividers](https://lh3.googleusercontent.com/XzLvQIFI1bPcY94jkG0wH0k2q5oq10abbZE3PxJTJv82onD1lYAfXmBbxIoicWGcqoYM2AKyvx95UTpFaVa20bDUBDfvIMwse1Q5SudzA8M9=s0)

Updated color mappings are used for Dividers
