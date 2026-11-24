---
name: buttons
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in buttons.rewrites.json
sources:
  - page: components/buttons/overview.md
    url: https://m3.material.io/components/buttons/overview
    lastmod: 2026-07-24
  - page: components/buttons/guidelines.md
    url: https://m3.material.io/components/buttons/guidelines
    lastmod: 2026-07-24
  - page: components/buttons/specs.md
    url: https://m3.material.io/components/buttons/specs
    lastmod: 2026-07-24
  - page: components/buttons/accessibility.md
    url: https://m3.material.io/components/buttons/accessibility
    lastmod: 2026-07-24
---

# Buttons

Sources: [Overview](https://m3.material.io/components/buttons/overview) · [Guidelines](https://m3.material.io/components/buttons/guidelines) · [Specs](https://m3.material.io/components/buttons/specs) · [Accessibility](https://m3.material.io/components/buttons/accessibility)

Contents:

- Overview
- Availability & resources
- M3 Expressive update
- Variants
- Anatomy
- Color styles
- Usage
- Toggle buttons
- Configurations
- Measurements
- Color
- Tokens
- Interaction states
- Shape morph
- Responsive
- Accessibility
- M2 to M3 differences
- Deprecated tokens

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Most UI actions are triggered by Buttons. These and icon buttons are available in various sizes, styles, and shapes.

- Two types: toggle and default
- An optional leading icon may be included
- Five choices for color: tonal, filled, outlined, text, and elevated
- Five suggested sizes: small, medium, large, extra small, and extra large
- Two shape choices: square and round
- Use sentence case and brief labels

![5 variants of buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm1qv5u-01.png?alt=media)

1. Elevated button
2. Filled button
3. Filled tonal button
4. Outlined button
5. Text button

![Buttons in various shapes and sizes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmlqkp7g-01.png?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/ThemeData/useMaterial3.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/button) | Available |
|  | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#Button(kotlin.Function0,androidx.compose.ui.Modifier,kotlin.Boolean,androidx.compose.ui.graphics.Shape,androidx.compose.material3.ButtonColors,androidx.compose.material3.ButtonElevation,androidx.compose.foundation.BorderStroke,androidx.compose.foundation.layout.PaddingValues,androidx.compose.foundation.interaction.MutableInteractionSource,kotlin.Function1)>) | Available |
|  | [Android Views (MDC-Android) ](https://github.com/material-components/material-components-android/blob/master/docs/components/Button.md) | Available |
|  | [Android Views (MDC-Android): Expressive](https://github.com/material-components/material-components-android/blob/master/docs/components/Button.md) | Available |
|  | [Web](https://github.com/material-components/material-web/blob/main/docs/components/button.md) | Available |
|  | Web: Expressive | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

**May 2025**

A broader range of dimensions and forms is available for Buttons, which now support toggle behavior and shape shifts upon selection. [Further details regarding M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

Naming and variants:

- Selection and default toggle
- Configurations now define color styles (text, outlined, tonal, filled, elevated)

Shapes:

- Round and square
- Shape morphs when pressed
- Shape morphs when selected

Sizes:

- Extra small
- Small (existing, default)
- Medium
- Large
- Extra large

Updated spacing for **small** buttons:

- 16dp (suggested to align with padding for updated sizes)
- 24dp (not advised anymore)

![4 button changes in the expressive update.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm1tos0-03.png?alt=media)

1. Five sizes
2. Toggle (selection)
3. Two shapes
4. Two small padding widths

## Variants

<!-- sources: specs (single-source) -->

![Diagram comparing buttons with toggle buttons.](https://lh3.googleusercontent.com/aWhLmNGkz1dTgFMtkYbi73APlAcBdOgT9xviQJI1Riu10oLOdnakrGGJv6HBp6_9LHBw9lPT-lqF_xNp_Es_lsO2J0W-zT4MewEEILa9OQZZzw=s0)

1. Default button
2. Toggle button

| Variant            | M3        | M3 Expressive |
| ------------------ | --------- | ------------- |
| Default            | Available | Available     |
| Toggle (selection) | --        | Available     |

## Anatomy

<!-- sources: guidelines, specs (multi-source) -->

![3 parts of a button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmlt6b63-13.png?alt=media)

1. Label text
2. Container
3. Icon (optional)

### Label text

A button's primary component is its label text. This text explains what happens when a user taps the button. Keep it concise, preferably 1–3 words.

Apply sentence case, capitalizing solely proper nouns and the initial word. This method helps identify proper nouns, such as **Book with Flights** instead of **BOOK WITH FLIGHTS** .

Avoid wrapping or truncating label text. Ensure it remains entirely seen on one line.

![Button with label text “See all recipes.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmlt7k3u-14-do.png?alt=media)

✓ **Do:** Apply sentence case to text within button labels, where only proper nouns and the initial word are capitalized

![Button with wrapped label.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmlt7yj0-15-dont.png?alt=media)

✗ **Don’t:** Avoid wrapping text. To ensure the best legibility, keep label text to one line.

To remain distinguishable from other components and text, **text** and **outlined** style buttons rely on their coloring. Be careful when placing these buttons beside elements that look similar, like large text or chips.

![Chips next to an outlined button, highlighting their similarities.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmlt97u1-16-%20caution.png?alt=media)

exclamation Caution Because the outlined button style resembles chips, you might want to employ a tonal or filled button instead.

### Container

Label text and an optional icon are housed within Button containers. For Buttons using the **text** color style, the container appears only during press, focus, or hover states.

Containers featuring completely rounded corners are used for Buttons with a round shape.

![Round button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmltabq2-17.png?alt=media)

Containers for round buttons feature corners that are fully rounded

Containers for square shape Buttons feature less pronounced rounding, which varies according to the size of the button.

![Square buttons with different radii.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmltba1r-18.png?alt=media)

Containers for Square buttons are square, and their radius adjusts when the button size is modified

![Button with the label text “Edit playlist” within the container.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmltc6hg-19-do.png?alt=media)

✓ **Do:** The label text determines the button's width dynamically

![Button with text larger than its container.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmltdu8d-20-dont.png?alt=media)

✗ **Don’t:** Refrain from using a fixed width that is less than the label text

### Icon (optional)

To attract focus and convey the button's function visually, use icons. Position them at the button's leading edge, preceding the label text.

![Filled button with the icon to the left of the label in a left-to-right language.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmltfge9-21-do.png?alt=media)

✓ **Do:** For buttons using left-to-right languages, position the icon on the left side of the label

![Filled button with the icon to the right of the label in a right-to-left language.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmltfyz4-22-do.png?alt=media)

✓ **Do:** For buttons using right-to-left languages, position the icon on the right side of the label

![Button with shopping cart icon and text label “Add to cart”.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmlthjj7-23-do.png?alt=media)

✓ **Do:** Select icons whose purpose is easy to understand

![Button with Plus icon vertically above the text label “Add to watch list”.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmltnhb2-24-dont.png?alt=media)

✗ **Don’t:** Avoid centering an icon and text vertically within a button

![Button with two icons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmltof7i-25-dont.png?alt=media)

✗ **Don’t:** Avoid placing two icons within a single button

![Diagram labeling 3 parts of a button.](https://lh3.googleusercontent.com/Vd3wDLwuuQXUGiUdmogIFMY3V4WzpDIz9WvepaTJAmdJhaiKXTxshhrlEwJizdXlvsISt1vMjtSw5AdEr74lkf-uocBR-renjDhE95DrK05r=s0)

1. Container
2. Label text
3. Icon (optional)

## Color styles

<!-- sources: guidelines (single-source) -->

### Elevated style

A shadow distinguishes the **elevated** button style from the tonal button, though they are otherwise identical.

Apply the elevated style solely in essential cases, like when a button needs to be visually distinct from a background that is visually prominent, to prevent excessive shadow usage.

![Elevated button on a scrim background.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmltpyn5-26.png?alt=media)

Elevated buttons create a distinction against backgrounds that are visually bold

Use buttons with greater elevation infrequently, as they usually convey stronger emphasis. To achieve high emphasis, the filled style is a better choice.

![Elevated button in a shopping experience.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmltrnw9-27-caution.png?alt=media)

exclamation Caution A button gains more prominence as its elevation rises

### Filled style

For critical, concluding steps that finish a process—such as **Confirm** , **Join now** , or **Save** —utilize the **filled** button style, which possesses the greatest visual weight besides the FAB .

![Filled button reading “Make payment.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmlz52ml-28.png?alt=media)

For critical tasks, Filled buttons provide a strong visual presence

Because this style is so prominent, use it infrequently, preferably for a single action per page.

Tertiary colors may be applied to filled buttons occasionally.

![Filled “pause” button in a music app.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmlz6rew-29.png?alt=media)

Main actions are highlighted by filled buttons, which may adapt to the layout grid

### Tonal style

For situations where a button needs a bit more prominence than an outline provides but remains lower-priority, the **tonal** style is effective, like the **Next** button during onboarding. The secondary color mapping is utilized by tonal buttons.

![Shopping app with 2 tonal-style filled buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm0gmxc-30.png?alt=media)

Filled or emphasis styles possess more prominence than the tonal style

### Outlined style

For buttons with medium emphasis, the **outlined** style works best when the actions are significant yet not the main function of a product.

To show secondary or alternative options, combine filled buttons with outlined buttons.

![Outlined buttons for less important actions, including a back button and a button that reads “Next movie.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm0loal-31.png?alt=media)

Secondary supporting actions are held within Outlined buttons

A border surrounds the Outlined buttons container, which typically lacks a fill. Avoid putting them on complex backdrops like videos or images; instead, use basic backgrounds.

![Outlined button for “add to cart” in shopping app.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm0mtua-32.png?alt=media)

A stroke encircles the container of Outlined buttons

![Outlined button labeled Add to calendar on a pink/purple background.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm0nymp-33-do.png?alt=media)

✓ **Do:** You may place Outlined buttons over backgrounds that feature a color gradient

![2 photos, each with an outlined button with a custom fill.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm0oqjx-34-caution.png?alt=media)

exclamation Caution Be careful about putting outlined buttons over images. To make label text easier to read, you can give the button a contrasting container fill. Alternatively, a filled button is a good choice.

### Text style

For actions with the least importance, particularly if several choices are shown, employ the text button style.

Avoid using visually striking backdrops like videos or images; instead, position them on plain backgrounds. The button's container remains hidden until a user engages with it.

Avoid adding underlines to the text button. To highlight links, employ hyperlinked body text. [Further details about hyperlinks](https://m3.material.io/m3/pages/typography/applying-type#24856f70-f759-45df-a06c-92018f286083)

![Example calendar screen with 2 text buttons and 1 split button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm0q822-35.png?alt=media)

For actions with the least priority, employ text buttons

Components like snackbars, dialogs, and cards frequently house text buttons. Because their standard appearance lacks a seen container, text buttons avoid drawing attention away from adjacent elements.

Because a container is absent, the label text color needs to remain distinct from other elements and text that are not buttons.

![Text button labeled “Retry” in a snackbar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm0rpw4-36.png?alt=media)

A snackbar containing a Text button

![Text button labeled “View album” on an album cover background.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm0s6c1-37.png?alt=media)

An image background with a Text button

Text buttons are used within cards to keep the focus on the card content.

![Text button labeled “Learn more” in an information card about sourdough bread.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm0tlmd-38.png?alt=media)

A card containing a Text button

Text buttons are utilized in Dialogs so that the lack of a container integrates the action and the dialog text.

Position text buttons at the dialog's trailing side, which is the right side in left-to-right languages and the left side in right-to-left languages.

![Modal dialog with the title “Subscribe to our newsletter?” and trailing buttons “Cancel” and “Subscribe”.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm0v0go-39.png?alt=media)

Dialogs featuring Text buttons

## Usage

<!-- sources: guidelines (single-source) -->

People use Buttons to perform specific tasks. These are usually located across the UI, including areas such as:

- Dialogs
- Modal windows
- Forms
- Cards
- Toolbars

Standard button groups can also contain them.

[Video: Use visually-prominent filled buttons for the most important actions](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmlqnl0b-GM3%20-%20Commom%20Buttons%20-%20Guidelines%2002%20-%20v01.mp4?alt=media)

Avoid excessive use of Buttons, as they are merely one way to show product actions. A visual hierarchy might be ruined by having too many buttons on a single screen. Instead, think about using icon buttons, text links, a set of chips, or a navigation rail for extra actions.

![1 button placed on bottom right of screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmlqpj6e-03-do.png?alt=media)

✓ **Do:** Employ buttons when performing separate actions

![3 buttons side by side on bottom of screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmlqpykn-04-don't.png?alt=media)

✗ **Don’t:** Avoid filling the UI with an excessive amount of buttons. Instead, try using icon buttons or overflow menus for actions with lower priority.

![Filled button on menu screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmlqs2ix-05-do.png?alt=media)

✓ **Do:** Ensure the width of a button container adjusts automatically to accommodate its label text

![Filled button as wide as layout grid.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmlqslcx-06-do.png?alt=media)

✓ **Do:** You can make the Button container width responsive so that it expands horizontally

![Filled button with label text overflowing the container. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmlqt8jf-07-don't.png?alt=media)

✗ **Don’t:** Ensure the width of a button container is not smaller than the label text it contains

![Diagram of button styles and toggle behaviors.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmlquaj1-08.png?alt=media)

1. Elevated button
2. Filled button
3. Filled tonal button
4. Outlined button
5. Text button

Related buttons that interact with one another form a button group. This component can contain icon buttons as well as standard buttons. Occasionally, a button group includes secondary and primary actions. To provide more visual weight, primary action buttons should utilize distinct shapes, colors, or sizes.

[Further details regarding button groups](https://m3.material.io/m3/pages/button-groups/overview)

![Audio app with play, next, and back buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm3t81e1q-9.png?alt=media)

Using varied button dimensions within a button group allows the primary action to stand out against secondary actions.

## Toggle buttons

<!-- sources: guidelines (single-source) -->

For two-option choices, like **Favorite** or **Save**, employ toggle buttons. These components may modify their labels, shape, and color upon being pressed.

When not active, Toggle buttons must feature an outlined icon; once active, they should display a filled icon. Should a filled variant be unavailable, use a heavier weight instead.

Toggle buttons typically shift their shape from round to square upon selection.

[Video: Use toggle buttons for binary actions](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmlt2zdp-GM3%20-%20Commom%20Buttons%20-%20Guidelines%2010%20-%20v01.mp4?alt=media)

Pay attention to the number of characters when labels vary between unselected and selected states. Altering the label too much disturbs the page layout and the user.

![Toggleable “start” and “reset” buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmlt4ivd-11-do.png?alt=media)

✓ **Do:** Ensure that the number of characters in the label remains roughly equal across both states of toggleable buttons

![Toggleable “start” and “reset back to beginning” buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmlt52gk-12-dont.png?alt=media)

✗ **Don’t:** Avoid making the label length vary significantly in terms of being shorter or longer

## Configurations

<!-- sources: specs (single-source) -->

![Diagram showing configurations of buttons.](https://lh3.googleusercontent.com/qtqOoy4NuC3QFb7pfhfLLiZPXFCDrM-rLo38WY2V4ao1NGmIml-wNHF0Gk4ydIEttrZsWWGMlACpZAu5YiQZTrK5NaG52Zqr0PSE4IpQVBoi=s0)

1. Size
2. Shape
3. Color
4. Small button padding

| Category | Configuration | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Size | Small (default) | Available | Available |
|  | XS, M, L, XL | -- | Available |
| Shape | Round (default) | Available | Available |
|  | Square | -- | Available |
| Color | Elevated, filled (default), tonal, outlined, text | Available | Available |
| Small button padding | 24dp | Available | Not recommended., Use 16dp |
|  | 16dp | -- | Available |

## Measurements

<!-- sources: specs (single-source) -->

![Diagram of measurements of all button sizes.](https://lh3.googleusercontent.com/JI2E9iCMwHgDDeC9fzCaTP1M974jPyBdpsV1OJoM83PKO0IINS4OUaPbdn9iT6ogQQqtFeBYb_IBT_sycEUkj3S6t4KEjZbGE1xT7-RL0JDX=s0)

1. Extra small
2. Small
3. Medium
4. Large
5. Extra large

### Target areas

To ensure accessibility, icon buttons that are small or extra small need a target size of at least 48x48dp.

![Diagram of small button target areas.](https://lh3.googleusercontent.com/35JMIvVuBd4UPv4LMpZ6rM_Hkn4S2UZlra92CcqY20cPp9334PxNr8KPaR-1P1d8q6Emonifwrp79hmxD5e2Ia_FQBDuKQhTKptbwn8uvPNZUQ=s0)

1. Round button
2. Button with icon
3. Square button

### Corner sizes

![Diagram of corner radii of buttons.](https://lh3.googleusercontent.com/sULNWNl9-8wPo3EiYHaqeFSTE3FnFXFotQmIJzabpV-JJPCaSWvwhK3u82A6CeaMqBYmQz3dyWBArTDULDf2FRWfTYV2ZtrX0IA2na9bdbJa=s0)

|                  | XS   | S    | M    | L    | XL   |
| ---------------- | ---- | ---- | ---- | ---- | ---- |
| A. Round button  | Full | Full | Full | Full | Full |
| B. Square button | 12dp | 12dp | 16dp | 28dp | 28dp |
| C. Pressed state | 8dp  | 8dp  | 12dp | 16dp | 16dp |

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This requires designers to utilize color values linked to tokens. During implementation, a token serves as the color value by pointing to a specific value.

- Five button color styles are provided: elevated, filled, tonal, outlined, and text
- Colors differ between toggle buttons and default buttons
- The text style is not used by toggle buttons

> ★ **Note:** These color roles were chosen to create design coherence and familiarity. Other color roles can be used as long as the container and text have a 3:1 contrast ratio. For example, tertiary and on tertiary.

![Diagram shows dark and light color schemes for buttons.](https://lh3.googleusercontent.com/rniAgyk0C8Ys1AH7Lxciu7xnv8p_HA8iVm0AmoTKx5Ntedg_FdE0W66BG1udiPwCbGek3f0g8R2vlirupxprvRfYX8ID2uslj_bVROAMHgI=s0)

1. Default
2. Toggle: unselected
3. Toggle: selected

|  | 1. Default | 2. Toggle unselected | 3. Toggle selected |
| --- | --- | --- | --- |
| Elevated container, Elevated icon & label | Surface container low, Primary | Surface container low, Primary | Primary, On primary |
| Filled container, Filled icon & label | PrimaryOn primary | Surface container, On surface variant | Primary, On primary |
| Tonal container, Tonal icon & label | Secondary container, On secondary container | Secondary container, On secondary container | Secondary, On secondary |
| Outlined container, Outlined icon & label | Outline variant (outline), On surface variant | Outline variant (outline), On surface variant | Inverse surface, Inverse on surface |
| Text icon & label | Primary | -- | -- |

## Tokens

Moved to `buttons.tokens.json`. The current rows are in `buttons.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens buttons`.

## Interaction states

<!-- sources: specs (single-source) -->

Visual cues called states convey the current condition of an interactive element or component.

### Elevated button states

By default, the elevated button style features an elevation of 1, which drops to 0 in a disabled state.

#### Default

![Elevated button states.](https://lh3.googleusercontent.com/n_5apeWPNXiSqDwG3UYvNY5A-FyHJOvbkdqH0Mq47KIxzVbHAq76C6DM1jG_TYTWiHgMPMjgdWA8N3zSKVM2ISe5HiS3MdV5P_u6A8rscjg=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed

#### Toggle

![Toggle elevated button states.](https://lh3.googleusercontent.com/GQDxPmCDjJpgGWRA_VTNzseTsmouIs0lh8IVP8woIQk4cgCiAnDMZThBIfxG1GHEqTlUoL585KoCLj8c-1gmGB4OXQJs9qhHkSyjVB0ad6tE=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed

### Filled button states

#### Default

![Filled button states.](https://lh3.googleusercontent.com/RwG9SEB4yIRACbW517DyRW2mUveISG198EE64jJb0f277Q33MLyuP9uiKdCmeWhZeWKXDx_yRiSQtlWlpaFp2kRVRX7LlCN5TWc-QwwqszbX3Q=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed

#### Toggle

![Toggle filled button states.](https://lh3.googleusercontent.com/oM057IT2WiygsF0GMglnN22051Pgx_Xop2in-So8huFo-CUC5_gyPnBYksLf-wCXu4r6pZJQ1Qg9tPTvn5MUNHjXHilHCB-dPu7kkAF4PhVc=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed

### Tonal button states

#### Default

![Tonal button states.](https://lh3.googleusercontent.com/wdF2kYSVD8W-FnPza7kOisTKCDc5FZKUskKzi8j3yZ0m7Ras4cKeoBCwUjpRr4EXjlSia_UfiRWFCCXl4VhbU9ZiwpbpVZetlqdtRGey0LU=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed

#### Toggle

![Toggle tonal button states.](https://lh3.googleusercontent.com/SKh3_709LukNHRLX1h-4h3GWRx_g-PfrLaU28b33QM11qyAwNH2d-NPumu2KYhi9TECvF2QqeQ4ptDYUxgdMvdYTbcTiwmm-dsg6CS8Bd_0=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed

### Outlined button states

While the outlined button has a transparent container fill by default, its state layers and opacity function like those of different button styles during press, focus, hover, or disabled states.

#### Default

![Outlined button states.](https://lh3.googleusercontent.com/0RiSKbIPPzMC64WPAmZrA0Xi2bxyaBAQ8vmzHpEp1yjrhjSJqC0xv3_4jJgYaqh7v4BH7lAJZXkkN_HVyyIupF2JQQWfsYkCl5w2Pd_HEq90=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed

#### Toggle

![Outlined button states.](https://lh3.googleusercontent.com/U9yJ0EWfejvgr2j2FQRTLwN2Fk4H0pM4JxoYvRkql-jgBFGSqS26j--nqv_a23AL1Fhsjk5GAjgK4E1h_zDezwK_14acNyWL1Gy4_DWIgkY=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed

### Text button style states

While the container for the text button remains hidden normally, its state layers and opacity function like those of different button styles during press, focus, hover, or disablement. A toggle text button does not exist.

![Default text button style states.](https://lh3.googleusercontent.com/BYjS_Tdp0yXd5Dh1aupX_ELYzONtiZU21cT0y1kA5Pb3ne2T43AcIQ85r6jYIkHW6yRp0kQb7TNPiw5qKB9OuAyLUK1GKAa84krq1YOktFnf=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed

## Shape morph

<!-- sources: specs (single-source) -->

### Pressed state

Buttons may shift toward a square form upon being pressed. A consistent pressed shape is required for both square and round buttons.

Every button size has a distinct corner radius. [View complete button corner dimensions](https://m3.material.io/m3/pages/common-buttons/specs#b1f39738-6f3a-409b-8f08-4cab6d78d756)

![Shape changes of a button.](https://lh3.googleusercontent.com/Si9asaI7X7SFuvDU46W5nHcZ9p9EVqCsu1Tb4Qfp1iPp2ho_kp85z_RXtK9EcyBqT5eoV-A4i8sJSQeDlY-tBGTl21KSLqLGpzM66hTvyZ67=s0)

1. Enabled
2. Hovered
3. Pressed

### When selected

Toggle buttons shift their idle form from round (unselected) to square (selected), besides altering shape during a press.

A round shape should be used for selection if the square form is used when unselected.

![Shape changes of a toggle button.](https://lh3.googleusercontent.com/5hC5Vdz-txbFAuGYY8Bkij-tCNyyjHc1B2zDoFQ5WWkR9Aw6yCNB8hKYi3CO0DJ2xlNab2JbXSPsm4HrByy21SU6_KVLN7PYaiSOeDlSmsbc=s0)

1. Enabled
2. Hovered
3. Pressed
4. Selected

## Responsive

<!-- sources: guidelines (single-source) -->

### Resizing

Buttons may modify their arrangement, alignment, size, and appearance to suit various user requirements and settings when adjusting layouts for large screen devices.

Select the most suitable button placement according to the dimensions of the screen.

![Flights app in compact screen with buttons below flight information.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm0vwgx-41.png?alt=media)

In a small window, Filled buttons sit at the bottom right under flight details

![Flights app in large screen with buttons to the left of flight information.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm0wuqe-40.png?alt=media)

In a wide window, Filled buttons sit aligned to the start next to flight information

As the width of a button is modified, its label text and icon remain grouped and centered.

![2 buttons with horizontally centered text labels.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm0y1g6-42-do.png?alt=media)

✓ **Do:** Ensure that the label text and icon remain centered and grouped together

![1 button with centered text label, 1 button with icon and label aligned to opposite edges.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm0yith-43-dont.png?alt=media)

✗ **Don’t:** Avoid separating the label text from the icon or allowing them to align to different edges of the button

You can modify Buttons to adjust their scaling and size for various breakpoints.

Limit the width of buttons or position them next to different components to prevent them from becoming too wide on big windows.

![Button width is over-stretched with screen width.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm0zsof-44-dont.png?alt=media)

✗ **Don’t:** Avoid letting the button expand so much that it becomes a long, flat shape containing minimal content

### Presentation

Button positioning and dimensions may shift when parent containers, like cards, adjust for bigger displays.

To ensure keyboard navigation and screen readers have a uniform experience, maintain the same sequence for items, such as buttons, across small and large screens.

![2 buttons scaling to accommodate different device sizes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm11hfb-45.png?alt=media)

While Buttons may shift within the layout, the sequence of elements must be preserved

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Users utilizing assistive technology must have the capacity to perform these actions:

- Execute a task by using a button
- Reach and trigger a button

### Interaction & style

#### Color contrast

To follow accessibility guidelines, buttons that are enabled must maintain a 3:1 contrast ratio against their background.

For tonal, filled, and elevated button styles, this is calculated from the container; for text and outlined button styles, it is measured from the label text.

![Diagram of color contrast ratios for buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm13hkn-01.png?alt=media)

Elements are easier to distinguish with increased contrast

#### 200% text size

Select brief strings to prevent too much truncation or text wrapping.

Button text on Android must be brief so it stays within two lines when scaled to 200%. Should a label be cut off because it surpasses this length, offer a different method to view the entire text using one tap.

![200% text size on a mobile screen. The overly long button text wraps to a second line: “Download playlist for offline access”.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm14hok-02-caution.png?alt=media)

exclamation Caution Select brief strings to prevent too much truncation or text wrapping

#### Rapid clicks

To prevent resonant effects when animations overlap, a modified motion curve is available for the web. This ensures a more fluid feel during interactions involving several consecutive taps or clicks.

[Video: Use the modified motion curve if rapid click or pointer interactions are expected](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm15x7t-GM3_Buttons_Accesibility%2004%20-%20v02.mp4?alt=media)

### Keyboard navigation

| Keys           | Actions                    |
| -------------- | -------------------------- |
| Tab            | Move focus toward a button |
| Space or Enter | Activate a button          |

### Labeling elements

For a button, the accessibility label must be identical to the text displayed on it, for example **Done** , **Send** , or **Reply** .

Additional context may be included here if needed.

![Accessibility tags for a text-only button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm17kt7-03.png?alt=media)

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Color: Updated color assignments and support for dynamic color. Labels and icons utilize a single color. The Neutral text button is discouraged now.
- Icons: A 20dp size is now standard for trailing and leading icons
- Shape: Height choices have increased and corners are fully-rounded

![Rectangular M2 buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm1vatd-04.png?alt=media)

M2: A height of 36dp and corners with a small radius characterize Buttons

![Round-cornered M3 buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmmm1vtk3-05.png?alt=media)

M3: At 40dp, default buttons possess a greater height and corners that are completely rounded

