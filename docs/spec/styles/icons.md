---
name: icons
category: styles
stage: composed
prose: rewritten in new words by a local model; the rewrites are in icons.rewrites.json
sources:
  - page: styles/icons/overview.md
    url: https://m3.material.io/styles/icons/overview
    lastmod: 2026-07-17
  - page: styles/icons/applying-icons.md
    url: https://m3.material.io/styles/icons/applying-icons
    lastmod: 2026-07-17
  - page: styles/icons/designing-icons.md
    url: https://m3.material.io/styles/icons/designing-icons
    lastmod: 2026-07-17
---

# Icons

Sources: [Overview](https://m3.material.io/styles/icons/overview) · [Applying icons](https://m3.material.io/styles/icons/applying-icons) · [Designing icons](https://m3.material.io/styles/icons/designing-icons)

Contents:

- Overview
- Applying icons
- Designing icons

## Overview

<!-- sources: overview (single-source) -->

To quickly recognize categories and actions, use icons as tiny symbols.

- [fonts.google.com/icons](https://fonts.google.com/icons) is where you find Material Symbols icons. You may resize, recolor, and copy and paste them.
- To allow dynamic styling within a product, employ the Material Symbols variable font
- Variable font icons let you adjust their grade, optical size, fill, and weight

[Video: Array of icons with various stylistic attributes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm15hl4wg-m0zqu7hk-GM3-Styles-Icons-GoogleSymbols-1-v01.mp4?alt=media)

### Resources

| Type | Link | Status |
| --- | --- | --- |
| Design | [Icons catalog](https://fonts.google.com/icons) | Available |
|  | [Material Symbols Figma plugin](http://goo.gle/material-symbols-figma) | Available |
|  | [Icon keyline template (ZIP)](https://storage.googleapis.com/material-io-design/downloads/gm_icon_template.ai.zip) | Available |

### What's new

#### Copy & paste customized Material Symbols

Icons from [Google Fonts](http://fonts.google.com/icons) are now available to copy and paste. After finding and picking an icon, a panel on the right provides tools to change its color, adjust its size, and copy the edited icon to clipboard.

![Panel showing options to size, recolor, and copy selected icon.](https://lh3.googleusercontent.com/22GVNk1VPRz-ISGnqAWll3lQ1nCH-kIK4N9CAFuruMLmLbBhfiK67Twx6vavp11C7h4SwEWEV5AThbbwL-4Bo41mAiFFUuncTmVeJkOe7_M=s0)

A single click now lets you copy icons

#### Material Symbols

Three distinct styles—**outlined**, **rounded**, and **sharp**—are available in the updated variable icon font set. Every Material Symbol has been redesigned for a modern look and pixel-crisp clarity.

![Twelve icons depicted in three styles: outlined, with rounded corners, and sharp.](https://lh3.googleusercontent.com/d6OqHaOBaWELWCZotRLSIUZAo3C27dSi5_Ua9M7sbngYx9g96UT_XvYygJu91McSeg9kIYWoQKsFUFpce-GSzZ00z1-xIteXDMCnwQqTL_F2=s0)

1. Outlined
2. Rounded
3. Sharp

#### Adjustable axes

There are four variable font properties for Material Symbols known as **axes**. These **axes** are symbol characteristics that can be modified for different visual effects. They include: weight, fill, optical size, and **grade**.

[Video: A range of symbols shown with the same weight, fill, grade, and optical sizes](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm15hn3i9-m0zqvlds-GM3-Styles-Icons-GoogleSymbols-3-v01.mp4?alt=media)

#### Material Symbols Figma plugin

Quickly [integrate Material Symbols](http://goo.gle/material-symbols-figma) within your current Figma designs.

![Screenshot of Material Symbols plugin in Figma.](https://lh3.googleusercontent.com/j5g_ja2YLi2k6-LT8owV2linpliKOgfo9TTNB8GpatQsvf27fKW-Bg-rugLEb-YV7-_gmlMkSVagJAxOxNLwROlkOOX3lgPmNV5p7x99fBADJQ=s0)

plugin Figma Symbols

## Applying icons

<!-- sources: applying-icons (single-source) -->

### Icon & Material Symbol styles

Three styles—**outlined, rounded,** and **sharp**—are provided for Material Symbols, which now serve as the standard. (While Material Icons remain accessible, they lack the variable font features found in Material Symbols.)

#### Outlined style

A light, tidy appearance is achieved with outlined symbols through fill and stroke attributes, making them suitable for crowded UIs. You can modify the stroke weight of outlined icons to either match or differ from the weight of your typography.

![Examples of outlined symbols with stroke and fill attributes.](https://lh3.googleusercontent.com/NITdaioIfPMFXtgGSZOAUaQAmu5RnuM7lBu-tgnUlYJcGcYFkRHZW-PUvlKL9V2D8q1yDaTuPkKtE7sskQe38VnAuePzsG4dVBPdgMRIUsGZrQ=s0)

Outlined style

![Outlined icon set on grid.](https://lh3.googleusercontent.com/0j-lncgOKEaj1vIlqpCtJFYSABk8qd_ObLGjIHo6GoeiOMec3zhywlTCRoQKg7atKSw7pMKHKs5I3ONX_zksNw6t7y9O0edYzgH_sUFy7Qw=s0)

Icons with a 2dp outline stay legible regardless of application or size

![Four filled symbols showing full body human and proprietary icons.](https://lh3.googleusercontent.com/SfVfEC_iB2KCOovf_1uXq63G6rqF6O0mscTKJxS1r7pyyEzBd3wiCDM9uIthivq8HVworv5tHcviS1P2TnJhRvFecaevNjj-ii8JCOQEkCzQ=s0)

To ensure icons are easily recognized and legible, certain symbols—like proprietary icons or full body human icons—ought to stay filled.

![Thin-lined outlined symbols correspond to app typography.](https://lh3.googleusercontent.com/LI8XSyc-00JXHDVzvPlpUW3hlUa1AOAw8WtDJEY8hFrT9HWaXcnLwLtp6xOtpAZKPfQ0LKw2xMwPTN49rCDbCNfOuj9nhV1Nst9rN7nLziqgJQ=s0)

These outlined symbols use a lighter stroke weight to match the thin lines found in the app’s typography

#### Rounded and sharp styles

For brands expressing their aesthetic through circular elements, curved logos, or bold typography, rounded symbols provide a matching corner radius.

Corners with straight edges are shown by sharp symbols, providing a clean look that stays clear even when scaled down. Brand identities that rounded shapes cannot effectively represent can be supported by these rectangular forms.

![Examples of rounded-style icons.](https://lh3.googleusercontent.com/1693CqD9_CmhYoElnFf8V5ly0K7VilwBdN0vM__ZHWrtJbUETha33YGemH2m1jQs-Grvjum45REiPtiVfHHWmWYnNTgbHcda4lN_B8L2fikn=s0)

Icons with a rounded style

![Examples of sharp-style icons.](https://lh3.googleusercontent.com/2of_ZGzkEa9717oRMMbnIegHsSZ3cq4dqfJBk9nFZsylUWS7uu_UMLKt1bslN16NTZ-HvzHsa1TBWRoFh2Aq-iw0LfuuaOFrV5LzO8kEYo_b=s0)

Icons with a sharp style

![Plus icon as a round icon.](https://lh3.googleusercontent.com/xsz82JhMHuXKHMIOjZl5_AxmDuJ7r4N4qAttTUQLAGxgv-_jjRF8XL80bBV-nQDV0QLFhp2IpnuDfPE2KtGmBFgObMmTgtWSTnDRA_G7ezF6=s0)

Round icons corner radii

![Plus icon as a sharp icon.](https://lh3.googleusercontent.com/LX-6hOBVduUEfQoilcJAdgQSNxb_sADHCl-pvEoaE2otQ3IBa93pyG-K4rr4baR-Va-2gQ4t8KaDLjF5DvegUI1oPhVz8buC9pb4dmM0OsOatQ=s0)

Sharp icons utilize square corner radii

![Travel app with rounded buttons and rounded icons.](https://lh3.googleusercontent.com/mCxTa2-kL4cr3RoGGp0ck31d1X6pcNU9PwsRvrMjMJd_WEdI4ghQqFLHZhplRehA6VUEp-In8xSzx7IW4u8wkFxPfh9q4h5Vg-lrBVIVlIZI=s0)

Round icons and rounded buttons are utilized by this app

![Six icons implementing sharp style.](https://lh3.googleusercontent.com/3rgq9bW75P7e5_psqx1nG5DpJz1SLgKgRbM3gBecPyvOtTa3fpV5guy5pANb1aCoJigrc_YFI2lgUyH9hLZb6sQA563r0PPvv_mk0-Vrjud_=s0)

This app's rectangular styling is reflected by the sharp icon set's 0dp corner radius

### Customizing Symbols

There are four modifiable stylistic variable font properties known as **axes** for Material Symbols. The term axis describes a symbol's characteristic that is changeable to produce different visual looks.

Four axes—**weight, fill, grade,** and **optical size**—are included in every style symbol.

#### Weight

The stroke weight of a symbol is determined by Weight, which spans from thin (100) to bold (700). The total dimensions of the symbol may also be influenced by Weight.

[Video: A symbol in a range of weights](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxyimvha-GM3-Styles-Icons-GoogleSymbols-2-v01.mp4?alt=media)

![400 regular-weight icons used in standard navigation drawer and modal navigation drawer.](https://lh3.googleusercontent.com/wKUXMKTdyZtth9GUf_fGzbdjTMjM_ZeEC1BhklAoF58Kwrfxe4VRG8S9QPgbM2_c5TyFCYM-u8uS8ixp3aTZqaagy9GFYcAY-I2UwwXfTA=s0)

400 symbols of regular weight

![Photo gallery using 100 weight icons.](https://lh3.googleusercontent.com/8eS5GX0N8CASfzawSKEGcqWllpA2XhOsskn0BIchmMoCn8ue8xtwRvdey4Qrc_KROBYopUIWryI37sXz_s-haLrxnnqe-GalaxmBnlBnyNgM=s0)

✗ **Don’t:** Avoid applying the lightest weight to icons of standard-size (24dp). A weight of 200 is the minimum required for this size.

![Three side-by-side 24p standard symbols.](https://lh3.googleusercontent.com/NTdHCIxR5zuLLqqD6iFFJSfgvF2jzNeZJmGZalX70xK3or9j0lV3YC171WGbBgnn0BVlfBkiUVc2nl4sm_2wp0Wh-nURP5A1bhCV6NWTRQ=s0)

exclamation Caution Avoid applying too much weight to symbols that are 24dp

![Navigation rail with consistent symbol weights.](https://lh3.googleusercontent.com/SQQcqTFOA-M-ehGqnr3Z4Rb_HbbnqbHFCY7FXx4I4RiZy46OsfkfvLM811XIxRhbwNrjtVzmGFJDC2vEGSZjLTpP4nsdB4A8v-laozlYaIjuaw=s0)

✓ **Do:** Use weights in a uniform manner

![Navigation rail with varying symbol weights.](https://lh3.googleusercontent.com/rjDvziOppxSIP_YgwV23A4mk-8jADPdYEMi831RA86heiKJ7-JYYdzGgJRfkj7on7A_QctnolqPyc3N8X9VO3PFL7mCBmnQWK19jb3rLVutXUw=s0)

✗ **Don’t:** Avoid combining various weights

#### Fill

You can use Fill to shift between a style that is more outlined and one that is more filled or reversed.

To indicate a shifting state, like moving from unfilled to filled, you can apply a fill attribute. This value spans from 0 to 1, where 1 represents a full fill. Fill serves as a main attribute, alongside weight, that affects how a symbol appears.

![Unfilled icons.](https://lh3.googleusercontent.com/SzbFWn7colc2D24ZLfpp1voL9gbr6aWq5PqYe6SMk-ePyloNtvJBtvWv6QIzg-U04qpLsGUveZuucnOBeDHHQCTH0-zVVJUrAZbfxagS9-U=s0)

Symbols that are not filled, where the fill is 0

![Set of filled icons.](https://lh3.googleusercontent.com/qD3WG3YYKVxNS-lDuyxd1_sD7M0SSbn4JHVCJ1rkolRruqoG5A6QeHf3bl6QIzYRz3NUHjwHRx3Ng8m-AKleQmsTx5njnuUxgf00RUdySas=s0)

Symbols that are filled, using a fill of 1

[Video: Bottom navigation with filled symbols in selected and unselected states](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxyion1g-GM3-Styles-Icons-GoogleSymbols-5-v01.mp4?alt=media)

#### Grade

A symbol's thickness is influenced by grade and weight. Changes made to grade are less impactful on symbol size and offer more precision than changes to weight.

Certain text fonts also support Grade. To achieve a balanced look, you can align Grade levels for symbols and text. For instance, symbols can use a value of -25 to correspond with a text font that has a -25 grade value.

![Symbol thickness at grade 0 and at negative grade.](https://lh3.googleusercontent.com/6deVhGCNQVFlz3vGsH5-kQL5T6CCPVRlPAhCuttePnTOlAwggnzBRbgoFY7Webri3bjr9a3tUbks9ywkVL2Fzh0LODF68YFsUda2jxYY-jpj=s0)

1. Symbol thickness remains constant at grade 0
2. Symbol thickness seems thinner at negative grade

To address **visual bleed**, where contrast affects how large an image appears, you can use grade. A value of 0 is the standard grade for dark icons placed on light backgrounds, while -25 is used for light icons on dark backgrounds to ensure the icon size looks consistent.

![Button with icon and text in light UI.](https://lh3.googleusercontent.com/sa4jMZcb7wgSc6dr9ukJwphaXJ2xGv9JY9J4bUzr-rVszHsZHtv3d7EUvik6aeguct-HBPT33edwL0RE07LllEtN4CBWpK63VN9jH2LqWJZl=s0)

A light UI showing an Icon button with a 0 default grade symbol

![Button with icon and text in dark UI.](https://lh3.googleusercontent.com/I19Xp1c2AE61NR59ulZ_Y2R00EpYUKpCYUAI-CsvRQhJH_u1DQowxCuzClkMmLRDhabIoxLwVe3GX_nolCCzoHEoRshaB-aSJufgXyaaBP81=s0)

Dark UI displaying an Icon button with a negative grade symbol

Apply a positive value grade to increase stroke weight and prominence, for instance, to indicate an active icon state.

![Photo icon in active state appearing bolder.](https://lh3.googleusercontent.com/vnhwCiEdGuhVg1qQSx0ag_5mWyKo5ym-7_BzKKzol6uuwaQJZ4GCcbek1O1qkBYehkJbY6L0POGPZbHmAwsdSQOxu3xWNdFqPKCCC0F-KvQt=s0)

A positive value grade provides emphasis for an icon in an active state

#### Optical sizes

Between 20dp and 48dp is the range for optical sizes.

To maintain a consistent appearance across various dimensions, the stroke weight (thickness) is modified as the icon size is scaled. You can use Optical size to automatically modify the stroke weight whenever the symbol size is reduced or enlarged.

![Four icons gradually increasing in optical size.](https://lh3.googleusercontent.com/je6qof_lyVWK8xpAgUPfCky20Ut7WfMnqfiHLXYhcrOwXg82WSL-WJal-a9vdqukOy69W9HeIzwqU4uT1cLbFMNqYI8wTa2qfcdBHigWCSeI=s0)

20dp, 24dp, 40dp, and 48dp are the four optical sizes

Usually, a 24dp source vector is used to resize icons, which creates a scaled version that feels overly heavy relative to the first. By using the optical size axis, the stroke weight (thickness) remains consistent even when the icon size increases.

[Video: 1. Material icon 2. Material Symbol](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxyiqgos-GM3-Styles-Icons-GoogleSymbols-6-v01.mp4?alt=media)

![Desktop dropdown menu with icon in active state.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhj7jch-18.png?alt=media)

For desktop layouts that are dense, apply a 20dp optical size value

![Forward and reverse symbols highlighted on device.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhj7te6-19.png?alt=media)

For emphasizing main actions, employ symbols with a bigger 40dp–48dp size

### Using Material Symbols with typography

Because they are created using logic akin to fonts, Material Symbols frequently sit next to text. Your product's unified brand identity is strengthened when you select an appropriate icon set to unify the interface content.

![Selections of icons and typography examples in different contexts where weights and sizes are paired.](https://lh3.googleusercontent.com/B9xj9QGaGSZrOOF_s5QLkBs7V3endBABW6Ba3-1g6u8gMufmPj3CFy5s6zdYqxJ0F4Zz3SsQsF3yZi6n59olBs4l8T3kLbPOVwRm7Anu_wE=s0)

Align the size and optical weight of the icon and text for a consistent look

![Text and icon that are the same size.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhjbtka-30-do.png?alt=media)

✓ **Do:** Ensure text and Material Symbols share an identical size

![A small icon mismatched with larger text.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhjcgls-31-dont.png?alt=media)

✗ **Don’t:** Avoid using different sizes for text and your symbol

![An icon and text that are the same optical weight.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhjcu6l-21-do.png?alt=media)

✓ **Do:** Ensure that text and your symbol share an identical optical weight

![An icon and text that have mismatched optical weight.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhjd06m-22-dont.png?alt=media)

✗ **Don’t:** Avoid applying distinct optical weights to text and Material Symbols

![Icon that has had its baseline shifted down 11.5%.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhjdahx-23.png?alt=media)

✓ **Do:** Lower the symbol baseline by roughly 11.5% of the text size

![Icon and text that are using the same baseline.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhjdnhz-24.png?alt=media)

✗ **Don’t:** Avoid aligning text and Material Symbols on a shared baseline

### Accessibility

Find further details on improving icon accessibility.

#### Icons with a label text

When icons are too vague, label text offers brief, clear explanations. This is often useful for navigation.

![Navigation bar showing four destinations, with 1 active destination featuring both icon and text label.](https://lh3.googleusercontent.com/j8oZj62CVfprVgWWH3n3mlJeRVzQmRC5CKr2cWHfoSX57ew8-pGjFAq-02JUcbvFbF_q8pk-t6uIsch5W3g7Mx4_vAjdRvxGYyqMwbnGRJg=s0)

Brief summaries are given by Label text, which helps particularly with navigation

![Navigation bar with four destinations with only icons, no labels.](https://lh3.googleusercontent.com/7OMGLPJL7_MNKLFjI-6WDtTNl71E6_33nW5veT5d11JTc12KcLittcZRo4UocqaFOVngK7aAwUQiaPbUblpgpGR84IuOKg7FAVsIMPc1rDe_=s0)

Be careful when showing icons that lack labels. Ensure that the meaning of an icon is always clear and available to every user. In certain cases where a smaller visual presence is required, text labels may be left out.

#### Small icons

Fidelity is maintained when Material Symbols are resized. As long as they are recognizable, basic icons, such as rating stars, may stand alone regardless of size. To preserve accessibility and clarity of purpose, a text label must accompany other symbols when they are smaller than 20dp. Such symbols are:

- Icons that possess many parts or are very intricate
- Icons representing a primary action, which are vital for product utility

#### Target size

To ensure interaction and legibility, icons need sufficient surrounding space.

A target size of 48dp is typically required for symbols that are 24dp.

![1. 24dp add symbol inside 48dp red square, 2. mobile UI with attach, add, and more symbols.](https://lh3.googleusercontent.com/h7MZyWhfk2htQxAKiayqIg7RMuQPe7dO0s9LtR67M_F3BX5P4EMK39CP8FcPGDDZQGyHukKi_hN4sTQY9l5JJfMO9t923WF8mq5-y13vNgyKwg=s0)

1. Measurements
2. Placement

Layouts can be made more compact by reducing measurements if a keyboard and mouse serve as the main ways to provide input.

For a symbol measuring 20dp, a target size of 40dp is permissible.

![1. 24dp add symbol inside 48dp red square, 2. desktop UI with attach, add, and more symbols.](https://lh3.googleusercontent.com/o2tBLCRs4SIm7zRa9mI0PI7Z3gicqWxR8KsbCKYUQsZjh4MGd7jgvGaQH2p2UtFs2O8Mj5t1HvGcwguLrtfLFLYn78vEUQKm82eRrbMI84Kfgg=s0)

1. Measurements
2. Placement

### Localizing icons

Verify that your iconography works well within regional markets by testing it among various languages, cultures, and age groups, while adhering to these best practices:

- Apply labels if symbols or icons feel too vague
- Ensure navigation items include labels to improve accessibility and clarity
- Account for technical expertise: users with high internet usage might interpret icons differently than those with lower usage

![Comparison of three UIs showing add to cart, add to bag, and add to basket.](https://lh3.googleusercontent.com/Bd216SHyMia-hNHEYbG3QzmK0DTg0qx0YiDQlQg_qe78YzOC-ad4kP_4Eu4gzyEDTpSd-UtYyMa5sQ__2tpRYbFL4suTNVrY0Z0WSq3txAJW=s0)

Adapt icons to suit regional preferences. For instance, a basket, bag, or cart might be favored for checkout experiences depending on the locale.

#### Cultural influence of colors and symbols

Different cultures assign distinct emotional meanings and cultural importance to color. While western societies often link white to purity, certain eastern societies use it to denote mourning. Think about how symbols are interpreted culturally. For instance, owls are seen as signs of wisdom in numerous western cultures, yet some eastern cultures perceive them as bad omens. Remember that the significance of symbols can differ greatly between cultures when you design or employ them.

![Comparison of UIs where red and green are warning colors.](https://lh3.googleusercontent.com/QZaCZSYut1aimPBGl7YFyeg1TaTYsDOorpW9snbYy9v8EP1NAxeOgNXTnriEP8re4A5GfVLNiAwtWxaxLXbw5AZqeU5lvw1HSHMwP9zsfg_g=s0)

Consider the way color is interpreted. Green might signify a warning in certain locales, whereas red does so in others.

## Designing icons

<!-- sources: designing-icons (single-source) -->

### Design principles

Interface designs rely on icons to deliver significant information within a compact area. These graphics are crafted to feel contemporary, approachable, uncomplicated, and occasionally playful. Because they are small, every icon needs to follow rules closely to maintain clarity and uniformity while conveying its core meaning.

![Front view of boat icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhi79a8-1.png?alt=media)

✓ **Do:** Make icons simpler to improve their legibility and clarity

![Boat image with sails, mast, and flag.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhi8n00-2.png?alt=media)

✗ **Don’t:** Steer clear of intricate icons. Do not be too literal.

![Use geometric, consistent shapes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhi9wll-3.png?alt=media)

✓ **Do:** Ensure that icons are bold and graphic

![Detailed thumbs-up icon with contoured fingers in outline.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhiaure-4.png?alt=media)

✗ **Don’t:** Avoid employing organic forms that are loose or delicate

![Four icons with a consistent style.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhibyvj-5.png?alt=media)

✓ **Do:** Keep a uniform aesthetic across a single icon set.

![Four icons with a inconsistent styles.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhicb7v-6.png?alt=media)

✗ **Don’t:** Refrain from combining different styles within a single icon set

### Icon sizes and layout

#### Standard (Baseline) icon size

A size of 24dp x 24dp is used for standard icons. To ensure they are pixel-perfect, design icons to be seen at 100% scale.

![Icon at 100% scale on a 24dp grid.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhid657-7.png?alt=media)

A 24dp grid shown at 100% scale

![Icon at 1000% scale on a 24dp grid.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhiddsr-8.png?alt=media)

A 1000% scale of the 24dp grid

#### Additional optical icon sizes

Other dimensions are available for Icons: 20dp, 40dp, and 48dp. While 20dp is mainly used for small scale visuals, dense layouts, and desktop, the 40dp and 48dp options are tailored for larger screen sizes or headline and display type.

![Four document icons shown at increasing scales.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhidx2o-9.png?alt=media)

Available dimensions for icons: 20dp, 24dp, 40dp, and 48dp

#### Standard (Baseline) icon layout

Keep icon content within the **live area**, defined as the part of an image that typically stays visible (for example, avoiding spots where scrolling triggers sidebars).

To increase visual prominence, elements can overlap the space separating the live area from the **trim area** (the full graphic dimensions). The trim area must contain all portions of the icon.

![A 24dp-by-24dp icon grid with the 20dp-by-20dp live area highlighted.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhienpf-10.png?alt=media)

A 20dp x 20dp live area restricts areaIcon content, which has 2dp of padding along its edges.

![A 24dp-by-24dp icon grid with the inner 2dp padding highlighted.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhievo4-11.png?alt=media)

The active region is enclosed by 2dp of padding

![A 24dp-by-24dp icon grid with the inner 2dp padding highlighted.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhifrut-12.png?alt=media)

✓ **Do:** Keep icon content within the 20dp-x-20dp live area, leaving 2dp of padding along the edges

![Icon using live area and trim area.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhig0cg-13.png?alt=media)

exclamation Caution Content can overlap the padding separating the trim area from the live area when more visual weight is required

![Icon exceeding trim area.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhig8hf-14.png?alt=media)

✗ **Don’t:** Ensure no icon elements go beyond the trim area

### Grid and keyline shapes

#### Icon design template

You can build your own icons if the more than 2,000 options within [Google Font’s icon library](https://fonts.google.com/icons) do not meet your design needs. To make unique icons using Adobe Illustrator, [Download this 24dp keyline template](https://storage.googleapis.com/material-io-design/downloads/gm_icon_template.ai.zip) * (ZIP file).

_The [_Apache 2.0_](https://www.apache.org/licenses/LICENSE-2.0.html) _license covers this template. You accept the [_Google Terms of Service_](https://policies.google.com/terms) _when you download this document. Information regarding data management for this service is found in the [*Google Privacy Policy*](https://policies.google.com/privacy)._

#### Icon grid and keyline

Graphic elements are placed with flexibility and consistency by following the defined guidelines of the icon grid.

The grid is built upon keyline shapes. These primary forms serve as guides to ensure that visual proportions remain uniform for all system icons.

![A 24dp-by-24dp icon grid.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhihomb-15.png?alt=media)

Grid

![A 24dp-by-24dp grid of foundational icon keylines: square, circle, vertical rectangle, horizontal rectangle.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhihvvy-16.png?alt=media)

A 1000% scale of the 24dp grid

![A 24dp-by-24dp grid of foundational icon keylines with the square keyline highlighted.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhiiy4c-17.png?alt=media)

18dp for both width and height, square

![Add chart icon on square keyline.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhij5mm-18.png?alt=media)

Square keyline used to draw icon

![A 24dp-by-24dp grid of foundational icon keylines with the circle keyline highlighted.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhijf4f-19.png?alt=media)

Diameter of circle, 20dp

![Globe icon on circle keyline.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhijo1a-20.png?alt=media)

Circle keyline icon illustration

![A 24dp-by-24dp grid of foundational icon keylines with the vertical rectangle keyline highlighted.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhikriz-21.png?alt=media)

A vertical rectangle with 20dp height and 16dp width

![Document icon on vertical rectangle keyline.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhikzyl-22.png?alt=media)

Vertical rectangle keyline used for icon

![A 24dp-by-24dp grid of foundational icon keylines with the horizontal keyline highlighted.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhil8ui-23.png?alt=media)

A horizontal rectangle measuring 16dp high and 20dp wide

![Envelope icon on horizontal rectangle keyline.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhilh5g-24.png?alt=media)

Horizontal rectangle keyline used for icon

![Icon grid including a folder icon aligning to the grid. X and Y placement coordinates are shown using integers.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhilpjf-25.png?alt=media)

✓ **Do:** Place icons “on pixel” inside the icon grid

![Icon grid including a folder icon misaligned to the grid with X and Y placement coordinates shown using decimals.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhilynz-26.png?alt=media)

✗ **Don’t:** Avoid positioning the icon at a coordinate that is not “on pixel”

### Icon metrics

#### Anatomy

![Diagram of a calendar icon on a grid highlighting six different elements.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhird2l-27.png?alt=media)

1. Corner
2. Stroke terminal
3. Counter stroke
4. Stroke
5. Counter area
6. Bounding area

#### Corners

A default of 2dp is used for corner radii. Interior corners remain square rather than rounded when using outlined style symbols. Stroke corners should not be rounded if shapes are 2dp wide or less.

Exterior and interior corner radii are curved for rounded style symbols, whereas for sharp style symbols, these radii drop from 2dp to 0dp.

![Credit card symbol placed on grid with 2dp rounded exterior corners highlighted.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhiwgza-28.png?alt=media)

Outer edges featuring 2dp corner radii

![Credit card symbol placed on grid with 2dp linear interior corners highlighted.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhis0bd-29.png?alt=media)

Avoid rounding corners on the inside

![Document icon placed on grid with overly rounded corners highlighted.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhiswrw-30-caution.png?alt=media)

exclamation Caution The symbol is harder to read when corners are too round

![‘Add more’ icon placed on grid with inconsistent rounded corners. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhit41a-31-dont.png?alt=media)

✗ **Don’t:** Avoid employing corner radii that are inconsistent

#### Weight and stroke

For icons, a stroke weight of 2dp or the regular weight (400) is suggested, covering exterior and interior strokes as well as angles and curves. A variety of weights from thin (100) to bold (700) are available via Material Symbols.

![Regular stroke weight timer icon placed on a grid.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhitcv2-32.png?alt=media)

A Timer icon using the standard stroke weight (400)

![Weight timer symbols ranging from 100 to 700 weight.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhitln3-33.png?alt=media)

A Timer icon displayed in weights from 100–700

![Arrow symbol placed on a grid with arrowhead terminals trimmed to 45 degrees highlighted.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhituxl-34.png?alt=media)

An icon's stroke terminal

![Add circle symbol placed on grid with linear 2dp inner stroke highlighted.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhiu2ur-35.png?alt=media)

An icon featuring counter stroke

![Add chart icon placed on grid with consistent stroke weights and squared stroke terminals.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhiucam-36.png?alt=media)

Apply squared stroke terminals and uniform stroke weights

![Add chart icon placed on grid showing inconsistent stroke weights and rounded stroke terminals.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhiukep-37.png?alt=media)

Avoid employing rounded stroke terminals or stroke weights that lack consistency

#### Complex icon shapes

Optical corrections are slight modifications used to enhance the clarity of icons that need intricate detailing. Such changes must rely on the same geometric forms used for every other icon, avoiding any distortion or skewing of these shapes.

![Paperclip icon on grid with adjusted 1.5dp stroke highlighted.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhiv5yo-38.png?alt=media)

To accommodate several curves inside the 24dp x 24dp icon space, the paperclip icon employs 1.5dp out of the available 2dp stroke area.

![Ramen bowl icon on grid with adjusted 1.5dp stroke highlighted.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhivf9f-39.png?alt=media)

Within the 24 x 24dp icon space, the ramen bowl icon combines a 2dp stroke and a 1.5dp stroke.

![Building icon using flat shapes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhivoad-40.png?alt=media)

✓ **Do:** Ensure that icons are oriented forward

![Building icon in isometric perspective.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlhivybg-41.png?alt=media)

✗ **Don’t:** Avoid adding dimension, rotating, or tilting icons
