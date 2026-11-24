---
name: tabs
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in tabs.rewrites.json
sources:
  - page: components/tabs/overview.md
    url: https://m3.material.io/components/tabs/overview
    lastmod: 2026-07-17
  - page: components/tabs/guidelines.md
    url: https://m3.material.io/components/tabs/guidelines
    lastmod: 2026-07-17
  - page: components/tabs/specs.md
    url: https://m3.material.io/components/tabs/specs
    lastmod: 2026-07-17
  - page: components/tabs/accessibility.md
    url: https://m3.material.io/components/tabs/accessibility
    lastmod: 2026-07-17
---

# Tabs

Sources: [Overview](https://m3.material.io/components/tabs/overview) · [Guidelines](https://m3.material.io/components/tabs/guidelines) · [Specs](https://m3.material.io/components/tabs/specs) · [Accessibility](https://m3.material.io/components/tabs/accessibility)

Contents:

- Overview
- Availability & resources
- Anatomy
- Choosing the tab variant
- Usage
- Placement
- Behavior
- Measurements
- Tokens
- Primary tabs
- Secondary tabs
- Responsive
- Accessibility
- M2 to M3 differences

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Content on various views and screens is structured by Tabs

- Organize information into useful classes by employing tabs
- Available in two styles: secondary and primary
- Because tabs support horizontal scrolling, a UI may include any quantity of tabs
- Position tabs as peers side by side

![A bar of primary tabs with destinations labeled Flights, Trips, and Explore. And a bar of secondary tabs with destinations labeled Overview and Specifications](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2kfqg9k-1.png?alt=media)

1. Primary tabs
2. Secondary tabs

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/TabBar-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/tabs) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/Tabs.md) | Available |
|  | [Web](https://github.com/material-components/material-web/blob/main/docs/components/tabs.md) | Available |

## Anatomy

<!-- sources: guidelines (single-source) -->

![Six components of tabs.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2k0lum1-5.png?alt=media)

1. Container
2. Icon (optional)
3. Badge (optional)
4. Label
5. Divider
6. Active indicator

### Container

Several tabs are housed within the container. Its internal elements may be scrollable or fixed. This container must span the entire window width and be split into equal parts, with one part per tab. A divider at the lower boundary defines the container, isolating it from the following content. The container may have content scrolling beneath it.

![Mobile screen with fixed tabs with a dotted border to illustrate the container area.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2k0mdfv-6.png?alt=media)

Located beneath the title, the container holds the tabs.

### Icon (optional)

The type of material inside a tab is conveyed by icons. These should be easy to identify and uncomplicated.

![Mobile screen with tabs that use both icons and labels.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2k0o3dw-7.png?alt=media)

Icons and labels may be used together in Tabs

Text labels convey intricate information more efficiently than icons by themselves. Be careful if you use only icons for tab content, because their purpose might be ambiguous.

![Mobile screen with tabs represented by icons  for “wishlist” and “location”.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2k0sbsy-8.png?alt=media)

✓ **Do:** Select universally understood icons if you employ icons by themselves

![Mobile screen where "purchases” tab has text only and “wishlist” tab has text and icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2k0t3i6-9.png?alt=media)

✗ **Don’t:** Avoid mixing tabs that feature both text labels and icons with those that lack one or the other

### Label

Content inside the tab must be described by text labels in a brief and clear manner. A single row is where Tab labels are shown. If necessary, labels may employ a second line, using truncated text. Long titles can be accommodated by using scrollable tabs instead.

![Mobile screen with scrollable tabs in a single row.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2k1942z-10.png?alt=media)

Keep Tab labels brief and concise. A distinct connection to the preceding title is necessary.

For both mobile and web, a 52dp offset from the device's left edge is required for the initial visible tab in scrollable tabs. The text label's length determines the width of every tab.

Ensure that padding remains uniform across every tab.

![Screen with scrollable tabs offset from the leading edge by 52dp.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2k19jjz-11.png?alt=media)

✓ **Do:** To signal that additional items exist, shift the initial scrollable tab 52dp away from the leading edge.

![Screen with scrollable tabs, 2 of which are truncated to “Australian” showing how truncation can confuse users.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2k1a0sc-12.png?alt=media)

✗ **Don’t:** Avoid cutting off labels unless it is necessary, because text that is truncated might hinder understanding

### Badges (optional)

To indicate updates or notifications for a particular tab, you can place Badges on secondary or primary tabs. Keep the text within a badge to four characters, counting a "+".

After the person sees the appropriate material within the tab, the badge must either change its value or be removed completely.

Tabs support both large and small badges. For further information, see the [badge guidance](https://m3.material.io/m3/pages/badges/overview).

![Mobile screen with tabs that use both icons and labels.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2k1yl6w-13.png?alt=media)

To draw attention to alerts concerning content within a specific Tab, use Badges.

### Active indicator

Use a color shift and an underline for the text and icon of an active tab to make it distinct from an inactive tab.

[Video: An underline and color change differentiate an active tab from the inactive ones](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm60drx93-GM3-Components-Tabs-Guidelines-1-v01.mp4?alt=media)

## Choosing the tab variant

<!-- sources: guidelines (single-source) -->

Utilize Primary tabs if only a single group of tabs is required.

When a page needs multiple tiers of tabs, Secondary tabs are required. While they employ a more basic indicator style, they operate just like primary tabs.

![Mobile screen with primary tabs near the top of the screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2k20o4c-15.png?alt=media)

You can place Tabs inside components such as sheets and cards, integrate them with app bars, or put them in a particular UI region. The UI region located underneath Tabs is managed by them.

## Usage

<!-- sources: guidelines (single-source) -->

Related content sets with an identical hierarchical rank are structured using Tabs.

![Mobile screen with 3 tabs: video, photos and audio. Each tab has an an icon and text.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2k0hhto-1.png?alt=media)

Icons and text may be part of Tab labels. Keep text labels brief.

Tabs come in two variants:

1. Primary tabs
2. Secondary tabs

Positioned beneath an app bar at the content pane's upper edge are Primary tabs, which show the chief content destinations. To create hierarchy and further divide linked content inside a content area, Secondary tabs are employed.

![3 primary tabs above 3 secondary tabs.](https://lh3.googleusercontent.com/idzlIeuy-TH2VM7D0-YvIt28GrEONuzYVwq1Ov4RBs_p3MNmu4Ji52Zx-_b5-AtLHAGyXOiXeTMrQtrkiTwGcyThOwwaKtQc8NbP-UNUpDG_=s0)

1. Primary tabs
2. Secondary tabs

### Related content

Organize connected material with tabs, rather than _sequential_ material.

![Scrolling up and down through content, then swiping left through tabs.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2k0jkg6-3.png?alt=media)

✓ **Do:** Use tabs for organizing associated content clusters into distinct categories

![Mobile screen with scrollable tabs of sequential content: Chapter 1, Chapter 2, Chapter 3 and Chapter 4.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2k0jyu3-4.png?alt=media)

✗ **Don’t:** Avoid employing tabs for navigating linear material that requires a specific reading sequence. Rather, establish a content structure by utilizing methods such as open space and typography style.

## Placement

<!-- sources: guidelines (single-source) -->

A single row contains Tabs, where every tab links to its corresponding content. A common theme unites the entire group. Primary tabs must always be positioned above secondary tabs.

![Mobile screen with secondary tabs below the primary tabs.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2k217y6-16.png?alt=media)

To help people find more specific information, Secondary tabs are placed inside other content.

## Behavior

<!-- sources: guidelines (single-source) -->

### States

Tabs typically possess a single active state and multiple enabled states. A tab's active and inactive conditions may also include pressed, focus, and hover states.

![Four states of a tab.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2k2312r-18.png?alt=media)

States for pressed, focused, hover, and active

### Fixed tabs

All tabs within a group are shown at once by Fixed tabs. These work well for rapid transitions among connected information, like different ways to travel on a map. You can move through Fixed tabs by swiping right or left across the content area, or by tapping a specific tab.

[Video: Fixed tabs allow users to see all possible kinds of content available](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm60dtw9m-GM3-Components-Tabs-Guidelines-2-v01.mp4?alt=media)

#### Tap a tab

Tap a tab to go to it.

[Video: Tapping on a tab directly](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm60duq4j-GM3-Components-Tabs-Guidelines-3-v01.mp4?alt=media)

#### Swipe within the content area

Swiping right or left inside the content area allows users to move between tabs.

[Video: Users can swipe between fixed tabs to see related content quickly](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm60dvuo4-GM3-Components-Tabs-Guidelines-4-v01.mp4?alt=media)

Be careful if you put swipeable elements (like list items or interactive maps) inside the content area.

[Video: check Do Use different gesture directions when using tabs](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm60dwpex-GM3-Components-Tabs-Guidelines-5.1-v01.mp4?alt=media)

[Video: close Don’t Avoid placing swipeable items in the content area of a UI that has tabs, as the user may mistakenly swipe the wrong component](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm60dxhwe-GM3-Components-Tabs-Guidelines-5.2-v01.mp4?alt=media)

### Scrollable tabs

Employ scrollable tabs if a group of tabs exceeds the screen width. These allow for more tabs and extended text labels. Touch interfaces are the ideal environment for this browsing method.

[Video: Padding should remain the same when using scrolllable tabs and long labels](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm60dygta-GM3-Components-Tabs-Guidelines-6-v01.mp4?alt=media)

### Scrolling content

Tabs may stay pinned at the top or move out of view as a user scrolls through a screen's content. Should they disappear, scrolling back up brings them back.

[Video: Tabs can be use to create elevation](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm60dz0ae-GM3-Components-Tabs-Guidelines-7-v01.mp4?alt=media)

[Video: check Do Tabs can scroll offscreen on scroll, and reappear when the page is scrolled up](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm60dztv7-GM3-Components-Tabs-Guidelines-8.1.mp4?alt=media)

[Video: close Don’t Don’t scroll tabs behind an app bar. When tabs are attached to a component, they should appear and move as a single unit.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm60e0d2q-GM3-Components-Tabs-Guidelines-8.2.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

![Diagram of measurements for four and two tabs per container, including icon and label placement.](https://lh3.googleusercontent.com/KNDnEXfu6HZxqBLD84eQfamUeoe8b_N3wygSYqpk5Hq1MxT7_9RNL34wYce0tPDml6rb6lP7cQO8lYhxEcPOOXIGAmb3ArqY-ay-lDUzbqoW=s0)

Equal portions split Tabs, where icons and labels are centered vertically. The container houses the divider, which is part of the height.

![Diagram of Primary tab active indicator measurements.](https://lh3.googleusercontent.com/lEVgg_QRIKA7HpYLAWEddeY7ZCHa5FmlPc1K3C0yx1c5cmW_wxci7cAmdW_55RvUextO4vEHupXxMrWXSna4BHfO7UcWU9Q_QKrk2LESoMbVoA=s0)

For active indicators of Primary tab, a minimum length of 24dp is required, with fully rounded corners and a 2dp inset on both sides.

| Attribute                              | Value      |
| -------------------------------------- | ---------- |
| Container height (label text only)     | 48dp       |
| Container height (icon and label text) | 64dp       |
| Icon size                              | 24dp       |
| Divider height                         | 1dp        |
| Primary active indicator height        | 3dp        |
| Secondary active indicator height      | 2dp        |
| Active indicator shape                 | 3, 3, 0, 0 |
| Active indicator minimum length        | 24dp       |
| Padding between inline icon and text   | 8dp        |
| Padding between inline text and badge  | 4dp        |
| Overlap of badge on stacked icon       | 6dp        |

## Tokens

Moved to `tabs.tokens.json`. The current rows are in `tabs.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens tabs`.

## Primary tabs

<!-- sources: specs (single-source) -->

![6 elements of primary tabs.](https://lh3.googleusercontent.com/0bS99kVjUnrfIUIKGAMWl8zeoYciELsgT5jPWeC4JJ9gcDC2cfnKH-p9qOYsX0OJ000ePPYMARw_YXMtax_UeITNCH-W5hn03wKl-nl0Al9scw=s0)

1. Container
2. Badge (optional)
3. Icon (optional)
4. Label
5. Divider
6. Active indicator

### Primary tabs color

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![7 color roles applied to primary tabs in light and dark themes.](https://lh3.googleusercontent.com/dmXLWuK2u_6U_iIQaK_nWtayfYfcfZU6mZyf5IAPmgu9y14-Puo51QN7a74fZJ34z0ESD88OfHOvUOFcnTpSARGU9yDXHPUQrcBqledF6BA=s0)

1. Surface
2. Primary
3. Primary
4. On surface variant
5. On surface variant
6. Outline variant
7. Primary

### Primary tabs states

![Diagram of all primary tab states in both light and dark mode](https://lh3.googleusercontent.com/SVFdAJr5_8cGN6FTMVabD3nie8TwI7380y6PuVzSxatYH1YBsdf49aWd1upXNO7uDcsKDd8Uge2WtDUPtTtnuFCKKgIk-q6iraC6rfP8bcY=s0)

1. Enabled (active destination)
2. Hover (active destination)
3. Focused (active destination)
4. Pressed (active destination)
5. Enabled (inactive destination)
6. Hover (inactive destination)
7. Focused (inactive destination)
8. Pressed (inactive destination)

## Secondary tabs

<!-- sources: specs (single-source) -->

![5 elements of secondary tabs.](https://lh3.googleusercontent.com/kyON5nMIlowboe0XsmPdlYKlFdIzCFTab9gzT4uEJtS2WMvRd1uBJHEMDDOKujs1u1iJYlb66cSc7LBfMuN9F3HRwocQhsYw0wvUW2lQxuBM=s0)

1. Container
2. Badge (optional)
3. Label
4. Divider
5. Active indicator

### Secondary tabs color

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![5 color roles applied to secondary tabs in light and dark themes.](https://lh3.googleusercontent.com/mrLdFHBC7H_M0bhZxPDT-VaJeoB01vnZMaY_9Pyj_EenTQbIT6OO75CWFdZLyvMxD0ycppRCoWXustGmsKh3K3M8CALUwNj7knXGU6JyrGb5=s0)

1. Surface
2. On surface
3. On surface variant
4. Outline variant
5. Primary

### Secondary tabs states

![Diagram of all secondary tab states in both light and dark mode](https://lh3.googleusercontent.com/oEbOwsXXP2m1EE9Sh7tJFcTP1GIHVkX6lbOkKN-gdwnF4WbJnoyezqHEr1rtaeAPTY2cHj6txNpy91YgYRVCBqht87aUU6VlIwJg1rnvvniy=s0)

1. Enabled (active destination)
2. Hover (active destination)
3. Focused (active destination)
4. Pressed  (active destination)
5. Enabled (inactive destination)
6. Hover (inactive destination)
7. Focused (inactive destination)
8. Pressed (inactive destination)

## Responsive

<!-- sources: guidelines (single-source) -->

When using fixed tabs, the widest tab's width must define the maximum width for all others. This tab group needs a fluid margin and should be positioned at the body region's leading edge or center.

Do not employ more than four tabs simultaneously. Once there are five or more tabs, the container feels too tight.

![Four fixed tabs spaced to match one another.](https://lh3.googleusercontent.com/FyF1DB36V4-1BUcdhWode9xWyMAv8dxbQI41nyqeelttSpQive9jjYbxjC6qmmZCq7-7OKSAtlkWeFG0ufcBT-KVUFHAniHePE3F4ZcTy382=s0)

Depending on how many items are inside, Tabs may expand horizontally

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

People must have the capacity to:

- Use assistive tech to trigger operations or move to another location
- Employ assistive tech to pick a destination or action from a tab located off screen
- Ensure main actions remain reachable while content has been scrolled

### Interaction & style

**Touch**

- A touch ripple shows up to provide interaction feedback after a user taps an icon button
- Once the touch is engaged, the selected indicator activates and moves into place

[Video: Touch: Tap](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm60bkpen-GM3-Components-Tabs-Accessibility-1-v01.mp4?alt=media)

**Scrollable**

- Scrollable tabs are employed if a group of tabs exceeds the screen width. These are ideal for touch-based browsing.
- Users move through scrollable tabs by swiping right or left, or by utilizing the tab/arrow keys.
- Creating an infinite loop within a tab set is **not recommended**. Linear navigation via a screen reader could be hindered by this.
- Pressing enter/space or tapping allows a user to pick a specific tab.
- Because labels must expand in width to remain legible without breaking the layout, horizontal scrolling is required to see them, which satisfies accessibility standards.

[Video: Scrollable: Scrollable Tabs](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm60bllqp-GM3-Components-Tabs-Accessibility-2-v01.mp4?alt=media)

**Cursor**

- A hover state emerges during hovering, which signals that the icon button can be interacted with. A ripple is shown and the indicator moves into place when clicked (regardless of whether it is inactive or active), giving the user feedback.

[Video: Cursor: Hover, Click](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm60bmbt7-GM3-Components-Tabs-Accessibility-3-v01.mp4?alt=media)

**Keyboard/Switch**

- A visual signal emerges upon tabbing, notifying the user that the target has been highlighted
- If the user triggers the highlighted tab using Enter/Space while in active states, they navigate to a different location
- Users can navigate the tab menu using tab/arrow keys, pick an entry with Enter/Space, or use tab to leave the active state

[Video: Keyboard/Switch: Tab, Space/Enter, Arrow](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm60bmwk8-GM3-Components-Tabs-Accessibility-4-v01.mp4?alt=media)

#### Avoid applying density by default

Avoid using density for tabs initially, as it reduces touch targets to less than the 48x48 CSS pixels recommended. Rather, offer users options to opt into increased density, such as through theme adjustments or picking a denser layout.

Maintain a minimum size of 48x48 CSS pixels for every target used to toggle this density setting, so that users can undo the change simply.

### Initial focus

When using Tab or arrow keys inside a tab menu, the first focusable item displays the active indicator to signal its selection. From there, the user can navigate through every other interactive element in the tab menu using Tab.

[Video: check Do Use Arrow/Tab to navigate through items](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm60bo0sa-GM3-Components-Tabs-Accessibility-5.1-v01.mp4?alt=media)

[Video: close Don’t Don't use Space/Enter for navigating tabs. Space/Enter is only used for completing actions.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm60bot9i-GM3-Components-Tabs-Accessibility-5.2-v01.mp4?alt=media)

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Arrow | The following accessible navigation point receives focus |
| Space / Enter | [Further details regarding focused state](/m3/pages/interaction-states/applying-states#bc6d6853-48ef-490e-8076-448e89e69f0f) |
| Arrow | [Further menu details](/m3/pages/menus/overview) |

### Labeling elements

Accessibility labels should provide more detail if the UI text is missing or unclear. To illustrate, an icon button showing a “video camera” needs a more explanatory accessibility label to make the purpose of the icon clear.

![Small device screen  with the tab highlighted and the label and role illustrated.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2k3h2mn-7.png?alt=media)

Although a “Video camera” icon is shown, the accessibility label for this Tab explains its purpose: “Video format media content”

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Color: Updated color associations and support for dynamic color
- Layout: The container now centers labels and icons vertically

![Bar of primary tabs with destinations labeled Flights, Trips, and Explore](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2k3okei-2.png?alt=media)

The container's vertical midpoint is where Tab labels and icons are placed
