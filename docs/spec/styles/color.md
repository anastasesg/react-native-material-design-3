---
name: color
category: styles
stage: composed
prose: rewritten in new words by a local model; the rewrites are in color.rewrites.json
sources:
  - page: styles/color/advanced/overview.md
    url: https://m3.material.io/styles/color/advanced/overview
    lastmod: 2026-07-17
  - page: styles/color/system/overview.md
    url: https://m3.material.io/styles/color/system/overview
    lastmod: 2026-07-23
  - page: styles/color/advanced/adjust-existing-colors.md
    url: https://m3.material.io/styles/color/advanced/adjust-existing-colors
    lastmod: 2026-07-17
  - page: styles/color/advanced/apply-colors.md
    url: https://m3.material.io/styles/color/advanced/apply-colors
    lastmod: 2026-07-17
  - page: styles/color/advanced/define-new-colors.md
    url: https://m3.material.io/styles/color/advanced/define-new-colors
    lastmod: 2026-07-17
  - page: styles/color/choosing-a-scheme.md
    url: https://m3.material.io/styles/color/choosing-a-scheme
    lastmod: 2026-07-17
  - page: styles/color/dynamic/choosing-a-source.md
    url: https://m3.material.io/styles/color/dynamic/choosing-a-source
    lastmod: 2026-07-17
  - page: styles/color/dynamic/content-based-source.md
    url: https://m3.material.io/styles/color/dynamic/content-based-source
    lastmod: 2026-07-17
  - page: styles/color/dynamic/user-generated-source.md
    url: https://m3.material.io/styles/color/dynamic/user-generated-source
    lastmod: 2026-07-17
  - page: styles/color/resources.md
    url: https://m3.material.io/styles/color/resources
    lastmod: 2026-07-17
  - page: styles/color/roles.md
    url: https://m3.material.io/styles/color/roles
    lastmod: 2026-07-27
  - page: styles/color/static/baseline.md
    url: https://m3.material.io/styles/color/static/baseline
    lastmod: 2026-07-17
  - page: styles/color/static/custom-brand.md
    url: https://m3.material.io/styles/color/static/custom-brand
    lastmod: 2026-07-17
  - page: styles/color/system/how-the-system-works.md
    url: https://m3.material.io/styles/color/system/how-the-system-works
    lastmod: 2026-07-23
---

# Color

Sources: [Advanced overview](https://m3.material.io/styles/color/advanced/overview) · [System overview](https://m3.material.io/styles/color/system/overview) · [Advanced adjust existing colors](https://m3.material.io/styles/color/advanced/adjust-existing-colors) · [Advanced apply colors](https://m3.material.io/styles/color/advanced/apply-colors) · [Advanced define new colors](https://m3.material.io/styles/color/advanced/define-new-colors) · [Choosing a scheme](https://m3.material.io/styles/color/choosing-a-scheme) · [Dynamic choosing a source](https://m3.material.io/styles/color/dynamic/choosing-a-source) · [Dynamic content based source](https://m3.material.io/styles/color/dynamic/content-based-source) · [Dynamic user generated source](https://m3.material.io/styles/color/dynamic/user-generated-source) · [Resources](https://m3.material.io/styles/color/resources) · [Roles](https://m3.material.io/styles/color/roles) · [Static baseline](https://m3.material.io/styles/color/static/baseline) · [Static custom brand](https://m3.material.io/styles/color/static/custom-brand) · [System how the system works](https://m3.material.io/styles/color/system/how-the-system-works)

Contents:

- Advanced: Overview
- System: Overview
- Advanced: Adjust existing colors
- Advanced: Apply colors
- Advanced: Define new colors
- Choosing a scheme
- Dynamic: Choosing a source
- Dynamic: Content based source
- Dynamic: User generated source
- Resources
- Roles
- Static: Baseline
- Static: Custom brand
- System: How the system works

## Advanced: Overview

<!-- sources: overview (single-source) -->

Establish, use, or modify colors to build a distinct, polished color experience

Complex modifications, ranging from the establishment of new color roles to altering the standard color mapping of a component, consist of three primary activities: adjusting, defining, or applying colors.

![Collage of green primary color mapped to a custom volume component; a custom teal tertiary color role applied to a weather widget; a custom orange caution color; and an illustration of an avatar in yellow, red, and green color themes](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwt29uqj-1.png?alt=media)

Complex modifications allow for remapping component colors, creating extra colors beyond the scheme, establishing unique color roles, and using dynamic color for imagery.

### Apply colors

Custom methods or locations for using colors are available beyond the standard options.

[Merge several color schemes](https://m3.material.io/m3/pages/advanced/apply-colors#5ceacf6b-364e-4dab-83db-299c691cb21d) Integrate various color schemes within one app, for example, pairing a dynamic content-based scheme with a baseline scheme.

[Adjust color assignments for UI elements](https://m3.material.io/m3/pages/advanced/apply-colors#d15f5373-c03b-4282-a309-db569975d395) Modify the standard color mapping of a component, or assign colors to components you created.

### Define new colors

By expanding the standard color roles, you are able to include additional colors in your color scheme.

[Establish static colors](https://m3.material.io/m3/pages/advanced/define-new-colors#f13116d1-3023-44b9-b0b5-2ee07dc1af5f) (previously called custom colors) Incorporate colors into a dynamic color scheme that remain static, which helps with semantic colors.

[Establish unique color roles](https://m3.material.io/m3/pages/advanced/define-new-colors#baed14ce-4be8-46aa-8223-ace5d45af005) Develop additional color roles for use in conjunction with the 26+ default color roles.

### Adjust existing colors

To modify how dynamic colors look, you are able to manage the results of the color algorithm.

[Create a custom baseline scheme](https://m3.material.io/m3/pages/advanced/adjust-existing-colors#c6810874-a320-4684-8df6-3869887ea49c) By entering colors, you are able to establish your own baseline scheme.

[Create a personalized dynamic scheme](https://m3.material.io/m3/pages/advanced/adjust-existing-colors#e169ea0f-a190-4cd1-b0d4-4e3616964129) Custom dynamic schemes can be generated by establishing your own color algorithm rules.

To ensure scheme colors align more closely with your input colors, [employ color fidelity](https://m3.material.io/m3/pages/advanced/adjust-existing-colors#cb49eeb4-3bbd-4521-9612-0856c27f91ef).

## System: Overview

<!-- sources: overview (single-source) -->

Build customized, inclusive palettes that convey the brand, state, and hierarchy of your product

**Material color system components:**

- Integrated combinations of colors that ensure accessibility
- More than 26 color roles linked to Material Components
- Included colors for dark theme
- A fixed baseline color scheme where every color role has a default color
- Capabilities for dynamic color, such as colors derived from content or created by users

[Discover the system's operation](https://m3.material.io/m3/pages/color/how-the-system-works)

[Video: Learn about the value and function of Material 3’s dynamic color system and how it differs from past color systems](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Flinbli4g-MAT020.01-v4.mp4?alt=media)

View transcript

![Primary, on primary, primary container, and on primary container roles shown in baseline light theme color scheme.](https://lh3.googleusercontent.com/5J0Ys6e-vzMeQPCfAMQcY147g2yFpXFrJEZK-AB8x8wGKMzdeQX3_GxE-xCOwuBANbYWr-g29epip05CF7fTGVz5gTc7wTBzFNp7AzXmdCVX=s0)

Dynamic updates are not applied to the baseline color scheme

![Diagram showing an input color resulting in a simplified illustration of four roles of a color scheme. Shown in green and yellow in light theme.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Fln9uoi8a-dynamic%20color.png?alt=media)

UI colors are modified by a dynamic color scheme according to various sources, such as a wallpaper

![Diagram showing an orange input color generating a static orange color scheme for an auto heating UI element.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Fln9uorlq-semantic-colors.png?alt=media)

Certain hues, including semantic colors, may be configured to avoid dynamic shifts

UI elements can have colors automatically created and allocated by products that utilize dynamic color.

This provides:

- Personalized UI
- Accessible contrast
- User-controlled contrast
- Automatic dark theme

[Video: The UI colors change dynamically](<https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0ob8aeg-Untitled%20video%20(1).mp4?alt=media>)

### Resources

| Type | Link | Status |
| --- | --- | --- |
| Design | [Design Kit](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/theming/Color.md) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/designsystems/material3#dynamic_color_schemes) | Available |
|  | [Flutter](https://pub.dev/packages/dynamic_color) | Available |
| Tools | [Material Theme Builder](https://www.figma.com/community/plugin/1034969338659738588/material-theme-builder) | Available |

### What's new

May 2025

#### Three levels of contrast

Three contrast tiers are provided by color roles, allowing users to pick the option most appropriate for their visual requirements. Tokens are also used for contrasts.

![Email app in standard contrast.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmrw9ybms-05.png?alt=media)

Standard contrast

![Email app in medium contrast.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmrwa03ny-06.png?alt=media)

Medium contrast

![Email app in high contrast.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmrwa0o3p-07.png?alt=media)

High contrast

August 2024

#### More colorful text and icons

To increase vibrancy without sacrificing accessible color contrast, the light theme modifies these color roles:

- On primary container
- On secondary container
- On tertiary container
- On error container

Affected components:

- Badges
- Buttons
  - Buttons
  - Extended FAB
  - FAB
  - Icon buttons
  - Segmented buttons
- Chips
- Lists
- Menus
- Navigation bar
- Navigation drawer
- Navigation rail
- Switches
- Toolbars

![Comparison of the color before and after the update, with FAB and button examples.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmrwa1hcg-08.png?alt=media)

Text and icons now feature more vibrant colors

Oct 2023

#### Reorganized guidelines

A fresh explanation of the identical color system. The following parts were revised:

- [How the system works](https://m3.material.io/m3/pages/color/how-the-system-works)
- [Advanced customizations](https://m3.material.io/m3/pages/advanced/overview)
- [Color resources](https://m3.material.io/m3/pages/color-resources)

![Diagram illustrating guidelines being reorganized](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Fln9upnnh-reorganized-guidelines.png?alt=media)

Updated and restructured are the guidelines

Feb 2023

#### Tone-based surface colors

The old method of using +1 to +5 elevation for surfaces was swapped for [Tone-based surface color roles](https://material.io/blog/tone-based-surface-color-m3). These updated roles provide greater versatility and aid color capabilities, like contrast managed by the user, since they are no longer linked to elevation.

![Simplified tablet UI showcasing the application of surface roles, shown in light theme](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Fln9urd5o-%5B1P%5D%20what-is-new-surface.png?alt=media)

Greater versatility and assistance are provided by updated surface colors based on tone

To match Android SysUI, the color system underwent technical modifications:

- Changed the surface of the default light theme from tone 99 to tone 98
- Raised the neutral palette chroma from 4 to 6
- Made surface roles in dark theme a bit darker

![Before and after swatch of the default light theme surface, showcasing the difference in chroma and tone](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Fln9urxta-chroma-tone-update.png?alt=media)

Adjustments to chroma and tone for the surface of the default light theme

Feb 2023

#### Additional accent colors

Greater versatility in applying color is offered by extra accent hues within the scheme. Specifically, the **primary**, **secondary**, and **tertiary** accent categories now include fixed colors that remain constant regardless of dark or light themes.

![Fab and star icon show in fixed and fixed dim roles, in both light and dark theme](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Fln9utr1z-whats-new-fixed-colors.png?alt=media)

More options for applying color are offered by extra accent colors

## Advanced: Adjust existing colors

<!-- sources: adjust-existing-colors (single-source) -->

To modify how colors look inside the standard roles, you are able to manage the results of the color algorithm.

### Define your own baseline scheme

Custom baseline schemes can be created by providing your own colors.

#### Why

To maintain fixed app colors that ignore dynamic color and instead showcase your brand, you can establish a personal baseline scheme. Material generates the standard color roles using values based on your reference colors once you specify custom input colors for the neutral, tertiary, secondary, and primary colors within the scheme.

![Above, a logo of two trees featuring dark green, orange, and pale blue colors. Below, each of those colors is show as a circle, with an arrow pointing from it to a set of chips showing color roles produced from the original color.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwt7zkg8-1.png?alt=media)

A static baseline scheme can be created by entering your own colors. This illustration shows how primary, secondary, and tertiary colors are generated using colors from the logo.

#### How

Enter custom hues for neutral, neutral variant, tertiary, secondary, and primary via the Material Theme Builder. This tool creates a color scheme using your selections, and these color roles function just like those found in any standard Material scheme.

#### Best practices

- Usually, the scheme's most striking tones are tertiary and primary, where the tertiary hue complements the primary. In descending order of saturation, neutral, neutral variant, and secondary colors share the primary hue. To achieve the visual harmony intended by Material and ensure components look correct, place your colors in the correct categories.
- You can toggle [color fidelity](https://m3.material.io/m3/pages/advanced/adjust-existing-colors#cb49eeb4-3bbd-4521-9612-0856c27f91ef) if the resulting colors deviate from your expectations. This tool modifies tones to align with your original input color.
- You might have to [define custom color roles](https://m3.material.io/m3/pages/advanced/define-new-colors#baed14ce-4be8-46aa-8223-ace5d45af005) if the 26+ standard color roles are insufficient.

### Define your own dynamic scheme

Custom dynamic schemes can be created by specifying color algorithm rules.

#### Why

Manage how colors look in your application while still adhering to dynamic color. You might, for instance, desire for your app to align with the wallpaper theme of the user, yet look more vivid than the standard dynamic theme colors.

![Thumbnail of a red floral wallpaper with two arrows leading out of it, labeled 1 and 2. Arrow 1 leads to a set of red colors chips produced from the wallpaper. Arrow 2 points to another set of red color chips, which appear more vibrant than the first.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwt809t2-2.png?alt=media)

1. Default specs generate dynamic colors based on a red wallpaper chosen by the user
2. Custom-defined specs generate dynamic colors based on that same wallpaper

#### How

- By adhering to chroma and hue settings for every color set (neutral variant, neutral, tertiary, secondary, and primary), Material creates the color scheme. Refer to [how the system works](https://m3.material.io/m3/pages/color/how-the-system-works) for further details. You need to supply your own chroma and hue values for these color sets to modify their look and create a custom dynamic scheme.
- After establishing these values, you can specify a unique scheme variant and use Material Color Utilities (MCU) to produce the scheme dynamically and assign color values to every role within it.

#### Best practices

- Only think about creating custom color roles when standard Material color options fail to produce the colors you want.
- You can toggle [color fidelity](https://m3.material.io/m3/pages/advanced/adjust-existing-colors#cb49eeb4-3bbd-4521-9612-0856c27f91ef) if the resulting colors from your input differ from your expectations. This tool modifies tones so they align with your input color.
- To gain more authority over how colors look, you might [define custom color roles](https://m3.material.io/m3/pages/advanced/define-new-colors#baed14ce-4be8-46aa-8223-ace5d45af005) if the default Material roles are insufficient.

### Use color fidelity

To ensure scheme colors align more closely with your input colors, you can use color fidelity.

#### Why

To ensure foreground and background components have enough contrast for visual accessibility, Material scheme colors are linked to specific tones. Occasionally, this mapping stops colors from looking correct, for instance, if a shade is too pale to look vivid. Color fidelity is a capability that modifies tones during these instances to reach the desired look while maintaining visual contrast.

![Above, a dark purple circle with an arrow labeled 1 pointing to a set of color chips, whose colors appear similarly dark.
Below, a dark purple circle with an arrow labeled 2 pointing to a set of color chips, whose colors appear lighter.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwt80nic-3.png?alt=media)

1. Color roles generated using color fidelity
2. Color roles generated lacking color fidelity

#### How

- Within the Material Theme Builder, fidelity is activated or deactivated by switching the “match color” setting on your input color. When you [define static colors](https://m3.material.io/m3/pages/advanced/define-new-colors#f13116d1-3023-44b9-b0b5-2ee07dc1af5f) or [create a custom baseline scheme](https://m3.material.io/m3/pages/advanced/adjust-existing-colors#c6810874-a320-4684-8df6-3869887ea49c) using Theme Builder, fidelity is active by default.
- You may use a boolean in code to mark specific color roles in your scheme, which controls whether fidelity is off or on for those colors.

#### Best practices

- You can switch fidelity on or off while creating static colors or a custom baseline scheme to see which option fits your design goals best.
- Since color fidelity modifies tones (the darkness or lightness of colors), you should combine correct [colors roles](https://m3.material.io/m3/pages/color-roles) to maintain accessible contrast, like matching a background color with its related foreground “on” color.

### Harmonize colors

You are able to auto-modify the hue of static colors within dynamic schemes to ensure they harmonize with the primary color of the scheme.

#### Why

Fixed hues can conflict aesthetically with the shifting tones of a scheme. Material offers a 'harmonize' feature as an option to subtly modify static colors, ensuring they blend more smoothly within dynamic schemes.

Tones with similar hues look more attractive as a pair than those with distant hues. Following this rule, harmonization modifies static colors' hues to align them more closely with the primary color of the scheme.

![Diagram comparing static colors in an app to harmonized static colors](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwt814il-4.png?alt=media)

1. The color scheme in this instance includes: Green for the primary color, Static blue, and Static orange
2. Green serves as the primary color
3. Static blue
4. Static orange
5. These static colors shift their hue toward the primary color on the color wheel during harmonization. This makes the final colors look more attractive as a group since their hues are more similar.

Harmonization restricts how much a color's hue shifts so that static colors (like red for signaling errors) keep their semantic meaning. These colors shift toward cooler or warmer hues but do not look like different color categories.

![Diagram showing the limited range of harmonized hues](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwt81svm-5.png?alt=media)

Harmonization restricts how much a hue shifts to maintain the color's semantic intent. As an illustration, a red color (1) might shift toward a cooler (2) or warmer (3) tone, yet it won't look orange or purple.

#### How

- For every static color included in your scheme, the overflow menu in the Material Theme Builder lets you enable or disable harmonization.
- To harmonize colors via code, employ the ‘Blend’ function provided by [Material Color Utilities](https://github.com/material-foundation/material-color-utilities).

#### Best practices

- Because harmonization modifies a static color based on the primary color of the scheme, examine several schemes to understand the possible variations in dynamic color.
- Avoid harmonizing colors that must remain entirely uniform, like brand colors.

## Advanced: Apply colors

<!-- sources: apply-colors (single-source) -->

### Combine multiple color schemes

Combine several color schemes within one app experience, for example, pairing a dynamic content-based scheme with a baseline scheme.

![Smart home control screen showing media controls, light controls, and wifi and thermostat controls. Annotation 1 points to the media controls, which are colored in a teal scheme. Annotation 2 points to the remaining controls, colored in a red scheme.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwt7bogx-1.png?alt=media)

1. Media controls use a teal color scheme derived from local album art
2. The remaining UI uses a red color scheme created by the user from their wallpaper

#### Why

Applying local color derived from content can improve the user's experience when your app includes media-heavy sections, like a media player.

#### How

- Establish a uniform color base for your application by beginning with a [user-generated dynamic](https://m3.material.io/m3/pages/dynamic/user-generated-source) or [baseline](https://m3.material.io/m3/pages/static/baseline) scheme.
- Use this base to [map content-based color roles to contained spaces](https://m3.material.io/m3/pages/dynamic/content-based-source) for highlighting or honoring content. An app for music, for instance, could use colors from a particular album cover to strengthen the user's link to their music library.

#### Best practices

- Think about UI content placement and how content-based color might improve user interaction. Use your current app layout to identify spots for content-based color.
- **Create hierarchy and guide focus:** Apply content-based color to establish a visual order and highlight specific content when a screen contains numerous actions and data types.
- **Connect and group on-screen content:** For repeated items in collections or lists that need to be distinct, use content-based color to link related parts. This allows users to rapidly identify and match connected data, like an action and its corresponding list item.
- **Create immersive content color experiences:** Use full-screen content-based color to help users feel situated during content-centric tasks, such as a purchase flow or media control.
- **Connect content-based color to its origin:** Ensure the source of the content-based color remains visible by using that color. This demonstrates to users where the content-based color comes from. Do not use content-based color in areas where the actual content is hidden.
- **Restrict the variety of color source types on one screen:** Use no more than two color schemes from distinct source types per screen. Visual chaos and confusion can result from too many color schemes. As an instance, one type of on-screen content (like album art) can be paired with a user-generated or baseline color scheme.
- **Avoid substituting semantic colors:** Be careful using content-based color where conventional color meanings or semantic colors are vital for accessibility. Because it might hinder comprehension, do not replace a typical green positive action or a typical red error message with dynamic content-based color.

![Photo options screen in a red theme. Photo editing controls are displayed underneath the photo, and are colored in a teal scheme sourced from the photo.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwt7czj9-2.png?alt=media)

Apply content-based color to establish a hierarchy and highlight specific elements when a screen contains numerous actions and data types. In this example, a content-based scheme derived from the image is utilized to emphasize the photo editing controls.

![A feed of cards listing different activities. The first card shows an image of a yellow tape cassette, and its UI is colored in a yellow scheme. The second card shows an image of a green plant, and its UI is colored in a green scheme.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwt7dkn6-3.png?alt=media)

Content-based color assists in linking connected parts within repeated item collections or lists where distinction is useful. This allows users to rapidly identify and group linked data, like an action and its corresponding list item. For this activity list, a scheme derived from the primary image colors each card.

![Media control screen where a podcast called Early Aughts is playing. The screen displays a teal colored album art for the podcast. The entire screen is colored in a teal scheme.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwt7dy9t-4.png?alt=media)

Users can be guided through content-centric journeys, like a purchase flow or media control, using full-screen color moments. The provided media control screen utilizes a scheme derived from the album art in context for its entire coloring.

### Map or remap colors on UI elements

Modify the standard color assignments of a component, or use colors for components you created yourself.

![A custom volume slider component next to a design software UI palette displaying a list of color roles. The primary color role is linked to the mute button on the volume slider.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwt7eaxg-5.png?alt=media)

You may assign colors to current Material components, or apply them however you wish to bespoke components, like this particular volume slider.

#### Why

To enhance style or utility (like visual contrast), you might adjust the default color mapping of a Material Component or assign colors to a custom-built component.

#### How

Select a suitable color role by considering the way the color functions (refer to [color roles](https://m3.material.io/m3/pages/color-roles) ) and the degree to which that role aligns with your desired design expression.

##### Design

- Pick the element or component in Figma you intend to remap, ensuring its colors appear within the Design panel located on the right side
- Hover over the specific color row in the Design panel and click the **Style** icon (four dots) to trigger a selection dialog
- Look up your theme name to view the color roles that are available
- Choose the color role that best fits how that color functions within the component. For instance, you might swap a component's background color for the **surface** color role, or use **on surface** for icons and text. Refer to [Color roles](https://m3.material.io/m3/pages/color-roles) for further guidance on color placement
- Click **Use style** to assign that color to the chosen objects
- Continue this process until every color in the component is swapped for a color role from your scheme

#### Best practices

- Ensure the component utilizes color roles that satisfy Material contrast standards. Roles beginning with "on-" are certain to provide enough contrast against their matching role. Different color role combinations might fail the 4.5:1 (small text) and 3:1 (large text) Material contrast requirements.
- When using a dynamic scheme, verify the component's appearance across various themes (including blue, green, yellow and red; dark and light) to confirm the dynamic color is correct
- Use color roles instead of tonal palette values or static values, because those colors will fail during contrast control, light and dark themes, and other features. You may modify current colors or create new ones if a role's color is unsuitable.

## Advanced: Define new colors

<!-- sources: define-new-colors (single-source) -->

To expand upon the default color roles from Material, you may incorporate additional colors into your scheme.

### Define static colors

_Previously called custom colors_

Static colors can be added to your scheme so they remain constant during dynamic shifts. Material provides four derived color roles based on a chosen reference color, ensuring they match the style of current roles within the color scheme.

![Diagram showing (1) a green circle, with an arrow leading from it to (2) a set of four color chips named Success, On Success, Success Container, and On Success Container. Below (3 and 4), the green Success colors are applied to a home control UI.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwt7wrjx-1.png?alt=media)

1. Four fresh color roles are created using a green source color
2. The source color produces a group of new "Success" color roles
3. The WiFi icon uses the On success container color
4. A card container utilizes the Success container color

#### Why

To convey semantic signals, such as a green success state, or for brand identity, static colors might be necessary in your app. If you use the Material system to specify these colors, they will be compatible with current Material colors and enable capabilities such as user-controlled contrast and dynamic color.

#### How

Enter a personalized hue using the Material Theme Builder. From this base, Material generates four color roles. These include the main color, on-main color, container color, and on-container color, which adhere to the accent color standards of the primary scheme and share identical UI application rules. For further details, check [map or remap colors on UI elements](https://m3.material.io/m3/pages/advanced/apply-colors#d15f5373-c03b-4282-a309-db569975d395).

#### Best practices

- You may toggle color fidelity if the results from your input color look wrong. This tool, [Color fidelity](https://m3.material.io/m3/pages/advanced/adjust-existing-colors#cb49eeb4-3bbd-4521-9612-0856c27f91ef), modifies tones so they align with your input color.
- A static color example is provided by Material via the red Error color, meaning a custom static color for semantic red is unnecessary.
- When a dynamic scheme includes static colors, you have the option to [harmonize your static colors](https://m3.material.io/m3/pages/advanced/adjust-existing-colors#1cc12e43-237b-45b9-8fe0-9a3549c1f61e) with the primary color of the scheme. This slightly alters the hues of static colors to be cooler or warmer for better visual unity, though the semantic meaning of the hue range remains.

![Green card in a home control UI shown under three different color schemes: purple, red, and yellow. In each scheme, the green card color appears slightly shifted to look more harmonious with the overall color.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwt7xb07-2.png?alt=media)

To ensure they blend with the general palette, dynamic color can be used to align static colors.

![Transit app UI with orange, green, and red color-coded subway lines and icons. The same screen is shown under a purple, red, and yellow scheme. In each screen, the subway line colors appear the same.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwt7xlqa-3.png?alt=media)

If values are linked to actual origins, like real-world signage or brand colors, colors may remain entirely static and avoid harmonization.

### Define custom color roles

Beyond the standard color scheme, you are able to create unique color roles. If you follow the Material method (setting contrast needs, starting tones, and a reference palette), these roles provide colors tailored to your requirements and integrate smoothly with functions like user-controlled contrast.

![(1) a palette of Primary color chips in tones labeled 0 to 100, with tone 50 circled. (2) The chosen color against the primary container color, with 3:1 labeled on the border. (3) The chosen color applied to a large weather icon in a weather widget.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwt7y1c2-4.png?alt=media)

1. A primary tonal palette, where tone 50 is set as the primary graphic default value
2. A color swatch demonstrating a 3:1 accessible contrast of primary container and primary graphic
3. A weather widget utilizing the primary graphic color role over the primary container

#### Why

If the provided static colors or the current scheme's palette are insufficient for your product, you can establish unique color roles. It is advisable to build these inside the Material system to ensure compatibility with user-controlled contrast and dynamic colors.

#### How

Define your fresh hue as a color role by detailing these requirements:

- **Palettes and reference tones:** You need to pick a value from a Material palette (primary, secondary, tertiary, neutral, neutralVariant, error) and a reference tone (such as: primary70, primary80, primary90…) for every color role in both dark and light themes.
- **Color pairings:** Define any visual links within your design, including color pairs acting as background and foreground, or those needing a specific tone delta (variation in darkness or lightness).
- **Contrast:** Ensure that your unique foreground and background color pairings satisfy [Material's contrast minimums](https://m3.material.io/m3/pages/designing/color-contrast) .

After establishing these requirements, create the updated color roles within your personal dynamic color object. You can then use Material Color Utilities (MCU) for every color role to produce values dynamically, based on factors like contrast level or user theming.

#### Best practices

Only think about creating custom color roles when different Material color solutions fail to provide the colors you want.

## Choosing a scheme

<!-- sources: choosing-a-scheme (single-source) -->

Brand identity and consistency are highlighted by static color schemes, whereas dynamic schemes prioritize user preferences or content to increase the personal feel of products

All color roles, relationships, and colors for a product in both dark and light themes are defined by a **color scheme**.

Material utilizes two types of color schemes:

1. Static
2. Dynamic

[Video: Discover when and how to use different color schemes, including static baseline, dynamic user-generated, and dynamic content-based color schemes](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Flinbzkgu-MAT020.05-v2%20Internal.mp4?alt=media)

### Static color

Using static color is similar to typical color processes you might know. These static colors remain constant regardless of in-app content or user input.

A fixed foundational palette, featuring standard mappings and color allocations, is supplied by Material.

![Email UI in blue baseline scheme, shown in dark and light theme.](https://lh3.googleusercontent.com/j-JLmGXG9zrnK7fJ7-FsVu1lEpz9oLlYVlRAmaTA3tcI_BYxJETtJ2ukAB5EPokqWwzsKHdBEFBYY11G4tm4BmP64HNPxwybufl2eozWyTE=s0)

In the baseline color scheme, colors remain static

**Included items:**

✓ Colors that are accessible ✓ A baseline color scheme that is pre-made ✓ Colors that keep an M2 app functional ✓ The capacity to switch to dynamic color simply later on

**Items that are _not_ included:**

✗ Custom colors ✗ Hues that shift according to in-app content or the user's wallpaper ✗ Contrast options managed by the user

#### **Use static (baseline) color if**

- Dynamic color implementation isn't your current priority (yet transitioning later is simple)
- To gain M3 capabilities without disrupting your application during an M2 migration
- Enterprise clients are your target and wouldn't value custom contrast options or individual color schemes
- iOS is the platform your product targets

**Selecting a baseline?** [**Begin your design using baseline colors**](https://m3.material.io/m3/pages/static/baseline)

### Dynamic color

An accessible color scheme is generated automatically by dynamic color using a particular source color.

Since various source colors might be applied to the UI, starting your design with the baseline color scheme is recommended to verify that components in your product are linked to correct color roles. To preview your UI mocks with different source colors and make necessary tweaks, utilize the Material Theme Builder.

![Email UI changing from yellow, to red, to green color schemes,  shown in light and dark theme.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Flmb3ofmk-dynamic-color-animation.gif?alt=media)

Dynamic color schemes maintain identical color role mappings, even if the specific colors vary.

**Included items:**

✓ Colors that are accessible ✓ Dynamic palettes that shift according to in-app content or a user's wallpaper ✓ Options for sophisticated tweaks, such as chroma fidelity, to modify how dynamic colors appear ✓ Contrast levels managed by the user

**Items that are _not_ included:**

✗ Using identical UI colors on every device

#### **Use dynamic color if**

- Your goal is to highlight personalization within your product
- You desire colors that shift according to in-app content or a user's wallpaper
- You wish for your product to provide contrast settings managed by the user
- You are uncertain about requiring a combination of static and dynamic colors (as you develop, you can modify your color scheme to incorporate static colors)

**Selecting dynamic color? Proceed to** [**choose a dynamic color source**](https://m3.material.io/m3/pages/dynamic/choosing-a-source)

## Dynamic: Choosing a source

<!-- sources: choosing-a-source (single-source) -->

User preferences, such as wallpapers or content within the product, can be mirrored by dynamic color to modify a color palette.

Your product may obtain a source color in two different manners:

1. **User-generated color** derived from the wallpaper of a user
2. **Content-based color** sourced from internal app material, such as a book cover or music album

Discover [the mechanics of dynamic color](https://m3.material.io/m3/pages/color/how-the-system-works)

Since both dynamic color varieties offer personalization and accessibility, the choice depends on whether user preference or content is the primary focus of the product.

### User-generated color

Select a color origin created by users when:

- A thoroughly vetted, customized journey would help your users
- You wish to highlight the most current Material capabilities within your product

[**Begin using user-generated color**](https://m3.material.io/m3/pages/dynamic/user-generated-source)

![Thumbnail of a floral red wallpaper with a line pointing to an app screen with a red color scheme.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flnc8u840-01.png?alt=media)

A red wallpaper provides the basis for a dynamic user-generated scheme that colors this app.

### Content-based color

Select a color source derived from content when:

- Your product places content in the primary focus
- Some high-level tailoring is possible for your team
- Specific functions, such as media players, gain better usability through content-based color
- For contained screen elements near the source image, content-based color works best, even if that source image isn't constantly shown.

[**Begin using content-based color**](https://m3.material.io/m3/pages/dynamic/content-based-source)

![A thumbnail of a teal album art with a line pointing to an app screen with a teal color scheme.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Fln4j2i04-02.png?alt=media)

An application utilizing a dynamic content-based scheme derived from the album art within the app.

### Multiple color sources

Opt for several color sources when:

- Several of the preceding conditions are satisfied by your product needs
- A small amount of complex tailoring is acceptable to you

[**Begin using user-generated color**](https://m3.material.io/m3/pages/dynamic/user-generated-source) **prior to customization**

![Thumbnail of green plants with a line (1) indicating green edit buttons in a photo app.
Thumbnail of red wallpaper with a line (2) indicating red share buttons in the same photo app.
](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Fln4j3qu9-03.png?alt=media)

1. Colors derived from an image within the app
2. Colors created by the user via their wallpaper

## Dynamic: Content based source

<!-- sources: content-based-source (single-source) -->

**Content-based color** is derived from internal app assets, including a video preview, logo, or album thumbnail image.

Similar to colors created by users, the image undergoes digital quantization analysis to pick one source color, which then determines the tones allocated to every color role.

**End-users observe, when using a dynamic content-based color scheme,**

- Imagery displayed on screen dictates the color of the system UI and the product
- An appearance that feels "smart"

![Screenshot of a messaging app on a tablet screen.](https://lh3.googleusercontent.com/qkzrtqlq4iJp60o9QNG7Fbl3e8HH4RZHlxkc45WwtZXK29xc19mxYYMsnvfRB0lurUrJSJ3h0wyPqnLj0tcomAV3cPhi3B-QxT7CBGicj86k=s0)

A messaging app utilizing content-based color

### Design with content-based color

- Use content color within app sections or applications to strengthen brand recognition and express a sense of individualization.
- A music app, for instance, could extract colors from an album cover to deepen the user's link to their collection. Alternatively, a news feed could use colors from a specific publisher to distinguish brands and assist with platform navigation.
- Any content-based color scheme relies on in-app content as its source, which can be implemented in a designated app region, like a single screen or a group of components.
- To begin: Utilize the roles and color tokens provided by the Theme Builder. Ensure the correct scheme is picked when generating color schemes from pictures via [Material Theme Builder](https://www.figma.com/community/plugin/1034969338659738588/material-theme-builder).
- Look into more complex customizations

### Develop with content-based color

- [Dynamic color based on content](https://github.com/material-components/material-components-android/blob/master/docs/theming/Color.md#content-based-dynamic-colors) – MDC-Android

## Dynamic: User generated source

<!-- sources: user-generated-source (single-source) -->

**User-generated color** is derived from the individual wallpaper of an Android user. After a digital analysis of the wallpaper, one source color is picked, and various tones are then designated for every color role.

**End-users view, when using a dynamic user-generated color scheme,**

- System UI and apps shift colors based on the wallpaper of the device
- An item with a customized appearance

![Mobile screenshot of Google Photos](https://lh3.googleusercontent.com/nRGjsdrnAV37pnk6lndvtTpYveBb7FUID7JSKlCWTa8csqBEDNT4bS0J0vGIr7xLxTz0YTXnekJBLDhrKaOR2ioAiQj9C6WerRZaisgFjlCQ=s0)

A work app utilizing dynamic color

![Mobile screenshot of Gmail in light theme.](https://lh3.googleusercontent.com/iNathyd2eaBruZBmo0jpvBs3xxWgGCLJlgubjFw4KEnDTH5aG4m5ddQsDkaDwoJkiSEzeIcQf14jjcVScEH13jZbKZ5lsaMy9e_CtcvpBg31xw=s0)

A work app utilizing dynamic color

![Mobile screenshot of Gmail.](https://lh3.googleusercontent.com/DeZMSmblekT7CJla66TuXekJ2mnhrENpzRb1Yjzusj0ZDNB553w6Jhq_gotbSMiyd5AcLLLC5Gn8w4W9EUYuzfYuf5gPsOm06ADeRr08Ly8=s0)

A work app utilizing dynamic color

### Design with user-generated color

Since individual devices will create the end colors dynamically, **prioritize grasping and utilizing the color roles of the system within your designs** instead of relying on a specific hex value.

Utilizing a color scheme from the Material Theme Builder is the simplest method; prioritize assigning color roles within your layouts rather than specific hex values. Subsequently, the Material Theme Builder allows you to evaluate design performance against various color choices created by users.

#### Use Material color roles in new design files

**Begin by using the Material Theme Builder to make a fresh theme and obtain the color roles**

1. Launch your Figma file. Click the **Resources** button located in the Figma toolbar
2. Locate the [Material Theme Builder plugin](https://www.figma.com/community/plugin/1034969338659738588/material-theme-builder) and click **Run**. A plugin dialog will appear, displaying Extended colors and Core colors within the default color scheme.
3. Access the **Settings** of the plugin (the gear icon found at the dialog's lower right) and check the boxes for **Generate State Layers** and **New theme color diagram**. This produces a useful visualization of your branded color scheme and creates state layers necessary for interaction design. [Read more regarding state layers](https://m3.material.io/m3/pages/interaction-states/state-layers)
4. Exit the settings menu
5. Choose **+ ADD NEW THEME** from the Current Theme dropdown at the dialog's top
6. Provide a brief name for your theme (this serves as the prefix for color roles in Figma)
7. Click **ADD THEME**
8. Pick **Primary** while **Custom** is active. A dialog will then ask you to choose a custom source color.
9. Type a Hex value for a color and press **Apply**. A complete color scheme will be produced.
10. Use the Current Theme dropdown at the top of the dialog to pick your theme
11. Highlight the components or frames in your file, then click **Swap** at the dialog's bottom right. Colors for any M3 Design Kit components will be updated automatically.

#### Apply color roles to an existing file or M3 Design Kit components

**Begin by adding the color roles to your file**

1. From your [Material Theme Builder](https://www.figma.com/community/plugin/1034969338659738588/material-theme-builder) document, duplicate the color chart of your chosen scheme and insert it into your own file (this allows the Design panel on the right side of the screen to access color roles via your local styles)

**Replace the colors within M3 Design Kit components with your own choices**

1. Click the **Resources** button located within the Figma toolbar.
2. Locate the [Material Theme Builder plugin](https://www.figma.com/community/plugin/1034969338659738588/material-theme-builder) and choose **Run**. A plugin dialog will appear, displaying Extended colors and Core colors as part of the default color scheme.
3. Pick your color scheme using the Current Theme dropdown found at the dialog's top.
4. Highlight the M3 Design Kit components or frames in your file requiring new colors, then press **Swap** at the dialog's bottom right. This process automatically changes baseline colors to those of your chosen scheme.

**Afterward, modify all other colors not tied to a color role**

1. Select everything and scan the Design panel's Selection colors on the right side of the screen to find and update non-color-role-based color styles or hex values
2. Swap any colors not beginning with the name of your chosen scheme for a matching color role
3. In the Design panel, move your cursor over a color row that is not based on a color role and click the **Style** icon (four dots) to trigger a selection dialog
4. Look up your scheme name to find available color roles
5. Pick the color-role-based color that best fits the purpose of that color (refer to [Color roles](https://m3.material.io/m3/pages/color-roles) for guidance on placement) and click **Use style** to update the objects
6. Continue this process until every non-color-role-based color within the file is substituted with a color role

#### Try out how your designs will look with dynamic color

1. Click the **Resources** button located within the Figma toolbar.
2. Locate the [Material Theme Builder plugin](https://www.figma.com/community/plugin/1034969338659738588/material-theme-builder) and click **Run**. A plugin window will appear, displaying Extended colors and Core colors as part of the default color scheme.
3. Choose Dynamic
4. Pick an image, or click the **Shuffle** icon for a random source color
5. Highlight the components or frames in your project that should use dynamic color, then click **Swap** at the dialog's bottom right. Their colors will then automatically change to the dynamic colors created by the user.
6. Try several different colors to understand how your product looks on various users' devices

**Want to modify the scheme? See [Advanced customizations](https://m3.material.io/m3/pages/advanced/overview)**

### Develop with user-generated color

- [Color documentation for Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/theming/Color.md)

## Resources

<!-- sources: resources (single-source) -->

Apply and build color palettes fast by utilizing tutorials and color tools

#### Material Theme Builder

Makers can use the Material Theme Builder (MTB) Figma plugin to simulate how dynamic color extracts hues and to build personalized tonal schemes.

A complete set of tokens, contrast verification, and a tonal scheme are generated by MTB.

The [plugin for Material Theme Builder](https://www.figma.com/community/plugin/1034969338659738588/material-theme-builder)

![Screenshot of Figma design software showing a color scheme diagram on the canvas, a modal popup with the Material Theme Builder UI, and color scheme styles listed in the right UI pane.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Fln49elwq-1-mtb.png?alt=media)

You can generate color schemes and integrate them into your layouts using Material Theme Builder.

### Tutorials and codelabs

- [Visualizing dynamic color in your app](https://codelabs.developers.google.com/visualize-dynamic-color?hl=en#0) — Discover ways to use colors chosen by users within your application
- [Designing with accessible colors](https://codelabs.developers.google.com/color-contrast-accessibility?hl=en#0) — Study the connection between color, contrast rules, and accessibility
- [Customizing Material color](https://codelabs.developers.google.com/customizing-material-color?hl=en#0) — Find out how to use the Material Theme Builder for custom themes and add them to Figma design mockups
- [Build a Material color scheme](https://www.figma.com/community/file/1248805263844976008/Build-a-Material-color-scheme) — Construct an M3 color scheme utilizing the color roles found in Material Components

## Roles

<!-- sources: roles (single-source) -->

Six categories—outline, surface, error, tertiary, secondary, and primary—contain 26 typical color roles.

### What are color roles?

Think of color roles as the "numbers" found on a paint-by-number canvas. They act as the link connecting UI elements to their assigned colors.

- **Material Components utilize color roles** These roles apply regardless of whether dynamic color or the static baseline scheme is employed. Any custom components within your product must be correctly linked to these specific color roles.
- **Accessibility is guaranteed by color roles** Accessible color pairings form the basis of the color system. A minimum contrast of 3:1 is provided by these pairs.
- **Tokens define color roles** Tokens are used to execute roles in code and design. A design token is a tiny, repeatable design choice that contributes to the visual identity of a design system.

![Example color swatches for all 45 color roles including Primary, Secondary, Tertiary, Error, Surfaces, Inverse roles, Scrim and Shadow roles.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2ms4t2-1.png?alt=media)

A visual representation of every Material color role, which also covers fixed accent colors and optional surface color add-on roles

### General concepts

Below are some useful terms found within color role titles:

- **Surface** – This role serves as the backdrop or for expansive, low-priority screen regions.
- **Primary, Secondary, Tertiary** – These accent roles highlight or diminish the prominence of foreground items.
- **Container** – These roles provide fill colors for foreground components such as buttons, but are not for icons or text.
- **On** – This prefix denotes colors for icons or text placed _on top_ of a linked parent. For instance, **on primary** colors text and icons over the **primary** fill.
- **Variant** – This suffix provides a less prominent option than the standard pair. For instance, **outline variant** is a subtler version of the **outline** color.

#### Pairing and layering colors

Use colors solely in the layering sequences or specific pairs detailed below to maintain proper visual contrast for accessibility within your app.

Visual accessibility can be compromised if colors are mixed incorrectly, especially during the use of dynamic color tools like user-controlled contrast.

![Pair of buttons shown at three different contrast levels. At every level, the text on the button is legible because the color roles are properly applied to the buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2msstb-2.png?alt=media)

✓ **Do:** To maintain accessibility and the desired look, layer and pair color roles correctly. In this instance, the two buttons using (1) primary, (2) on primary, (3) secondary container, and (4) on secondary container remain readable despite shifts in contrast.

![Pair of buttons shown at 3 different contrast levels. The text on the button becomes illegible because the color roles are improperly applied to the buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2mt0z5-3.png?alt=media)

✗ **Don’t:** Accessibility may be compromised and visual outcomes may be unexpected if color mappings are incorrect. Within this illustration, the contrast shifts, making the two buttons assigned to (1) primary, (2) primary container, (3) secondary container, and (4) on surface impossible to read.

### Accent color roles

Primary, secondary, and tertiary are the accent color roles. Distribute these among UI components according to their level of significance and required prominence. Be careful if you modify color roles for aesthetic reasons.

- **Primary roles** apply to key components and tasks requiring maximum prominence, such as a FAB for initiating a new message.
- **Secondary roles** suit items that lack a need for urgency or highlight, including a dismissive button or a navigation icon in its selected state.
- **Tertiary roles** serve minor parts needing distinct focus without being urgent, like a notification or a badge.

![A mail app showing a mix of primary, secondary, and tertiary accent colors used across the screen.](https://lh3.googleusercontent.com/zBAGamdJZfsDyiTUOll5jETI5pAQCimbOVfWX3IOqit-JKa_213YRHjLwhlcDDFt5CE5ACu6NDc_jAO3EWPiQ0hhV_jAnipweoAiUcZ8OyU=s0)

1. For key components, such as a FAB for creating messages or a starred message, apply primary colors
2. Use tertiary colors for minor highlights, such as a follow up suggestion badge
3. For low-priority items, such as an inbox icon's selection state or an inactive star icon's background, employ secondary colors

### Primary

Apply primary roles to the most noticeable UI elements, including active states, high-emphasis buttons, and the FAB.

- **Primary:** Icons, texts, and fills with high emphasis on surface
- **On primary:** Icons and text on primary
- **Primary container:** A fill color that stands out on surface, used for main components such as FAB
- **On primary container:** Icons and text on primary container

![4 color swatches: primary, on primary, primary container and on primary container.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2mtbil-4.png?alt=media)

The primary and primary container roles define the primary color, along with their corresponding “On” colors

![Primary color used for filled button, and "on primary" color used for the text within that button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2muo2k-5.png?alt=media)

1. On primary
2. Primary

!["Primary container" color used for FAB and "on primary container" color used for the text and icon within.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2kwfth2-6.png?alt=media)

1. On primary container
2. Primary container

### Secondary

Apply secondary roles to UI elements that are not as emphasized, like filter chips.

Four roles are secondary:

- **Secondary:** Icons, text, and fills that are less noticeable on surface
- **On secondary:** Icons and text placed on secondary
- **Secondary container:** A fill color for surface that is less dominant, used for recessive components such as tonal buttons
- **On secondary container:** Icons and text placed on secondary container

![4 color swatches: secondary, on secondary, secondary container, and on secondary container.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2mvccz-7.png?alt=media)

The roles for secondary colors consist of secondary and secondary container, along with their corresponding "On" colors

![An icon button using "secondary container" color, and an icon using "on secondary color."](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2mvlj0-8.png?alt=media)

1. Icon: On secondary container
2. Button: Secondary container

### Tertiary

Apply tertiary roles to create contrasting highlights that offset primary and secondary colors or draw more focus toward components like an input field.

Four roles are tertiary:

- **Tertiary:** Icons, text, and fills that complement the surface
- **On tertiary:** Icons and text placed on tertiary
- **Tertiary container:** A complementary container hue for the surface, used for elements such as input fields
- **On tertiary container:** Icons and text placed on tertiary container

![4 color swatches: tertiary, on tertiary, tertiary container, and on tertiary container.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2mzjt8-9.png?alt=media)

The tertiary and tertiary container roles, along with their corresponding "On" colors, make up the tertiary color roles

Designers may use tertiary color roles as they see fit. These are meant to enable more extensive color expression.

![A selected element using Tertiary Container as a background color and On Tertiary Container for text. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2n0pba-10.png?alt=media)

1. On tertiary container
2. Tertiary container

### Error

To signal error states, like a wrong password in a text field, employ error roles.

Four roles for errors exist:

- **Error:** A high-visibility hue for text, icons, and fills that signals urgency when placed on surface
- **On error:** Icons and text positioned over error
- **Error container:** A high-visibility fill hue placed on surface
- **On error container:** Icons and text positioned over error container

A static color is exemplified by Error (which remains constant regardless of dynamic color schemes). By default, any dynamic color scheme keeps Error color roles static. However, they continue to adjust for dark and light theme.

![4 color swatches: Error, On error, Error container and On error container roles.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2n10jv-11.png?alt=media)

The roles for error colors consist of error and error container, along with their corresponding "On" colors.

### Surface

Apply container colors to elements such as dialogs, sheets, and cards, while utilizing surface roles to create backgrounds that are more neutral.

Three roles for surfaces exist:

- **Surface:** The standard background hue
- **On surface:** Icons and text placed over a **surface container** or **surface** color
- **On surface variant:** A less prominent color for icons and text atop any **surface container** or **surface** color

![3 color swatches: Surface, On surface and On surface variant.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2n1cbu-12.png?alt=media)

Light theme roles for on surface and Surface

Five surface container roles also exist, which are titled according to their degree of emphasis:

- **Surface container lowest:** A container color with the lowest emphasis
- **Surface container low:** A container color with low emphasis
- **Surface container:** The standard container color
- **Surface container high:** A container color with high emphasis
- **Surface container highest:** A container color with the highest emphasis

While **Surface container** serves as the standard role, the alternative options are particularly useful when building nested containers and hierarchy within [layouts for expanded screens](https://m3.material.io/m3/pages/breakpoints/expanded).

[Video: The five surface container roles, shown in light and dark theme](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2njabe-GM3-Styles-Color-Color_roles-1-v01.mp4?alt=media)

A background area typically employs **surface**, while a navigation area utilizes **surface container**, forming the most frequent pairing of surface roles.

Across every surface variety, **on surface variant** and **on surface** are generally employed for icons and text.

![Email app using Surface for the main background color and Surface Container for the navigation bar background](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2n20l4-14.png?alt=media)

1. Surface
2. Surface container

Across breakpoints, layout regions must maintain consistent color mappings, particularly regarding surface colors. As an illustration, both tablet and mobile versions will apply the **surface container** color to the navigation area and the **surface** color to the body area.

![Mobile and tablet screens both using Surface for main background and surface container for navigation background.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2n2btl-15.png?alt=media)

1. Surface
2. Surface container

You may employ [add-on surface colors](https://m3.material.io/m3/pages/color-roles/tab-1#63d6db08-59e2-4341-ac33-9509eefd9b4f) within expanded window class sizes, provided that the application of colors remains uniform and aligns with design logic, feature area, and required hierarchy.

[Video: In this example, the body and navigation regions have the same color roles across breakpoints (surface and surface container, respectively) with the addition of other surface container colors at larger sizes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2nit0j-GM3-Styles-Color-Color_roles-2-v01.mp4?alt=media)

Standardly, components with neutral tones, including dialogs, menus, or navigation bars, link to particular surface container roles; however, creators may [change these mappings](https://m3.material.io/m3/pages/advanced/overview) to better serve users.

![Surface container low applied to an elevated button and card, surface container applied to the top and bottom bar, surface container high applied to the FAB and basic dialog, surface container highest applied to an input label and off switch.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2n2wcp-17.png?alt=media)

1. Surface container low
2. Surface container
3. Surface container high
4. Surface container highest

#### Inverse colors

To produce a contrasting look, inverse roles are used on specific components to generate colors opposite to the nearby UI.

- **Inverse surface:** Fill colors for backgrounds that provide contrast with surface
- **Inverse on surface:** Icons and text placed on inverse surface
- **Inverse primary:** Interactive components, like text buttons, on inverse surface

![3 color swatches: Inverse surface, inverse on surface and inverse primary roles.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2n4uvc-24.png?alt=media)

The light theme displays the color scheme's inverse primary, inverse on surface, and inverse surface roles.

![Snackbar component using inverse surface for its background, inverse on surface for its text and inverse primary of its text button, shown in light theme](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2n6f78-25.png?alt=media)

1. Use `md.inverse-surface` as the background
2. Use `md.on-inverse-surface` for the text
3. Use `md.inverse-primary` for the text button

### Outline

Two outline colors are available for use on a surface:

- **Outline:** Key borders, like the outline of a text field
- **Outline variant:** Visual accents, like dividers, or cases where different components offer 4.5:1 contrast

![2 color swatches: Outline and outline variant](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2n6s89-18.png?alt=media)

A light theme display of the outline variant and outline roles within the color scheme

![Diagram comparing used of outline and outline variant.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2n7081-19.png?alt=media)

1. A text field employing outline for the border of its container
2. A list item utilizing outline variant for its divider line

![Outline color incorrectly used for dividers](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2n7i8q-20_dont.png?alt=media)

✗ **Don’t:** Avoid applying outline color to dividers because their contrast needs differ. Use outline variant instead.

![Outline color incorrectly used for cards.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2n7yd0-21_dont.png?alt=media)

✗ **Don’t:** Avoid applying outline color to components with several elements, like cards. Use outline variant instead.

![Outline variant color incorrectly used for input and filter chips.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm38uvq2h-23_dont.png?alt=media)

✗ **Don’t:** Avoid employing the outline variant color for establishing visual boundaries of targets or creating hierarchy. Use the outline color instead, or a different hue that offers 3:1 contrast against the surface color.

![Outline variant incorrectly color used for chips.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm4iofvjf-23_caution.png?alt=media)

exclamation Caution For the border of targets such as buttons and chips, the outline variant color is acceptable if the internal elements of those targets offer visual contrast. The text and icons within the buttons and chips shown here satisfy a 4.5:1 contrast.

### Add-on color roles

These add-on color roles are unnecessary for the majority of products. Nevertheless, certain products demand the increased control and flexibility these roles offer. You can likely disregard them if you are uncertain about whether your product needs add-on roles.

#### Fixed accent colors

**Primary fixed, secondary fixed,** and **tertiary fixed** serve as fill colors for surfaces. Unlike standard container colors that shift tones across dark and light themes, these colors keep a consistent tone. When this constant behavior is needed, the fixed color role can replace the corresponding container role.

A more intense, highlighted feel is offered by the **primary fixed dim**, **secondary fixed dim**, and **tertiary fixed dim** roles compared to their fixed color counterparts. These are appropriate when a richer hue is needed while maintaining identical fixed behavior.

![6 color swatches: Primary, secondary and tertiary fixed swatches, along with their darker Dim counterparts, shown in both light and dark theme.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2n8qum-26.png?alt=media)

Both dark and light themes display fixed and fixed dim color roles for tertiary, secondary, and primary color groups. Observe that these colors remain identical across themes.

![FAB in light and dark theme, using the primary fixed role for its container fill color.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2n922v-27.png?alt=media)

A FAB utilizing primary fixed (1) as the fill color for its container, displayed in dark and light themes. Observe that the container color remains identical across themes.

![FAB in light and dark theme, using the primary container role for its container fill color.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2n9b76-28.png?alt=media)

To contrast, a FAB utilizing primary container (2) as the fill color for its container is displayed in dark and light themes. Observe the way the container color shifts tone across themes.

![2 email app screens using primary fixed and primary fixed dim.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2n9m0g-29.png?alt=media)

1. Use Primary fixed as the FAB container color
2. Use Primary fixed dim for the container of an icon button

![Permissions screen with Surface used for the background and Primary Fixed incorrectly used for the button fill.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2n9vnb-30_dont.png?alt=media)

✗ **Don’t:** Because fixed colors remain constant regardless of dark or light theme, they can create contrast problems. Refrain from employing them in areas requiring contrast.

![Permissions screen with Surface used for the background and Primary correctly used for the button fill.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2na1i9-31_do.png?alt=media)

✓ **Do:** Apply tertiary, secondary, and primary roles to provide accent colors in areas requiring contrast

#### On fixed accent colors

Text and icons placed over a specific Fixed color utilize **On fixed** colors. As an illustration, the **primary fixed** color serves as the background for text and icons using **on** **primary fixed**. This pattern is also followed for tertiary and secondary colors.

**On fixed variant** hues provide low-emphasis text and icons when placed over the matching fixed color. As an illustration, **on primary fixed variant** serves low-emphasis icons and text atop the **primary fixed** color. Secondary and tertiary colors follow this same pattern.

![6 color swatches for on fixed and on fixed variant](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2nacto-32.png?alt=media)

Primary, secondary, and tertiary accent group color roles for on fixed and on fixed variants, displayed across dark and light themes

![Banner in a news app using on primary fixed variant and on primary fixed](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2nappf-33.png?alt=media)

A modified banner that employs (1) on primary fixed variant for text that is deemphasized and (2) on primary fixed for text that is emphasized

#### Bright and dim surface roles

Two roles exist for add-on surfaces:

- **Surface dim:** The most muted surface hue for dark and light themes
- **Surface bright:** The most luminous surface hue for dark and light themes

![3 color swatches: Surface dim, surface, and surface bright](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2nb208-34.png?alt=media)

Light theme examples of surface bright, surface, and surface dim

![3 color swatches: Surface dim, surface, and surface bright](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2nbbzl-35.png?alt=media)

Dark theme surface bright, surface, and surface dim

The standard **surface** hue switches automatically from light to dark themes (appearing light in light theme and dark in dark theme), but **surface bright** and **surface dim** hues shift differently. Specifically, their relative luminosity remains constant regardless of whether light or dark theme is used.

Consider an interface employing the standard **surface** role; here, the mapped region is most luminous during light theme and least luminous during dark theme. Conversely, when the **surface bright** role is used, that mapped region remains the brightest regardless of whether light or dark theme is active.

![UI with surface role applied to the body area and surface container applied to the navigation area, shown in light theme.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2nf2l7-36.png?alt=media)

1. Surface
2. Surface container

![UI with surface role applied to the body area and surface container applied to the navigation area, shown in dark theme.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2nfaia-37.png?alt=media)

1. Surface
2. Surface container

![UI with surface bright role applied to the body area and surface container applied to the navigation area, shown in light theme.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2nfhyc-38.png?alt=media)

1. Surface bright
2. Surface container

![UI with surface bright role applied to the body area and surface container applied to the navigation area, shown in dark theme.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2nep5x-39.png?alt=media)

1. Surface bright
2. Surface container

![Large screen chat UI. The surface dim role is applied to the left navigation rail and the surface bright role is applied to the chat window.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fly2nfqah-40.png?alt=media)

1. A Navigation rail utilizing a surface dim background
2. A Chat window employing a surface bright background

## Static: Baseline

<!-- sources: baseline (single-source) -->

For branded goods requiring a steady, homogeneous look, static color schemes are the best choice.

**Baseline** serves as the standard static color scheme. It provides colors for dark and light themes using pairings that are accessible.

**End-users observe the baseline color scheme**

- A UI that is accessible and uses static colors

![Mobile screenshot of music app.](https://lh3.googleusercontent.com/6Qlfeo75opgKmNSYcxRy92aHk4VOLoQrE4VFYmSSfElw9CrWNI12sziVlF4ZPyEjADYSrfLICk2zmSSwBPFIMbnWlvCdL9LN7ko5LyWAaVQ3=s0)

A music app utilizing the static baseline color scheme

![Tablet screenshot of a news app.](https://lh3.googleusercontent.com/_8Vtp4zasYWpnr556HQJFq60r0jwZw9541OZ7JtkFYG0Ol4LmRidQA_ABD2bMWZCYPodMyV3LvVF8Fsq7XU2EB58utMivnnLwPRLgZkri7E=s0)

A news app utilizing the static baseline color scheme

### Baseline colors

Utilize the Material Theme Builder to obtain baseline colors within Figma.

![Color swatches showing the entire baseline color scheme and derivative accent colors.](https://lh3.googleusercontent.com/rfxJv95pIoJ3cEZ9ypfimJFC5Ps8sEEVBNWD36C-fy3DYvec8J_VLRosBkwTNsnpSCgSpxWXBypOXT8Ydm4fJOQ2ajWoy7SjocrzJcK7KA8=s0)

Light theme baseline scheme colors

![Color swatches showing the entire baseline color scheme and derivative accent colors.](https://lh3.googleusercontent.com/S-tgf061eUWcbEBhyicTYR9PWVDeXSsSgZ2e2yYSr6Jn4W-F9z5czZCG6sv58wgJQODQakVRBDvUX5gaotfq3BuqMDLROrCO4D0Kz9F494LW=s0)

Dark theme baseline scheme colors

### Baseline color tokens

##### Color schemes

**Primary colors**

| Name | Token | Value |
| --- | --- | --- |
| Primary | md.sys.color.primary | md.ref.palette.primary40 |
| On primary | md.sys.color.on-primary | md.ref.palette.primary100 |
| Primary container | md.sys.color.primary-container | md.ref.palette.primary90 |
| On primary container | md.sys.color.on-primary-container | md.ref.palette.primary30 |

**Secondary colors**

| Name | Token | Value |
| --- | --- | --- |
| Secondary | md.sys.color.secondary | md.ref.palette.secondary40 |
| On secondary | md.sys.color.on-secondary | md.ref.palette.secondary100 |
| Secondary container | md.sys.color.secondary-container | md.ref.palette.secondary90 |
| On secondary container | md.sys.color.on-secondary-container | md.ref.palette.secondary30 |

**Tertiary colors**

| Name | Token | Value |
| --- | --- | --- |
| Tertiary | md.sys.color.tertiary | md.ref.palette.tertiary40 |
| On tertiary | md.sys.color.on-tertiary | md.ref.palette.tertiary100 |
| Tertiary container | md.sys.color.tertiary-container | md.ref.palette.tertiary90 |
| On tertiary container | md.sys.color.on-tertiary-container | md.ref.palette.tertiary30 |

**Error colors**

| Name | Token | Value |
| --- | --- | --- |
| Error | md.sys.color.error | md.ref.palette.error40 |
| On error | md.sys.color.on-error | md.ref.palette.error100 |
| Error container | md.sys.color.error-container | md.ref.palette.error90 |
| On error container | md.sys.color.on-error-container | md.ref.palette.error30 |

**Surface colors**

| Name | Token | Value |
| --- | --- | --- |
| Surface | md.sys.color.surface | md.ref.palette.neutral98 |
| On surface | md.sys.color.on-surface | md.ref.palette.neutral10 |
| Surface Variant | md.sys.color.surface-variant | md.ref.palette.neutral-variant90 |
| On surface variant | md.sys.color.on-surface-variant | md.ref.palette.neutral-variant30 |
| Surface Container Highest | md.sys.color.surface-container-highest | md.ref.palette.neutral90 |
| Surface Container High | md.sys.color.surface-container-high | md.ref.palette.neutral92 |
| Surface Container | md.sys.color.surface-container | md.ref.palette.neutral94 |
| Surface Container Low | md.sys.color.surface-container-low | md.ref.palette.neutral96 |
| Surface Container Lowest | md.sys.color.surface-container-lowest | md.ref.palette.neutral100 |
| Inverse surface | md.sys.color.inverse-surface | md.ref.palette.neutral20 |
| Inverse on surface | md.sys.color.inverse-on-surface | md.ref.palette.neutral95 |
| Surface tint | md.sys.color.surface-tint | md.sys.color.primary |
| Surface tint color | md.sys.color.surface-tint-color | md.sys.color.primary |

**Outline colors**

| Name | Token | Value |
| --- | --- | --- |
| Outline | md.sys.color.outline | md.ref.palette.neutral-variant50 |
| Outline Variant | md.sys.color.outline-variant | md.ref.palette.neutral-variant80 |

**Add-ons / Add-on primary colors**

| Name | Token | Value |
| --- | --- | --- |
| Primary fixed | md.sys.color.primary-fixed | md.ref.palette.primary90 |
| On primary fixed | md.sys.color.on-primary-fixed | md.ref.palette.primary10 |
| Primary fixed dim | md.sys.color.primary-fixed-dim | md.ref.palette.primary80 |
| On primary fixed variant | md.sys.color.on-primary-fixed-variant | md.ref.palette.primary30 |
| Inverse primary | md.sys.color.inverse-primary | md.ref.palette.primary80 |

**Add-ons / Add-on secondary colors**

| Name | Token | Value |
| --- | --- | --- |
| Secondary fixed | md.sys.color.secondary-fixed | md.ref.palette.secondary90 |
| On secondary fixed | md.sys.color.on-secondary-fixed | md.ref.palette.secondary10 |
| Secondary fixed dim | md.sys.color.secondary-fixed-dim | md.ref.palette.secondary80 |
| On secondary fixed variant | md.sys.color.on-secondary-fixed-variant | md.ref.palette.secondary30 |

**Add-ons / Add-on tertiary colors**

| Name | Token | Value |
| --- | --- | --- |
| Tertiary fixed | md.sys.color.tertiary-fixed | md.ref.palette.tertiary90 |
| On tertiary fixed | md.sys.color.on-tertiary-fixed | md.ref.palette.tertiary10 |
| Tertiary fixed dim | md.sys.color.tertiary-fixed-dim | md.ref.palette.tertiary80 |
| On tertiary fixed variant | md.sys.color.on-tertiary-fixed-variant | md.ref.palette.tertiary30 |

**Add-ons / Add-on surface colors**

| Name           | Token                       | Value                    |
| -------------- | --------------------------- | ------------------------ |
| Background     | md.sys.color.background     | md.ref.palette.neutral98 |
| On background  | md.sys.color.on-background  | md.ref.palette.neutral10 |
| Surface Bright | md.sys.color.surface-bright | md.ref.palette.neutral98 |
| Surface Dim    | md.sys.color.surface-dim    | md.ref.palette.neutral87 |
| Scrim          | md.sys.color.scrim          | md.ref.palette.neutral0  |
| Shadow         | md.sys.color.shadow         | md.ref.palette.neutral0  |

---

##### Palettes

**Baseline palette / Baseline – Primary**

| Name        | Token                     | Value   |
| ----------- | ------------------------- | ------- |
| Primary 100 | md.ref.palette.primary100 | #FFFFFF |
| Primary 99  | md.ref.palette.primary99  | #FFFBFE |
| Primary 98  | md.ref.palette.primary98  | #FEF7FF |
| Primary 95  | md.ref.palette.primary95  | #F6EDFF |
| Primary 90  | md.ref.palette.primary90  | #EADDFF |
| Primary 80  | md.ref.palette.primary80  | #D0BCFF |
| Primary 70  | md.ref.palette.primary70  | #B69DF8 |
| Primary 60  | md.ref.palette.primary60  | #9A82DB |
| Primary 50  | md.ref.palette.primary50  | #7F67BE |
| Primary 40  | md.ref.palette.primary40  | #6750A4 |
| Primary 30  | md.ref.palette.primary30  | #4F378B |
| Primary 20  | md.ref.palette.primary20  | #381E72 |
| Primary 10  | md.ref.palette.primary10  | #21005D |
| Primary 0   | md.ref.palette.primary0   | #000000 |

**Baseline palette / Baseline – Secondary**

| Name          | Token                       | Value   |
| ------------- | --------------------------- | ------- |
| Secondary 100 | md.ref.palette.secondary100 | #FFFFFF |
| Secondary 99  | md.ref.palette.secondary99  | #FFFBFE |
| Secondary 98  | md.ref.palette.secondary98  | #FEF7FF |
| Secondary 95  | md.ref.palette.secondary95  | #F6EDFF |
| Secondary 90  | md.ref.palette.secondary90  | #E8DEF8 |
| Secondary 80  | md.ref.palette.secondary80  | #CCC2DC |
| Secondary 70  | md.ref.palette.secondary70  | #B0A7C0 |
| Secondary 60  | md.ref.palette.secondary60  | #958DA5 |
| Secondary 50  | md.ref.palette.secondary50  | #7A7289 |
| Secondary 40  | md.ref.palette.secondary40  | #625B71 |
| Secondary 30  | md.ref.palette.secondary30  | #4A4458 |
| Secondary 20  | md.ref.palette.secondary20  | #332D41 |
| Secondary 10  | md.ref.palette.secondary10  | #1D192B |
| Secondary 0   | md.ref.palette.secondary0   | #000000 |

**Baseline palette / Baseline – Tertiary**

| Name         | Token                      | Value   |
| ------------ | -------------------------- | ------- |
| Tertiary 100 | md.ref.palette.tertiary100 | #FFFFFF |
| Tertiary 99  | md.ref.palette.tertiary99  | #FFFBFA |
| Tertiary 98  | md.ref.palette.tertiary98  | #FFF8F8 |
| Tertiary 95  | md.ref.palette.tertiary95  | #FFECF1 |
| Tertiary 90  | md.ref.palette.tertiary90  | #FFD8E4 |
| Tertiary 80  | md.ref.palette.tertiary80  | #EFB8C8 |
| Tertiary 70  | md.ref.palette.tertiary70  | #D29DAC |
| Tertiary 60  | md.ref.palette.tertiary60  | #B58392 |
| Tertiary 50  | md.ref.palette.tertiary50  | #986977 |
| Tertiary 40  | md.ref.palette.tertiary40  | #7D5260 |
| Tertiary 30  | md.ref.palette.tertiary30  | #633B48 |
| Tertiary 20  | md.ref.palette.tertiary20  | #492532 |
| Tertiary 10  | md.ref.palette.tertiary10  | #31111D |
| Tertiary 0   | md.ref.palette.tertiary0   | #000000 |

**Baseline palette / Baseline – Error**

| Name      | Token                   | Value   |
| --------- | ----------------------- | ------- |
| Error 100 | md.ref.palette.error100 | #FFFFFF |
| Error 99  | md.ref.palette.error99  | #FFFBF9 |
| Error 98  | md.ref.palette.error98  | #FFF8F7 |
| Error 95  | md.ref.palette.error95  | #FCEEEE |
| Error 90  | md.ref.palette.error90  | #F9DEDC |
| Error 80  | md.ref.palette.error80  | #F2B8B5 |
| Error 70  | md.ref.palette.error70  | #EC928E |
| Error 60  | md.ref.palette.error60  | #E46962 |
| Error 50  | md.ref.palette.error50  | #DC362E |
| Error 40  | md.ref.palette.error40  | #B3261E |
| Error 30  | md.ref.palette.error30  | #8C1D18 |
| Error 20  | md.ref.palette.error20  | #601410 |
| Error 10  | md.ref.palette.error10  | #410E0B |
| Error 0   | md.ref.palette.error0   | #000000 |

**Baseline palette / Baseline – Neutral**

| Name        | Token                     | Value   |
| ----------- | ------------------------- | ------- |
| Neutral 100 | md.ref.palette.neutral100 | #FFFFFF |
| Neutral 99  | md.ref.palette.neutral99  | #FFFBFF |
| Neutral 98  | md.ref.palette.neutral98  | #FEF7FF |
| Neutral 96  | md.ref.palette.neutral96  | #F7F2FA |
| Neutral 95  | md.ref.palette.neutral95  | #F5EFF7 |
| Neutral 94  | md.ref.palette.neutral94  | #F3EDF7 |
| Neutral 92  | md.ref.palette.neutral92  | #ECE6F0 |
| Neutral 90  | md.ref.palette.neutral90  | #E6E0E9 |
| Neutral 87  | md.ref.palette.neutral87  | #DED8E1 |
| Neutral 80  | md.ref.palette.neutral80  | #CAC5CD |
| Neutral 70  | md.ref.palette.neutral70  | #AEA9B1 |
| Neutral 60  | md.ref.palette.neutral60  | #938F96 |
| Neutral 50  | md.ref.palette.neutral50  | #79767D |
| Neutral 40  | md.ref.palette.neutral40  | #605D64 |
| Neutral 30  | md.ref.palette.neutral30  | #48464C |
| Neutral 24  | md.ref.palette.neutral24  | #3B383E |
| Neutral 22  | md.ref.palette.neutral22  | #36343B |
| Neutral 20  | md.ref.palette.neutral20  | #322F35 |
| Neutral 17  | md.ref.palette.neutral17  | #2B2930 |
| Neutral 12  | md.ref.palette.neutral12  | #211F26 |
| Neutral 10  | md.ref.palette.neutral10  | #1D1B20 |
| Neutral 6   | md.ref.palette.neutral6   | #141218 |
| Neutral 4   | md.ref.palette.neutral4   | #0F0D13 |
| Neutral 0   | md.ref.palette.neutral0   | #000000 |

**Baseline palette / Baseline – Neutral variant**

| Name                | Token                             | Value   |
| ------------------- | --------------------------------- | ------- |
| Neutral Variant 100 | md.ref.palette.neutral-variant100 | #FFFFFF |
| Neutral Variant 99  | md.ref.palette.neutral-variant99  | #FFFBFE |
| Neutral Variant 98  | md.ref.palette.neutral-variant98  | #FDF7FF |
| Neutral Variant 95  | md.ref.palette.neutral-variant95  | #F5EEFA |
| Neutral Variant 90  | md.ref.palette.neutral-variant90  | #E7E0EC |
| Neutral Variant 80  | md.ref.palette.neutral-variant80  | #CAC4D0 |
| Neutral Variant 70  | md.ref.palette.neutral-variant70  | #AEA9B4 |
| Neutral Variant 60  | md.ref.palette.neutral-variant60  | #938F99 |
| Neutral Variant 50  | md.ref.palette.neutral-variant50  | #79747E |
| Neutral Variant 40  | md.ref.palette.neutral-variant40  | #605D66 |
| Neutral Variant 30  | md.ref.palette.neutral-variant30  | #49454F |
| Neutral Variant 20  | md.ref.palette.neutral-variant20  | #322F37 |
| Neutral Variant 10  | md.ref.palette.neutral-variant10  | #1D1A22 |
| Neutral Variant 0   | md.ref.palette.neutral-variant0   | #000000 |

**Static palette / Static – Black white**

| Name  | Token                | Value   |
| ----- | -------------------- | ------- |
| White | md.ref.palette.white | #FFFFFF |
| Black | md.ref.palette.black | #000000 |

**Static palette / Static – Blue**

| Name     | Token                  | Value   |
| -------- | ---------------------- | ------- |
| Blue 100 | md.ref.palette.blue100 | #FFFFFF |
| Blue 98  | md.ref.palette.blue98  | #F5FAFF |
| Blue 95  | md.ref.palette.blue95  | #E7F2FF |
| Blue 90  | md.ref.palette.blue90  | #D0E4FF |
| Blue 80  | md.ref.palette.blue80  | #A1C9FF |
| Blue 70  | md.ref.palette.blue70  | #76ACFF |
| Blue 60  | md.ref.palette.blue60  | #4E8FF8 |
| Blue 50  | md.ref.palette.blue50  | #3271EA |
| Blue 40  | md.ref.palette.blue40  | #1157CE |
| Blue 30  | md.ref.palette.blue30  | #04409F |
| Blue 20  | md.ref.palette.blue20  | #012C6F |
| Blue 10  | md.ref.palette.blue10  | #001944 |
| Blue 0   | md.ref.palette.blue0   | #000000 |

**Static palette / Static – Yellow**

| Name       | Token                    | Value   |
| ---------- | ------------------------ | ------- |
| Yellow 100 | md.ref.palette.yellow100 | #FFFFFF |
| Yellow 98  | md.ref.palette.yellow98  | #FFFADE |
| Yellow 95  | md.ref.palette.yellow95  | #FFF2B4 |
| Yellow 90  | md.ref.palette.yellow90  | #FFE07C |
| Yellow 80  | md.ref.palette.yellow80  | #FCBD00 |
| Yellow 70  | md.ref.palette.yellow70  | #EF9800 |
| Yellow 60  | md.ref.palette.yellow60  | #D37B00 |
| Yellow 50  | md.ref.palette.yellow50  | #B16300 |
| Yellow 40  | md.ref.palette.yellow40  | #8F4E06 |
| Yellow 30  | md.ref.palette.yellow30  | #6D3A01 |
| Yellow 20  | md.ref.palette.yellow20  | #4D2600 |
| Yellow 10  | md.ref.palette.yellow10  | #2F1400 |
| Yellow 0   | md.ref.palette.yellow0   | #000000 |

**Static palette / Static – Red**

| Name    | Token                 | Value   |
| ------- | --------------------- | ------- |
| Red 100 | md.ref.palette.red100 | #FFFFFF |
| Red 98  | md.ref.palette.red98  | #FFF8F8 |
| Red 95  | md.ref.palette.red95  | #FFECEE |
| Red 90  | md.ref.palette.red90  | #FFDADC |
| Red 80  | md.ref.palette.red80  | #FFB3AE |
| Red 70  | md.ref.palette.red70  | #FF8983 |
| Red 60  | md.ref.palette.red60  | #F55E57 |
| Red 50  | md.ref.palette.red50  | #DB372D |
| Red 40  | md.ref.palette.red40  | #B3251E |
| Red 30  | md.ref.palette.red30  | #8A1A16 |
| Red 20  | md.ref.palette.red20  | #60150F |
| Red 10  | md.ref.palette.red10  | #3A0907 |
| Red 0   | md.ref.palette.red0   | #000000 |

**Static palette / Static – Purple**

| Name       | Token                    | Value   |
| ---------- | ------------------------ | ------- |
| Purple 100 | md.ref.palette.purple100 | #FFFFFF |
| Purple 98  | md.ref.palette.purple98  | #FDF8FF |
| Purple 95  | md.ref.palette.purple95  | #F7ECFE |
| Purple 90  | md.ref.palette.purple90  | #EEDCFE |
| Purple 80  | md.ref.palette.purple80  | #D9BAFD |
| Purple 70  | md.ref.palette.purple70  | #C597FF |
| Purple 60  | md.ref.palette.purple60  | #AD72FF |
| Purple 50  | md.ref.palette.purple50  | #9254EA |
| Purple 40  | md.ref.palette.purple40  | #7438D2 |
| Purple 30  | md.ref.palette.purple30  | #5629A4 |
| Purple 20  | md.ref.palette.purple20  | #400B84 |
| Purple 10  | md.ref.palette.purple10  | #280255 |
| Purple 0   | md.ref.palette.purple0   | #000000 |

**Static palette / Static – Blue variant**

| Name             | Token                          | Value   |
| ---------------- | ------------------------------ | ------- |
| Blue Variant 100 | md.ref.palette.blue-variant100 | #FFFFFF |
| Blue Variant 98  | md.ref.palette.blue-variant98  | #F4FAFF |
| Blue Variant 95  | md.ref.palette.blue-variant95  | #E0F4FF |
| Blue Variant 90  | md.ref.palette.blue-variant90  | #BDE9FF |
| Blue Variant 80  | md.ref.palette.blue-variant80  | #67D4FF |
| Blue Variant 70  | md.ref.palette.blue-variant70  | #00BBEA |
| Blue Variant 60  | md.ref.palette.blue-variant60  | #009DC9 |
| Blue Variant 50  | md.ref.palette.blue-variant50  | #0081A8 |
| Blue Variant 40  | md.ref.palette.blue-variant40  | #006788 |
| Blue Variant 30  | md.ref.palette.blue-variant30  | #004D68 |
| Blue Variant 20  | md.ref.palette.blue-variant20  | #003549 |
| Blue Variant 10  | md.ref.palette.blue-variant10  | #001F2D |
| Blue Variant 0   | md.ref.palette.blue-variant0   | #000000 |

**Static palette / Static – Cyan**

| Name     | Token                  | Value   |
| -------- | ---------------------- | ------- |
| Cyan 100 | md.ref.palette.cyan100 | #FFFFFF |
| Cyan 98  | md.ref.palette.cyan98  | #F0FBFF |
| Cyan 95  | md.ref.palette.cyan95  | #D8F6FF |
| Cyan 90  | md.ref.palette.cyan90  | #ACEDFF |
| Cyan 80  | md.ref.palette.cyan80  | #60D5F3 |
| Cyan 70  | md.ref.palette.cyan70  | #00BBDF |
| Cyan 60  | md.ref.palette.cyan60  | #009EBB |
| Cyan 50  | md.ref.palette.cyan50  | #00839B |
| Cyan 40  | md.ref.palette.cyan40  | #00687C |
| Cyan 30  | md.ref.palette.cyan30  | #004E5D |
| Cyan 20  | md.ref.palette.cyan20  | #003641 |
| Cyan 10  | md.ref.palette.cyan10  | #001F26 |
| Cyan 0   | md.ref.palette.cyan0   | #000000 |

**Static palette / Static – Grey**

| Name     | Token                  | Value   |
| -------- | ---------------------- | ------- |
| Grey 100 | md.ref.palette.grey100 | #FFFFFF |
| Grey 98  | md.ref.palette.grey98  | #F9F9F9 |
| Grey 95  | md.ref.palette.grey95  | #F2F2F2 |
| Grey 90  | md.ref.palette.grey90  | #E3E3E3 |
| Grey 80  | md.ref.palette.grey80  | #C7C7C7 |
| Grey 70  | md.ref.palette.grey70  | #ABABAB |
| Grey 60  | md.ref.palette.grey60  | #919191 |
| Grey 50  | md.ref.palette.grey50  | #777777 |
| Grey 40  | md.ref.palette.grey40  | #5E5E5E |
| Grey 30  | md.ref.palette.grey30  | #474747 |
| Grey 20  | md.ref.palette.grey20  | #303030 |
| Grey 10  | md.ref.palette.grey10  | #1B1B1C |
| Grey 0   | md.ref.palette.grey0   | #000000 |

**Static palette / Static – Green**

| Name      | Token                   | Value   |
| --------- | ----------------------- | ------- |
| Green 100 | md.ref.palette.green100 | #FFFFFF |
| Green 98  | md.ref.palette.green98  | #F2FCEF |
| Green 95  | md.ref.palette.green95  | #DDF8D8 |
| Green 90  | md.ref.palette.green90  | #BEEFBB |
| Green 80  | md.ref.palette.green80  | #80DA88 |
| Green 70  | md.ref.palette.green70  | #44C265 |
| Green 60  | md.ref.palette.green60  | #1AA64A |
| Green 50  | md.ref.palette.green50  | #128937 |
| Green 40  | md.ref.palette.green40  | #006C35 |
| Green 30  | md.ref.palette.green30  | #00522C |
| Green 20  | md.ref.palette.green20  | #00381F |
| Green 10  | md.ref.palette.green10  | #002110 |
| Green 0   | md.ref.palette.green0   | #000000 |

**Static palette / Static – Grey variant**

| Name             | Token                          | Value   |
| ---------------- | ------------------------------ | ------- |
| Grey Variant 100 | md.ref.palette.grey-variant100 | #FFFFFF |
| Grey Variant 98  | md.ref.palette.grey-variant98  | #F7FAF7 |
| Grey Variant 95  | md.ref.palette.grey-variant95  | #EFF2EF |
| Grey Variant 90  | md.ref.palette.grey-variant90  | #E1E3E1 |
| Grey Variant 80  | md.ref.palette.grey-variant80  | #C4C7C5 |
| Grey Variant 70  | md.ref.palette.grey-variant70  | #A9ACAA |
| Grey Variant 60  | md.ref.palette.grey-variant60  | #8E918F |
| Grey Variant 50  | md.ref.palette.grey-variant50  | #747775 |
| Grey Variant 40  | md.ref.palette.grey-variant40  | #5C5F5E |
| Grey Variant 30  | md.ref.palette.grey-variant30  | #444746 |
| Grey Variant 20  | md.ref.palette.grey-variant20  | #2D312F |
| Grey Variant 10  | md.ref.palette.grey-variant10  | #191D1C |
| Grey Variant 0   | md.ref.palette.grey-variant0   | #000000 |

**Static palette / Static – Orange**

| Name       | Token                    | Value   |
| ---------- | ------------------------ | ------- |
| Orange 100 | md.ref.palette.orange100 | #FFFFFF |
| Orange 98  | md.ref.palette.orange98  | #FFF8F4 |
| Orange 95  | md.ref.palette.orange95  | #FFEDE1 |
| Orange 90  | md.ref.palette.orange90  | #FFDCC3 |
| Orange 80  | md.ref.palette.orange80  | #FFB683 |
| Orange 70  | md.ref.palette.orange70  | #FF8D41 |
| Orange 60  | md.ref.palette.orange60  | #E86E00 |
| Orange 50  | md.ref.palette.orange50  | #C05A01 |
| Orange 40  | md.ref.palette.orange40  | #9A4600 |
| Orange 30  | md.ref.palette.orange30  | #753403 |
| Orange 20  | md.ref.palette.orange20  | #522302 |
| Orange 10  | md.ref.palette.orange10  | #321200 |
| Orange 0   | md.ref.palette.orange0   | #000000 |

**Static palette / Static – Pink**

| Name     | Token                  | Value   |
| -------- | ---------------------- | ------- |
| Pink 100 | md.ref.palette.pink100 | #FFFFFF |
| Pink 98  | md.ref.palette.pink98  | #FFF7FC |
| Pink 95  | md.ref.palette.pink95  | #FFECF6 |
| Pink 90  | md.ref.palette.pink90  | #FFD8EF |
| Pink 80  | md.ref.palette.pink80  | #FFAEE4 |
| Pink 70  | md.ref.palette.pink70  | #FF7DD2 |
| Pink 60  | md.ref.palette.pink60  | #F94AAB |
| Pink 50  | md.ref.palette.pink50  | #DC258D |
| Pink 40  | md.ref.palette.pink40  | #B60D6E |
| Pink 30  | md.ref.palette.pink30  | #8D0053 |
| Pink 20  | md.ref.palette.pink20  | #620438 |
| Pink 10  | md.ref.palette.pink10  | #3D0023 |
| Pink 0   | md.ref.palette.pink0   | #000000 |

### Design with baseline

#### Use the Design Kit and M3 baseline colors in new design files

1. Start a Figma file. In the Assets panel, activate the [M3 Design Kit](https://www.figma.com/community/file/1035203688168086460).
2. Use Material Components from the design kit to build layouts and screens
3. To assign M3 baseline color roles to UI elements or custom components, go to the Design panel on the right, hover over the color property of the element, and click the **Style** icon (four dots). A selection dialog will appear.
4. Look for "M3" to find the baseline color roles
5. Pick the baseline color role that best fits the intent and use case (refer to [Color roles](https://m3.material.io/m3/pages/color-roles) for further details regarding color placement)
6. Continue this process until M3 baseline color roles are applied to every custom element

#### Apply baseline colors to an existing file

**Begin by adding the M3 baseline colors to your file**

1. Launch your Figma design file. Use the **Actions** menu (or Ctrl/Command+K) to make a selection.
2. Locate the [Material Theme Builder plugin](https://www.figma.com/community/plugin/1034969338659738588/material-theme-builder) and click **Run**. A plugin dialog will appear, displaying the default color scheme, which contains Extended colors and Core colors.
3. Access the **Settings** of the plugin (via the gear icon at the dialog's lower right) and mark the **Generate State Layers** checkbox. This ensures that colors for state layers required for interaction design are present. [Read more on state layers](https://m3.material.io/m3/pages/interaction-states/state-layers)
4. Exit the settings menu.
5. Choose **Baseline** from the Current Theme dropdown located at the dialog's top.
6. Pick the components or frames within your file, then press **Swap** at the dialog's bottom right. This process automatically refreshes colors for all M3 Design Kit components.

**Afterward, modify all other color styles that are not M3**

1. Look at the Selection colors within the Design panel on the right side of the screen, select all, and manually update any non-M3 color styles or hex values.
2. Replace every color not beginning with "M3" using a matching baseline color.
3. Click the **Style** icon (four dots) by hovering over a row in the Design panel that is not an M3 color to open a selection dialog.
4. To find baseline color roles, search for "M3".
5. Choose the baseline color role that best fits the purpose of that color (refer to [Color roles](https://m3.material.io/m3/pages/color-roles) for further details regarding color placement) and click **Use style** to update the chosen objects.
6. Continue this process until M3 baseline color roles replace every non-M3 color throughout the file.

**For modifying the scheme, see** [**Advanced customizations**](https://m3.material.io/m3/pages/advanced/overview)

## Static: Custom brand

<!-- sources: custom-brand (single-source) -->

Your team manually selects colors for a brand-based static scheme to match the brand color of your product. Because your team must fully build and manage brand-based schemes, this method demands more effort and time.

**End-users observe, when using a brand color scheme,**

- A user interface that is accessible and uses static colors
- A product that "looks like its brand"

![Left: A swirling red, magenta and green sphere representing a meditation app logo. Center: A color scheme created from the three brand colors in the sphere. Right: A screen of the meditation app colored in red, magenta, and green UI.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Fln4ilrfy-brand-baseline.png?alt=media)

A fixed scheme based on brand colors is utilized by this sample meditation app.

### Create a custom brand color scheme

1. Launch your Figma design file. Use the **Actions** menu or press Ctrl/Command+K.
2. Locate the [Material Theme Builder plugin](https://www.figma.com/community/plugin/1034969338659738588/material-theme-builder) and click **Run**. A plugin dialog will appear, displaying Extended colors and Core colors within the default color scheme.
3. Access the **Settings** of the plugin via the gear icon in the dialog's lower right, then check **Generate State Layers** and **New theme color diagram**. This produces a useful branded color scheme visualization and the state layers needed for interaction design. [Read more on state layers](https://m3.material.io/m3/pages/interaction-states/state-layers)
4. Exit the settings menu.
5. Choose **+ ADD NEW THEME.** from the Current Theme dropdown located at the dialog's top.
6. Provide a brief name for your theme (Figma will use this as the prefix for color roles).
7. Click **ADD THEME.**
8. Pick **Primary** while **Custom** is active. A dialog will then ask for a custom source color.
9. Type your brand color's Hex value and select **Apply**.

A complete personalized color scheme is created here. Either employ the scheme directly or perform steps 5 and 6 again to define unique sources for the Neutral Variant, Neutral, Error, Tertiary, and Secondary colors.

**For more ways to modify your brand color palette, see** [**Advanced customizations**](https://m3.material.io/m3/pages/advanced/overview)

### Design with brand colors

#### Use brand colors in new design files

1. Start a Figma file. Turn on the [M3 Design Kit](https://www.figma.com/community/file/1035203688168086460) within the Assets panel.
2. Paste the color diagram of your scheme into the file (this adds the color roles to your local styles in the Design panel on the right of the screen)
3. Assign brand color roles to UI elements and custom components. Hover over the color property of the element in the Design panel on the right of the screen, then click the **Style** icon (four dots) to open a selection dialog.
4. Look for the name of your theme to find your brand color roles
5. Pick the brand color role that best fits the intent and use case (refer to [Color roles](https://m3.material.io/m3/pages/color-roles) for further details on color placement)
6. Do this again until your brand color roles are applied to every custom element

#### Apply brand colors to an existing file or M3 Design Kit components

**Begin by adding your brand colors to your file**

1. Paste the color diagram of your scheme into the document (this ensures the Design panel on the right side of the screen displays the color roles within your local styles)

**Replace the M3 Design Kit components' colors with those of your brand**

1. Locate the [Material Theme Builder plugin](https://www.figma.com/community/plugin/1034969338659738588/material-theme-builder) and click **Run**. A dialog will appear displaying the standard color scheme, which contains Extended colors and Core colors.
2. Choose your scheme from the Current Theme dropdown located at the dialog's top.
3. Pick the M3 Design Kit components or frames within your file requiring new colors, then press **Swap** at the dialog's bottom right. This process changes their baseline colors to your brand colors automatically.

**Afterward, modify all other color styles that are not brand-related**

1. Look at the Selection colors within the Design panel on the right side of the screen, select all, and manually update non-brand color styles or hex values
2. Replace any color not beginning with your theme name using a matching brand color
3. Click the **Style** icon (four dots) by hovering over a row for a non-brand color in the Design panel to open a selection dialog
4. Find the brand color roles by searching for your theme name
5. Choose the brand color role that best fits the use case of that color (refer to [Color roles](https://m3.material.io/m3/pages/color-roles) for further details on placement) and click **Use style** to update the chosen objects
6. Continue this process until brand color roles replace every non-brand color in the file

### Develop with brand colors

- Use the Material Theme Builder to export your custom color palette (offered as a JSON file or for Web, Flutter, Android Views, and Jetpack Compose)
- Android: [Modify the standard theme](https://developer.android.com/develop/ui/views/theming/themes#CustomizeTheme)

## System: How the system works

<!-- sources: how-the-system-works (single-source) -->

### It's like paint-by-number

Picture a paint-by-number canvas as your product screen:

- A number is given to every screen element
- A color is linked to every number

![UI in "x-ray" view where each element has a number instead of a color](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm4mxjs2l-1.png?alt=media)

A color is linked to every "number," which in turn is linked to every UI segment.

To build a fixed color palette, you may manually select a hue for each "number".

![Green icon button in the UI, assigned a hand-picked color using a color picker](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm4mxjwiz-2.png?alt=media)

This green icon button illustrates how static colors are selected manually

Alternatively, a single source can now be used with Material's dynamic color system to create a full set of accessible colors for every "number" automatically.

Imagery or a user's wallpaper may serve as this source. Product colors shift to align when the source is modified.

![Image showcasing how a source color is automatically applied to each "number"](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm4mxk5mu-3.png?alt=media)

Dynamic generation of colors occurs based on content within the app or a user's wallpaper

To adjust the way dynamic color is displayed within your product, you may:

- Defining the origin of the color
- Including colors that are harmonized or static
- Modifying the "numbers" linked to specific elements

[Explore complex ways to customize](https://m3.material.io/m3/pages/advanced/define-new-colors)

![Image showing a color wheel where a light red color is picked, which then populates the UI. In this example, some UI elements have been mapped to different "numbers"](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm4mxkasm-4.png?alt=media)

Modifying the color source triggers an automatic update of the color scheme. Different "numbers" may be allocated to UI elements.

### Essential terms

#### Color role

Similar to how "numbers" function on paint-by-number canvases, particular UI elements are given color roles. These possess semantic labels such as **primary**, **on primary**, and **primary container**, along with corresponding color tokens. [View the full list of color roles](https://m3.material.io/m3/pages/color-roles)

#### Dynamic color

A single hue is extracted from in-app content or a user's wallpaper by dynamic color to generate an accessible color scheme for UI elements. UI colors will shift to align whenever the in-app content or the user's wallpaper is updated.

#### Static color

Interface hues that stay the same regardless of in-app content or the wallpaper of the user. You can manually select static colors or create them using design tools such as the Material Theme Builder. These colors do not shift after they are linked to UX elements and their specific color roles.

##### **Baseline static color**

Standard fixed color palettes used by Material products. [View the baseline color scheme](https://m3.material.io/m3/pages/static/)

![Diagram illustrating the steps from source color to key colors to tonal palettes to color roles to the UI](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Fln9uzzb5-from-source-color-to-UI.png?alt=media)

Automatic is the dynamic color process. Five key colors are created from one source color, forming tonal palettes. These palettes provide tones for color roles, which then map to UI elements.

[Video: The system generates dynamic color schemes using colors from images like wallpapers and in-app content](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Flinbo537-MAT020.03-v3.mp4?alt=media)

### How dynamic color generates color schemes

#### 1. It starts with a source color

Three methods exist for obtaining a source color.

##### **A. Generate it from a wallpaper**

A user's own wallpaper provides the user-generated color. Through quantization, the wallpaper undergoes digital analysis to pick one source color.

![Red source color is extracted from a wallpaper](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Fln9v1jfc-wallpaper-source-color.png?alt=media)

A user's wallpaper provides the source color

##### **B. Generate it from in-app content**

In-app content, such as a video preview, logo, or album thumbnail image, provides the source for content-based color.

A single color is picked as the source color after the image undergoes digital quantization analysis, similar to how user-generated color is handled.

![Blue source color is extracted from an podcast cover](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Fln9v2356-in-app-content.png?alt=media)

in-app-content provides the source color

##### **C. Pick it by hand**

Designers intentionally choose a specific source color.

**Interesting fact:** A manually selected source color is utilized by the baseline static color scheme.

![Green source color selected from a color picker](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Fln9v32x5-hand-picked-color.png?alt=media)

A designer manually selected the source color

#### 2. Feed the source color into an algorithm

The [Material Color Utilities](https://github.com/material-foundation/material-color-utilities) (MCU) enable dynamic color; these are libraries of utilities and algorithms used to create schemes and themes for colors within your app.

Numerous color algorithms exist, though these are the most frequent:

- **User-generated color algorithm** Determines a source color from a user's wallpaper. It assigns colors of particular tones (darker or lighter) to the scheme, based on user settings and system design decisions.
- **Content-based color algorithm** Derives the source color from an image. It modifies tones to align with the source image's look, ensuring contrast remains accessible.
- **Custom colors** These colors align tightly with selected input colors, including those for semantic meaning or a brand.

![Color palette made by the user-generated algorithm](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Fln9v56si-content-vs-user-left-user.png?alt=media)

1. A complete color scheme is created from the source color by applying the user-generated color algorithm

![Color palette made by the content-based algorithm](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Fln9v5j63-content-vs-user-right-content.png?alt=media)

2. A marginally varied color palette is produced when a content-based color algorithm processes the identical source color. Certain tones undergo modification to more closely align with how the source image looks.

![Color palette made by the custom color algorithm](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flnc8pq3o-content-vs-user-right-content.png?alt=media)

3. To produce a tailored scheme aligned with the brand, specific colors like brand colors may be processed by the algorithm separately

#### 3. The algorithm generates key colors

To produce **five complimentary key colors**, the color algorithms of Material adjust the chroma and hue of the source color.

1. Primary
2. Secondary
3. Tertiary
4. Neutral
5. Neutral variant

![Diagram of a source color generating five key colors: primary, secondary, tertiary, neutral and neutral variant](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Fln9w1sps-from-source-color-to-key-colors.png?alt=media)

Five key colors are produced by a source color

#### 4. The algorithm creates tonal palettes

A **tonal palette** for every key color is generated by the system through the adjustment of chroma and tone values. These palettes assign numbers from 0 to 100 in steps of 10, plus 95, 98, and 99, to their colors. Additional values are present in certain palettes.

![Primary, secondary, tertiary, neutral and neutral variant tonal palettes, consisting of 13 tonal steps](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm612xcmj-13.png?alt=media)

Colors become darker as their tonal value decreases

#### 5. The algorithm assigns tones to color roles

To determine the **color roles** for dark and light themes, the algorithm employs accessible color links to **assign specific tones to the 26** roles.

As an illustration, the **primary** role is given the color tone primary40 by the algorithm, while the **on primary** role receives the tone primary100.

[View every color role](https://m3.material.io/m3/pages/color-roles)

![Diagram mapping color tones to roles](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm612xkza-14.png?alt=media)

Various roles are given tones picked from the tonal palette

![Diagram of tonal palettes mapped to all color roles across light and dark themes](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm612xrj4-15.png?alt=media)

Color roles receive assignments from five tonal palettes. As an illustration, the neutral tonal palette provides surface roles, whereas the primary tonal palette supplies primary roles.

To ensure applications obtain both dark and light themes via one group of color roles, dark theme colors are allocated automatically.

![Diagram of dark theme colors](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flnem28e4-color-roles-dark-theme.png?alt=media)

Both dark and light themes employ identical color roles

#### 6. The new colors are applied to the UI

UI elements have already been given the 26 standard color roles. The UI updates its colors automatically once a different source color is selected.

![Diagram of all the color roles with an example of how it would look applied to a UI](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Flna5nn2o-color-roles-UI-elements.png?alt=media)

UI color roles that are allocated

### Color roles support three levels of contrast

Beyond dark and light themes, three contrast tiers are provided by color roles. This allows users to choose a contrast configuration that fits their visual requirements best:

- Standard (default)
- Medium
- High

Visual hierarchy is highlighted by the standard contrast through the use of low and high contrast components. To receive improved assistance, individuals with vision disabilities can select high or medium contrast settings.

![Email app in standard contrast.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmrwa95yk-18.png?alt=media)

Typical contrast levels are integrated into the default color scheme to lower cognitive load.

![Email app in medium contrast.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmrwa99t2-19.png?alt=media)

Medium contrast offers a 3:1 lowest contrast ratio for users requiring increased visibility, while avoiding the visual strain that high contrast effects, such as halation, can cause.

![Email app in high contrast.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmrwa9f4u-20.png?alt=media)

High contrast uses a 7:1 contrast ratio to highlight key parts, which helps users concentrate by minimizing visual noise. An instance of this is applying high contrast to a card's content while leaving the card container unchanged.

Both dark and light themes receive these contrast settings automatically.

![The same mail app at three contrast levels, all in light theme.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmrwa9ldv-21.png?alt=media)

Light theme

![The same mail app at three contrast levels, all in dark theme.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmrwa9q8s-22.png?alt=media)

Dark theme

By employing the correct color roles from Material, you can enable contrast levels for custom components. An instance of this is utilizing **primary container** and **on primary container**.

Apply color roles to your custom components by utilizing design tokens.

![Custom volume slider component using Primary Container and On Primary Container roles, whose colors change automatically at standard contrast.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Flna5s0mi-user-controlled-contrast_12.png?alt=media)

To maintain contrast, a personalized volume slider may employ on primary container and primary container color roles.

![Custom volume slider component using Primary Container and On Primary Container roles, whose colors change automatically at standard contrast.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Flna5shuk-user-controlled-contrast_13.png?alt=media)

These color roles implement the required updated color values for medium and alternative contrast levels

### Pairing accessible tones

By adjusting tone, chroma, and hue (HCT) metrics, the system **creates a tonal palette for each color** using a scale from 0 to 100.

Physical constraints affect color, including biological sight, actual physics, and how screens render colors. Certain tones or chroma levels cannot coexist in some hues, for instance. Because of these restrictions, colors like bright light red or bright light blue are not entirely achievable. Consequently, a tonal palette might see chroma values shift up or down for specific tones.

![13 tones derived from a key color. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm612y8rt-25.png?alt=media)

Values for tone span from 0 (black) up to 100 (white). Colors become darker as the tonal value decreases.

To produce accessible color pairings, Material's color algorithms utilize these palettes to **pair contrasting tones.**

Material's color algorithms incorporate specific color relationships. These are established using tone, as it characterizes how dark or light a color is, to ensure accessibility.

As an illustration, the algorithms give a light tone to the label color and a dark tone to the container color of a button, which guarantees a 3:1 contrast between them.

![Colors of tones 50 and 98 used for button fill color and background fill color, which create a contrast greater than 3:1 between a button and its background.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm612yd3c-26.png?alt=media)

An accessible 3:1 contrast is achieved by applying tones 50 and 98 to a button and its label.

To increase contrast further, the algorithms select tones with a wider gap, reaching a 7:1 contrast.

**user-controlled contrast** capabilities are driven by this idea.

![Colors of tones 30 and 98 used for button fill color and background fill color, which create a contrast greater than 7:1 between a button and its background.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm6134eza-27.png?alt=media)

A 7:1 contrast is achieved by applying tones 30 and 98 to a button and its label.

### Defining colors with hue, chroma, and tone (HCT)

**HCT is the name of the color space used by the system**, and it describes every color through three dimensions: tone, chroma, and hue.

You can adjust colors in a consistent yet versatile manner by modifying HCT values. HCT differs from color spaces such as RGB or HSL because it permits altering chroma and hue while the tone remains unchanged. View this to find out more:

[Video: Hue, chroma, and tone are the three color dimensions used to create accessible color schemes](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Four-fake-design-system%2Fimages%2Flfmpm0pq-MAT020.02-v3.mp4?alt=media)

#### Hue

The way we perceive colors like blue, green, yellow, orange, red, violet, and others is called hue. A circular spectrum defines hue using a number between 0-360, where 360 and 0 represent the identical hue.

![The hue spectrum looks like a rainbow circle.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Flna5w3u0-hue.png?alt=media)

hue spectrum of 360 degrees

#### Chroma

The intensity of a color, whether it seems neutral (white, black or grey) or vivid, is called Chroma. A value from 0 (entirely black, white or grey) up to infinity (maximum vibrancy) measures Chroma, although HCT Chroma values generally peak around 120.

Maximal chroma values vary across distinct tones and hues due to constraints of screen rendering and biology.

![Diagram showing chroma range from 120 (maximum intensity) to 0 (pure grey). A second diagram shows how pure black and pure white also correspond to 0 chroma](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Flna5x1is-chroma.png?alt=media)

1. Chroma increases as color purity rises
2. Observe that the chroma value is also influenced by darkening or lightening a hue

#### Tone

Luminance is another term for tone, which describes the perceived brightness or darkness of a hue. A value between 0 (no luminance, pure black) and 100 (complete luminance, pure white) measures tone.

Contrast is decided by tone, making it vital for visual accessibility. A larger gap in tone produces more contrast, whereas a smaller gap results in less contrast.

![Gradient showing the range of tones from 1 (black) to 100 (white)](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Flna5xncz-tone.png?alt=media)

A tone of 100 is consistently 100% white, representing the range's lightest point; a tone of 0 is 100% black, representing the range's darkest point

#### HCT isn't interchangeable with other color spaces

Material's hue, chroma, and tone (HCT) do not align exactly with values from models such as hue, saturation, and lightness (HSL). Avoid mixing up color spaces while you adjust or inspect colors.

As an illustration, HCT assigns an identical tone value to colors that seem equally bright, even if their HSL lightness values differ.

![3 color dots with the same HCT tone of 78, and varying HSL lightness values of 83, 65, and 77.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmrwafnpo-31.png?alt=media)

While HSL lightness values might fluctuate, HCT tone values stay the same if their perceived brightness is identical.
