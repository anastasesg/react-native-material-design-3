---
name: icon-buttons
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in icon-buttons.rewrites.json
sources:
  - page: components/icon-buttons/overview.md
    url: https://m3.material.io/components/icon-buttons/overview
    lastmod: 2026-07-17
  - page: components/icon-buttons/guidelines.md
    url: https://m3.material.io/components/icon-buttons/guidelines
    lastmod: 2026-07-17
  - page: components/icon-buttons/specs.md
    url: https://m3.material.io/components/icon-buttons/specs
    lastmod: 2026-07-17
  - page: components/icon-buttons/accessibility.md
    url: https://m3.material.io/components/icon-buttons/accessibility
    lastmod: 2026-07-17
---

# Icon buttons

Sources: [Overview](https://m3.material.io/components/icon-buttons/overview) · [Guidelines](https://m3.material.io/components/icon-buttons/guidelines) · [Specs](https://m3.material.io/components/icon-buttons/specs) · [Accessibility](https://m3.material.io/components/icon-buttons/accessibility)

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
- Shape morph
- Accessibility
- Layout & density
- Hover
- M2 to M3 differences
- Deprecated tokens

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Users can perform tasks via one tap using Icon buttons

- A system icon possessing an obvious significance is required for icon buttons
- Available in two forms: toggle and default
- Numerous options for shape, width, size, and Color
- Show a tooltip that explains the function during a hover on web
- For toggle buttons, employ a filled style when selected and an outlined style of an icon when unselected

![5 kinds of outline buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0by1ftf-1.png?alt=media)

Icon buttons in outlined, filled tonal, filled selected, filled unselected, and standard styles

[Video: Icon buttons can be a wide variety of sizes, shapes, and colors. When placed in a button group, adjacent icon buttons respond to one another when pressed.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm34mdbc5-icon-buttons-A_2.mp4?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/IconButton-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/icon-button) | Available |
|  | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#IconButton(kotlin.Function0,androidx.compose.ui.Modifier,kotlin.Boolean,androidx.compose.material3.IconButtonColors,androidx.compose.foundation.interaction.MutableInteractionSource,androidx.compose.ui.graphics.Shape,kotlin.Function0)>) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/Button.md#icon-button) | Available |
|  | [Android Views (MDC-Android): Expressive](https://github.com/material-components/material-components-android/blob/master/docs/components/Button.md#icon-button) | Available |
|  | [Web](https://github.com/material-components/material-web/blob/main/docs/components/icon-button.md) | Available |
|  | Web: Expressive | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

**May 2025**

A broader range of dimensions and forms is available for icon buttons, which shift their shape upon selection. In button groups, these icon buttons react to one another during a press. [Further details regarding M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

Naming and variants:

- Selection and default toggle
- Configurations now define color styles. (filled, tonal, outlined, standard)

Shapes:

- Round and square options
- Shape morphs when pressed
- Shape morphs when selected

Sizes:

- Extra small
- Small (default)
- Medium
- Large
- Extra large

Widths:

- Narrow
- Default
- Wide

![Icon buttons can vary in size, shape, and width.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0by3xdg-2.png?alt=media)

1. Five sizes
2. Two shapes
3. Three widths

## Variants

<!-- sources: specs (single-source) -->

![Side by side view of default and toggle icon buttons.](https://lh3.googleusercontent.com/eJRJf0S1ywGr8CdhzgukcRgQpKxbZOCEZ12g2HeJrldunvEVBgg_65CzvyHntvAMJWJYApy-BpompKTbjsHQl2sd6YGjoQriSC1O9nfooyw=s0)

1. Default icon button
2. Toggle icon button

| Variant            | M3        | M3 Expressive |
| ------------------ | --------- | ------------- |
| Default            | Available | Available     |
| Toggle (selection) | Available | Available     |

## Anatomy

<!-- sources: guidelines, specs (multi-source) -->

![Diagram of anatomy of outlined, standard, and filled icon buttons. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dw9g2n-11.png?alt=media)

1. Icon
2. Container

### Icon

The button's function is conveyed visually through icons. It is important that their intent is obvious and certain. [Explore common icons](https://fonts.google.com/icons) Filled icons are recommended for default icon buttons.

An outlined icon is required for unselected Toggle buttons, while a filled icon variant is used for selected ones.

![“Heart” icon in a restaurant app.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c0tpl2-12.png?alt=media)

Make sure the icon's intent is obvious, like using a heart for Favorite

#### Icon accessibility requirements

When toggle buttons are selected, apply a semibold weight to the icon if no filled variant is available. Should semibold fail to create sufficient visual contrast, employ bold instead.

To make sure selection is conveyed by no fewer than two attributes instead of solely color, this rule is used. It does not pertain to standard non-toggle buttons.

![Selected, semi-bold icon in a text editing app.](https://lh3.googleusercontent.com/WlJwCfuBY1Q541JoSnQlMRnQK77D7bjNnaLrojXxV7WJxGkYJOIwZdwMo0FnRu_qw0HMjfx5hso_QMCL6QHjhGgy0bpZ9JCGSqT3j_Ju33g=s0)

When selected, icons lacking a fill must be semibolded

### Container

To create better visual distinction from other components or the backdrop, the container offers improved hierarchy and contrast.

![Container separating a video call preview with actions you can take.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c0wdzg-13.png?alt=media)

A container creates a visual gap between the background image and other elements

![Diagram indicating anatomy of filled icon button.](https://lh3.googleusercontent.com/awRYSAQ6XdaVBsLtLmUSRj56cqySERCiE8qj36eLHxsk8YXYMMkaU_tkx606qnJKv41RtQKLV9uSyAwkVXOmY4iJBuioKS30Lg9UvZEVFpW41w=s0)

## Usage

<!-- sources: guidelines (single-source) -->

Common actions can be shown using icon buttons. These come in two versions: **default** and **toggle**.

- Standard icon buttons may trigger different components, like search or a menu.
- Toggle icon buttons indicate two-state operations that switch between active and inactive, including **bookmark** or **favorite**.

You may position icon buttons on the background itself or within various container components, including toolbars, app bars, and cards.

To incorporate motion and interaction during presses, a standard button group may contain several icon buttons. [Further details on standard button groups](https://m3.material.io/m3/pages/button-groups/overview)

![Icon buttons in a toolbar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c0dz7i-2.png?alt=media)

Other components, including a card or toolbar, may incorporate Icon buttons

### Color

Four styles for icon button colors exist, sorted by their level of emphasis:

1. Filled
2. Tonal
3. Outlined
4. Standard

Select the filled style to provide maximum emphasis. Use standard for minimum emphasis.

![Diagram of default and toggle icon buttons in 4 color styles.](https://lh3.googleusercontent.com/zX0RmAg_m2LHij-KQp9s644fx6zWH5Vq47EOpwR4OcSeSxQE4MnZPtq4RtAJj0pKfTLaOsRCrEEAocb7CO7cEEdy4M0jI9TpzsmkCW96us9N=s0)

All four color styles support both the toggle (right) and default (left) icon buttons

Select an outlined, tonal, or filled icon button if the background requires greater visual contrast. Pick the appropriate emphasis and style based on the context.

![‘Heart” icon on a background about a cooking show.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c0hfou-4.png?alt=media)

✓ **Do:** To ensure visibility across all surfaces, employ icons that have a background.

![Text button and icon button in an app together.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c0ir4x-5.png?alt=media)

✓ **Do:** Employ color styles to highlight the primary action if you combine different button variants.

Apply the **filled** style to highlight primary actions and create strong visual weight. Do not employ this style too often within a single screen. Use it in limited quantities.

[Video: Use filled icon buttons for high emphasis actions, such as downloading or deleting](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm34mf3vo-icon-buttons-B_1.mp4?alt=media)

Choose the **tonal** style to find a balance between outlined and filled icon buttons. This is helpful for secondary tasks that accompany a high emphasis action. An instance of this is using the tonal style for a **Raise hand** action during a video meeting. In its selected state, the visual weight exceeds that of the outlined menu button, yet remains below the filled **End call** button.

![Icons found on the bottom of a telephone screen, including a “hang up” icon with a bright red tone.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c0lz0p-7.png?alt=media)

Use various color styles for creating emphasis and guiding users toward key actions

For buttons with medium emphasis, apply the **outlined** style. This works well if the button is not the primary interaction point, like when scanning card groups. Apply the **standard** style for buttons with low emphasis or those situated on a vibrant surface.

![Left and right arrow outlined icon buttons indicating that more cards are available to browse.  ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm5xjqza2-8.png?alt=media)

Without drawing focus, outlined buttons signal that additional content exists

### Size & width

Five distinct sizes are offered for Icon buttons:

- Extra small - 32dp
- Small - 40dp (default)
- Medium - 56dp
- Large - 96dp
- Extra large - 136dp

Plus three widths:

- Default
- Narrow
- Wide

Establish a visual hierarchy and emphasis on pages containing several buttons by adjusting width and size. Ensure the primary action is the most noticeable, using either size or color, such as when pausing and playing a song or stopping and starting a timer.

![Variety of buttons in a timer app.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm5xk0kj1-10.png?alt=media)

Establish a visual order and highlight main tasks by employing varied button dimensions and hues

It is not necessary for every icon button to highlight a secondary and primary action.

Buttons of equal significance must share identical dimensions.

![Uniform button sizes in a calculator app.](https://lh3.googleusercontent.com/xCB1ezQGhZ8n6LcIlfpkJhTP-cziJEyQRycEmz_Eu8GlnA9CBQiY4Zuf5BZHpCf50WOMBNVbzi8nNt2eyJyiuMgR184equbhVVrP6qI5I10=s0)

Employ icon buttons of identical dimensions if equal importance is required for all elements.

## Configurations

<!-- sources: specs (single-source) -->

![Side by side view of size, shape, color, and width variations.](https://lh3.googleusercontent.com/8uQEXQa18WJuSmuK5CLloUJ69m6TGCdj5C9FBDFAETglM5PWdtNDxW62KriOfOjurHZ9ThRY_yfM_pfRVEsYl-R5oeob6wY3nFADhcFPF5hk=s0)

1. Five sizes
2. Two shapes
3. Four color styles
4. Three widths

| Category | Options | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Size | Small (default) | Available | Available |
|  | XS, M, L, XL | -- | Available |
| Shape | Round (default) | Available | Available |
|  | Square | -- | Available |
| Color | Filled (default), tonal, outlined, standard | Available | Available |
| Width | Default | Available | Available |
|  | Narrow, wide | -- | Available |

## Placement

<!-- sources: guidelines (single-source) -->

Other components, including cards and app bars, frequently utilize Icon buttons.

Employ these buttons for actions that are frequent and simple to grasp.

Limit the quantity of icon buttons displayed simultaneously.

![App bar with icon buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c0xugp-14.png?alt=media)

Icon buttons are frequently found in App bars

When space is limited, cluster frequent tasks by arranging several icon buttons side by side within a button group or toolbar.

Interaction between buttons is increased or highlighted by these components.

![Toolbar with icon buttons and FAB.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c0z5xa-15.png?alt=media)

Icon buttons and various other components make up a toolbar

## Behavior

<!-- sources: guidelines (single-source) -->

### Hover

A tooltip explaining the function, not the icon's title, appears when the icon button is hovered.

[Video: The tooltip label text should be clear and concise](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8q92iv1-Gm3_Expressive_Icon_buttons_guidelines_18_IA_v02.mp4?alt=media)

### Selection

Users can pick or unpick one option using toggle icon buttons, for example, when managing favorites. These icon buttons shift their form to highlight the active one if they are part of a button group. [Further details about button groups](https://m3.material.io/m3/pages/button-groups/overview)

[Video: check Do Use toggle icon buttons when the icon can be selected](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm34mfwtu-icon-buttons-D-2.mp4?alt=media)

[Video: close Don’t Don’t use toggle icon buttons for actions that don’t have a selected state, such as an icon button for an overflow menu](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm34mg1cq-icon-buttons-E-2.mp4?alt=media)

Use a filled icon for selection.

Employ semibold weight when a filled icon variant is unavailable.

[Video: When making a selection, such as bookmarking or saving a video, the icon transitions from outlined (unselected) to filled (selected)](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0dz2qbs-icon-button-F.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

![Diagram of 5 sizes of icon buttons in 4 widths.](https://lh3.googleusercontent.com/_jjXoUxycgTulKAlvK7SJG4QJ6ok6z-OJVsuMM4Q79_6fBauVYYA_TBTzTFzKa3-HvqYbWV9SR13zv35HwMK-BFmV8oFF6evAThLTcUCvA8=s0)

1. Icon size
2. Default width size
3. Narrow width size
4. Wide width size

### Target sizes

To ensure accessibility, icon buttons that are small or extra small need a target size of at least 48x48dp.

![Diagram of target sizes.](https://lh3.googleusercontent.com/elGowRNNI3axprldZYy7RbpofXNr_DB-TAdJep-DZ_sRF0WCCACN-pxCEBBeF6_5FJADjm_fVuRgRNNGdsvbAXi7Msuc6MjYF0pnW5rVzfmN3Q=s0)

1. Narrow width
2. Default width
3. Wide width

### Button corner radius

![Diagram of icon button corner radius.](https://lh3.googleusercontent.com/qbTMBYNLCAPi3CIr8hTDFwdc0GclxQmGaA67KohT7UMz509-iBAlMzevRQwXVvthTGyaA_7lA4DR060wRA3zc6dp2ztd7-WdJpUolTX3F1U=s0)

|                  | XS   | S    | M    | L    | XL   |
| ---------------- | ---- | ---- | ---- | ---- | ---- |
| A. Round button  | Full | Full | Full | Full | Full |
| B. Square button | 12dp | 12dp | 16dp | 28dp | 28dp |
| C. Pressed state | 8dp  | 8dp  | 12dp | 16dp | 16dp |

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This implies that designers utilize color values linked to tokens, while during implementation, a token serves as the color value by pointing to a specific value.

Four integrated color styles exist: filled, tonal, outlined, and standard. For each style, toggle buttons and default buttons employ distinct color roles.

> ★ **Note:** These color roles were chosen to create design coherence and familiarity. Other color roles can be used as long as the container and text have a 3:1 contrast ratio. For example, tertiary and on tertiary.

![Color roles of default and toggle buttons in 4 visual styles.](https://lh3.googleusercontent.com/_CWKvmXvNaFk4LwtZcFhYyOOgq-OJEnRgXVifhpYTwewAHQXGsA8SAcHgpi4_BO2o6CIT-ERoIMpSI41hwGU2dvTE3OoJql9XZ_WQ6mxoPrK=s0)

1. Default
2. Toggle, unselected
3. Toggle, selected

|  | 1. Default | 2. Toggle, unselected | 3. Toggle, selected |
| --- | --- | --- | --- |
| Filled container, Filled icon | Primary, On primary | Surface container, On surface variant | Primary, On primary |
| Tonal container, Tonal icon | Secondary container, On secondary container | Secondary container, On secondary container | Secondary, On secondary |
| Outlined container, Outlined icon | Outline variant (outline), On surface variant | Outline variant (outline), On surface variant | Inverse surface, Inverse on surface |
| Standard icon | On surface variant | On surface variant | Primary |

## Tokens

Moved to `icon-buttons.tokens.json`. The current rows are in `icon-buttons.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens icon-buttons`.

## Interaction states

<!-- sources: specs (single-source) -->

To convey the condition of an interactive element or component, visual representations called states are employed. Button colors are modified marginally by state layers. Base colors vary for disabled states. [Check tokens for more info](https://m3.material.io/m3/pages/design-tokens/overview)

### Filled button states

#### Default

![5 states of filled icon button.](https://lh3.googleusercontent.com/f_CiuCyosU5CvebQEKN5zF51JfbHKIee5oqSFrP2od51IfqDJ3SLx35_e9J-heZw83g2JpUqslKhGoeMeZfW-wcc0zeBqKRkbVzZ7249PjU=s0)

1. Enabled
2. Disabled (10% state layer)
3. Hovered (8% state layer)
4. Focused (10% state layer)
5. Pressed (10% state layer)

#### Toggle

![5 states of filled toggle icon button.](https://lh3.googleusercontent.com/Sv4DWzeNFz0bHgKddC2o6jcm4_Mg65zw0e9QF5y_PHOChQFHOkMGw_c05fE1srSoY50_RoTis4N2-bKguC9xAl8oGJaDeQGTOWWXI7SehwOD=s0)

1. Enabled
2. Disabled (10% state layer)
3. Hovered (8% state layer)
4. Focused (10% state layer)
5. Pressed (10% state layer)

### Tonal button states

#### Default

![5 states of tonal icon button.](https://lh3.googleusercontent.com/tgEuyiPL-Ux4Egj4kNTjvchlPIoplTaK_XukYj-4rC8T0MY8-7lsHzNq6wVpithFm43UqjQC-Ymy9Ek9CRxqm6805RePIN3eVccZY_92YFf8SA=s0)

1. Enabled
2. Disabled (10% state layer)
3. Hovered (8% state layer)
4. Focused (10% state layer)
5. Pressed (10% state layer)

#### Toggle

![5 states of tonal toggle icon button.](https://lh3.googleusercontent.com/3K-szMHugOwyybK3LjFoitWWxa6kcW8TKvzoBTvLDYFKK2hePutHe3uPnaZlY9-87q4g-CJ_cNUXZJF4SaZs44JyIk2K5RtADtMViVDZn-M=s0)

1. Enabled
2. Disabled (10% state layer)
3. Hovered (8% state layer)
4. Focused (10% state layer)
5. Pressed (10% state layer)

### Outlined button states

#### Default

![5 states of outlined icon button.](https://lh3.googleusercontent.com/yinTmVHDt3kOx1KIpfsX9V_-EkqnaUvj7hBjMWu90VQ3MgbEsjFJFPlV_-i4k9ACyP1Vt4uJMABCGejEbVBWDjKzhfkR9vpVrLhYJHB01srG=s0)

1. Enabled
2. Disabled (10% state layer)
3. Hovered (8% state layer)
4. Focused (10% state layer)
5. Pressed (10% state layer)

#### Toggle

![5 states of outlined toggle icon button.](https://lh3.googleusercontent.com/BcxmjH6ecztV2npud8AveNazSZr__0H66nlq-j3xggQLcQvKLxLCXDbyXs13fVtB-A3l_zU1wq8aY84brugu8Mrtr2L_PRvoJBtDUAWT0-1H8w=s0)

1. Enabled
2. Disabled (10% state layer)
3. Hovered (8% state layer)
4. Focused (10% state layer)
5. Pressed (10% state layer)

### Standard icon button states

While the state layer is active, the container of the standard icon button becomes apparent; otherwise, it remains hidden.

#### Default

![5 states of standard icon button.](https://lh3.googleusercontent.com/dwZOlhE1Y0s7U-eyHTYVA9aLYhUf9oSQBoay9bRBmlE-yPvG59Cu80jkcB3VNU6876dcNy34dIYjt_OCu5vwgkNcpiB104tJ89iIK72pYSk=s0)

1. Enabled
2. Disabled (10% state layer)
3. Hovered (8% state layer)
4. Focused (10% state layer)
5. Pressed (10% state layer)

#### Toggle

![5 states of standard toggle icon button.](https://lh3.googleusercontent.com/Saes8VH33LRUx0xEd2BgfqFb39GzpjdT-z4HRzdjv3hST24J--BeF4JV_r0do5wk4jbPBb-AsSLMeWqIp9y8y8W8Jfa5zAJeK2WrBKNp4UE=s0)

1. Enabled
2. Disabled (10% state layer)
3. Hovered (8% state layer)
4. Focused (10% state layer)
5. Pressed (10% state layer)

## Shape morph

<!-- sources: specs (single-source) -->

### Pressed state

Icon buttons may shift into a squarer shape during a press.

The radius of the pressed shape must be identical for square and round icon buttons. Each button size utilizes a distinct corner radius value. [Review complete icon button corner dimensions](https://m3.material.io/m3/pages/icon-buttons/specs#b3df1f02-d313-44e9-9542-37f7e0e24dc7)

![Shape changes for round and square icon buttons in 3 states.](https://lh3.googleusercontent.com/R4g7sI29Fu5i_IbuatO_g8K3lOfiXc5bWqBhR3s_5fhlg_yRXIbj6n26wEoi5SKZBszsh2CYiN6iioN9se4O1tXedkR6Lb5ANXj5oc45ZY0RQA=s0)

1. Enabled
2. Hovered
3. Pressed

### When selected

Beyond shifting form during a press, toggle icon buttons typically switch their idle state from round (unselected) to square (selected). Conversely, if the idle state is square, the selected state must be round.

![Shape changes for round and square toggle icon buttons in 3 states.](https://lh3.googleusercontent.com/BnUdAgpdenC-evMYsprXRd489dyTMpWrSuPeQgbXSYXyJipJESFG-v4OLvX9K0aWOHkWjS7-k7qXXmQjGaDhSW4a4CoPGZ6-1RcxxeL5cgY=s0)

1. Enabled
2. Hovered
3. Pressed
4. Selected

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must enable users to perform these actions:

- Grasp what the icon signifies
- Find and trigger an icon button
- Provide a tooltip to explain the icon button's function, if necessary

### Interaction & style

Verify that a 3:1 minimum contrast ratio exists between the background or surface and the icon.

![Icon button with correct contrast ratio.](https://lh3.googleusercontent.com/sxEm_qQA7j39jtqbpiH6Lnec5G_ZIJs-b8cWfSYYldZIAEjGTT52yeEfaF8M1HLTZCe0_0zqKfBBPGW9s6i9C0qFg75AEtWXiQmEzv4VVEEozQ=s0)

✓ **Do:** A contrast ratio of 3:1 is required for Icon buttons against the background or surface

![Icon button with insufficient contrast ratio.](https://lh3.googleusercontent.com/FqCMh3l6_zJ396vQUK3U2--BcmNuXzVzQHPsd2a9kOXz6CjN4pE_mugSVMkSsZep6dHnnmhA-1_JIycaz0vxATA36JS_voTYg8Fc_zJDH_5f=s0)

✗ **Don’t:** Refrain from employing colors that have contrast less than 3:1

### Keyboard navigation

| Keys           | Actions                                               |
| -------------- | ----------------------------------------------------- |
| Tab            | The (non-disabled) icon button receives focus         |
| Space or Enter | Triggers the icon button, provided it is not disabled |

### Labeling elements

For icon buttons, the accessibility label should explain the button's function, for example, **Add to favorites** , **Bookmark** , or **Send message** .

![Icon button label and role.](https://lh3.googleusercontent.com/Veran4xIuwOjaUK-TME0CkyE4D03sjgbC1O1fGyyeie01_pz6s0p7PoibSPSPzTNT7bmFKJy4kG40AnFtMviria4wR7kDBMlNQI6OuqqES8tBQ=s0)

An icon button label explains the function, like "Add to favorites" for a heart icon

## Layout & density

<!-- sources: accessibility (single-source) -->

You can place clusters of related components within another component, or keep them separate. Every icon button must maintain a minimum target size of 48dp, regardless of nesting.

![Icon buttons with 48dp target sizes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c1h7ba-4.png?alt=media)

An app bar is one example of a component that can contain Icon buttons

### Avoid applying density by default

Avoid using density for icon buttons initially. Doing so reduces their touch areas to less than the mandatory 48x48 CSS pixels minimum size.

Offer settings for density so users can pick a more compact view, perhaps by switching themes or picking a denser layout. A minimum target size of 48x48 CSS pixels is required for density adjustment controls.

## Hover

<!-- sources: accessibility (single-source) -->

For web, an accessibility label must be shown in a tooltip for icon buttons.

![“Heart” icon with "Add to favorites" tooltip on hover.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c1j2b9-5.png?alt=media)

Ensure the text for the tooltip label is brief and easy to understand

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- **Color:** Updated color associations and support for dynamic color
- **Variants and naming:** Toggle buttons were the previous name for icon buttons. Now, icon buttons come in two versions: toggle and default.

![Icon buttons were known as toggle buttons in M2.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0by5hfz-3.png?alt=media)

1. Default icon buttons
2. Toggle icon buttons

