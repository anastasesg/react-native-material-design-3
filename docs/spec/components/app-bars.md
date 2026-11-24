---
name: app-bars
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in app-bars.rewrites.json
sources:
  - page: components/app-bars/overview.md
    url: https://m3.material.io/components/app-bars/overview
    lastmod: 2026-07-24
  - page: components/app-bars/guidelines.md
    url: https://m3.material.io/components/app-bars/guidelines
    lastmod: 2026-07-24
  - page: components/app-bars/specs.md
    url: https://m3.material.io/components/app-bars/specs
    lastmod: 2026-07-24
  - page: components/app-bars/accessibility.md
    url: https://m3.material.io/components/app-bars/accessibility
    lastmod: 2026-07-24
---

# App bars

Sources: [Overview](https://m3.material.io/components/app-bars/overview) · [Guidelines](https://m3.material.io/components/app-bars/guidelines) · [Specs](https://m3.material.io/components/app-bars/specs) · [Accessibility](https://m3.material.io/components/app-bars/accessibility)

Contents:

- Overview
- Availability & resources
- M3 Expressive update
- Variants
- Anatomy
- Usage
- Search app bar
- Configurations
- Behavior
- Measurements
- Baseline app bars
- Color
- Tokens
- Responsive
- Accessibility
- M2 to M3 differences
- Deprecated tokens

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Positioned at the top of a screen, App bars assist users in navigating a product. They present page details, primary actions, and navigation options such as Menu or Back.

- Concentrate on identifying the current page and offering 1–2 critical actions
- Show page navigation controls and labels at the top (utilize a toolbar for page actions)
- Available in four versions: small, Search app bar, large flexible, and medium flexible
- Use a fill color during scrolling to distinguish the bar from the main content
- May animate on or off the screen alongside other control bars, such as a row of chips

![4 configurations of app bars stacked vertically to show differences.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlktxqjf-01.png?alt=media)

1. Search app bar
2. Small
3. Medium flexible
4. Large flexible

![4 app bars with headlines and action icons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlnt9v4x-01.png?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/AppBar-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/app-bars?hl=en) | Available |
|  | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#AppBarRow(kotlin.Function1,androidx.compose.ui.Modifier,kotlin.Function1)>) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/TopAppBar.md) | Available |
|  | [Android Views (MDC-Android): Expressive](https://github.com/material-components/material-components-android/blob/master/docs/components/TopAppBar.md) | Available |
|  | Web | Unavailable |
|  | Web: Expressive | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

**May 2025** Centered text and icons placed both internally and externally are now compatible with the **search app bar**. Selecting it triggers the [search view](https://m3.material.io/m3/pages/search/overview) component. Substantial upgrades were made to the **medium flexible** and **large flexible** app bars; these should be used instead of the **medium** and **large** app bars, which are now discouraged. These same flexible enhancements were applied to the **small** app bar. [Further details regarding M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

Naming and variants:

- The **top app bar** component was renamed to **app bar**
- Introduced the **search app bar**
- Guidance no longer suggests using **Medium** or **large** app bars
- Introduced **medium flexible** and **large flexible** app bars featuring:
  - A smaller total height
  - Increased title text size
  - A subtitle
  - Choices for center- or left-aligned text
  - Wrapping for text
  - Enhanced flexibility for filled buttons and imagery
- New capabilities for the **small** app bar include:
  - A subtitle
  - An option to center-align text
  - Enhanced flexibility for filled buttons and imagery

![4 total app bar configurations.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlku5356-05.png?alt=media)

1. Search app bar
2. Small
3. Medium flexible
4. Large flexible

## Variants

<!-- sources: specs (single-source) -->

![4 variants of app bars.](https://lh3.googleusercontent.com/MgtUMHWDy00vUnks39ztFGEG28QfDRkbQeSEcmqqCBT0K5FWc4uP_-7g3LLkrMJC-g76aUQW1xsZQ9AyyGhpc5G3-_Cs_d-CCP7HTCk6LlVi=s0)

1. Search app bar
2. Small
3. Medium flexible
4. Large flexible

### Baseline variants

M3 Expressive suggests using **medium flexible** and **large flexible** app bars instead of the standard M3 **medium** and **large** versions. While they look alike, the flexible options offer a reduced height, support for multiple lines, and the ability to hold diverse content, such as images. [View baseline app bar specs](https://m3.material.io/m3/pages/app-bars/specs#faec9baf-140f-41dc-8b88-2792e90d9d5d)

![2 baseline app bar variants, medium and large.](https://lh3.googleusercontent.com/4jbnUGWxs16YDyExE7HfAtikzuBERI0C_O6PT00TGtEezDt5SyYIv-V3mUOU_fOoUYk9hJ4uowBcG1c5bR86ChJqq1RQIhbX8Yp4YTMNnBP7CA=s0)

1. Medium
2. Large

| Variant | M3 | M3 Expressive |
| --- | --- | --- |
| Search app bar | -- | Available |
| Small | Available | Available |
| Center-aligned | Available | Merged into small. Use centered-text configuration. |
| Medium (baseline) | Available | Not recommended., Use medium flexible |
| Medium flexible | -- | Available |
| Large (baseline) | Available | Not recommended., Use large flexible |
| Large flexible | -- | Available |

## Anatomy

<!-- sources: guidelines, specs (multi-source) -->

![ Diagram of app bar layout.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlnub2xp-15.png?alt=media)

1. Container
2. Headline
3. Trailing icons
4. Subtitle
5. Leading button

### Container

Navigation icons, buttons, and headlines are all kept within the app bar container, which houses every action and piece of data at the screen's top.

Do not alter the container's shape or where it is placed.

![App bar with square corners.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlnuf0r2-16-do.png?alt=media)

✓ **Do:** Apply corners that are straight to app bars

![App bar with curved corners.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlnugbt5-17-dont.png?alt=media)

✗ **Don’t:** Avoid employing curved shapes. Such styling suggests the container might grow when interacted with.

Ensure the app bar covers the entire window width and maintains its standard height.

![App bar at default height.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlnuiiym-18-Do.png?alt=media)

✓ **Do:** To make sure on-screen elements are readable, standard heights were selected

![App bar with reduced height.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlnuja9a-19-Don't.png?alt=media)

✗ **Don’t:** Avoid reducing the default height of an app bar

### Adding logos

To enhance visual attraction or brand recognition, app bars may incorporate image logos.

Ensure the picture is relevant and of high quality, without interfering with how the app bar works.

![A logo added to an app bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlnuliot-20.png?alt=media)

In small app bars, image logos may substitute for any text; otherwise, they are positioned over the text in different app bars.

### Leading button

For product navigation, employ the leading button.

Usually, it represents one of these:

- An icon for the menu, triggering a modal expanded navigation rail
- An arrow for going back, which navigates to the prior screen

![Leading navigation icon aligned on left of app bar](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlnumedg-21.png?alt=media)

1. Leading Back button

### Headline

These headlines may characterize:

- The current page
- The current section
- The product

Keep Headline text concise so it fits within the app bar without difficulty.

The headline is permitted to span two lines within large flexible and medium flexible app bars.

Avoid cutting off the headline text.

![App bar headline text set in 2 lines.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlnurf1u-22-Do.png?alt=media)

✓ **Do:** When headline text extends, employ a large flexible or medium flexible app bar, ensuring the headline wraps to no more than two lines

![Small app bar headline text wrapped on 2 lines.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlnus8yg-23-Don't.png?alt=media)

✗ **Don’t:** Avoid putting wrapped text inside a small app bar

You may center headlines or align them to the leading edge.

Depending on which app bar variant is used, the style and typography size of the headline vary.

![Search, small, medium and large flexible app bars with headline styles.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlnuwnod-24.png?alt=media)

1. Search: Body large
2. Small: Title large
3. Medium flexible: Headline medium
4. Large flexible: Display small

### Subtitle

Extra information for a page may be provided by subtitles.

You may align these to the center or the lead, matching the headline text.

![Small to large flexible app bars with headline and subtitle styles.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlnvaru4-25.png?alt=media)

1. Small: Label medium
2. Medium flexible: Label large
3. Large flexible: Title medium

### Trailing icon buttons

Position as many as two icon buttons following the headline, flush with the app bar's trailing edge. Put the most frequent actions nearer to the leading edge.

Do not employ these buttons for launching a menu containing additional actions. Instead, utilize a toolbar if further actions are required.

Limit yourself to a single icon button when selecting a tonal or filled color style.

![2 icons placed to right of headline, from most to least used.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlnvbo80-26.png?alt=media)

Place frequently utilized actions to the left and rarely utilized ones to the right

For optimal clarity, prefer filled icons. You may also employ outlined icons, especially regarding toggle buttons that are unselected.

![App bar with 2 filled icons, “save” and “download.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlnvcdyc-27-Do.png?alt=media)

✓ **Do:** For actions that are visible and clear, employ filled icons

![App bar with 2 outlined icons, “save” and “download.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlnvcyu3-28-Caution.png?alt=media)

Utilize exclamation Caution Outlined icons as required, or in conjunction with toggle buttons

![5 elements of the component.](https://lh3.googleusercontent.com/UCS56fBRH7I7KiKUuK_vBKPDUCV85-8G25OIOM9PxyVN3dgUEozWDPgj2liGjw8OI7X5PTD6n2Icr1V7sZOS-nxTjMPTIth4wlj9KfX7kUth=s0)

1. Container
2. Leading button
3. Trailing elements
4. Headline
5. Subtitle

You can modify app bars to contain:

- An image or logo
- A subtitle
- A filled icon button

Refrain from altering subtitle and heading dimensions, and do not include excessive actions.

![3 app bars: 1 with a newspaper logo, 1 with a subtitle, and 1 with a filled icon button.](https://lh3.googleusercontent.com/Fwsip8AL-32WvFsouymOxtfDAK9nsgZu6JggbrZsEe1uIQ8Tm8E48NLKY4SPX1C687pcmu65V9xyHu3pme-1kwEyl5YsC1OFfJAKZlLlAGmI=s0)

Depending on the visible elements, the app bar may utilize various layouts

### Search

Trailing actions may be placed both within and beyond the search app bar. Selecting the search bar must trigger the search view component to open.

![5 elements of the search app bar.](https://lh3.googleusercontent.com/OCgIkeJ9Mk6ibxz6tz0uSYOLL4zgYINQJdBhE0uqKG_KivTrv_i-4wbgiz0sNLxmAymZPsvXyPnH2i49hWvgI39jvCv0yra8PF-vnxPR3xFt=s0)

1. Container
2. Leading icon button
3. Hinted search text
4. Trailing icon or avatar
5. Search container

![3 layouts of icons in the search app bar.](https://lh3.googleusercontent.com/T7dF8lnMsgF-ctH-bJxhvlTFNYfNCtaKFJ3_kWhNeWOT70jVcz5e2K6dcCMdvyTEMMwCh0VusP7U_cQT5PbY5eBTpwClU8jQPYWIUhRPfLImPA=s0)

1. One element at the start and one at the end, both external to search
2. An initial element, one internal to search, and a final element external to search
3. One starting element plus two ending elements, all external to search

### Image

You may put an image within the app bar. For small app bars, the label text can be substituted by this.

![Graphic replacing text headline content.](https://lh3.googleusercontent.com/rM0ncqi1MU1B-iUCqpNvS1r6GIsPwybXwHKtPEB0hAo1k3NMLM3dqUpH_NK-k9vOlihsEFSneMWwVTYCaF5nWJOEPpRUupcrtmDHCB0C3d8a=s0)

App bars support the inclusion of images, which may substitute for label text within small app bars.

### Filled trailing icon button

A single icon button, whether tonal, primary, or filled, in wide or default sizes may substitute the trailing icon buttons of the app bar.

![App bars configured with filled trailing icons.](https://lh3.googleusercontent.com/-4xgb9ld5H8Q6HnmK-ld1O5qM0mfNJy_2WtE_WggmW1lbxjvzZp6GwimCbCZ92GiXuzdak-pBH-hlzbZ-oyphKRiho2Myrlsaal8-7UtKjqa=s0)

A single filled icon button may be used to set up the trailing icons

### Subtitle

![App bars configured with subtitles below their headlines.](https://lh3.googleusercontent.com/v37338PXuQO2QKzvv6eDPG3ATToEprV5f1RbgAP6J85Kkk5uUpqPb3M3U7L3YgKxNTDd_UlhkKMBrpc3PYRL8WgyTS5aax6L2gOQWYwxfsRo=s0)

1. Small
2. Small with subtitle
3. Medium flexible
4. Medium flexible with subtitle
5. Large flexible
6. Large flexible with subtitle

## Usage

<!-- sources: guidelines (single-source) -->

Employ an app bar for displaying page-specific content and functions, including 1–2 critical actions, images, headlines, and navigation tools.

While the app bar may contain universal product tools like notifications or search, its content and functions ought to be relevant and particular to the current page.

![App bar with navigation icon buttons and a 2-line title.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlntdon8-02.png?alt=media)

Current page actions and content are offered by App bars

Limit app bars to a single action, or two when required.

Main actions, such as **Send**, **Save**, or **Edit**, ought to modify the whole page or close it.

Put numerous actions inside a toolbar if the product requires them. Try to keep overflow menus out of the app bar.

![App bar with content below.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlnth1j3-03.png?alt=media)

To increase its importance, a single high visibility action may be shown in App bars

For increased prominence of a main action, employ a tonal or filled icon button style, and think about utilizing a wide icon button.

Do not employ several tonal or filled buttons.

![App bar with 1 filled button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlntiy4b-04-do.png?alt=media)

✓ **Do:** For key tasks, employ a tonal or filled button

![App bar with 2 filled buttons, side by side.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlntjjnv-05-dont.png?alt=media)

✗ **Don’t:** Avoid placing several tonal or filled buttons within the app bar

There are four app bar versions:

1. **Search app bar** Apply this to home screens where searching is a primary function.
2. **Small** Employ for compact designs or during page scrolling.
3. **Medium flexible** Select this for bigger headlines; it transforms into a small app bar as you scroll.
4. **Large flexible** Utilize this to highlight the page headline.

![The 4 app bar variants.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlntmieq-06.png?alt=media)

1. Search app bar
2. Small
3. Medium flexible
4. Large flexible

### Baseline app bars

Two baseline app bars are no longer suggested:

1. **Medium** Use medium flexible instead.
2. **Large** Use large flexible instead.

![2 baseline app bars.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlntnwot-07.png?alt=media)

1. Medium
2. Large

## Search app bar

<!-- sources: guidelines (single-source) -->

To offer a prominent way to access the search view, employ a search app bar.

![A search bar within an app bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlntr0ls-08.png?alt=media)

A search field replaces the heading text in Search app bars

The term **Search** must be present in search bars. Different products may apply diverse capitalization methods.

1. **Search**
2. Look through a particular section. For instance: **Search inbox**
3. Find things in [Product]. For instance: **Search Photos**

![3 examples of search text in an app bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlntrvt2-09.png?alt=media)

Apply correct casing based on the search query

### Buttons in search app bar

On mobile, search app bars may feature as many as two trailing icons besides a trailing avatar.

You may position trailing icons either within or beyond the search bar.

![2 icons placed in the search bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlntvpyq-10.png?alt=media)

Place frequently utilized actions to the left and rarely utilized ones to the right

To establish the app's general identity, a product logo may be placed as the leading element of a search app bar. Such a logo might be purely decorative, or it could initiate a function, such as refreshing the home screen or navigating back to it.

Do not employ a logo for triggering an expanded navigation rail.

![A search app bar with a logo, search bar, and avatar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlntz91y-11.png?alt=media)

A product logo may serve as the leading element

Avoid including more than two icon buttons that follow an avatar. Use a toolbar for additional actions instead.

![3 icons placed in a search app bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlnu01cf-12-Dont.png?alt=media)

✗ **Don’t:** Avoid placing an avatar along with three icons inside a search app bar

### Large screens

Available width determines how the search app bar adjusts. On bigger displays, a maximum of four trailing icons are permitted.

![4 actions placed in a search app bar on a large screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlnu4je0-13.png?alt=media)

Up to four trailing icons can be used when wider displays provide more horizontal space.

### Alternate color options

To separate it from the app background, search containers within app bars typically employ the **surface container** color. When the background is more dark, apply a lighter search bar container color, such as **surface bright**.

Ensure a contrast ratio of at least 3:1 between the container and search text for better legibility when selecting different colors.

![App bar with a light search container color.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlnu68g2-14.png?alt=media)

To enhance the contrast against nearby components, search app bars may employ various colors, such as surface bright.

## Configurations

<!-- sources: specs (single-source) -->

### Text alignment

![4 variants of app bars with different left and center aligned text headlines.](https://lh3.googleusercontent.com/BOvvsqx3bdHcU0IHwgEXTkgiwJuhU9DOQ6kiQLIdTQ8qiU9YfauXCNFb6HxOTs-PbX7r-OTeqQBlOav0aNXzUSe6JfDHP8zw2jDorA65wQo=s0)

Whether they are supporting text or other text labels, these may be centered or aligned to the leading edge

| Category       | Configuration          | M3        | M3 Expressive |
| -------------- | ---------------------- | --------- | ------------- |
| Text alignment | Leading edge (default) | Available | Available     |
|                | Centered               | --        | Available     |

## Behavior

<!-- sources: guidelines (single-source) -->

### Scrolling

Initially, app bars must match the background color, but they should transition to a contrasting hue when scrolling to create a visual distinction from the background.

Either the app bar stays visible throughout the page, or it vanishes and returns during scrolling.

[Video: Upon scrolling, an app bar container fills with contrasting color to create a visual separation](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlp6geio-GM3%20-%20App-bar%20-%20Guidelines%2033%20-%20v01.mp4?alt=media)

Make the app bar container transparent during scrolling to emphasize body content. This creates an effect where buttons float over the content.

Ensure that a container fill is used for icon buttons.

To save room, you might employ narrow-width icon buttons for tasks, such as **Back**.

[Video: Upon scrolling, an app bar container remains transparent and actions inside become filled icon buttons](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlp6hnuc-GM3%20-%20App-bar%20-%20Guideline%2034%20-%20IA%20-%20v03.mp4?alt=media)

The search view component must appear when the search bar is selected.

[Video: When selected, a search app bar opens a search view](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlp6jluz-GM3%20-%20App-bar%20-%20Guidelines%2034%20-%20IA%20-%20v01.mp4?alt=media)

**small** app bars can result from the transformation of **large flexible** and **medium flexible** app bars during scrolling. These must stay small until the user returns to the top of the page. Avoid changing app bars into a **search app bar**.

[Video: The app bar can hide when scrolling up and reveal when scrolling down](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlp6o2a1-GM3%20-%20App-bar%20-%20Guidelines%2036%20-%20v01.mp4?alt=media)

[Video: Medium and large flexible app bars can use the compress effect to transform into small app bars when scrolled](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlp6pkl9-GM3%20-%20App-bar%20-%20Guidelines%2037%20-%20v01.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

### Search app bar

![Search app bar size and padding measurements.](https://lh3.googleusercontent.com/GLzA-Bs2FesMv8_iNKDnGK-rmtF4_QBlkamCvjO3g0PR4Ohvu51Whqg_8UDbMF2Be0V0fNt2yy_YIYhbkBa3RaH32GCEcE7CYs7Qk7aJDWg=s0)

Dimensions and padding for the Search app bar

### Small app bar

![Small app bar size and padding measurements.](https://lh3.googleusercontent.com/ZwtGrnk6IwZVeEjENYgXaaBm1o78pMZeWbKEvSKrXMaC4EsY1x5d6AyMOmeP5xBxsEtomfWPfRQeyjo9aj5TUCZfqTZ6DExOrrf4lPD6skGwOQ=s0)

Dimensions and padding for a small app bar

### Medium flexible app bar

![Medium flexible app bar padding and size measurements.](https://lh3.googleusercontent.com/tO6HUsX_WzDWijRcUovy7YHYqXB9nFkpIdJ1rb9xRF1f53fb5lfigX2U4DhrYnf54WpJxf_VMpqs2fVNtnQwzv1gxreCwgyge4K5p9WC71BK=s0)

Dimensions and padding for a medium flexible app bar

### Large flexible app bar

![Large flexible app bar padding and size measurements](https://lh3.googleusercontent.com/LZMvu4Uh6hlTMMN4lXncpG5Pl1yEm5A90QCK9BFFHrKogTsNr1PAWKpJ0su8E4BmXMOdKMzH3jk2BGZJcqrSGZ1AFOK40R6D9QHkBuhtEqgI=s0)

Dimensions and padding for a flexible app bar of large size

---

## Baseline app bars

<!-- sources: specs (single-source) -->

M3 Expressive no longer suggests using **medium** or **large** app bars. Instead, employ **medium flexible** and **large flexible** app bars.

![4 elements of medium and large app bars.](https://lh3.googleusercontent.com/spB1ibTSmb0Q0vxy5WCz5hWULWcRYZTwf1gzkHBzBAOOx1kjBmF9_rN3rFooHw8wbZdYdo2piv_rickk6jDEeIefd5ZOWM6Gq7kaaLqNRZib=s0)

1. Container
2. Leading button
3. Trailing icons
4. Headline

### Tokens & specs

Use the menu of the table to pick a token set for display. Medium, large, and previous baseline token sets categorize the baseline app bar token sets. [Read more on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

#### App bar - Size - Medium (baseline)

| Name | Token | Value |
| --- | --- | --- |
| App bar medium container height | md.comp.app-bar.medium.container.height | 112dp |
| App bar medium title font | md.comp.app-bar.medium.title.font | md.sys.typescale.headline-small |
| App bar medium icon button size | md.comp.app-bar.medium.icon.size | 24dp |
| App bar medium subtitle font | md.comp.app-bar.medium.subtitle.font | md.sys.typescale.label-large |

---

#### App bar - Size - Large (baseline)

| Name | Token | Value |
| --- | --- | --- |
| App bar large container height | md.comp.app-bar.large.container.height | 152dp |
| App bar large title font | md.comp.app-bar.large.title.font | md.sys.typescale.headline-medium |
| App bar large icon button size | md.comp.app-bar.large.icon.size | 24dp |
| App bar large subtitle font | md.comp.app-bar.large.subtitle.font | md.sys.typescale.title-medium |

---

#### [Deprecated] Top app bar - Small

---

#### [Deprecated] Top app bar - Medium

---

#### [Deprecated] Top app bar - Large

---

### Color

Design tokens are used to apply color values. This requires designers to utilize values linked to tokens. During development, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![4 color roles of the medium top app bar in light and dark scheme.](https://lh3.googleusercontent.com/a4e5waYXECuiUcxK2FX7nimSG7veFWYYiISRWkojPDXodUOqnLT2npaBpJhmc1AUBfOr9G3hcZ4TmUi9jLCRUdP0IqDw5pTdSCFYgc-zXcs=s0)

1. Surface
2. On surface
3. On surface
4. On surface variant

### Measurements

#### Medium app bar

![Diagram of medium app bar padding and size measurements.](https://lh3.googleusercontent.com/iJPK4tOaZD9dNaqh6nZnimQR2kRKofGNS-fhCmjPY4mo8cyDKbIJg5nY8Osnxa7EVzTNNSIkA_3OqGAYWX8FJbOMxCThqTI6CocN1Ltci4sSaA=s0)

Dimensions and padding for the Medium app bar

#### Large app bar

![Diagram of large app bar padding and size measurements.](https://lh3.googleusercontent.com/JaHOGKnlXOrSArCuG_UGfPN8Muth2rZ_WwBu0ZlvUPFvU8HdVdkDWZoz1M3pm1GB7vw8o_IUE-So65otchOt2cHBpzKsOJTdm2N5uw2aBc-A=s0)

Dimensions and padding for the Large app bar

## Color

<!-- sources: specs, accessibility (multi-source) -->

Design tokens are used to implement color values, meaning designers use values linked to tokens and developers use tokens that point to values [Read more about design tokens](https://m3.material.io/m3/pages/design-tokens/overview).

Every app bar utilizes identical color roles, and the container shifts to **surface container** during a scroll. For search app bars, it is recommended to use default color roles:

- Search label: **on surface variant**
- Search container: **surface container**

To keep visual contrast high on dark backgrounds, the **surface bright** role may be used for search bar containers. When using custom color roles instead of defaults, ensure the container and text maintain a contrast of 3:1 for readability.

![4 color roles of the leading edge app bar in light and dark scheme.](https://lh3.googleusercontent.com/xpRALH4p7nwRTCrQbJRWXJjjKyr6SI9Lcz7DShFjgvTK8Zsvl45I69Y-m1OfJcWkp9Cc3cOV4UyCqZzo60kRaRSgGeatz80PbrGnGv1DQpXO=s0)

1. Surface
2. On surface
3. On surface variant
4. On surface
5. On surface variant
6. Surface container (on scroll)

![4 color roles of the center-aligned app bar in light and dark scheme.](https://lh3.googleusercontent.com/VsxxC6080HgD_QsQ6TLzafi0UFXVHAU3R4k2NDE144aZQBU9CYNjEOCd7tPTV3ur_gcYzZJO3LezRLYaNLoPcQnYpyuyQyH-C8KLRv1eIC2C=s0)

1. Surface
2. On surface variant
3. On surface variant
4. On surface variant
5. Surface container
6. Surface container
7. Surface container highest

### Scroll states

![Color roles for app bars when flat and on scroll.](https://lh3.googleusercontent.com/tRaHBa-YYJoR3wAF4m6Sr9plFPu3juGtThHBYYsKPfs-6nHxwPrhg7vEpJfwSA6hfyjHrl6k4Tzh4Z6WC95kDllNp9Q5nYiRXO_KpYBKsrIqiQ=s0)

1. Flat
2. On scroll

![A search app bar with default dark text on a light container background.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlos5etv-06-do.png?alt=media)

![A search app bar with custom light text on a light container background.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlos65h6-07-dont.png?alt=media)

## Tokens

Moved to `app-bars.tokens.json`. The current rows are in `app-bars.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens app-bars`.

## Responsive

<!-- sources: guidelines (single-source) -->

An interface can adjust or react to circumstances like usage, device, and the user through adaptive design. [Learn more about adaptive design](https://m3.material.io/m3/pages/layout-overview/adaptive-design)

### Resizing

The app bar container adjusts its width based on the device or view width.

The window width must be covered 100% by it at all times.

[Video: The app bar’s container responds to always fill the window width](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlp67nmz-GM3%20-%20Top%20App-Bar%20-%20Responsive%20-%201P%20-%20v01.mp4?alt=media)

When the app bar is resized, actions located on the trailing edge might move into an overflow menu during smaller breakpoints.

When sizes increase, these actions reappear.

[Video: Actions at the trailing edge collapse into an overflow menu](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmaco62fo-GM3_Adaptive_AppBar_Guidelines_25_IA_V01.mp4?alt=media)

Until it hits 312dp, the search app bar search container must occupy 100% of the area separating trailing and leading app bar components. After that, it should expand to cover only 50% of that region.

[Video: The search field adapts to the amount of space between other elements in the app bar](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlp6cznn-GM3%20-%20App-bar%20-%20Guidelines_31%20-%20IA%20-%20v05.mp4?alt=media)

### Presentation

By positioning component layouts relative to the trailing and leading boundaries of the container, the app bar provides native support for right-to-left (RTL) languages.

Consequently, for RTL languages, the app bar layout is flipped.

![App bar in RTL with Hebrew text.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlp6doc5-32.png?alt=media)

For languages that read from right to left (RTL), the app bar layout is flipped.

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must enable users to perform these actions:

- Recognize the page they are on
- Perform tasks or move to another page
- Keep app bar actions available during content scrolling

### Interaction & style

#### Touch

A touch ripple manifests to provide interaction feedback upon tapping an icon button.

[Video: Touch: Tap](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlosdik1-GM3%20-%20App-bar%20-%20Accessibility%2001%20-%20IA%20-%20v01.mp4?alt=media)

#### Cursor

A visual signal is given to users via the hover state during a hover event to indicate that an element can be interacted with.

A ripple shows up to provide feedback whenever the component is clicked, regardless of whether it is inactive or active.

[Video: Cursor: Hover, Click](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlosc4c9-GM3%20-%20App-bar%20-%20Accessibility%20-%2002%20-%20IA%20-%20v01.mp4?alt=media)

#### Keyboard or switch

A focus indicator is displayed to signal that an action is possible when moving to an interactive element.

An action occurs after the element has been selected.

[Video: Interactive elements should have focus rings](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlosad0z-GM3%20-%20App-bar%20-%20Accessibility%20-%2003%20-%20IA%20-%20v01.mp4?alt=media)

#### Initial focus

Because the leading button is the app bar's primary interactive part, focus must start there.

![The tab button is used to navigate from the first button to the second button in the app bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlos7r6g-04.png?alt=media)

Employ Tabs for moving between interactive elements

![The space or enter button activates the second action.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlos8gq8-05.png?alt=media)

Trigger actions by pressing Enter or Space

### Keyboard navigation

| Keys           | Actions                                              |
| -------------- | ---------------------------------------------------- |
| Tab            | Shift focus toward the following interactive element |
| Space or Enter | Trigger the element that has focus                   |

### Labeling elements

Match the title's content with its accessibility label. To help users identify the current page or displayed information, you can include extra context in the accessibility label if necessary.

The role of the component is announced by screen readers after the UI text.

![The headline has accessibility role “Title”.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlos1na5-08.png?alt=media)

Additional context and the UI text of an app bar may both be included in its accessibility label

Follow the [accessibility guidelines](https://m3.material.io/m3/pages/icon-buttons/accessibility) when labeling icon buttons.

![The app bar icon button has the accessibility role “Button”.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlos0avb-09.png?alt=media)

Ensure an icon button has a distinct label for its function, such as "View on map"

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Color: Updated color associations and support for dynamic color
- On scroll: A color fill provides distinction from content rather than a drop shadow
- Typography: Increased default text size
- Layout: Reduced default height

![M2 top app bar with elevation to separate it from main content.](https://lh3.googleusercontent.com/cBekWt7xDa8xEu5XXaem1OHo1sbSYkWtpPf8V_6QeBgGzxia-Ba6WoZDfUkaUvywiflh3J89oatLV3Zpqv4DupaDfVyy41vXxkxpDAnEqvaGtw=s0)

M2: A drop shadow and elevation lift the top app bar if there is content below it

![M3 app bar with subtle color difference from main content.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlkui2vk-07.png?alt=media)

M3: A color fill overlay distinguishes the app bar and the underlying content during scrolling

