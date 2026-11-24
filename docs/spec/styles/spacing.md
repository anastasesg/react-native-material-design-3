---
name: spacing
category: styles
stage: composed
prose: rewritten in new words by a local model; the rewrites are in spacing.rewrites.json
sources:
  - page: styles/spacing/overview.md
    url: https://m3.material.io/styles/spacing/overview
    lastmod: 2026-07-17
  - page: styles/spacing/applying-spacing.md
    url: https://m3.material.io/styles/spacing/applying-spacing
    lastmod: 2026-07-17
  - page: styles/spacing/tokens.md
    url: https://m3.material.io/styles/spacing/tokens
    lastmod: 2026-07-17
---

# Spacing

Sources: [Overview](https://m3.material.io/styles/spacing/overview) · [Applying spacing](https://m3.material.io/styles/spacing/applying-spacing) · [Tokens](https://m3.material.io/styles/spacing/tokens)

Contents:

- Overview
- Applying spacing
- Tokens

## Overview

<!-- sources: overview (single-source) -->

The gap separating layout elements and components is called spacing

- Use spacing tokens for the gaps, padding, and margins of a layout, UI element, or component
- Adjust spacing values according to the context, such as density settings or desktop vs mobile
- An 8dp scale measures the spacing system, with **space100 = 8dp**
- Apply spacing to the relation between elements (gap, bottom, top, trailing, leading) or the flow of elements (vertical, horizontal)
- [Further information regarding grid & spacing design principles](https://m3.material.io/m3/pages/grids-spacing)

![Bottom padding of small and large buttons is space200 and space400. Leading padding is space300 and space600.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp45pjnu-01.png?alt=media)

Adjust spacing based on the layout, form factor, component size, and additional contexts

### Availability & resources

| Type           | Resource                    | Status      |
| -------------- | --------------------------- | ----------- |
| Implementation | Android Views (MDC-Android) | Unavailable |
|                | Jetpack Compose             | Available   |
|                | Web                         | Unavailable |

### Spacing units

An 8dp scale governs spacing units. Material specifies only the most suggested values from this scale instead of every single one. You can expand the system by adding further patterns and spacing units if required. [Further details about spacing tokens](https://m3.material.io/m3/pages/spacing/tokens/)

![A spacing scale shows 2, 4, 6, and 8 at the bottom range and 48, 56, 64, and 72 at the top of the range.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp46hu30-02.png?alt=media)

Using space100 as the 8dp base, spacing units are derived through multiplication.

#### Component layouts

Within **components**, the distance between separate parts like controls, icons, and text is established by spacing units.

![Padding and gaps applied to a mobile layout and 2 components.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp46iygv-03.png?alt=media)

1. Vertical padding (top & bottom)
2. Vertical gap
3. Horizontal padding (leading & trailing)
4. Horizontal gap

#### Page layouts

Spacing units in **layouts** create a consistent page arrangement, determining the placement of components, UI elements, and text. Layouts employ:

- Use margins, spacers, and Panes for page layout
- Arrange internal pane content using gaps and Padding

![Padding and gaps applied to a mobile layout and 2 components.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp46qg1t-04.png?alt=media)

1. Margin
2. Top padding
3. Horizontal padding (leading & trailing)
4. Spacer (gap)
5. Vertical gap

### Parts of spacing

Three types of spacing exist: **margins**, **gaps**, and **padding**.

- Padding: Space located within a component
- Gap: Space separating items inside a container or grid
- Margins: Space surrounding an element

Spacing may be placed in **vertical**, **top**, **bottom**, **horizontal**, **leading**, or **trailing** locations.

- For languages that read from right to left (RTL), the **trailing** and **leading** sides are reversed. [Further details regarding RTL layout design](https://m3.material.io/m3/pages/bidirectionality-rtl)

As an illustration, the [search](https://m3.material.io/m3/pages/search/specs) container includes:

- 8dp vertical padding
- 8dp horizontal gaps
- 24dp horizontal margins (12dp when focused)

![Default search spacing.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp46u5o7-05.png?alt=media)

To guarantee precise positioning relative to the border of the screen, Search utilizes default horizontal margins of 24dp.

![Active search spacing.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp46ujx2-06.png?alt=media)

When focused, search margins shift to 12dp, but horizontal gaps and container padding do not change.

#### Padding

Internal spacing is known as padding. It creates a gap between the content, such as icons and text, and the boundary of the container.

![Examples of each possible padding value.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmpcmizsr-07.png?alt=media)

You can apply padding vertically, horizontally, or to a particular side: bottom, top, trailing, or leading

#### Gaps

Intervals separating items within a container or grid are called gaps. Elements placed vertically are separated by vertical gaps, while those positioned horizontally are divided by horizontal gaps.

For basic components that maintain consistent spacing, apply a **vertical gap** and a **horizontal gap**.

For intricate components featuring numerous distinct spaces, specify them based on the surrounding parts, such as an **icon-label gap.**

![Examples of each possible gap value.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp46wxwi-08.png?alt=media)

Spacing may be vertical, horizontal, or determined by surrounding elements

#### Margins

External spacing is known as margins. These create a gap separating the element from the screen boundary or its parent container.

**Prioritize gaps & padding over margins:**

- Spacing is typically handled via gaps and padding in Material components, as margins are seldom employed
- Reserve margins for layouts or when additional distance is needed outside the padding of a parent container

![Examples of each possible margin value.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp46ywq1-09.png?alt=media)

You can apply margins vertically, horizontally, or to a particular side: bottom, top, trailing, or leading

![Button with uniform container horizontal padding.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp46yjrr-10.png?alt=media)

✓ **Do:** Use the parent container to set gaps and padding, arranging every internal element.

![Button icon with different leading and trailing margin values.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp46z9b3-11.png?alt=media)

✗ **Don’t:** Refrain from setting margins for child elements because they typically lack uniformity and necessitate additional tokens

## Applying spacing

<!-- sources: applying-spacing (single-source) -->

A basic linear scale is what Material's spacing system uses by design. While the color system modifies dark and light theme rules for every component simultaneously, specific spacing logic is integrated into each component.

![Component and system token mapping for the leading padding of three different icon buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp472g1b-01.png?alt=media)

Padding tokens for Components link to system tokens, which then determine the end values

### What to use

#### Pre-tokenized components

Certain Material components are linked to spacing system tokens by default. To suit density or form factor, products may modify this mapping.

Please be aware: efforts continue to link every Material component with spacing tokens.

#### System tokens

Suggested measurements are established by spacing system tokens. Use these instead of fixed numbers when building layouts and custom components for your product.

Should the correct system token be missing, [modify the system](https://m3.material.io/m3/pages/spacing/applying-spacing#f1a6df59-f03d-4949-b1e6-d2dd4422c730) to include a custom one.

![Button with spacing tokens for all padding and gaps.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp475gv4-02.png?alt=media)

Numerous Material components correspond with spacing system tokens

![A list of spacing system tokens from 100 to 400.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp475tmf-03.png?alt=media)

All spacing measurements suggested by Material are established via system tokens

#### Spacing complements text scaling

Default spacing must remain unchanged even if text is enlarged to 200%.

![A button with text scaled to 200% uses the same spacing tokens as an unscaled button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp4783qn-04.png?alt=media)

Maintain identical gaps as text sizes change

### Customizing the system

While the spacing system reflects the design goals of Material, tailoring it is usually required and anticipated. Your method of customization varies based on your requirements:

#### Customize Material’s existing component spacing

Apply this method to modify the base component's look throughout the whole product.

- To create a default button with more height, for instance, modify the “button top padding” assignment from **space125** to **space200**.

![A button’s vertical padding is changed from space125 to space200.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp47e5lm-08.png?alt=media)

Modify the spacing of components to apply changes throughout the whole product

#### Add custom system spacing & patterns

Adopt this method if your product requires adaptive spacing patterns that are frequent, or if you need spacing units that exceed those offered by Material.

- Use the multiplier method when creating fresh space tokens; for instance, **space225 = 18dp** (8dp x 2.25).
- You may tokenize spacing arrangements that are specific to your product.
- - As an illustration, a **surface content horizontal padding** token could be made if sheets and cards utilize identical horizontal content padding.

![An outlined card and a bottom sheet both use the surface-content.padding.horizontal spacing pattern token.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp47j8c0-09.png?alt=media)

If multiple products utilize identical spacing adjustments, you might want to define a token for such a pattern.

#### Add adaptive layout & density

Apply this method if you need a single core component to look distinct depending on particular conditions, such as density settings or screen sizes.

- Adaptive layout: Assign spacing to various system tokens based on the device, like desktop or mobile
- Density: Adjust vertical padding by using different spacing values for every setting

[Video: Components can be customized to adapt spacing to each form factor](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp47k75s-GM3%20-%20Spacing%20-%20Applying%2001%20-%20%20IA%20-%20v01.mp4?alt=media)

[Video: Components can be customized to adapt spacing to density settings](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp47kp67-GM3%20-%20Spacing%20-%20Applying%2002%20-%20%20IA%20-%20v01.mp4?alt=media)

## Tokens

Moved to `spacing.tokens.json`. The current rows are in `spacing.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens spacing`.

