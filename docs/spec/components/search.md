---
name: search
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in search.rewrites.json
sources:
  - page: components/search/overview.md
    url: https://m3.material.io/components/search/overview
    lastmod: 2026-07-27
  - page: components/search/guidelines.md
    url: https://m3.material.io/components/search/guidelines
    lastmod: 2026-07-27
  - page: components/search/specs.md
    url: https://m3.material.io/components/search/specs
    lastmod: 2026-07-27
  - page: components/search/accessibility.md
    url: https://m3.material.io/components/search/accessibility
    lastmod: 2026-07-27
---

# Search

Sources: [Overview](https://m3.material.io/components/search/overview) · [Guidelines](https://m3.material.io/components/search/guidelines) · [Specs](https://m3.material.io/components/search/specs) · [Accessibility](https://m3.material.io/components/search/accessibility)

Contents:

- Overview
- Availability & resources
- M3 Expressive update
- Variants
- Anatomy
- Usage
- Configurations
- Placement
- Behavior
- Measurements
- Color
- Tokens
- Interaction states
- Responsive
- Accessibility
- M2 to M3 differences

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Users can input a phrase or keyword via Search to find pertinent data

- Employ search to move through a product via queries
- A search bar may feature a search icon at the start, hinted search text, and some trailing icons
- While a user is typing, search might show suggested phrases or keywords
- Results or search suggestions are shown in a list by a search bar
- To offer a global, prominent entry-point, utilize a search app bar

[Video: When inputting text, search suggestions or results appear below the search bar](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlb0x4f4-GM3%20-%20Search%20Bar%20-%20Overview%2001%20-v2.mp4?alt=media)

[Video: When focused, a search bar can show a list of search suggestions. As text is entered, search results appear.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfkefwf-GM3%20-%20Search%20Bar%20-%20Guidelines%2001%20-%20v02.mp4?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/Search.md) | Available |
|  | Android Views (MDC-Android): Expressive | Unavailable |
|  | [Flutter](https://api.flutter.dev/flutter/material/SearchBar-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/search-bar) | Available |
|  | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#SearchBar(androidx.compose.material3.SearchBarState,kotlin.Function0,androidx.compose.ui.Modifier,androidx.compose.ui.graphics.Shape,androidx.compose.material3.SearchBarColors,androidx.compose.ui.unit.Dp,androidx.compose.ui.unit.Dp)>) | Available |
|  | Web | Unavailable |
|  | Web: Expressive | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

A fresh look, updated animation, and increased versatility for trailing icons define the new Search. [Further details about M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

**February 2025**

Naming

- **search** is the current combined name for search view and search bar

Configurations

- Visuals: Search may be split or kept together (suggested)
- Grouping of results is possible via gaps

Motion

- When in focus, the search bar expands in width

Supported platforms:

- [Jetpack Compose](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#SearchBar(androidx.compose.material3.SearchBarState,kotlin.Function0,androidx.compose.ui.Modifier,androidx.compose.ui.graphics.Shape,androidx.compose.material3.SearchBarColors,androidx.compose.ui.unit.Dp,androidx.compose.ui.unit.Dp)>)

[Video: The contained search style features a persistent, filled search container](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlb19j2i-GM3%20-%20Search%20Bar%20-%20Overview%2002%20-v2.mp4?alt=media)

## Variants

<!-- sources: specs (single-source) -->

[Video: When a person executes a search, results appear in a list below the search bar](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmm28azl5-GM3%20-%20Search%20Bar%20-%20Specs%2001%20-%203P%20-%20v02.mp4?alt=media)

| Variant | M3        | M3 Expressive |
| ------- | --------- | ------------- |
| Search  | Available | Available     |

## Anatomy

<!-- sources: guidelines, specs (multi-source) -->

![6 elements of search.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlgr3p93-11.png?alt=media)

1. Search bar container
2. Leading icon
3. Supporting text
4. Avatar or trailing icon (optional)
5. Input text
6. Container for search suggestions or results

### Search bar container

For the contained style, the search bar container does not alter its shape when transitioning between focused and unfocused states. Do not modify how the container behaves. Use these margins for the container:

- Unfocused: 24dp
- Focused: 12dp

A divider is used to split the results from the search bar within the divided (baseline) style.

![Side-by-side comparison of a search container in unfocused and focused states.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfmu14l-13.png?alt=media)

Rounded corners are always present on Search bar containers

#### Container color

The **surface container high** color role is utilized by Search bars. To maintain distinct contrast, this role is employed whenever a tonal **surface** color or white serves as the screen background.

![2 mobile UIs show search bars on white and tonal backgrounds.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfmvyj4-14.png?alt=media)

To ensure distinct contrast, surface container high is utilized by Search bars

Do not place a **surface container high** hue atop a **surface container** backdrop. Such a choice might make the search bar merge with the background, hindering visibility. For sufficient contrast, select surface container roles separated by more than one step.

![A “surface container high” search bar on a “surface container” background.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfn371r-15.png?alt=media)

exclamation Caution Applying a surface container high hue over a surface container backdrop lowers contrast, which could impact accessibility

### Icons & icon buttons

#### Leading icons

Either of these should be on the search bar's leading side:

- An icon button used for navigation, like an arrow or menu
- A search icon that is non-functional

![A search bar on a tablet screen contains a non-functional search icon and a trailing avatar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfn8hr6-16.png?alt=media)

A non-functional search icon may be inside a search bar

#### Trailing icons

One or two icon buttons or icons should be placed at the end of a search bar. These trailing actions may consist of:

- Other search methods, including voice search
- A distinct top-level operation, for example profile or current location
- An overflow menu
- A search icon for decoration

![A search bar with 2 trailing icon buttons: a microphone and an overflow menu.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfnb1td-17.png?alt=media)

Limit trailing icons to no more than two

![A search bar with a trailing microphone icon and avatar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfncrm8-18.png?alt=media)

Pair an avatar and at most one additional trailing icon button

![Focused search with a trailing x icon to clear input text.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfndiyw-19-VQA.png?alt=media)

An optional clear icon may appear in focused search to delete the entered text

### Text

#### Hinted search text

Give a brief summary regarding what users are able to find, such as **Search replies** or **Search your messages** .

#### Input text

Input text takes the place of hinted text once a user begins typing.

[Video: Hinted search text is replaced when a search query is entered](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfngra0-GM3%20-%20Search%20Bar%20-%20Guidelines%2020%20-%20v02.mp4?alt=media)

A search bar and a space for results and suggestions make up Search. Initially, this container holds nothing. To populate it, employ the list component. For the divided (baseline) style, a divider is placed between the results and the search bar.

![6 elements of search.](https://lh3.googleusercontent.com/nfgJlo7RsO4mElkJBSEo5E2yo1OPaLlu6o9PxA4lLhre5XuuiXAOj1LsjVPDk01MysoC5dasvtMXqSDJHFc1w6tycmubcpzPTA9uqm9hi-_z=s0)

1. Search bar container
2. Leading icon
3. Supporting text
4. Trailing icon and avatar (optional)
5. Input text
6. Container for search suggestions or results

### Examples

1. Including an avatar
2. Featuring a single trailing icon button
3. Featuring two trailing icon buttons
4. Including both an avatar and a trailing icon button

![4 search bars with different trailing elements.](https://lh3.googleusercontent.com/4DOSj_PCy0dVTh_Mwwa-JmNfmmABObXarzG6mlKcjL7V1kdeh9_yrI9kQM5t1UhpsVOtc4bIq7mUwNYh2F50RDyInwgspspdrk-OHnd3lg=s0)

## Usage

<!-- sources: guidelines (single-source) -->

Users can locate data rapidly via search. For applications containing numerous elements, like messages or files, implement search to assist with organization.

![Mobile UI shows a search bar at the top of a message inbox.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfkhcoi-02.png?alt=media)

Users can locate data within expansive mail or message folders using Search

### Different ways to search

Depending on what a product requires, the search entry point must be simple to locate:

- Search bar : Employ for finding items within a particular screen, such as **Search your messages**
- Search app bar : Select this version of the app bar if search serves as the chief, universal utility
- Search icon button : Apply when search acts as a subordinate task or is not the central priority

![A mobile app with a search bar below the page title.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfkodgz-03.png?alt=media)

Place a search bar underneath a title for searching particular content

![A mobile app with a search app bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfkpcee-04.png?alt=media)

Employ a persistent search app bar, built within an app bar, to enable global search

![A mobile app with a magnifying glass icon on the leading side of the app bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfkq5y2-05.png?alt=media)

Employ a search icon button if search serves as a secondary action

### Focused search

Focused search is launched once a search entry point is picked.

- Before any text is typed, search suggestions may be displayed
- While a user types or once a search is performed, search results can be shown
- When search has focus, each element keeps its particular interaction state

[Further details regarding search states](https://m3.material.io/m3/pages/search/specs#65c58b10-4569-43d6-9c11-64a5b02f3099)

![Focused search with a list of suggestions on a mobile screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfkz1fo-06.png?alt=media)

A search bar grows when it has focus, displaying a list of results or search suggestions.

A navigation bar can lead to a separate destination for focused search when searching serves as the main action.

![Focused search on a mobile screen with a list of suggested contacts.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfkth1m-07.png?alt=media)

A navigation bar item selection can lead to focused search, which may function as an independent destination.

### Search suggestions & results

By default, a list component displays both results and search suggestions. To assist users in locating data rapidly, you might include context and diversity, including:

- Icons at the start that pertain to suggestions
- Labels for categories, such as **Recent** , **Contacts** , or **Suggestions**
- High-priority elements or Avatars
- Chips for filtering to refine the results

![Search with suggestions organized in a column, ending with a row of 5 contact avatars with names.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlflqra9-09.png?alt=media)

Place important elements, such as avatars, within search results or suggestions

### Gaps

Divide groups of results or suggestions by employing gaps. [Further details about list gaps](https://m3.material.io/m3/pages/lists/guidelines#9e96fd72-5bf3-49df-9baf-e025dcca344d)

![A gap separates the location and calendar list items from people and pets avatars.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfm1yld-10.png?alt=media)

Employ a gap for dividing list items into separate clusters

## Configurations

<!-- sources: specs (single-source) -->

### Style

Two different styles exist for Search:

- Contained: Features a bold appearance. A filled container is employed to distinguish the search bar from results or a list of suggestions
- Divided ( baseline ): Lacks current flexibility, motion, or visual style

![An email inbox search bar in a contained style.](https://lh3.googleusercontent.com/mZviJwGIZh_IpUNqJc4qSUDOLFrmDTpbjX_bufkF90qso_IE6fyfgB1e2VmG5N_E6Picjiw05l7vRqKShb46NyHV0Od2WHuqcVP4my2v5YBZ=s0)

A rounded shape, a filled container that lasts, and expressive motion define the contained style

![An email inbox search bar in a divided style.](https://lh3.googleusercontent.com/sA1JTXVXpg8LWSsXFxuxTShN08cJnxWigVkMDRzrHVQT6XnlvmPuvbVrmmeMZ7ZgDpNyRgv6T-zOjMh798bEXeoj0QjURzBE5oSimBCuYgSq4w=s0)

A divider is employed in the divided (baseline) style to isolate results and suggestions from the search bar

### Layout

You can choose between docked or full-screen layouts for the customizable lists where search results and suggestions are shown. [Further details about search layouts](https://m3.material.io/m3/pages/search/guidelines#4f6c921c-795f-4e06-9b12-27ae7d502adb)

![Full-screen search results with a search bar in the contained style.](https://lh3.googleusercontent.com/UN8OMCnrmxaASc6CRHtAONOcdeZf71JD03xLHV9sDt8-A6pMWEWH2DxRbjhxM7M8_IE2H7_w8mtdqqE56eamgN0CzGxQ-qpBH7UXsaOKE0c9-g=s0)

Contained style for a full-screen layout

![Docked search results with a search bar in the contained style.](https://lh3.googleusercontent.com/SlF8qBuCFFB-x7eQOBSJ6O2BgEmepkVWMQvU1b0gtBUdISdyG2QJbz0MeS6HPrO49nL_AZQaOil5-Rw8_SpIGMGHqioZRMJVOnwocdxXQQiamg=s0)

Contained style for the Docked layout

![Full-screen search results with a search bar in the divided style.](https://lh3.googleusercontent.com/xcvU3lGYJQELKKllc3w1uW68diJE9YJPeiCtbZM8tC9Gzg0qg5TBBzjEiFkl8hYOWcik2XUQfgqpeXvX6hXmHX_oA5_PSHLKNeRZJT3i2NU=s0)

Divided style for a full-screen layout

![Docked search results with a search bar in the divided style.](https://lh3.googleusercontent.com/4FjOzW97D9JP3Mvu2GyfQ-PQhbAvpQRPjPjsqj3iM_125CTJgfv8X_u-qeSu4ti3i7ytSIZf4Crkoz5drPm10WS22uGld5GwXbFUhPKPLb1n=s0)

Divided style for the Docked layout

| Category | Configuration       | M3        | M3 Expressive                   |
| -------- | ------------------- | --------- | ------------------------------- |
| Style    | Contained           | --        | Available                       |
|          | Divided             | Available | Not recommended. Use contained. |
| Layout   | Docked, full-screen | Available | Available                       |

## Placement

<!-- sources: guidelines (single-source) -->

To ensure it stays easy to find and reach, a search bar is usually positioned at the screen's top. Depending on if search serves as a main product goal or a supporting task, its placement varies.

![Mobile UI with a search bar directly below a Settings headline.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfmbc2s-21.png?alt=media)

A page may feature a search bar as its main center of attention

![Mobile UI with a search bar centered at the top of the screen, above a row of Favorites avatars.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfmc255-22.png?alt=media)

Typically, position Search bars above the content

![A photos app with a search icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfmcmiv-23.png?alt=media)

A secondary action may be Search

### Focused search layouts

A list of results and search suggestions shows up under the search bar during focus. Two layout options exist:

- **Docked** displays a list underneath the search bar, while a scrim hides the primary content
- **Full-screen** grows to occupy the entire screen

[Further details regarding adaptive design](https://m3.material.io/m3/pages/search/guidelines#eb45ccc4-d1b5-4ea1-bee5-ea1c3d1c5436)

![Tablet UI shows a list of search results docked below the search bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfmf49n-08.png?alt=media)

A tablet showing a docked layout

![Mobile UI shows a list of search results filling the screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfmg7bg-07.png?alt=media)

Mobile device full-screen layout

## Behavior

<!-- sources: guidelines (single-source) -->

### Focused search

Once a search bar is picked, the search state is focused and is able to:

- Display past recommendations prior to input
- Present results or suggestions while a user types
- Delay the appearance of results or suggestions until the search is submitted

Focus is removed, any results or suggestions are cleared, and the search bar reverts to its initial condition when the **back** icon is used.

[Video: When focused, a list of search suggestions can appear](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlgr7r58-GM3%20-%20Search%20Bar%20-%20Guidelines%2027%20-%20v02.mp4?alt=media)

[Video: Focus is released when the back icon is selected](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlgr95m2-GM3%20-%20Search%20Bar%20-%20Guidelines%2030%20-%20v01.mp4?alt=media)

### Scroll

A search bar may, based on requirements, do the following:

- Vanish as content moves, but return once a user starts scrolling up
- Stay locked at the screen top

[Video: A search bar can scroll up with content, then reappear when a person scrolls down](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlgrahif-GM3%20-%20Search%20Bar%20-%20Guidelines%2029%20-%20v01.mp4?alt=media)

### Search results

A user may perform a search by:

- Input a search term and hit **Enter**
- Pick a result or suggestion instead of performing a search

A list of search results is shown under the bar and scrolls behind it. To ensure accessibility, a visible sign—such as a **Results** label or a search icon—must indicate that content is being searched when search is focused. [Further details on search accessibility](https://m3.material.io/m3/pages/search/accessibility/)

![“Peanut” is the entered search query and the first suggestion in the list.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlgrceqs-32.png?alt=media)

Display search findings using a tidy, condensed list, featuring a marker similar to Quick results

The input text must stay seen, though it should lose focus, once search results are requested.

[Video: Search suggestions and results display in a list, and the input text remains visible](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlgrdhl9-GM3%20-%20Search%20Bar%20-%20Guidelines%2033%20-%20v02.mp4?alt=media)

### Predictive back

A user can perform a left or right swipe during search via [predictive back](https://github.com/material-components/material-components-android/blob/master/docs/foundations/PredictiveBack.md) on Android.

- To indicate that the full-screen layout is shrinking, Search separates from the border of the screen
- A preview shows the screen that came before

[Further advice on predictive back design](https://developer.android.com/guide/navigation/custom-back/predictive-back-gesture)

[Video: The search surface and content scale back in the direction of the gesture](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlgrejsr-GM3%20-%20Search%20Bar%20-%20Guidelines%2034%20-%20v02.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

### Search bar

![Search bar with leading and trailing icon size and padding measurements.](https://lh3.googleusercontent.com/mGptx_4JUwLVcbHz93O72eFnZN6uaFTxfpTyUe7VfjOxvJQn0kew6pVVDeiAeV4S5rWjZ0xQR-RsZMNC_1ZPJIYVvSeqIh18hIMxI9NpJQ4=s0)

Dimensions for the trailing and leading icons of a search bar that is unfocused

![Search bar with trailing avatar size and padding measurements.](https://lh3.googleusercontent.com/dURHAt9JC2YGWnXNGRK34cv-wK4xrn9GhPUNnWdQ3ZcgzjMRuwGi5KNwpFaWn19j7Nls-mp9PTDF79hTW8gbm_201W-ZYWlQ1nrpTHCtT6kG=s0)

Avatar dimensions for a search bar that is unfocused

When focused, the search bar in M3 Expressive grows. Its margins shift from 24dp to 12dp.

![Unfocused search bar margins of 24dp.](https://lh3.googleusercontent.com/OfNDMCVyfuBJXmI9HLNp26jlV-aQMKAawCfhfzbzlt-wYn0lR4BxkbXOVbiEP6I2tgz0HFbjC2SY5qvbZ3flpPLc4Ad6I8VdNoZbdvc2rZQ=s0)

Margin sizes for unfocused search bar

![Focused search bar margins of 12dp.](https://lh3.googleusercontent.com/R4k1-IGNQH3zamzgc2laHGU70E3SDajTXtksf4eWJIQO7gmrwoj9PCGHzqhrOju-IKtpdeoOCRi7WqJ5_xLvnUgtneP1ve8Wdj-lFQ5O74An=s0)

Search bar focus margins

| Element | Attribute | Value |
| --- | --- | --- |
| Container | Width | Min: 360dp, max: 720dp |
|  | Height | 56dp |
|  | Label alignment | Start-aligned |
|  | Leading padding | Unfocused: 24dp, focused: 12dp |
|  | Trailing padding | Unfocused: 24dp, focused: 12dp |
|  | Leading icon and label padding (from tap target) | 4dp |
|  | Label and trailing icon padding (from tap target) | 4dp |
| Avatar | Size | 30dp |

### Focused search

#### Contained style

![Full-screen layout size and padding measurements in contained style.](https://lh3.googleusercontent.com/b0xykJB3s1NEcZz6gQP37YfP-r6S3fbfqNKJaY-XbWy2AyoWViOPlmHhW6Lq6b4IbhmcDYAQJHonH59HvnDeIUdeXeMjIUdoWKNxbjQpN6xk=s0)

Dimensions and padding for the contained style of full-screen search

![Docked layout size and padding measurements in contained style.](https://lh3.googleusercontent.com/5Hst6KPsjyxhxQTptCBbkRahderHldeKa_33ucNVW9xZ9svHkx9eBhbhDKYR656D5DkvhdfdMIPhs5L9gWqq2yfEjn_AQvTQQg5Q2Y5WHhJ1=s0)

Dimensions and padding for the contained style of docked search

| Element | Attribute | Value |
| --- | --- | --- |
| Full-screen container | Width | Full width |
|  | Height | Full height |
| Docked container | Width | Min: 360dp, max: 720dp |
|  | Height | Min: 240dp, max: 2/3 of screen height |
| Search bar container | Height | 56dp |
|  | Label alignment | Start-aligned |
|  | Leading padding | 16dp |
|  | Trailing padding | 16dp |
|  | Leading icon and label padding (from tap target) | 4dp |
|  | Leading icon and label padding (from tap target) | 4dp |

#### Divided style

![Full-screen layout size and padding measurements in divided style.](https://lh3.googleusercontent.com/RhpQaBUaokljf6Qv0Pb6sUHofotzoGbLGs7O74snG2B9yjauRk1iv6JFhmSRsHNdUu3nacOIuEmi0RoGtRGrjv8cs9IT5uFzr30IZDU7kge9vw=s0)

Divided style dimensions and full-screen search padding values

![Docked layout size and padding measurements in divided style.](https://lh3.googleusercontent.com/52yDW7vsdT_ythER_zFPD7eAyH2K5BvU_V9fB4COC5khSNA81CffErRCuS1kxNZkIfPYCWceEYxrnu07HijSkwnq5sIb-oMGHk_PUOu88t4=s0)

Divided style dimensions and padding for docked search

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This requires designers to utilize color values linked to tokens. During implementation, a token serves as the color value by pointing to a specific value.

### Full-screen layout

![6 full-screen search color roles in light and dark themes.](https://lh3.googleusercontent.com/GAGCWflTpnmoM0DwwKy1v0DdcEY5uW2zCwZpY8CaR61iuDKk3E7JY7yVPwx3ukkfq4B7qyOQOLInW7c7dRgKHXbbovgH_1bU5kc7pTZHwihLkg=s0)

1. Surface container low
2. On surface variant
3. On surface variant
4. Surface container high
5. On surface variant
6. On surface

### Docked layout

![6 docked search color roles in light and dark themes.](https://lh3.googleusercontent.com/nq53ckQlKsYuKPXvcEYzyrhQ7Fevp-zkK7TzePU0X7GjTIveyJLPIHzZrZ3ejyWOGKASNBS7Ir8_si6O61ubAWXRj8r_zYZNHNNpFK5JLTpGWQ=s0)

1. Surface container high
2. On surface variant
3. On surface variant
4. Surface container high
5. On surface variant
6. On surface

## Tokens

Moved to `search.tokens.json`. The current rows are in `search.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens search`.

## Interaction states

<!-- sources: specs (single-source) -->

To convey the current condition of an interactive element or component, visual representations called states are employed. Within [focused search](https://m3.material.io/m3/pages/search/guidelines#a9b2df31-8561-4326-82cd-41ed6532b765), each element keeps its particular interaction state. [Read further regarding interaction states](https://m3.material.io/m3/pages/interaction-states/overview)

### Search bar

![4 search bar states in light and dark mode.](https://lh3.googleusercontent.com/YhREfAtX7rK4eHN7NEAdJA3S1VPgesRkPzepAVAMJWT7aA0MSV9dxw8A248GG0PwSTS8FjyLqzorX8U4wiSSaFgvjC3mwqVRAW48XjyvexXNnA=s0)

1. Enabled
2. Hovered
3. Focused
4. Pressed (ripple)

### Search suggestions & results

A container for results and suggestions is part of Search. Initially, this container contains nothing. To insert content, employ the list component.

![4 search result states in light and dark mode.](https://lh3.googleusercontent.com/r1ddmkgjt_KkZZC-S8XGOaYfxyTvkqH_xLNf6MgWq89lOToWeBm5mEo8Kz2QhMxh3H_FOF_EjatnziEymAHu_ieaLrNcWfVEHkaM3AtgfOvZGQ=s0)

1. Enabled
2. Hovered
3. Focused
4. Pressed (ripple)

## Responsive

<!-- sources: guidelines (single-source) -->

The placement and orientation of the search bar must adjust based on the layout, remaining near the content being searched. Typically, a search bar ought to:

- Remain within the pane while adjusting its width
- As the parent container changes size, inner components stay fixed to the right and left

[Further details regarding layout application](https://m3.material.io/m3/pages/layout-overview/)

[Video: Keep the search bar close to the content a person can search](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfnplfk-GM3%20-%20Search%20Bar%20-%20Guidelines%2024%20-%20v01.mp4?alt=media)

### Focused search

Search may toggle between displaying results or suggestions while focused in a:

- **Docked layout** : Ideal when windows are expanded or medium
- **Full-screen layout** : Standard for compact breakpoints

[Further details regarding search layouts](https://m3.material.io/m3/pages/search/specs#fc12e839-f356-4f48-9bd5-0ed210565bfe)

![Search suggestions in docked and full screen layouts.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfnv4wh-25.png?alt=media)

1. Large screens utilize a docked layout
2. Compact screens use a full-screen layout by default

When windows expand to larger breakpoints, search results or suggestions must transition from a full-screen layout to a docked one.

[Video: Search suggestions and results should adapt to fit different window sizes](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlfo0cyf-GM3%20-%20Search%20Bar%20-%20Guidelines%2026%20-%20v02.mp4?alt=media)

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must enable users to:

- Go to a search bar and set focus
- See the persistent label or hinted search text
- Type text to perform a search
- Engage with results and a list of search suggestions
- Remove the entered text

### Interaction & style

#### Autosuggest

The screen reader needs to notify users when results and search suggestions show up. This informs them that they can now select items from the list.

![Hinted search text and autocomplete results on a mobile screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlgrjdxa-01.png?alt=media)

Screen readers must notify users about Autocomplete results

### Initial focus

The first interactive element receives focus first. Frequently, this is a text field or a leading icon button. A leading icon button typically triggers a navigation component or starts a search immediately.

![Search bar with a focused leading icon. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlgrkpb6-02.png?alt=media)

A leading icon may receive the first focus

![Search bar with no leading icon. The text field is focused.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlgrl9ca-03.png?alt=media)

The text field receives focus when a leading icon is absent

### Keyboard navigation

| Keys               | Actions                                      |
| ------------------ | -------------------------------------------- |
| Tab or Shift + Tab | Move through elements that are interactive   |
| Space or Enter     | Enable the search text field to allow typing |
| Arrows             | Move through the list of search results      |

### Labeling elements

For the accessibility label of the search bar, employ the hinted search text. The input field requires this role:

- Android: **Text field**
- iOS: **Search field**

![Search bar with “Label: Search messages” and “Role: Text field”.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlgrql4p-04.png?alt=media)

Ensure the hinted search text is identical to the accessibility label

Follow the [accessibility guidance](https://m3.material.io/m3/pages/icon-buttons/accessibility) when providing labels for trailing and leading icon buttons.

![A search bar with accessibility labels for its leading icon button and trailing avatar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlgrt6xt-05.png?alt=media)

Apply labels to icon buttons

The list component is utilized for results and search suggestions. These results are identified as a list by screen readers. Adhere to the [list accessibility guidelines](https://m3.material.io/m3/pages/lists/accessibility) when creating accessibility labels.

![A search bar on mobile, showing search results in a list.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlgrwf25-06.png?alt=media)

Lists are utilized to generate results and suggestions for Search

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Color: Dynamic color support and updated color mappings
- Elevation: Default settings feature no shadow and reduced elevation
- Name: The open search bar was previously called Search
- Variants: Search components have two official versions: search view and search bar

![M2 open search bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlb1gn7s-04.png?alt=media)

Search bars in M2 featured square shapes and elevation

![M3 search bar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlb1hcrs-05.png?alt=media)

Dynamic color is supported by M3 search bars, which feature a tonal surface and rounded edges
