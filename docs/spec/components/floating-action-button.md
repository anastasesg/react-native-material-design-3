---
name: floating-action-button
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in floating-action-button.rewrites.json
sources:
  - page: components/floating-action-button/overview.md
    url: https://m3.material.io/components/floating-action-button/overview
    lastmod: 2026-07-27
  - page: components/floating-action-button/guidelines.md
    url: https://m3.material.io/components/floating-action-button/guidelines
    lastmod: 2026-07-27
  - page: components/floating-action-button/specs.md
    url: https://m3.material.io/components/floating-action-button/specs
    lastmod: 2026-07-27
  - page: components/floating-action-button/accessibility.md
    url: https://m3.material.io/components/floating-action-button/accessibility
    lastmod: 2026-07-27
---

# Floating action buttons (FABs)

Sources: [Overview](https://m3.material.io/components/floating-action-button/overview) · [Guidelines](https://m3.material.io/components/floating-action-button/guidelines) · [Specs](https://m3.material.io/components/floating-action-button/specs) · [Accessibility](https://m3.material.io/components/floating-action-button/accessibility)

Contents:

- Overview
- Availability & resources
- M3 Expressive update
- Variants
- Anatomy
- Usage
- Actions
- Configurations
- Behavior
- Measurements
- Color
- Tokens
- Interaction states
- Responsive
- Accessibility
- Focus
- Layout & position
- M2 to M3 differences
- Deprecated tokens

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Floating action buttons (FABs) assist users in performing primary tasks.

- Employ a FAB for the most significant or frequent action within a screen.
- Ensure the FAB icon is easily understood and clear.
- These components remain visible while content scrolls.
- There are three versions: FAB, medium FAB, and large FAB.
- FABs feature various sizes that adjust based on the breakpoint.

![The 3 sizes of floating action buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkap9gay-01.png?alt=media)

1. FAB
2. Medium FAB
3. Large FAB

![3 screens with various FAB sizes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkapod2e-01.png?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/FloatingActionButton-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/fab) | Available |
|  | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#FloatingActionButton(kotlin.Function0,androidx.compose.ui.Modifier,androidx.compose.ui.graphics.Shape,androidx.compose.ui.graphics.Color,androidx.compose.ui.graphics.Color,androidx.compose.material3.FloatingActionButtonElevation,androidx.compose.foundation.interaction.MutableInteractionSource,kotlin.Function0)>) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/FloatingActionButton.md) | Available |
|  | [Android Views (MDC-Android): Expressive](https://github.com/material-components/material-components-android/blob/master/docs/components/FloatingActionButton.md) | Available |
|  | [Web](https://github.com/material-components/material-web/blob/main/docs/components/fab.md) | Available |
|  | Web: Expressive | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

**May 2025**

Additional color choices and updated dimensions that align with the extended FAB are now available for the FAB. Using the small FAB is discouraged. [Further details regarding M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

Naming and variants:

- A **medium** FAB size was introduced
- Using the **Small** FAB size is discouraged now
- No changes were made to FAB and large FAB sizes
- Size, rather than color, determines FAB variants

Color:

- New tone color styles were introduced:
  - Primary
  - Secondary
  - Tertiary
- Current tonal color styles were given new names to align with token names:
  - **Primary container** instead of **Primary**
  - **Secondary container** instead of **Secondary**
  - **Tertiary container** instead of **Tertiary**
  - No changes were made to the values
- FABs using surface colors are now discouraged

![4 FABs showing the colors available after the expressive update.](https://lh3.googleusercontent.com/Kyq0kFrZiQkyIGco9EHQ5yzaPCDzbUydpq5bcHqcin1vLOhBpnqAeAW6D86dFvHrexhyJvo5jK0Brc4PwckWVOtXFqRcMhUA-h05047nERg=s0)

Colors and sizes for FABs are now revised

## Variants

<!-- sources: specs (single-source) -->

![An icon on the container of a FAB, medium FAB, and large FAB.](https://lh3.googleusercontent.com/CdTXXgPJ5XavoUEXtTKTczb0ENYt1VwreirVIJMyIYnwI6gFCYn1S4LCQyptGlF6EzKq9xL2hzPOQKv2RdKrhf6kTIj5vkcNY2u-VuQRqghs=s0)

1. FAB
2. Medium FAB
3. Large FAB

### Baseline variants

While the small FAB remains an option, it is not suggested anymore. [Go to baseline specs](https://m3.material.io/m3/pages/fab/specs#cd336045-e97d-4a6d-ac23-f778fa695e3c)

![An icon on the container of a small FAB.](https://lh3.googleusercontent.com/LVMfvx2rKsoVM1_1Pq9CQ8o0dDyfSQtfCxYgle_57GhDKX0oDkNepZr0yvyqmoI6mL-0QfWWfFkmVJV5RwLbJVGJ4YGXZBTcT9JW2-IPRQNpVg=s0)

1. Small FAB

| Variant    | M3        | M3 Expressive                        |
| ---------- | --------- | ------------------------------------ |
| FAB        | Available | Available                            |
| Medium FAB | --        | Available                            |
| Large FAB  | Available | Available                            |
| Small FAB  | Available | Not recommended., Use a larger size. |

## Anatomy

<!-- sources: guidelines, specs (multi-source) -->

![2 elements of a FAB.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkapv2og-12.png?alt=media)

1. Container
2. Icon

### Container

A square container usually holds the FAB. Elements like badges should not overlap this container. It is necessary for the container to maintain enough color contrast against its background surface.

![A bright colored FAB has high contrast with the background.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkaq0msf-13.png?alt=media)

The background must contrast with the color of a FAB container

### Icon

Ensure the FAB icon is easy to comprehend. For web products, a tooltip featuring an icon text label must appear when a FAB is hovered. Opt for a filled icon rather than an outlined icon. Avoid placing actions or notifications within a FAB if they already exist on the screen.

![4 FABs each with a simple icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkaq1779-14.png?alt=media)

✓ **Do:** Employ straightforward, easy-to-understand icons like edit, message, or add

![4 FABs each with an ambiguous icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkaq1wxv-15.png?alt=media)

✗ **Don’t:** Avoid employing ambiguous or vague icons for representing infrequent actions

![2 elements of the FAB.](https://lh3.googleusercontent.com/ANFTHcXuJZA9FSSl3I315pOU3UzwgUh_BZgfudPuvatQY4tLh2hREtb6ESAQZulQZBDe8iHcqQ548uZe2aJd2UGGv-8q2XXCBeGLdERRlXs=s0)

1. Container2. Icon

## Usage

<!-- sources: guidelines (single-source) -->

Place a FAB to highlight the primary screen operation; it stays atop all other elements. You can align the FAB to the right, center, or left. It may be situated inside the navigation bar or placed over it.

![A Compose FAB is positioned above a nav bar on a mobile email inbox.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkapp0w4-02.png?alt=media)

Dynamic color is available for FABs

Three different FAB sizes exist:

1. FAB
2. Medium FAB (most recommended)
3. Large FAB

Select a FAB size that fits the visual hierarchy of your design. Be aware: the small FAB is not suggested anymore.

![3 FAB sizes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkappjdx-03.png?alt=media)

1. FAB
2. Medium FAB
3. Large FAB

For compact windows containing multiple actions, the smallest FAB is ideal. In most cases, the medium FAB is suggested, performing optimally within medium and compact windows; employ it for key actions that require limited space. While a large FAB fits any window size when a primary action must be prominent and obvious, it is most appropriate for larger and expanded breakpoints to better attract focus.

![A medium FAB over an email app UI.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkapq84r-04.png?alt=media)

For most breakpoints, employ a medium FAB

![A large FAB over an email app UI.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkapqn1b-05.png?alt=media)

Select a large FAB if the main task should be emphasized

![A photo feed with no FAB.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkapr8x3-06-do.png?alt=media)

✓ **Do:** Avoid placing FABs on all screens, for instance if primary actions are shown by images

![A screen with 3 FABs makes it hard to tell what the primary action should be.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkaps2z9-07-don't.png?alt=media)

✗ **Don’t:** Avoid putting more than one FAB on any individual screen

On bigger displays, a FAB might change into an extended FAB, or it could shift to a FAB menu upon selection. Opt for a FAB menu if the FAB relates to numerous different actions.

[Further details regarding FAB menus](https://m3.material.io/m3/pages/fab-menu)

![A extended FAB saying “Share” with a less popular share icon.](https://lh3.googleusercontent.com/6gVz4SSpnVYq28cYhUlwX36JiaNZLx-0A1NhL4z0IUA-RwlUz5tsApAkIXx0RAVE780uol-6VkeZZq7jiXRPiGOzEUo_SGVtL7NG3ogNFwg=s0)

Employ the extended FAB if label text is required

![A FAB menu showing 3 actions related to sharing.](https://lh3.googleusercontent.com/YtrgWibQJDIheCADkeWKz14g7auX0_zMKtGJ8o45F48iJl9BvPomdwRJGi8bjtOnAH7gtd-8V5ki1gS2Qo-f172n73boNv3__OGeekLj-xg=s0)

Employ a FAB menu if the FAB has numerous associated action types.

## Actions

<!-- sources: guidelines (single-source) -->

Whether initiating a process that generates a fresh screen or activating a function within the existing one, a FAB is used. It highlights a key, additive task like:

- Create
- Favorite
- Share
- Start a process

![FABS for 12 common actions including, create, edit, and navigate.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkaptzjv-10.png?alt=media)

✓ **Do:** Employ FABs when triggering main, affirmative tasks

Do not employ a FAB to perform destructive or insignificant tasks, including:

- Trash or archive
- Errors or alerts
- Small jobs such as trimming text
- Toolbar-appropriate controls, such as those for font color or volume adjustment

![FABs for 18 minor or destructive actions, such as cut, trash, and volume.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkapug9u-11.png?alt=media)

✗ **Don’t:** Avoid employing FABs when actions are destructive, ambiguous, secondary, or overflow.

## Configurations

<!-- sources: specs (single-source) -->

To align with the real roles of colors, the **primary**, **secondary**, and **tertiary** set colors received new names: **primary container**, **secondary container**, and **tertiary container** during the expressive update. Fresh color styles for primary, secondary, and tertiary were developed to correspond with those roles. [Check the color styles section for more info](https://m3.material.io/m3/pages/fab/specs#67e71ec7-b520-405a-aa06-2decfa0b92a3)

| Category | Configuration | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Color | Primary container, secondary container, tertiary container | Available as primary, secondary, tertiary | Available |
|  | Primary. secondary, tertiary | -- | Available |

## Behavior

<!-- sources: guidelines (single-source) -->

### Appearing

A FAB grows from a middle spot as it animates into view. Its internal icon is also capable of animation. Although FABs must relate to the page's material, they do not stick to the content surface. Due to their high priority, FABs shift independently of other UI components. **Screen transitions** To start connected tasks, FABs may morph. The FAB needs to vanish and then return when the layout of a screen shifts. **Reappearance** Only bring back the FAB if the current screen makes it pertinent. If feasible, it should return to its original spot.

[Video: FAB animating on screen](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0e6834q-FAB-A.mp4?alt=media)

### Expanding

By employing a container transform transition pattern, the FAB is capable of adapting and expanding into various shapes. This applies to surfaces covering the whole screen or those integrated into the app structure. Additionally, the FAB may change into a FAB menu. [Further details about FAB menus](https://m3.material.io/m3/pages/fab-menu)

[Video: FABs can expand and adapt to any shape](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm1l6g0wn-FAB-B-1.mp4?alt=media)

### Scrolling

FABs do not move during scrolling. An Extended FAB may shrink to a FAB while scrolling and grow again once the view's bottom is hit.

[Video: FABs stay in place above a scrolling background](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm1l6g857-FAB-C_1.mp4?alt=media)

### Moving across tabs

If tabs exist, the FAB must vanish for a moment and return once the updated content settles. This demonstrates that no specific tab is linked to the FAB.

[Video: check Do The FAB should disappear and reappear when switching pages](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd8w19ca-GM3_Expressive_FAB_Guidelines_FAB-D_v02.mp4?alt=media)

Avoid using animations that link the FAB to body content.

[Video: close Don’t Don’t keep the FAB on screen when switching pages](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd8w1k06-GM3_Expressive_FAB_Guidelines_FAB-E_v02.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

### FAB

![FAB size measurements.](https://lh3.googleusercontent.com/bY4SJyZCamFkqUakHco1-HsHBRJ55wn7zAWPhJCBlE9W4aA7wFnRywl8NSl_e7oToqU6JODtUnjeguVn7BJd5irT8DYnHQmq1lQKEvgN3g3Q=s0)

Dimensions for FAB size

![FAB padding measurements.](https://lh3.googleusercontent.com/beevX-JBo5BT5oaSR6WnfIvvspxwDFUOsGg0TBWuDEAgjCYevFNjOhNnz6om1Pbxkal9dwoBR5HwAeyyn7LB8z1N-NrDjH_F9ZcxN_lEL60=s0)

Dimensions for FAB padding

### Medium FAB

![Medium FAB size measurements.](https://lh3.googleusercontent.com/l-yip97Leh5bLumalSFuxS1DEMG6p3xJlXkUCTioixjvr0uXlzTaKK85zQzLnZPpgD9E72Zajd1yO9VMW1FKpSUVCWXbP5XIxIz6dUiubWALJw=s0)

Dimensions for a Medium FAB

![Medium FAB padding measurements.](https://lh3.googleusercontent.com/qQZXXxZh9x9LRJyZI_2tblBDG7aMd-Rx3HQVX-ssihAGa-xSIGuOA2FZNPKeHgfbI-q19SD0IIUCT-xnLHk4Q-P2KSb-KnSm95tRPJQs2rKx=s0)

Padding dimensions for the Medium FAB

### Large FAB

![Large FAB size measurements.](https://lh3.googleusercontent.com/_1q2AqUdfZfCbC9aKRbQaXHO48GA5OSdH6ywXyyosvlIznXjrr0Wx-WM9xomavwT1qj6RA42qG01crP9I7GQPJ92BWnvJqijQ01UxjQKKcgS=s0)

Dimensions for the Large FAB

![Large FAB padding measurements.](https://lh3.googleusercontent.com/PsH6GvakYnsKOw9X05rxaShBXItlCIc3qS-LGjmdITmzFgAnhxdiyhzUEM34i8B0MGtZoBoDdXE7eA1hYAFqcWEqFyipPBdhE0TirWp_HMWxTA=s0)

Dimensions for Large FAB padding

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens)

### Color styles

Various pairings of **color** and **on-color** schemes, including **primary** and **on-primary**, are available for FABs. Because these color mappings offer identical utility and readability, your choice is based solely on style.

![6 FAB color styles in light and dark themes. Each style has 2 color roles, 1 for the container and icon.](https://lh3.googleusercontent.com/ZwUAoGfKU_nKPy45dUL885gk5_UbUfDoN2lY0oreRhS7vnkY12iBhnT3a1Fm1LydwMZVkqFYkQhYjVbGHx_hHsPwlmEm2KWwSQ75kOOKSkCsEA=s0)

1. On primary container & Primary container (default)
2. On secondary container & Secondary container
3. On tertiary container & Tertiary container
4. On primary & Primary
5. On secondary & Secondary
6. On tertiary & Tertiary

### Baseline color styles

While color styles for Surface FAB remain accessible, they are not suggested anymore.

![Baseline FAB style in all 3 sizes.](https://lh3.googleusercontent.com/Yt-382N_6b_TEqwyVAFZY_PG3zCmejVTFm6-tfbkUGpTqwgeECy2CNFH8n0bV1Spc6qU-ruc9l-Qja0_LpTeeYatxSxOi7qyzjF5tSeeXuEU=s0)

1. Surface FABs

## Tokens

Moved to `floating-action-button.tokens.json`. The current rows are in `floating-action-button.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens floating-action-button`.

## Interaction states

<!-- sources: specs (single-source) -->

Visual cues called states convey the current condition of an interactive element or component. If FABs employ a color mapping other than the default, ensure the icon color matches the state layer color. As an illustration, md.sys.color.primary should be the state layer color for the **primary** color style.

![4 states of a FAB shown in light and dark themes.](https://lh3.googleusercontent.com/zCVGIf6lxv-ExBpOFiRo9G2yv-hIzjqPkEG0HKniNMzlBuWcEI8tXSvAndc3RL7Q0OOG56i6xP36k1rP1E-Fz92l4TGPZlkzdbNCF67rj2M=s0)

1. Enabled
2. Hovered (8% state layer) - elevation 4
3. Focused (10% state layer)
4. Pressed (10% state layer)

## Responsive

<!-- sources: guidelines (single-source) -->

For medium and compact breakpoints, positioning the FAB in the bottom right area is usually ideal, as this spot is accessible and rarely obscures key information. When using expanded breakpoints, try putting the FAB in the top left, similar to the navigation rail. This ensures it is among the initial interactive components users notice upon arriving. Modify the FAB dimensions according to the environment. Select a medium FAB for mobile designs, while a large FAB suits tablets and bigger displays.

![Large screen layout showing FAB in upper left region of the screen, below navigation rail icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkaq2b6m-16.png?alt=media)

Position the FAB at the top left when using large screens

![A screen layout with several interactive elements. A single FAB is in the navigation rail.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkaq2qmb-17.png?alt=media)

✓ **Do:** You may place a FAB inside a navigation component, like a navigation rail

![A busy screen layout with 8 cards, each with their own FAB.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkaq35yc-18.png?alt=media)

✗ **Don’t:** Avoid giving separate components, like cards, a personal FAB

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must enable users to perform these actions:

- Go to the FAB and trigger it
- Use the FAB to execute a task
- Open and collapse an extended FAB

### Interaction & style

Avoid disabling the FAB. When the FAB's action cannot be performed, the FAB should be hidden.

Verify that a contrast ratio of at least 3:1 exists between the container and the icon.

![FAB with highly contrasting bright container and dark icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalo050e-1.png?alt=media)

✓ **Do:** Ensure FAB icons maintain a contrast ratio of at least 3:1

![FAB with low-contrasting dark container and dark icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmalo08ew-2.png?alt=media)

✗ **Don’t:** Refrain from employing hues that have a contrast ratio under 3:1

### Keyboard navigation

| Keys           | Actions                                       |
| -------------- | --------------------------------------------- |
| Tab            | The FAB receives focus                        |
| Space or Enter | Execute the standard operation for an element |

### Labeling elements

An accessibility label needs to explain the button's function, for example, **Compose a new message** .

![Accessibility label and accessibility role of a FAB.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkaqdy3m-08.png?alt=media)

For the FAB featuring a pencil icon, the accessibility label explains that the action is to compose a new message

## Focus

<!-- sources: accessibility (single-source) -->

To provide a streamlined process for users utilizing assistive tech, make sure the FAB has priority within the general focus order. For mobile, the sequence might begin at the app bar, proceed to the navigation bar, and then bypass remaining page content to reach the FAB. You might show a tooltip during FAB focus, a feature available on web.

![A focused FAB with a tooltip saying “Compose” appearing below it.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkaqbeez-03.png?alt=media)

When focused, the FAB’s label is shown by Tooltips

## Layout & position

<!-- sources: accessibility (single-source) -->

For expanded breakpoints, you might put the FAB in the top left area to help screen reader users access a primary action more simply. Nevertheless, you must verify different locations with users to determine if the top left is ideal for every browser window. The lower right screen corner is the optimal spot for the FAB during medium and compact breakpoints.

![FAB in the lower right region of a small screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkaqbxv8-04.png?alt=media)

Position the FAB at the trailing bottom edge when using compact windows

![FAB in the upper left region of a large screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkaqcdup-05.png?alt=media)

Position the FAB within the navigation rail when windows are expanded

Prevent the FAB from fully hiding the focus indicator of an interactive item to maintain web accessibility for those using a keyboard. Partial overlap of the target element is acceptable, provided that focus indicators remain apparent.

![FAB in the lower right region doesn’t obscure the focus indicator of an actionable icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkaqcwm1-06.png?alt=media)

✓ **Do:** It is acceptable for the FAB to overlap an actionable element partially, provided that the focus indicator remains easy to see

![FAB in the lower right region obscures an actionable icon and its focus indicator.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmkbecw5o-07.png?alt=media)

✗ **Don’t:** Avoid fully hiding a focus indicator and an actionable element

## M2 to M3 differences

<!-- sources: overview (single-source) -->

![M2 circular FAB with a plus icon.](https://lh3.googleusercontent.com/biMTAbEZ8apVSF9QNSr9S8V1F1DCCRCRckdBmlU0g9XLCrNJMwkw_cbBk_gvb6b0JbaulKKD9lAeDTQp4h3sZK5yKXP0CrSWlefMrFoTxK3T=s0)

M2: FABs take a circular shape and consistently feature a drop shadow

![M3 rounded corner square FAB with an artist’s palette icon.](https://lh3.googleusercontent.com/eSZyi5bl8kk_aCpEVo6DV_KiYuZ3i_rEVB9y7rWbFd5SSILeUBlvQ3n2ztYzvPSTe1fyMK0LKDD_axvANAOOt6VLnf4GoSbWWSKy3j9bcRI=s0)

M3: A new large FAB variation is included, and FABs feature a more square appearance and support dynamic color.

