---
name: typography
category: styles
stage: composed
prose: rewritten in new words by a local model; the rewrites are in typography.rewrites.json
sources:
  - page: styles/typography/overview.md
    url: https://m3.material.io/styles/typography/overview
    lastmod: 2026-08-28
  - page: styles/typography/applying-type.md
    url: https://m3.material.io/styles/typography/applying-type
    lastmod: 2026-08-28
  - page: styles/typography/editorial-treatments.md
    url: https://m3.material.io/styles/typography/editorial-treatments
    lastmod: 2026-08-28
  - page: styles/typography/fonts.md
    url: https://m3.material.io/styles/typography/fonts
    lastmod: 2026-08-28
  - page: styles/typography/type-scale-tokens.md
    url: https://m3.material.io/styles/typography/type-scale-tokens
    lastmod: 2026-08-28
---

# Typography

Sources: [Overview](https://m3.material.io/styles/typography/overview) · [Applying type](https://m3.material.io/styles/typography/applying-type) · [Editorial treatments](https://m3.material.io/styles/typography/editorial-treatments) · [Fonts](https://m3.material.io/styles/typography/fonts) · [Type scale tokens](https://m3.material.io/styles/typography/type-scale-tokens)

Contents:

- Overview
- Applying type
- Editorial treatments
- Fonts
- Type scale tokens

## Overview

<!-- sources: overview (single-source) -->

Employ typography for aesthetic and legible content

- Thirty type styles exist in the M3 type scale: 15 emphasized and 15 baseline
- For greater expressive power in editorial contexts, employ variable fonts
- Define weight, tracking, size, line height, font, and other properties simply by using Material tokens

![Type at different scales.](https://lh3.googleusercontent.com/Ow6KY2aDdXx4z-a13GYltf1azIa1Z7_G14M0uTeS0FODRiM87ScDy0_7hf5FPWHi3K2FhNto9ddP94U7DQ6SxWXOODeYz2gmfdaiz1amwgc=s0)

### Availability & resources

Here is a demonstration of how Material components utilize and incorporate the type scale.

| Type | Link | Status |
| --- | --- | --- |
| Design | [Design Kit](https://goo.gle/m3-design-kit) | Available |
|  | [Google Fonts](https://fonts.google.com/) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/Typography/Typography.material2021.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/designsystems/material3#typography) | Available |
|  | [Jetpack Compose: Expressive](https://developer.android.com/reference/kotlin/androidx/compose/material3/Typography) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/theming/Typography.md) | Available |
|  | [Android Views (MDC-Android): Expressive](https://github.com/material-components/material-components-android/blob/master/docs/theming/Typography.md) | Available |
|  | [Web](https://github.com/material-components/material-web/blob/main/docs/theming/typography.md) | Available |
|  | Web: Expressive | Unavailable |

### Updates

**Aug 2026**

#### Language script height support

Depending on whether a language script height category is small, medium, large, or extra large, the type scale of Material can adjust line height on its own.

These language heights allow components to adjust their dimensions.

[Further details regarding language height](https://m3.material.io/m3/pages/typography/type-scale-tokens#fcae9063-6c70-4512-87f9-3b6e0d8aea04)

![Different line heights produced by different languages using Roboto Flex.](https://lh3.googleusercontent.com/Ql7ueWNCFSLsuK7NfReD5y3mNiMYG7Aj4ElKQwULjQnV8N5GNXa6o9sDVnvlmeC_wKTtiYaZ4OijJ40_TP0ciTxk7siIfp_iC9uCszHMijCkUw=s0)

Language height may be automatically adjusted for line heights in styles such as display large

### M3 Expressive update

**May 2025**

#### Updated M3 type scale with emphasized styles

Fifteen **baseline** type styles, matching the previous set, and fifteen additional **emphasized** type styles make up the Material type scale.

Highlighted moments gain extra expression through the use of emphasized type styles.

While not currently included in the M3 typescale, Roboto Flex is capable of conveying various emotional moods independently.

[Further details regarding emphasized styles usage](https://m3.material.io/m3/pages/typography/type-scale-tokens#0020d4d9-4f5b-4666-b3ce-c26db849bd73)

[Further details regarding M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

![Type scale showing roles for “display”, “headline,” “title,” “label,” and “body.”](https://lh3.googleusercontent.com/H7HQemhAdElVd6cCDlOyh0FhU3h8iD8kugnlLUFn1ScP8us3nqj1FslGURTVbbimZIHOCkIrjq5jOek3D3ixq8KMwNug0qPwL0lTzv_IgSFFjQ=s0)

Fifteen emphasized type styles and fifteen baseline type styles make up the expressive type scale

#### Emphasized type style tokens

By utilizing a configurable value instead of a fixed one to designate the type style of an element, design tokens provide a better method for specifying product typography.

Layouts can feature prioritized components and more distinct hierarchies by using emphasized tokens.

Size is defined by type roles—like large, medium, and small—which allows them to adjust based on context or the device.

![Close crop of markdown text showing type scales referenced as “display-large” and “display-large-emphasized.”](https://lh3.googleusercontent.com/FtpfhAnHzRkv9v64Ec7o6iT9LCg4Jz4rj6beaUd0tsyefFzccM8XPfIk8KUC3sKxmzAo86-JF6bqX9KbIDd9hKgLJssWwzkR_qv84q6XKLtGww=s0)

Scalable dimensions that adjust for settings or hardware, as well as modifications to boldness, are defined by typography tokens.

#### Google Design: Making Google Sans Flex

Discover the way seven design problems influenced the famous typeface of Google, covering its start through its open-source release. [View the design.google piece](https://design.google/library/google-sans-flex-font)

[Video: Google Sans Flex can morph into an impressive range of styles, powered by its six variable axes](<https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmphesmyk-01_GSF-Hero-Light-mode--16x9%205%20(1).mp4?alt=media>)

### Previous updates

#### Variable fonts

**Roboto Flex, Roboto Serif, & Roboto Mono**

Revised guidelines regarding the application of variable fonts and various mixes of their adjustable axes, such as optical size, slant, weight, width, and grade.

![Roboto Flex, Roboto Mono, and Roboto Serif type rendered in different weights.](https://lh3.googleusercontent.com/we3vYf_MjDkGtTCWCHtjyBnTR8ZxGvmuFuINerK11qOETI1nPgsP4BGjVzHed9z-fxsd3CrRow9ZZZ_yiNszFXJ28JMSJXxiHB2dHLoJVeT84g=s0)

Across every optical size, Roboto Mono, Roboto Serif, and Roboto Flex feature a fluid range of axes, such as weight.

#### Style roles

Five roles—label, body, title, headline, and display—determine the type styles.

By using more explicit labels, it becomes simpler to pair a type style with its intended use case.

![Different examples of Roboto scaled to their respective roles: display, headline, title, body, and label.](https://lh3.googleusercontent.com/1ln7XGlJMAaZg3R5bogSK2Zon8ogE5VFdjtWg8khP2lcT9mS6Vf7zocKBH0gFLcSYCeAPhxsTK0QibKMM8dJpFD7E13YaNMv-JrAO42Gt59I=s0)

Five separate type styles are found in M3: label, body, title, headline, and display

## Applying type

<!-- sources: applying-type (single-source) -->

### Applying type

Five roles—body, label, title, headline, and display—categorize the Material 3 type scale based on their function. Three sizes (small, medium, and large) exist for every role. This system establishes a distinct page hierarchy and functions on various devices.

### Roles

#### Display

The standard type scale includes three display styles: Large, medium, and small. Because they represent the biggest text on a screen, these styles are meant for numerals or brief, critical text. They are most effective on large screens.

When selecting a display type, you might opt for a font with more character, like a script or handwritten style.

Apply the correct optical size for your specific use, provided it is offered.

![Example display typeface.](https://lh3.googleusercontent.com/8H5ycQ1-OMDMOpm5DgFFWidq_Okpm6BM17OLchSyKl2LZFXzjGM9A6dRFOJFPwqNAb_h-sM6j2gLBkqVX8r0G1PnSFfBOnA_i0cSJMQ2pb0U=s0)

Bagel Fat One demonstrates how a typeface with more expression can be applied to display styles.

![Card featuring display size font.](https://lh3.googleusercontent.com/VKnwTJQVXxmdP4HLu06Lpsd_tzims7cWUebvUbzaIRbqyAsJ8PgHE5sE1Xw6R6E_jEOJRhudmdDjcJM1fT_wQcxrQ9RN-JjE0MOExEH6IIyF=s0)

A display size is utilized by this card

![Large expressive typeface set above text.](https://lh3.googleusercontent.com/gBZ5ABDVZLrxKfGgYFQwgF15iCaVlXFv_AbYNhood8JTuhjN-Ge-oO5Kvw-vv9vYY5iGFQ7JRrJQhCdGN2hmr8QT-89WUq1apSyaA-_OabA=s0)

As demonstrated by Anton, a striking font can draw in users through a visually compelling layout.

#### Headline

For compact displays, Headlines work most effectively with brief, high-impact copy. Such styles are useful when highlighting key sections of content or main text segments.

As long as readability is preserved through the inclusion of suitable letter spacing and line height, expressive typefaces may be used for Headlines.

![Example expressive headline typeface on phone screen.](https://lh3.googleusercontent.com/nME8j5BDEOvfxHL88Boi8xquwyjTGfY2BO1sHRlKiFyxp6oAe7ZXOz5rdd8b2ec7mhpf3m2f78Llxk1ObaBNSc8843DQ6DqRURNMsqDdFghK=s0)

As demonstrated with Anton, headline styles may also utilize expressive typefaces.

![The name Ana Russo in headline style in a contact card.](https://lh3.googleusercontent.com/9gDfz6o18x2TZ_CwtmIUlwZGMDuYtvEALaw7NNfPkyVjXC7ohfVQNHAGO6hsHOBjqyVGAde_h9ZqL4Z7axGvbY0nNZyuJ4aFeLBBdlRzJn0K1A=s0)

A Headline style intended for brief content on a tiny display

![Headline style set above body text.](https://lh3.googleusercontent.com/WgoT1XvqTt4wZhUpmGfNdEPfzpIwynAczo074zAPDqGDh1zgevOnEBr7NBzygCZwDOMFgAhQMxy6vqfG5v_pPpjsgSLlMKCJCUpxIKQgp8TW=s0)

A Dialog that employs a headline style

#### Title

Use title styles for brief text with medium emphasis, as they are smaller than headline styles. You might employ them, for instance, to separate secondary content areas or secondary text sections.

Be careful with the application of expressive fonts—such as script, handwritten, or display styles—for titles.

![An article card using title style for the article title.](https://lh3.googleusercontent.com/5G71cITshP3sV3xndkrvWC-qCR4KIpdNQvZX02xhz0UbkMnoiizvlOGjADZw89VSYWhToOArHVkmgHQ4DZze2UAQ8xHQrlTEik7_Y7zyj70rEA=s0)

Bebas Neue is used here to demonstrate a news article title that employs the title style for grabbing attention

![Top app bar using title style for the contact name, Aki Aro.](https://lh3.googleusercontent.com/ut0Cn4jh3w2EXk_xbcH6qxLhTDArU8B2ujqURlHJO2AIJhN_ROI9HLRP1JVeVIYq_uAqFsVNshblhlefeMzqXtIVZoTrp5J_Veo8AcNse9j8Mg=s0)

An App bar that employs the title style

![Title style stating ‘Top News’ above headlines.](https://lh3.googleusercontent.com/PmeB6Sb4pU6IWk4zdomBh172gtNSXDNKKxYmozS8wejGX-PrRleZViqtUiZAw1th1K3rQ3OQzw5BdCjP3junPZzB84HIGKB8uV9CglMC13k=s0)

A category header using the title style: "Top News"

#### Body

For extended segments of copy within your app, employ Body styles.

Select fonts designed for body styles, as they remain legible at smaller sizes and allow for easy reading of extended text.

Do not use decorative or expressive fonts when writing body text, as readability may decrease at small sizes.

![Body-style typeface.](https://lh3.googleusercontent.com/4wCbM5DljexhIPLTZFvjaWRYHzSxV7CbB0EAR8C5Jd8_NEFVJUmsQVu4RZP4EohwY1Xn5waxFIw--co_wEViXOYg9GBUVTVLweYYEnQJ1hg=s0)

Ensure body styles allow for easy reading of extended text

![Body style text in article.](https://lh3.googleusercontent.com/jiXtjNSWMzkij9Tg6MWqQWGbu5ynGPuZygOcoE9KQH_zCJVPKhwT8h5pqbcEfqo8x71U6LPZ8Mn2LyDwPWnYW7n1jP4C1vALM0y8GTJUFZxR=s0)

Example of body style within a pesto-themed piece

![Three stacked examples of body style in app setup flow.](https://lh3.googleusercontent.com/nPH5mSOx4oou5T1tL0ejKZgTfRZa-kJGE4yZVUtyikQCi8WpJAY3nyrXdWyS0snoE4A6s11xx8HaETNT0n-4oFdHb2dGSvZymlsUI-S5rR89DA=s0)

A setup flow demonstrating the application of body style

#### Label

Designed for utility, Label styles are smaller and serve purposes like displaying captions within the content body or text inside components.

The label large style is utilized by Buttons, for instance.

![Several label-style buttons on compact window.](https://lh3.googleusercontent.com/XuTl5skaB_JIORrVcCDmo_Y_XStoycO_IRnuIcpIS8T2V2cFJp5Xxq42rg6Si3tibDFsxm_SJ3rePNwt3Zvj4JvKDLijnl2OEaXwAfsWKepZyw=s0)

For components like buttons, label styles must support rapid scanning when scaled down.

![Music player timecode featuring label style.](https://lh3.googleusercontent.com/NQhKlAFb1pQR0_FithdIHxbrXSaK3l7cSuURn9AYJ_gr97XaQ-BwqlewnDm1u6X1MT0WkROeOfkCcGdsYQpj2mVivtnhqk34KqsReF2x5Vk=s0)

An example of a music player that employs label style to show the timecode

![Five labels set horizontally across the navigation bar.](https://lh3.googleusercontent.com/NlIJB8O4GVLye38a7knugkMHgnsPN_JwctP0QTjy1jVi3S8_-bpCLo91_SOgM5VMhHzptxz0kd3pBYGYjWup8kTeGeCbjntcCVZEU1OJAyuLng=s0)

Destination text in a navigation bar utilizing label style

### Typesetting

To maintain readable text regardless of scale, vertical typesetting utilizes baselines, bounding boxes, and padding.

When you determine how to handle text resizing, typesetting, density, and adaptive layouts, remember to factor in platform conventions and engineering considerations.

#### Using padding and bounding boxes

Apply this approach to iOS products and web products, if it fits. Be aware that certain design tools employ bounding boxes for typesetting as well, though their techniques differ and must be aligned with the engineering implementation.

For web UIs, bounding box height and line height match. Adhering to the CSS-defined “ [half-leading](https://www.w3.org/TR/css-inline-3/#leading-trim) ” pattern, text stays centered vertically inside the bounding box.

Font metrics and the bounding box together determine the text's vertical placement, rather than direct control.

![Diagram of bounding box equaling line height.](https://lh3.googleusercontent.com/kVdAGQXhGi2W9YfH3N0ZX9KJkKnpc-bsjOAg3tWtYeHr8x--uTrk_Y49tvDT3rwtVE12G-je8FG3rd6DywqSfWXwBk2M7pAulya83Ml3wjGB1A=s0)

The specified line height determines the bounding box height, distributing space evenly over and under the text

The gap separating UI components, like the area between a bounding box and an image, or the distance from text to the bounding box's inner border, is called padding.

![Diagram of 20 dp padding above text.](https://lh3.googleusercontent.com/ofazdaoe9Y2mL4Oefj7g_L7-yaRVZecYmExPhqw0CMVWbzn18xGdzzxkXOak_FQ8oszI1XH-BUgAsd3eiDWomwVhGZlkdlB1sdcEtlV0Vtg=s0)

The space encircling the text bounding box

Define how far UI elements sit from stable markers, like the border of a container. Use CSS or Sass to handle this math automatically on the web.

![Measurements of label text padding.](https://lh3.googleusercontent.com/c-Xd3srZz38eMpP89GGFUqL6ibDUlvLILbWmE3SyIadz3v6osx2jNpQzXuXwj30_jUHhPSkP5ALsu_hOJGi3k-JrXkk5WXglGiz0dILEruNp=s0)

✓ **Do:** For iOS and web typography, apply container dimensions, padding, and line-height

Bounding boxes and padding are used for vertical alignment:

1. **Line height** Calculate the bounding box's height.
2. **Centering** Apply center align to create balanced padding at the top and bottom of the bounding box's inner border.
3. **Spacing** Base the spacing on the bounding box height plus the padding at the top and bottom.

![Diagram of using padding and bounding boxes to measure line height, alignment, and spacing,](https://lh3.googleusercontent.com/gR_zZUnknndcR-NJEotK-rshizgc54jUA7qzp0TDrYV1sNjprNeUNsoETn72KqcrWT61bX5nIXUDpVr035eFbh_KkJgB8uP1J-7ExXAZ6BS6=s0)

#### Using the baseline

Apply this approach to platform-agnostic specs or Android products.

Text sits atop an unseen boundary called the baseline. Within Material Design, this baseline serves as a key metric for calculating vertical spacing between an element and text.

![Diagram indicating the baseline of text.](https://lh3.googleusercontent.com/I5c-Uge53PpSAf_V5JUBMML3_1ouix0TL99xVBLgNv5BNuQrxb1UhPEvP2TzubpCPApEwSredZQ6hDxVhAe0luStrcv4LddwoThxLQUfyEU=s0)

An unseen baseline supports a string of text

Defining gaps based on the baseline allows for precise execution on Android.

Designers can also employ the baseline to convey where text is placed, regardless of the design tool or platform being used.

![Diagram of the distances between overline and container edge, plus subhead, overline, and caption text.](https://lh3.googleusercontent.com/CgXx25YXSe1l2T7QqEmDtLD-9vptGuT9ONqs_Z_ymaTncdxWIBMIrPzO3Svt_DL2zooqVZLGPsfN4MvZtE79JI6iSEm51TC3bI3eejLy34A=s0)

✓ **Do:** Spacing on Android screens is based on the distance to baselines

Aligning vertically by the baseline:

1. **Line height** Calculate the gap between the baseline of a line of text and the following line's baseline
2. **Centering** Define center alignment for reference rather than calculating the gap to the text baseline
3. **Spacing** Apply the gap between the text baseline and a reference point

![Diagram of using distance to baseline to measure line height, alignment, and spacing.](https://lh3.googleusercontent.com/3yEErrAiImN-qxnPPc_ln0WeE416pEN7iHaRcQPlzMluvla5w0ZoK09oTGefSQrgIaj29bUZrFG1T0sVHpTdOWUxGge1g9wQZideSuhMrUoSHw=s0)

### Ensuring readability

**Line height**

Type size is linked directly to line height, which represents the gap between text lines.

Tokens for type in Material are tailored for their specific use and size.

![An example of larger type with a line height ratio of 1.2](https://lh3.googleusercontent.com/LFuKIi2aGlf72f_A3yvGE-ncHvn7nQ3yj7M7zHCEljgjxJaWDtMrgjuHKy557yVppBOtlIEVl2SVHTbr_8QaHGPqSLdk6ZTPFvcXuoxIFJfs=s0)

To ensure clarity for bigger fonts such as display, headline, and title, a line height 1.2 times the type size is suggested.

![An example of body type with a line height ratio of 1.5.](https://lh3.googleusercontent.com/TFXkp4WANGrF2VJ6AbJuYKFWa7QOOTDp-uchUNK6nBhk9-Qp2gg2V96xdgH8U3yjYoJCVNa2ln1-em5gCbw2bqSZWL1Pf5w7Iawhzi5Cf8p3=s0)

A line height ratio of roughly 1.5 times the type size is suggested for label and body styles when using smaller body copy. Text flow is damaged if the line height is excessively tight. Conversely, lines lack cohesion when it is too loose.

**Tabular numbers**

In clocks or tables, and other areas where numbers shift frequently, employ tabular figures (referred to as monospaced numbers) instead of proportional digits.

For improved scanning, employ monospaced tabular numbers so that values remain visually aligned.

![Vertical view showing the spacing variation in proportional numbers versus monospacing of tabular numbers.](https://lh3.googleusercontent.com/BskG7G1_XEXDjk548Xw7DT4xxmlW8ePL0ZOQdihQTM6AsDSWbuh1FCaOKu_ZpCrhev8DeIHKo42vtcOG5zsrFOJ5aXdzxysJfoAfXNpQaFA=s0)

1. Proportional numbers
2. Monospaced tabular numbers

![Times displayed in tabular numbers.](https://lh3.googleusercontent.com/iHKpHXTPSACBPeqMQw5d7GXnBYWQAH9j4B-8UqXZXH37-TISFiAqYf-tgnbb1URd992HF0u8KH9ed0AdrRysgEbV6Dnk8dKCFtiUBH5npG0l=s0)

To stop layout shifting during value updates, like within a clock UI, employ tabular numbers.

### Using Material Symbols with typography

Your product's unity and cohesion may increase by correctly aligning Material Symbols with typography. [Read more on pairing text and icons](https://m3.material.io/m3/pages/icons/applying-icons#f9db4adc-ca78-473f-85eb-a351b73c39ac)

### Accessibility

#### Color & contrast

Ensure visual accessibility by selecting a suitable **color contrast** for the background and text of your product. A **contrast ratio** measures contrast, which is the noticed gap in darkness or lightness between two colors.

![Contrast between two colors, quantified by a contrast ratio, supports visual accessibility.](https://lh3.googleusercontent.com/goFACyp-thAmu70hw0vYZBOFWv7OySfYv9HRNwXvZMIQ9P2WCiyHyfgsCJE35fGXFpwSskOWX_XLoWaA7uz97PuPZ1lh_jw9sH0eaRiFGtc2=s0)

For components like buttons, label styles must support rapid scanning when scaled down.

Ensure that the color of text provides enough contrast against the background color.

Two primary levels of text contrast are the goal for Material:

- large text requires 3:1
- small text requires 4.5:1

[Find further details on contrast ratios](https://m3.material.io/m3/pages/designing/color-contrast#b248ecd2-9abd-4877-8f5e-ebfbb87e2048)

![Large text should achieve a contrast ratio of 3:1.](https://lh3.googleusercontent.com/BQrWDyWcMYdh73-KDAcTBnrN6snUfkRYAk9jBe5H_H-sW2D7QoGhfd2JyDkshiNIegJcCCFFzUAxOCJ5nOL1CyynkzZIi0h80ORRJWlTH6bs=s0)

A contrast ratio of 3:1 is required for large text

![Small text should achieve a contrast ratio of 4.5:1.](https://lh3.googleusercontent.com/rm7l0bh9fJXOLnItYdu2yaS-j4Gf-4E2vUOL8lxqDUKc4iIquoSwzQyYC-a_bm_g7cMyoPoZAcWTRfRGUHDTVpRJDT-7kPeBABfgkropDVS7=s0)

A contrast ratio of 4.5:1 must be reached by small text

**on surface** serves as the standard typography hue, but **on surface variant** is also a viable choice.

![Diagram showing the default color for text is "on surface."](https://lh3.googleusercontent.com/ayTGM2gQl4WO4HvOrLK5f70D7Y0VT99OWKYt9hlElb-p0I_osOhWKGEW6bsvl-n-WRXm5dJLa6Q2EIEH2TyfG0lpBuvbxKv_jIIEAGHdUWDK=s0)

Standard colors for typography

Apply primary for text links placed over a surface color. Alternatively, tertiary may be employed to reduce the visibility of links.

Underlining is also required for text that is hyperlinked.

![In a paragraph, md.sys.color.primary color is applied to an underlined hyperlink. ](https://lh3.googleusercontent.com/H_inQMJPALlTfpigo59TGxaJOCDjGokqyP8bDE-QBzvRu7vSbbgTS43k-iIM6ReCC2N3WWJG4DiFGdCNS8UVTVICpnXRPHs5FrCfE140VQw=s0)

Use tertiary or primary color for hyperlinks, which must be underlined

## Editorial treatments

<!-- sources: editorial-treatments (single-source) -->

### Editorial treatments

Type-led showcase moments are known as editorial treatments. These utilize bold, custom sizing to capture interest, potentially employing a blockier style or larger display type. Such elements must differ from standard user flow stages or layouts that are solely functional.

Product-wide hero moments are crafted within the expressive system by merging editorial treatments with factors like color, shape, or motion.

![A series of editorial moments making dynamic use of type, including a calculator, lock screen, and temperature.](https://lh3.googleusercontent.com/ev53UZRK0CWfnDhs22jim_yhZFnSolBEPg5IwuUJGgwWnqZA3iT58c-MAmi7YIOejurCjFd0EYTpAZ1POQsLbGMtdLiHE9gZMvp3csxwtt4T=s0)

Text is permitted to command the display within editorial treatments

### Examples of editorial treatments

Apply editorial treatments for three primary purposes: emphasizing specific content, showcasing user perspectives, or pointing out custom product features.

#### Celebrating content

To highlight a specific preference, memory, or user action, editorial treatments may dominate the screen.

Attempt to align your wording with the product's mood or a potent feeling, such as using a thin, narrow look for serenity, or a more bold, italicized look for liveliness.

![Large type reading “Mesa Verde National Park” with a hiker in the foreground.](https://lh3.googleusercontent.com/_f96Z-GV-cAbQmpKCj-Keg6s4rM6TfNLrZzkjpFVRS2wnACMbvScj90pXQqDVkQsrXv3HuwAPI2GoFFbLjYhfTlFp66pmIY7VFy7BBxvwglCCA=s0)

Roboto Flex is utilized here to display a vivid cover image for a photo album

#### Voice of the user

Allow users to convey their identity through custom typography styles or by modifying text according to what they enter.

Apply personalization sparingly to highlight a user's emotion and create emphasis.

![A text exchange in which one party is responding enthusiastically in extremely large letters.](https://lh3.googleusercontent.com/aIWtxiI3mObxA5vNa0tgNA8a89V2FRGKJIPDwOFDDjqkYNShmdmFAnqptxLK4bmFCFEPvZSZw9vJ2dWwT_R00KolfVj8le1Iu-yZexlmpimB9Q=s0)

Using appropriate type treatment in a response allows for the expression of ecstatic emotion. PT Serif Caption and Roboto Flex are used for the text here.

#### Bespoke functionality

To highlight specific functional instances throughout the user journey, editorial treatments may be employed.

![A slider to adjust bedroom lights. The characters increase in width and weight as the brightness is increased.](https://lh3.googleusercontent.com/MOKMcp4KQUKuarOagUBezjsmfRUftgg4bZuIe7ss8B-RpdEBvAAintWivpRfcCCukxxgqDKpP3EoaJLD6HfOEg3KMQBlEK2n-NRxLLWcqFEmJQ=s0)

An algorithmic reaction occurs within the weight and width axes when the bedroom light brightness rises.

### Editorial treatment best practices

Because editorial styles are meant to be flexible, some basic guidelines exist to avoid design that is distracting, hard to read, or inconsistent.

The following are recommended methods:

- Creating tokens as required to maintain uniformity across comparable editorial moments
- Aligning the text's emotional feel with the current task
- Avoiding the use of conflicting or various styles within one layout
- Avoiding the imitation of personalization theming

![A UI showing two instances of editorial treatments with consistent styling.](https://lh3.googleusercontent.com/Hq2u6GmGN0yhP8it7ZGnfq7l-Sz8WJI9dtf_X2yoQcR-bABUUYLFkSvA5u2Kwg8UsW4eFmWsLfHVvLYPYnvkGk5aHUKtOgxhqOrLE4hqQy33=s0)

✓ **Do:** To ensure uniform application throughout your product, develop tokens for editorial treatments

![A UI featuring a name in which the first is using a different custom type treatment than the last.](https://lh3.googleusercontent.com/cgEb-7BELW0DgVCVjNDR09llaf4g6CODZmX1BFJMIFGgYjW_799tmagHG-VY3DONxmeawi1nOji7NiZqi2oLYuz3Dn3TIr0Sxj8q4iSdMlxG=s0)

exclamation Caution Be careful if you combine various editorial treatments within one layout. Aim for consistency.

### Use variable axes to make editorial treatments

Modify variable font axes—including width, weight, optical size, and grade—to align the typeface with the desired mood. You may continue employing emphasized and baseline type styles. However, avoid using editorial treatments for providing information or within labels.

#### Weight

The general thickness of a font's strokes is mainly determined by its weight. While bold and regular are the most frequent options, weights may range from extremely heavy to very light.

Variable typefaces offer a seamless, complete spectrum of stroke widths, which means the quantity of weights is practically infinite.

[Find further details regarding weight at Google Fonts](https://fonts.google.com/knowledge/choosing_type/exploring_typefaces_with_multiple_weights_or_grades)

![Many examples of Roboto Flex weights.](https://lh3.googleusercontent.com/_ZH0Kaelt3AZp6-KW-_8iAzJpqXcmjFDowWlVM8kdesekBF7fRPS7YoVYtNw7CBck4R4YUGb-tPiDMqwGJeK8qtEb9JscawmvErJ9mTZ09Q=s0)

Roboto Flex is a variable font providing a flexible array of weights

![Light text in use as body text.](https://lh3.googleusercontent.com/c_gKfZUEwNoMuE_swIkrig6cXFWytTkRd1ZgI2m5mVSsJBiEc9TTlcy0CLJ8HlIEfj4ZfunjBfob6jM0h0oC9hny61MIjrECjNBRSbT2WBE0=s0)

exclamation Caution Exercise care if applying very light weight to body text. Thin typography might be hard to see on lower-resolution displays, particularly when sizes are small. Try using lighter weights for larger font sizes, like display type, instead.

![Navigation bar using bold typography for label text, making it challenging to read.](https://lh3.googleusercontent.com/JxEboJh8oUw3JAa08wTj7Yl8CndLBoOChr9amAJTMlo2v6WBmFGEqQwYMI54QJPq3D0mNC9mpltggO0NWeOato8W2AUEH_x5_APOOUkGX4w=s0)

exclamation Caution Text readability may decrease if weight is too high for small sizes

#### Grade

Separate from the weight axis, grade acts as a supplementary modifier for the optical weight of a typeface. While both axes influence how thick a letter appears, grade offers far more precise control and avoids altering line breaks or letter widths.

[Find further details regarding grade via Google Fonts](https://fonts.google.com/knowledge/choosing_type/exploring_typefaces_with_multiple_weights_or_grades)

![Three ampersands set in Roboto Flex without grade over Roboto Flex with 150 grade.](https://lh3.googleusercontent.com/3HqXaLryPKUIj1IaC5Rfnzdcj2s1OVUJKRqjKUBPXN3TB9Q4x_1sCfQcEmsNsb0CI5OHaSGT-IugniC48bWebADFxLnygmoQp10QlzBHNPc=s0)

A negative grade of 200 and a positive grade of 150 are provided by Roboto Flex

![A light and dark screen each showing the letter B.](https://lh3.googleusercontent.com/nNOT6dZnhO35p9L6JJOMBGxqzuugbja6Bm13PdwoVG5JRWeRH9SY7gs5R929Q4Mn97C6VxJ0ZzG8so1MbJ0dKH2iLgPJqCWkkQqNzvmlyUM=s0)

Text might seem bolder when you toggle between light and dark mode, even if the configurations are identical. To fix this, try applying a negative grade.

![A list of amenities where the filter chip for “Elevator” and “Cats OK” are selected and have a heavier grade applied.](https://lh3.googleusercontent.com/GPx4clVPV4vwGL6n3YNWAOYKhjSlFdl5OkrPdr5P-DM2-QVqrcHiU_DDT2OfiqaN3UsVXr_nDftRzvLDJZBAeb3UQCqy3jVaFDOSuXItueSN=s0)

Text flow remains constant while Grade alters the focus

#### Width

The amount of horizontal area occupied by characters in a typeface determines the Width.

More characters can be placed on a line with a narrow width, whereas a wider width might provide more personality.

[Find additional details regarding width at Google Fonts](https://fonts.google.com/knowledge/glossary/width)

![The letter ‘N’, set in Roboto Flex, rendered in varying widths.](https://lh3.googleusercontent.com/fcsjvoTZQgt3S4tEgcJeKkFdxwB7j0kq4rPwSzLExgjzb5GXXaI46dDHnYhSnpdXubMSsV60bO7gd0FHWMHX1neKkRNqysx6pndBj6cYfMSzYg=s0)

A flexible span of widths, between 25 and 150, is provided by Roboto Flex

![A bottom navigation bar with four icons using narrow label text under the icons.](https://lh3.googleusercontent.com/U2pTAHsQjDUKou_PgGuB99jyO_WaBdo3P287QfNNh-mh8zKncXzsZlscbMtSinYtKxkOVd_atokOqK3DAJxl_oa97CvlIdN6yuSeyi4UtH3a7w=s0)

✓ **Do:** Use a narrower width to accommodate additional characters when sizes are small, like within a label

![Top app bar with the title best thrift stores in wide type next to three icons.](https://lh3.googleusercontent.com/iedj4O9hpECTR7nWovYfgsGQE7EsIUxodkH8BdtsXlgJNExF-6VUqjo_DFpfRYt5NW-3tCT1ajOGORVqMO3eFrDG-N2GtNwsNc4teoGITws6-g=s0)

✗ **Don’t:** Refrain from applying wider styles in cramped regions, like a top app bar, because they require more room.

#### Optical size

A typeface has optical sizes, which are variants tailored for specific scales.

Designs of small size prioritize better legibility, whereas large size designs are able to highlight detailed letter shapes and provide a greater variety of widths and weights.

[Read more on selecting fonts with optical sizes](https://fonts.google.com/knowledge/choosing_type/choosing_typefaces_that_have_optical_sizes).

![The word hello at a small optical size overlaid over the word hello at a large optical size.](https://lh3.googleusercontent.com/q145wn11t-bnGKRS9FqXq2XgXL2_zm_vcdzXtRMQj6lhcDjnhss8l3-z4BdWwmrhezO-Nuy-Kyioo2GNnuAhDS0PE8v96c3rxursoJNbhyEK=s0)

Literata's typeface offers a seamless scale of optical sizes, spanning 7pt through 72pt

![The words “massive” and “tiny” with optical sizes that match their type size.](https://lh3.googleusercontent.com/dndDtroXkLO4HSXTtHRwG2SGuUY5X_BhDYYv3jVs6_d73j60NzIiwsuvE3w6uVRulU5gkaab4RGqqcAK2IkHmT72DFVDkQPAUnfL0c2uz4Xi=s0)

✓ **Do:** Select an optical size corresponding to the size of your type

![Two paragraphs of text set with an optical size larger than the type size.](https://lh3.googleusercontent.com/Dok3HjtThxwrT-s81brs9uAb9koXEA6Zt3CIi-27BWQmypqPMzDfVNYfsrXLmsj43ppF4tN9Z8ouvK2M8GP8TTFT7tqzO17UGdbsRnVpDbJnSA=s0)

✗ **Don’t:** Avoid employing large optical type sizes when the scale is small. Use a smaller optical size instead, provided it exists.

## Fonts

<!-- sources: fonts (single-source) -->

By default, all Material 3 components use static fonts such as [Roboto](https://fonts.google.com/specimen/Roboto). While [Variable fonts](https://fonts.google.com/knowledge/introducing_type/introducing_variable_fonts) like [Roboto Flex](https://fonts.google.com/specimen/Roboto+Flex) offer a greater variety of axes for expression, they are not yet included in the M3 typescale.

### Default typefaces

#### Roboto

The [M3 typescale](https://m3.material.io/m3/pages/typography/type-scale-tokens#6a9f9f26-99bb-4185-82fc-a49725da0d01) utilizes [Roboto](https://fonts.google.com/specimen/Roboto), which serves as the standard font for Android.

More than 3,300 glyphs are provided by Roboto to depict hundreds of global languages.

![A type specimen of Roboto.](https://lh3.googleusercontent.com/EkQ4Y0uqlLElvat_6ww9vzPrWILAT3Vmp3N5K4fsgMwOoxdBEmscWHqdqigR2wP6paFXmpLmPryht8MUzVfvYsKv4uAd7_uGZOG_TnBKnUY=s0)

Android and Material 3 utilize Roboto as their standard typeface

#### Roboto Flex

Typography gains increased versatility through the variable font [Roboto Flex](https://fonts.google.com/specimen/Roboto+Flex). Supporting Cyrillic, Greek, and Latin, it contains more than 900 glyphs and offers a broader array of widths, weights, and extra adjustable properties (such as designs for specific sizes).

You can [get Roboto Flex](https://fonts.google.com/specimen/Roboto+Flex) as an individual font.

![A type specimen of Roboto Flex.](https://lh3.googleusercontent.com/2aZeUHyOXe0yaUcZk4yCg774-k1UiVi02FyOfoVMwRc1hJTsOhERLuU7fzXgJsTmmT6Hkv8Ds-c_c-T3pS1LwR1EZ_72IuKHTINCta9jux8yww=s0)

Additional widths and weights, tailored for various scales, are provided by Roboto Flex in addition to Roboto styles.

#### Roboto Serif

Created for an easy reading feel, [Roboto Serif](https://fonts.google.com/specimen/Roboto+Serif) is a different variable font family. Because it offers a wide array of widths and weights in many sizes, this simple and practical typeface works in any location, including app interfaces.

![A type specimen of Roboto Serif.](https://lh3.googleusercontent.com/X-iJXo_zFMwPCclGNPUUQqHm-184vE84Tavs2SsYupdFJJBIAP0O5Bg5lyCtlVAFBlWuyLLUtylgWg7PaPfDnG9q1ScWji7GqYu0-OsOSkyw=s0)

A practical array of widths and weights is provided by Roboto Serif

#### Roboto Mono

A monospaced variant of the traditional Roboto style is [Roboto Mono](https://fonts.google.com/specimen/Roboto+Mono?query=roboto). Because it is monospaced, every character occupies the same amount of room, with shapes modified to occupy that area correctly.

Because they are simpler to read in vertical columns, monospaced fonts work well for aligning digits and displaying code. [Read more regarding monospaced numbers](https://m3.material.io/m3/pages/typography/applying-type#f0f79df7-3174-4012-871e-93ce9a89d08b)

![A type specimen of Roboto Mono.](https://lh3.googleusercontent.com/LMaircDfjO77VgbiKJNAz8UcxIc3kRufjePle2i7oLH9_kbvgEGcxU8IjCuv73lMDsSubbBX6YIz5VwFKDMwVmnFMDR7IJjROyxshjuvS-o=s0)

Spacing remains consistent when every character has the same size

#### Noto Sans

A set of fonts for every current and old language is found in [Noto Sans](https://fonts.google.com/noto/specimen/Noto+Sans).

Roboto works well with every Noto Sans family, and Noto Sans provides coverage for over 150 scripts plus thousands of languages. It serves as a “fallback” font for languages that lack support.

[Read further regarding typography language factors](https://m2.material.io/design/typography/language-support.html#language-considerations)

![A type specimen of several Noto Sans fonts.](https://lh3.googleusercontent.com/pfAhMuBM9hfiSa6uPDzCRHCivlqUZ6jZufCyaijjSuTHmKxJwz-x5YthTtaa9bJWQCPgLrFzlDRtf4rVtbr1d_CvvZ05ULtnMuTvDlogxv8=s0)

A variety of Noto Sans fonts supporting diverse scripts

| Variable font | Available axes |
| --- | --- |
| Roboto Flex | Slant, Width, Weight, Grade, Optical Size., Advanced axes: Thick stroke (XOPQ), thin stroke (YOPQ), counter width (XTRA), uppercase height (YTUC), lowercase height (YTLC), ascender height (YTAS), descender depth (YTDE), figure height (YTFI) |
| Roboto Mono | Weight, Italic |
| Noto Sans | Width, Weight, Italic |

### Fallback protection with variable fonts

A replacement font that looks similar is employed during font fallback if the active font lacks support for specific characters in the text.

As an illustration, those utilizing the Roboto Flex variable font must implement font fallback using this sequence:

1. Roboto Flex
2. Roboto
3. Noto Sans font collection

A uniform appearance for text is maintained here, even if certain fonts are not supported. It is recommended that designers coordinate with engineering and product teammates to verify font fallback exists.

![Text examples from Roboto Flex, Roboto, and Noto Sans all show similar styling.](https://lh3.googleusercontent.com/YAKWH5m4gHCZZlFNYswkO0AkAzGy39AcNVu1zG3poVn-n0jXXQy7nKpgT-w_ftH9tYe9ezdfEoanZrlhRsCDlgujAbHLrZuk-3wJD3i0K5Y3qA=s0)

When transitioning from Roboto Flex to Roboto and then to Noto Sans Japanese, the brand's typography remains intact.

## Type scale tokens

Moved to `typography.tokens.json`. The current rows are in `typography.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens typography`.

