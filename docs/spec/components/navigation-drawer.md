---
name: navigation-drawer
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in navigation-drawer.rewrites.json
sources:
  - page: components/navigation-drawer/overview.md
    url: https://m3.material.io/components/navigation-drawer/overview
    lastmod: 2026-07-30
  - page: components/navigation-drawer/guidelines.md
    url: https://m3.material.io/components/navigation-drawer/guidelines
    lastmod: 2026-07-30
  - page: components/navigation-drawer/specs.md
    url: https://m3.material.io/components/navigation-drawer/specs
    lastmod: 2026-07-30
  - page: components/navigation-drawer/accessibility.md
    url: https://m3.material.io/components/navigation-drawer/accessibility
    lastmod: 2026-07-30
---

# Navigation drawer

Sources: [Overview](https://m3.material.io/components/navigation-drawer/overview) · [Guidelines](https://m3.material.io/components/navigation-drawer/guidelines) · [Specs](https://m3.material.io/components/navigation-drawer/specs) · [Accessibility](https://m3.material.io/components/navigation-drawer/accessibility)

Contents:

- Overview
- Availability & resources
- M3 Expressive update
- Anatomy
- Usage
- Behavior
- Measurements
- Color
- Tokens
- Interaction states
- Responsive
- Accessibility
- Closing
- Visual indicators
- M2 to M3 differences
- Deprecated tokens

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

On bigger hardware, Navigation drawers enable users to toggle among different UI views.

> ★ **Note:** The navigation drawer is no longer recommended in the Material 3 Expressive update. For those who have updated, use an [expanded navigation rail](https://m3.material.io/m3/pages/navigation-rail/overview/) , which has mostly the same functionality of the navigation drawer and adapts better across breakpoints.

- For extra-large, large, and expanded breakpoints, employ standard navigation drawers
- For medium and compact breakpoints, employ modal navigation drawers
- Default states may be closed or open
- Available in two variants: modal and standard
- Group similar destinations and place the most used ones first

![2 variants of navigation drawers: standard and modal.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoorr6v-1.png?alt=media)

1. Standard navigation drawer
2. Modal navigation drawer

![Navigation drawer with 4 primary destinations ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwopun3e-1.png?alt=media)

![Navigation drawer diagram numbering 7 elements](https://lh3.googleusercontent.com/wzWoGqZcYHmlxmZaJ6h1mIIrnKAN6-ORvn-bAgZGnzVfSFw35XvFKnVMZ6aKAqVtw5sMblQfd0dN7cb5sOnknAbXZ47WMZnh8unDUHPqQQ6DfQ=s0)

1. Container
2. Headline
3. Label text
4. Active indicator
5. Badge label text
6. Scrim
7. Icon

> ★ **Note:** The navigation drawer is no longer recommended in the Material 3 Expressive update. For those who have updated, use an [expanded navigation rail](https://m3.material.io/m3/pages/navigation-rail/overview/) , which has mostly the same functionality of the navigation drawer and adapts better across window size classes.

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/NavigationDrawer-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/drawer) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/NavigationDrawer.md) | Available |
|  | Web | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

**May 2025**

Avoid using the navigation drawer. Instead, employ the expanded navigation rail. [Further details regarding M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

## Anatomy

<!-- sources: guidelines (single-source) -->

A side sheet containing a list is basically what a Navigation drawer is. To structure more extensive lists, they may also feature dividers, subheads, and headers.

![Navigation drawer diagram numbering 8 elements.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwopzqbr-10.png?alt=media)

1. Active Indicator
2. Icon
3. Label
4. Badge label
5. Sheet
6. Divider
7. Section label (optional)
8. Scrim

### Sheet

Every element of a navigation drawer is kept within a sheet. Standard and modal navigation drawers utilize side sheets for containment.

Side-opening Navigation drawers reside at the screen's start boundary, which is the right side for right-to-left (RTL) languages and the left side for left-to-right (LTR) languages.

![Modal navigation drawer opening from left side of screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoq08ti-11.png?alt=media)

✓ **Do:** For languages read from left to right, the navigation drawer should slide out from the screen's left edge

### Divider (optional)

To partition sets of destinations inside the navigation drawer, you can employ Dividers.

![Navigation drawer using horizontal dividers to separate a group of destinations](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoq1xf0-12.png?alt=media)

✓ **Do:** To distinguish between destination sets, employ dividers (1) that span the entire width

![Navigation drawer using horizontal dividers to separate individual destinations](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoq29df-13.png?alt=media)

✗ **Don’t:** Avoid employing dividers for the purpose of splitting single destinations

### Active indicator

A background shape called the active indicator shows the navigation drawer destination that is presently visible.

![Navigation drawer diagram numbering 1 element.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoq2qbs-14.png?alt=media)

A background shape, known as the active indicator (1), signals the navigation drawer destination that is presently visible.

### Label text and icons

Actionable list items are used for destinations within a navigation drawer. A label and a possible icon are used by every item to identify its destination.

![Navigation drawer diagram numbering 2 elements.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoq358i-15.png?alt=media)

Within a navigation drawer, items that trigger actions identify their targets via (1) a label that is required and (2) an icon that is optional.

Ensure label text is concise and distinct so the sheet does not truncate it.

![Navigation drawer using only label text for 4 destinations. Label text “Inbox” in active destination.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoq3i6v-16.png?alt=media)

Text labels may appear in Navigation drawers without icons

![Navigation drawer with 1 truncated text label.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoq4gjj-17.png?alt=media)

✓ **Do:** Ensure text labels are brief, though you should truncate them when they exceed the width of the container

![Navigation drawer with 1 text label with wrapped label text.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoq4tkk-18.png?alt=media)

✗ **Don’t:** Avoid wrapping the label text

![Navigation drawer with 1 text label featuring smaller text.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoq56gb-19.png?alt=media)

✗ **Don’t:** Avoid reducing the size of text just to make a text label stay on one line

To signal a destination, labels may be supported by icons. These must be positioned in front of text. Such icons should be cited by content and other app components.

![Navigation drawer with active destination “Inbox” featuring recognizable icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoq67nf-20.png?alt=media)

✓ **Do:** Employ icons that are familiar if standard practices are available

![Navigation drawer with 4 destinations, 2 with text label and icon, 2 with only text label.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoq6mto-21.png?alt=media)

✗ **Don’t:** Avoid using icons for only a few destinations. Either every destination needs an icon, or none should have one.

### Section label (optional)

Grouping connected destinations within the navigation drawer is possible by using brief subhead section labels.

![Navigation drawer showing subhead section labels.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoq710s-22.png?alt=media)

In the navigation drawer, brief subhead section labels may be used to cluster connected destinations

### Scrim (modal only)

To prevent users from interacting with other app areas, Modal navigation drawers employ a scrim. This scrim sits immediately behind the sheet of the drawer and allows for its dismissal via a click or tap.

![Modal navigation drawer with scrim placed behind.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoq7esu-23.png?alt=media)

A modal navigation drawer with a scrim placed behind it

## Usage

<!-- sources: guidelines (single-source) -->

Users can reach app features and destinations, like changing accounts, via Navigation drawers. These may stay visible or be toggled using a navigation menu icon. A single navigation destination remains active at all times.

It is suggested to use Navigation drawers for:

- Applications featuring at least 5 primary destinations
- Applications possessing two or more tiers of navigational structure
- Rapid movement among disconnected destinations
- Substituting the navigation bar or navigation rail for larger displays

![Navigation drawer with multiple destinations in a mail app.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwopv1qw-2.png?alt=media)

✓ **Do:** Employ a navigation drawer when there are 5 or more primary destinations, or if the navigation hierarchy exceeds 1 level

Do not combine a navigation drawer and other main navigation elements, like a navigation bar.

Rather, select one navigation component by considering breakpoints and product requirements:

- Use Navigation bars when breakpoints are compact
- Use Navigation rails for expanded and medium breakpoints
- Use Standard navigation drawers for extra-large, large and expanded breakpoints

![Standard navigation drawer and navigation bar used together.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwopvjco-3.png?alt=media)

exclamation Caution Refrain from placing two navigation components within a single screen

Navigation drawers come in two variants:

1. Standard navigation drawer
2. Modal navigation drawer

![Standard navigation drawer with destinations in mail app.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwopw575-4.png?alt=media)

A typical navigation drawer

![Modal navigation drawer with destinations and scrim.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwopwhen-5.png?alt=media)

Modal navigation drawer

### Standard navigation drawer

For extra-large, large, and expanded breakpoints, standard navigation drawers offer a way to reach app content and drawer destinations.

Depending on your needs, standard drawers may stay open (ideal for rapid navigation) or be toggled via a menu icon (ideal for prioritizing the screen content).

Switch to modal drawers when utilizing compact and medium breakpoints.

![Standard navigation drawer in a mail app with active destination “Inbox” next to app content.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwopx4a0-6.png?alt=media)

A typical navigation drawer that lets users reach drawer destinations beside the app content

### Modal navigation drawer

A scrim is employed by Modal navigation drawers to prevent users from interacting with other app content, while the layout grid of the screen remains unchanged.

While any breakpoint supports Modal navigation drawers, they are mostly employed for medium and compact sizes to prioritize app content or manage limited space.

At extra-large, large, and expanded breakpoints, standard drawers may replace them.

![Modal navigation drawer with 1 active destination and scrim.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwopxvvj-7.png?alt=media)

A Modal navigation drawer employs a scrim so that the remaining app content cannot be interacted with.

An external trigger, like selecting a navigation menu icon within a navigation rail, is what always initiates the opening of Modal navigation drawers.

Ways to close Modal drawers include:

- Pick a drawer item
- Press the scrim
- Slide in the direction of the drawer’s anchoring edge (such as a right-to-left swipe for a left-aligned navigation drawer)

![Diagram noting a navigation menu icon in a navigation rail.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwopy7b1-8.png?alt=media)

An action, like selecting a navigation menu icon (1), triggers the opening of a modal drawer

To close Modal drawers, you can either swipe the drawer to its anchoring screen edge or tap the scrim.

![2 modal navigations illustrating tapping the scrim or swiping to dismiss a modal drawer](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwopyjta-9.png?alt=media)

1. Tap the scrim to dismiss
2. Swipe the drawer to dismiss

## Behavior

<!-- sources: guidelines (single-source) -->

### Scrolling

Separate from other UI and screen content, Navigation drawers allow vertical scrolling. When the height of the drawer is less than the length of the navigation destinations list, the internal contents can be scrolled.

[Video: When a navigation drawer is scrolled, the body content should remain stationary](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoqihhy-GM3-Components-NavDrawer-Guidelines-2-v01.mp4?alt=media)

### Visibility

**Dismissible standard drawers** are suitable for applications where people rarely change locations or for designs that emphasize the main content (like a photo gallery). A clear navigation menu icon must be provided to toggle the drawer.

![Side-by-side standard navigation drawer opened and then closed after tapping menu bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoqb1nm-27.png?alt=media)

By clicking the navigation menu icon located within the app bar (1), a typical dismissible navigation drawer opens or closes, staying visible until a second tap of that menu icon (2) occurs.

**Permanently visible standard drawers** facilitate rapid movement among disconnected locations. Users are unable to dismiss or close them.

![Standard navigation drawer moving between destinations.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoqf0gp-28.png?alt=media)

On desktop, a standard navigation drawer that remains visible

### Appearing

An [enter and exit](https://m3.material.io/m3/pages/motion-transitions) transition style is employed by a navigation drawer during its on-screen animation.

[Video: A navigation drawer animating on screen](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoqk3j4-GM3-Components-NavDrawer-Guidelines-3-v01.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

### Standard navigation drawer

![Standard navigation drawer with measurements shown for various elements.](https://lh3.googleusercontent.com/bHQAcDd4Vluh3tirhRwnej1hWyUij6O-bjAclp-H5fmSqLHDanyQZsk-RQCLJtCnVYQhYeN1DM4GQG4I2F_Lbk401GH877nVSeKUr3wvgiAv_w=s0)

Dimensions for element size

![Standard navigation drawer with measurements shown for padding and margins.](https://lh3.googleusercontent.com/0b273CFdNyDt3yEDRLSSICnKHb8rktNAiXmruD2EO82_S9iBxGsq08CPpYTupKoj0SRnuaNR0fo8dICOcrrev88RLidMbVhYvVgiudX80RJ4=s0)

Margins and padding

| Attribute                  | Value                    |
| -------------------------- | ------------------------ |
| Container height           | 100%                     |
| Container width            | 360dp                    |
| Container shape            | 0,16,16,0dp corner radii |
| Icon size                  | 24dp                     |
| Active indicator height    | 56dp                     |
| Active indicator shape     | 28dp                     |
| Active indicator width     | 336dp                    |
| Horizontal label alignment | Start-aligned            |
| Left padding               | 28dp                     |
| Right padding              | 28dp                     |
| Active indicator padding   | 12dp                     |
| Padding between elements   | 0dp                      |

### Modal navigation drawer

![Modal navigation drawer with measurements shown for various elements.](https://lh3.googleusercontent.com/invVA4iDTyiHnbFHAMhycwQRAZds3tEMmOOPGaiv1HnriGnDeAV4MSXpQ9gOcnALm0eQcxgml_hzP-tTo1gWH4DQMu-ZM0iPuy1OgHvjULc_=s0)

Dimensions for element size

![Modal navigation drawer with measurements shown for padding and margins.](https://lh3.googleusercontent.com/2T9NqmBF4mES5SgaRMeuXBm0CXnjDhysHSNKT1lr_iIEUZKCbKtRtIXvzyFbVR8RnSZ17O4sK483ySXplBOwNiw0N_DoqjM0npsQ6uA6c9nnYA=s0)

Margins and padding

| Attribute                  | Value         |
| -------------------------- | ------------- |
| Container height           | 100%          |
| Container width            | 360dp         |
| Icon size                  | 24dp          |
| Active indicator height    | 56dp          |
| Active indicator shape     | 28dp          |
| Active indicator width     | 336dp         |
| Horizontal label alignment | Start-aligned |
| Left padding               | 28dp          |
| Right padding              | 28dp          |
| Active indicator padding   | 12dp          |
| Padding between elements   | 0dp           |

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![Navigation drawer diagram numbering 9 color roles.](https://lh3.googleusercontent.com/EFOoVjwBffIgl-Gs07m2W5WiNu8brQ2paefKx_U_eQexLGySjgLV_C9FYD7wkTs0o7j3_RvrcTcqh6oUAKyyrkRsYKsU3A6n-KFtlCBp1sKv=s0)

1. Surface container low
2. On surface variant
3. On secondary container
4. On secondary container
5. Secondary container
6. On secondary container
7. On surface variant
8. On surface variant
9. Scrim

Refer to [divider specs](https://m3.material.io/m3/pages/divider/specs) for information regarding divider color roles.

## Tokens

Moved to `navigation-drawer.tokens.json`. The current rows are in `navigation-drawer.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens navigation-drawer`.

## Interaction states

<!-- sources: specs (single-source) -->

To convey the current condition of an interactive element or component, visual representations called states are employed. [Read further on interaction states](https://m3.material.io/m3/pages/interaction-states/overview)

![4 navigation drawers illustrating enabled, hovered, focused, and pressed states.](https://lh3.googleusercontent.com/xCUslUMH4a9wLA0cXIbv622e8KMYHe0R5TPMmzjG0lFKP2hX6vjQcnKVFwxI9HIdk1z3y6BR65wFxvpsx4LcCDTCkHk0J52aaChbC8h3YEZy=s0)

1. Enabled
2. Hovered
3. Focused
4. Pressed

Refer to the tokens module listed previously for [state specifications](https://m3.material.io/m3/pages/navigation-drawer/specs#6207b00f-a259-41d2-8146-b6efc6380976).

## Responsive

<!-- sources: guidelines (single-source) -->

Depending on the screen's form factor and breakpoint, the navigation component of a product must adapt.

While any breakpoint supports modal navigation drawers, they appear most frequently within medium and compact breakpoints.

For extra-large, large, and expanded breakpoints, standard navigation drawers are the ideal choice.

Apply a transition during component swaps. As an illustration, a navigation rail must change into a navigation drawer when the layout shifts from portrait to landscape.

![Navigation rail changing to navigation. drawer on a larger screen](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoq7wck-24.png?alt=media)

The dimensions of standard navigation drawers adjust based on the screen of the device

### Compact breakpoint

For compact breakpoints, employ modal navigation drawers. Alternatively, replace the drawer with a navigation bar.

To maintain accessibility on web, replace the navigation drawer with a navigation bar if the screen size drops below 320 CSS pixels.

![Modal navigation drawer with 1 active destination.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoq8evf-25.png?alt=media)

For mobile screens, employ a modal navigation drawer

### Medium & expanded breakpoints

For expanded and medium breakpoints, employ a modal navigation drawer, either by itself or paired with a navigation rail.

If a modal navigation drawer and a navigation rail are both present, the drawer may duplicate the rail's destinations, provided that the drawer maintains sufficient visual distinction among the navigation hierarchy's levels.

For expanded breakpoints, [single pane layouts](https://m3.material.io/m3/pages/understanding-layout/parts-of-layout) may utilize a standard navigation drawer.

[Video: Use a navigation rail on tablet screens, or also allow a drawer to open and close via a menu icon](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoqh0d1-GM3-Components-NavDrawer-Guidelines-1-v01.mp4?alt=media)

### Large and extra-large breakpoints

When building web interfaces for desktop and laptop hardware, employ a navigation rail that shifts to a modal navigation drawer, or utilize a standard navigation drawer.

![Navigation drawer showing 1 active destination.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx54v3bi-27.png?alt=media)

For desktop and large screens, employ a standard navigation drawer

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

People must have the capacity to:

- Use assistive technology to navigate across destinations
- Pick one navigation destination out of several
- Receive feedback that matches the kind of input

### Interaction & style

**Touch**

- An active indicator shows up when a user taps a navigation item, signaling that the selection was made
- The indicator is traversed by a touch ripple
- Filled replaces outlined for the icon
- The icon's hue shifts to a darker shade

[Video: Touch: Tap](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoqqvsf-GM3-Components-NavDrawer-Accessibility-1-v01.mp4?alt=media)

**Cursor**

- A hover indicator shows up during hover to visually signal that the target is interactive
- A ripple moves across the indicator upon being clicked
- The filled style replaces the outlined version of the icon
- To boost contrast, the icon's hue shifts, growing lighter in dark theme and darker in light theme

[Video: Cursor: Hover, Click](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoqr8nd-GM3-Components-NavDrawer-Accessibility-2-v01.mp4?alt=media)

### Initial focus

Because it is the component's primary interactive part, the first navigation item receives the starting focus.

![1. Tab lands on the first navigation item, Inbox. 2. Down arrow to get to the second navigation item, Outbox.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flworf9hl-3.png?alt=media)

The initial navigation item receives focus

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Tab | The initial navigation target receives focus |
| Space or Enter | [Further details regarding focused state](/m3/pages/interaction-states/applying-states#bfc1624f-6bcc-4306-b0c1-425e2d8a1bf9) |
| Arrow | Move among the navigation drawer's destinations |

### Labeling elements

Usually, the destination name serves as the accessibility label for a navigation item. When UI text is properly connected, a screenreader or similar assistive tech announces that text and then the role of the component. In the case of Android Views (MDC-Android), the role is not spoken and one cannot define a more detailed accessibility label.

![A navigation drawer item’s label text and accessibility label both read “photos.” The role is “tab.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flworho52-8.png?alt=media)

UI text located nearby may be included in the accessibility label of a navigation drawer

Accessibility labels should provide more detail if the text shown in the UI is unclear. A navigation destination that says **Recents** is an instance where the accessibility label could include extra context to better explain the purpose of that destination.

![A navigation drawer item’s label text is “recents”, the accessibility label is “recent images.” The role is “tab.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwori08q-9.png?alt=media)

Although the displayed label says Recents, the accessibility label for this destination explains its purpose: Recent images

## Closing

<!-- sources: accessibility (single-source) -->

By clicking the scrim overlaying the remaining screen area, the modal navigation drawer is closed.

![A navigation drawer with a scrim covering the body content. A touch target is selecting the scrim.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm36co6ff-navdrawer-tablet-do-md.png?alt=media)

Click the scrim for closing the navigation drawer

## Visual indicators

<!-- sources: accessibility (single-source) -->

Navigation relies mainly on icons to signal its current state. To distinguish the active destination from those that are not selected, employ a filled icon instead of outlined icons.

![Space + enter is used to select the navigation item inbox.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flworgt4a-4.png?alt=media)

Pressing Enter/Space selects the navigation item

![A navigation drawer with the home destination using a filled icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flworfw7l-5.png?alt=media)

✓ **Do:** To make the chosen navigation destination stand out against others, employ a filled icon.

![A navigation drawer with the home destination using an outlined icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flworg85u-6.png?alt=media)

✗ **Don’t:** Do not use identical icon styles for both the active and inactive navigation destinations. Doing so eliminates a critical visual cue that shows which destination is currently selected.

![A selected home icon using a filled icon and active indicator and a unselected home icon using an outlined icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flworh5ui-7.png?alt=media)

An active indicator shape supports the icon once it is selected, causing the icon to fill and become darker for light theme (or lighter for dark theme).

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Color: Dynamic color support and fresh color assignments
- Variants: Differentiates between modal and Standard navigation drawer types
- Shape: The drawer's far edge features rounded corners
- States : Revised shape and color to show selected state

![M2 navigation drawer with 4 destinations in a mail app. The active destination “Inbox” is rectangular.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fldox2g48-navdrawer_OLD_M2.png?alt=media)

M2: A rectangular form and square edges were used by the Navigation drawer to mark the active destination

![M3 navigation drawer with 4 destinations in a mail app. The active destination “Inbox” has rounded corners.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flzdbjtd0-4.png?alt=media)

M3: The Navigation drawer features updated color mappings, rounded corners, and a revised way to show the active destination

