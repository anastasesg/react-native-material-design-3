---
name: menus
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in menus.rewrites.json
sources:
  - page: components/menus/overview.md
    url: https://m3.material.io/components/menus/overview
    lastmod: 2026-07-28
  - page: components/menus/guidelines.md
    url: https://m3.material.io/components/menus/guidelines
    lastmod: 2026-07-28
  - page: components/menus/specs.md
    url: https://m3.material.io/components/menus/specs
    lastmod: 2026-07-28
  - page: components/menus/accessibility.md
    url: https://m3.material.io/components/menus/accessibility
    lastmod: 2026-07-28
---

# Menus

Sources: [Overview](https://m3.material.io/components/menus/overview) · [Guidelines](https://m3.material.io/components/menus/guidelines) · [Specs](https://m3.material.io/components/menus/specs) · [Accessibility](https://m3.material.io/components/menus/accessibility)

Contents:

- Overview
- Availability & resources
- M3 Expressive update
- Variants
- Anatomy
- Flexibility & slots
- Usage
- Configurations
- Placement
- Behavior
- Focus
- Density
- Measurements
- Menu (baseline)
- Color
- Tokens
- Interaction states
- Responsive
- Accessibility
- Flexibility & slots
- Focus
- Interactability
- M2 to M3 differences

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

A transient surface is used by Menus to show a selection of options.

- For a transient group of options, employ a **menu**. Conversely, a **toolbar** is better for actions that must remain visible
- Various elements, such as text fields, split buttons, and icon buttons, can trigger menus
- **Context menus** typically appear via a secondary click to offer tasks related to a particular item, such as highlighted text or an image

![1 vertical menu with vibrant colors opens from a split button, and 1 vertical menu with a submenu.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhkajj6i-01.png?alt=media)

To structure a selection of options, vertical menus may utilize dividers, submenus, gaps, and bold colors.

[Video: A menu in the vibrant color style is more expressive, and one with standard colors is more utilitarian](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlk1jwz-GM3_Menus_Guidelines%2001_IA_v01.mp4?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/ThemeData/useMaterial3.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/menu) | Available |
|  | [Jetpack Compose: Expressive](https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#DropdownMenuGroup%28androidx.compose.material3.MenuGroupShapes,androidx.compose.ui.Modifier,androidx.compose.ui.graphics.Color,androidx.compose.ui.unit.Dp,androidx.compose.ui.unit.Dp,androidx.compose.foundation.BorderStroke,androidx.compose.foundation.layout.PaddingValues,androidx.compose.foundation.interaction.MutableInteractionSource,kotlin.Function1%29) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/Menu.md) | Available |
|  | Android Views (MDC-Android): Expressive | Unavailable |
|  | [Web](https://github.com/material-components/material-web/blob/main/docs/components/menu.md) | Available |
|  | Web: Expressive | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

**November 2025**

**Vertical menus** now feature updated color styles, shapes, selection states, and improved submenu motion. For Android, gaps allow for a layout that is more flexible. [Further details on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

Variants:

- **vertical menus** were introduced, and are suggested for fresh designs
- The standard **menu** remains an option

Color styles:

- Standard
- Vibrant

![A vertical menu using shape and vibrant color to show a selected state.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhk9jsmw-02.png?alt=media)

Bold hues make it easier to spot highlighted menu items

## Variants

<!-- sources: specs (single-source) -->

### Vertical menus

For a feel and look that is more expressive, employ vertical menus; these feature submenu motion, additional selection states, standard and vibrant color styles, and rounded corners.

![2 vertical menus use shape and color to indicate selected state.](https://lh3.googleusercontent.com/ryW1crRfja9xt_7sPlT_XlF64XPHQjHmk6HkJ91EP23gfGW2Z1TNt8V1RsaAEt4bzOOow6wEtTrB4tk32rzhd4WL2dVMKVlbh3x6ZD3oqdK7=s0)

1. Vertical menu with gap
2. Vertical menu with divider

### Baseline variant

The baseline menu remains an option within M3 Expressive, although it lacks current motion, selection states, color styles, and shapes. [Review baseline menu specs](https://m3.material.io/m3/pages/menus/specs#a80df2f9-8610-4ce0-b3a3-b9ee749d5c98)

![A baseline menu variant with square corners and standard colors.](https://lh3.googleusercontent.com/I8AoQRDKlS29lSyVHYVs4-2PKXVQUXC_wlPJx5IT1hWiga7bEC7DZUlNH_OEoICZN5hCf8ii45dpApcg23TY6JhadwCluvznISW6HNfGKHUc=s0)

Unlike a vertical menu, which features expressive styling and round corners, a baseline menu utilizes square corners.

| Variant | M3 | M3 Expressive |
| --- | --- | --- |
| Vertical menus | -- | Available |
| [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive) | Available | Available |

## Anatomy

<!-- sources: guidelines, specs (multi-source) -->

![Diagram outlining 11 elements of a menu’s anatomy.](https://lh3.googleusercontent.com/23G6to4Ij-HsQF2iAQsFg737t4f1InY3ANqqt-NYDrCj4ajmDFHSL7o3BTM7CHvUGdR8bTgcGg-OWPY5sp5qepK-LfRRWNZg8b1gwuq3gjU=s0)

1. Menu item
2. Leading icon (optional)
3. Menu item text
4. Trailing icon (optional)
5. Badge (optional)
6. Trailing text (optional)
7. Container
8. Supporting text (optional)
9. Label text (optional)
10. Gap (optional)
11. Divider (optional)

### Menu items

Keyboard commands, trailing icons, leading icons, and label text may be part of Menu items.

Instead of deleting a menu item that is only available during certain circumstances, display it as disabled.

![Menu shows 1 item that’s  disabled, “Redo”. The text color of the disabled item is lighter than the active items.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhll6qil-08.png?alt=media)

When the Redo action cannot be performed, it is disabled

### Gaps & dividers (optional)

To organize and isolate menu items, you can employ dividers and gaps.

**Gaps**

Create separate clusters of menu items by employing a gap. These gaps provide clearer associations between items and offer more expression than dividers.

- Refrain from altering gap dimensions
- Keep the count of menu gaps to one or two
- For menus that scroll, omit gaps

![2 vertical menus with 5 items. A gap separates items into a group of 3 and group of 2.](https://lh3.googleusercontent.com/nziJZIcye1oWsr-CrUorKQfgSBAvZMJQWCIaL-tKUJQA2oDY0EbExVpZu3EAaZSC8iljeK6nDpywWbMkK3mSwPrPm7r6JAVwtzHODDztJ9LdXw=s0)

Distinctive shapes create spacing between menu items

> ★ **Note:** Gaps are not currently available on web

**Dividers**

Items are separated more delicately by using dividers. Employ a divider to:

- Menus that can be scrolled
- Dropdown menus paired with text fields when grouped styling is not suitable

For web, employ a divider for partitioning menu items.

![A menu on a web interface with items separated by a divider line.](https://lh3.googleusercontent.com/cguRYPI0KSnDbH8G-NsW_ChXLpqPsALNJLlbJiTLKfq99BgdHykJsf40GtSSBeubhxXoiDV74Gjhy3LlmJV8QlE3ZYHAteUNjkNheqp0V2h-=s0)

In web and baseline menus, dividers are used to partition menu items

### Vertical menus

![A diagram of a vertical menu.](https://lh3.googleusercontent.com/AfTrO7v-T_4xnHi8Fa-xmOOn21wmjYQWZ9CqSCVGaG910Nd8K4lS3FqfcNgYQ0iF4FSY12e_AEjX1WNsFOOM02AuYBuTSGrwaTpCPKxUNBAQ=s0)

## Flexibility & slots

<!-- sources: guidelines (single-source) -->

Flexible item arrangements are enabled by custom slots within Menus.

Imagine the menu item as a vessel featuring a replaceable slot while you build a complex menu.

Basic material, like the following, is ideal for slots:

- Images
- Progress indicators
- Color swatches

![A menu showing an undefined slot that could be used for a different element, such as an image.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhllndkg-11.png?alt=media)

A menu may feature slots in any location

**Slot accessibility** Be careful if you put slots into menus:

- Ensure that the menu stays reachable
- The menu component interaction patterns and rules must be obeyed by elements
- Maintain identical padding for menu items
- A minimum size of 48x48dp is required for targets

Avoid placing switches, buttons, or similar immediate triggers inside a menu item. Only a single action should be executed by nested elements. Including several actions might disrupt screen reader capabilities and keyboard navigation.

[Further details regarding mandatory accessibility standards](https://m3.material.io/m3/pages/menus/accessibility/)

![1 diagram and 1 menu showing icons in each item’s leading slot.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhllqs3p-12-alt.png?alt=media)

exclamation Caution Only employ slots for scenarios where the menu's functionality and accessibility are preserved

## Usage

<!-- sources: guidelines (single-source) -->

Display a transient group of options with a menu. If you need actions to remain visible, opt for a toolbar.

Compared to chips or a set of radio buttons, a menu requires less room.

### Color options

Two color mappings are used for Menus:

- Standard: Based on Surface, with less visual weight
- Vibrant: Based on Tertiary, with more visual weight

Use vibrant menus with caution, as they stand out more.

![Menu shows item “Line spacing” opening a submenu. In the second menu, “Custom 1.2” is selected with vibrant color.](https://lh3.googleusercontent.com/MfCxNMg5F-PVblTlXd6HMYiZd-Lw5KIY6xwvm7F0Pn_sCm-wiLtOMX8xTxOztwb_4xY__6nSEFl-E1txwgI6GJ2awsvnRaTuMiK0t15jyUQ=s0)

Submenus may be opened by menus when using web

### Opening menus

Other lasting UI components are momentarily overlaid by Menus.

Trigger a menu to appear if a user:

- Picks a component, for example a text field, button, or icon
- Executes a particular gesture to open the menu, such as press-and-hold or right-click

Employ menus when additional operations are required, such as:

- Overflow menus
- Text field dropdown menus
- Select menus
- Context menus

![A grouped menu with Undo, Redo, Cut, Copy, and Paste options appear over highlighted text in an ebook.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlkhju5-04.png?alt=media)

All other UI elements are positioned behind Menus

### Menu groups

To cluster related actions, employ groups. You can organize vertical menu items by inserting a small gap or a divider.

[Instructions for dividers and gaps](https://m3.material.io/m3/pages/menus/guidelines#d75ac70c-9122-4b4c-bd60-b856bc66c9bc)

![2 vertical menus: a standard menu with no gap and a grouped menu with 1 gap.](https://lh3.googleusercontent.com/6e3Jr7pvYamV89OCHR395lTYFRLLVJsUseXpeuESUaJGC8qKEa1geMsIaYbWGi2O0l2OjBKn5rznan6ZXFBXTCAtf6e3IrBCNPyif9t2Hv5G=s0)

1. Standard vertical menu
2. Grouped vertical menu

### Context menus

A person can access a set of extra operations for an object via context menus. These menus appear after a secondary click, such as a trackpad two-finger tap or a mouse right-click.

![A context menu pops up from a newspaper link. The menu items are: Open in new window, Save link as, Copy address, and Inspect.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlkwxab-06.png?alt=media)

Right clicking via a trackpad or mouse triggers a context menu. This can display primary operations linked to the relevant content.

## Configurations

<!-- sources: specs (single-source) -->

### Vertical menus layout

![2 menus: 1 standard, and 1 with a gap, creating groups.](https://lh3.googleusercontent.com/fJlPTJ2NqSiweyHvIr8M0iPk67mplnSmEnq_2SEOW1OvhT31iv4txdTlYrXWpNvmmBVVfJJzaE_lPSakS5hW51-I3oC8XuRu0l2lxGxm7zXi=s0)

1. Standard
2. Grouped

| Category | Configuration | M3        | M3 Expressive |
| -------- | ------------- | --------- | ------------- |
| Color    | Standard      | Available | Available     |
|          | Vibrant       | --        | Available     |
| Layout   | Standard      | Available | Available     |
|          | Grouped       | --        | Available     |

## Placement

<!-- sources: guidelines (single-source) -->

Relative to the window edge, a menu is placed. It usually shows up in front of, beside, or underneath the element that triggers it.

When a menu risks being clipped, it must shift its location automatically to show up above, to the right, or to the left of the triggering element.

![6 abstract shapes showing how a menu can extend from the edge of the screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhllv77j-13.png?alt=media)

Elements that trigger Menus may have them show up nearby or overlaid

### Submenus

Parent menu items must not be covered by submenus, which should instead appear beside them.

When space is available on large screens, submenus are ideal. For mobile options, [refer to adaptive guidance](https://m3.material.io/m3/pages/menus/guidelines#e588ae16-7a76-4bf9-8532-8d931a13ca35).

![A submenu opens to the right of its parent menu item, and doesn’t cover it. A selected submenu item includes a checkmark and vibrant highlight.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlm1f1q-15.png?alt=media)

Place submenus beside the parent item

> ★ **Note:** Submenus are not currently available on Jetpack Compose

## Behavior

<!-- sources: guidelines (single-source) -->

### Appearing

Interacting with page elements, such as a filter chip, text field, button, or highlighted text, may trigger a menu.

Where a menu is placed on the display influences its appearance and location. It will grow towards the bottom if it opens near the screen top to prevent clipping.

[Video: Menus at different positions on a screen open in different directions, adapting to the available space](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhln3y77-GM3_Menus_Guidelines%2018_IA_v02.mp4?alt=media)

[Video: A menu can open from a split button](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhln8qym-GM3_Menus_Guidelines%2019_IA_v01.mp4?alt=media)

[Video: A menu can appear in context, like next to highlighted text or a selected image](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlna20p-GM3_Menus_Guidelines%2020_IA_v02.mp4?alt=media)

[Video: A menu can open from a text field](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlnd4tn-GM3_Menus_Guidelines%2021_IA_v01.mp4?alt=media)

[Video: A menu can open from a filter chip](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlnelhq-GM3_Menus_Guidelines%2022_IA_v02.mp4?alt=media)

**Motion**

An exit and enter transition is utilized by Menus. This animation establishes a connection between the element that triggers it and the menu.

The trigger element enters a pressed state as a menu opens. A ripple is shown upon touching a selected item.

[Video: A menu expands when opened, and has a ripple when an item is selected](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlnmpgd-GM3_Menus_Guidelines%2024_IA_v02.mp4?alt=media)

Menus may appear immediately to minimize movement within high-density products, like those for desktop.

[Video: Desktop menus can open instantly](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlnu8z2-GM3_Menus_Guidelines%2023_IA_v01.mp4?alt=media)

### Filtering

To narrow down choices, a menu might feature a text field. Autocomplete is another name for this approach.

The menu options list narrows down to display pertinent items while a user is typing. This allows individuals to rapidly locate the correct choice within an extensive list.

When filtering the menu, Menu items glide toward their updated locations.

[Video: As a person types in the text field, the menu options filter to match the input](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhloarxl-GM3_Menus_Guidelines%2025_IA_v01.mp4?alt=media)

### Scrolling

A constant scrollbar appears on Menus if the full list of menu items cannot fit on screen, allowing them to scroll.

Avoid employing gaps when a menu is scrollable, as this is not supported at present.

[Video: When content is scrollable, menus display scrollbars](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhloe6n0-GM3_Menus_Guidelines%2027_IA_v01.mp4?alt=media)

### Selecting

A pressed state is added to the icon button or button that opens a menu, while its other visual properties stay unchanged.

This must occur even if a keyboard shortcut is used for opening.

![The overflow icon remains the same, even after the menu is opened.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlohkz8-28.png?alt=media)

A menu opens when the icon is tapped. Selecting an item from this menu does not alter the icon that created it.

### Single- and multi-select menus

Either multi-select or single-select actions may be enabled by Menus:

- **Single-select** menus allow only one item to be picked. Selecting another item causes the former one to be deselected automatically.
- **Multi-select** menus permit several items to be chosen. These remain visible until the user closes the menu.

[Further details regarding selection accessibility needs](https://m3.material.io/m3/pages/menus/accessibility#149778c9-eb42-4a56-8a0b-9932181ac2cd)

![1 menu for dietary options shows a single selection, Vegan. Another menu shows Vegan and Nut-free selections at the same time. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhkpbo8d-30.png?alt=media)

Selection in Menus may be multi- or single-

## Focus

<!-- sources: guidelines (single-source) -->

Focus shifts to the submenu that is currently focused or hovered over when a menu contains several submenus.

**Shape morphing**

The roundedness of the focused submenu increases as a user navigates between submenus, whereas the unfocused submenu's corners straighten. This creates a sense of dynamism during menu interactions.

[Video: On a custom menu, the corner shape changes to indicate focus as the cursor moves across submenus](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhloky2g-GM3_Menus_Guidelines%2031_IA_v01.mp4?alt=media)

## Density

<!-- sources: guidelines (single-source) -->

Spacing among components is managed by density levels exclusively on web. Top and bottom padding is reduced as density grows. [Further details about layout density](https://m3.material.io/m3/pages/understanding-layout/density)

![4 menus becoming increasingly dense and compressed.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhloonkj-32.png?alt=media)

Menu density ranging from 0 to -3

## Measurements

<!-- sources: specs (single-source) -->

![Vertical menu marked with spacing and padding measurements.](https://lh3.googleusercontent.com/SyybBdmLyz7BXoGoAF1kjCwXx7BiZvB0e_I7bpFAIDO-W4YGSJ21CKgtu5PdH7J49aZfYEJbVPyjVFN2E9fWBLfUXDP44mP90E_Unc-g3c8=s0)

Dimensions for size and padding of the Vertical menu

## Menu (baseline)

<!-- sources: specs (single-source) -->

Existing products can still utilize the baseline menu variant. For fresh designs, though, M3 expressive vertical menus are the suggested choice.

### Baseline tokens & specs

Examine the values, tokens, attributes, and elements of the component. [Read more on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

#### Menu (baseline)

**Enabled**

| Name | Token | Value |
| --- | --- | --- |
| Menu container color | md.comp.menu.container.color | md.sys.color.surface-container |
| Menu container shape | md.comp.menu.container.shape | md.sys.shape.corner.extra-small |
| Menu container shadow color | md.comp.menu.container.shadow-color | md.sys.color.shadow |
| Menu container elevation | md.comp.menu.container.elevation | md.sys.elevation.level2 |

**Enabled / Container**

| Name | Token | Value |
| --- | --- | --- |
| Menu list item selected label text color | md.comp.menu.list-item.selected.label-text.color | md.sys.color.on-secondary-container |
| Menu list item with leading icon - icon color | md.comp.menu.list-item.selected.with-leading-icon.leading-icon.color | md.sys.color.on-secondary-container |
| Menu list item with trailing icon - icon color | md.comp.menu.list-item.selected.with-leading-icon.trailing-icon.color | md.sys.color.on-secondary-container |
| Menu container surface tint layer color | md.comp.menu.container.surface-tint-layer.color | md.sys.color.surface-tint |
| Menu list item container height | md.comp.menu.list-item.container.height | 48dp |
| Menu list item selected container color | md.comp.menu.list-item.selected.container.color | md.sys.color.secondary-container |

**Enabled / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Menu list item label text color | md.comp.menu.list-item.label-text.color | md.sys.color.on-surface |
| Menu list item label text font | md.comp.menu.list-item.label-text.font | md.sys.typescale.label-large.font |
| Menu list item label text line height | md.comp.menu.list-item.label-text.line-height | md.sys.typescale.label-large.line-height |
| Menu list item label text size | md.comp.menu.list-item.label-text.size | md.sys.typescale.label-large.size |
| Menu list item label text tracking | md.comp.menu.list-item.label-text.tracking | md.sys.typescale.label-large.tracking |
| Menu list item label text weight | md.comp.menu.list-item.label-text.weight | md.sys.typescale.label-large.weight |
| Label text type style | md.comp.menu.list-item.label-text.type | Aa |

**Enabled / Icon**

| Name | Token | Value |
| --- | --- | --- |
| Menu icon color | md.comp.menu.cascading-menu-indicator.icon.color | md.sys.color.on-surface-variant |
| Menu icon size | md.comp.menu.cascading-menu-indicator.icon.size | 24dp |

**Enabled / Leading icon**

| Name | Token | Value |
| --- | --- | --- |
| Menu list item leading icon size | md.comp.menu.list-item.with-leading-icon.leading-icon.size | 24dp |
| Menu list item leading icon color | md.comp.menu.list-item.with-leading-icon.leading-icon.color | md.sys.color.on-surface-variant |

**Enabled / Trailing icon**

| Name | Token | Value |
| --- | --- | --- |
| Menu list item trailing icon size | md.comp.menu.list-item.with-trailing-icon.trailing-icon.size | 24dp |
| Menu list item trailing icon color | md.comp.menu.list-item.with-trailing-icon.trailing-icon.color | md.sys.color.on-surface-variant |

**Enabled / Divider**

| Name | Token | Value |
| --- | --- | --- |
| Menu divider color | md.comp.menu.divider.color | md.sys.color.surface-variant |
| Menu divider height | md.comp.menu.divider.height | 1dp |

**Disabled / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Menu list item disabled label text color | md.comp.menu.list-item.disabled.label-text.color | md.sys.color.on-surface |
| Menu list item disabled label text opacity | md.comp.menu.list-item.disabled.label-text.opacity | 0.38 |

**Disabled / Leading icon**

| Name | Token | Value |
| --- | --- | --- |
| Menu list item disabled leading icon color | md.comp.menu.list-item.with-leading-icon.disabled.leading-icon.color | md.sys.color.on-surface |
| Menu list item disabled leading icon opacity | md.comp.menu.list-item.with-leading-icon.disabled.leading-icon.opacity | 0.38 |

**Disabled / Trailing icon**

| Name | Token | Value |
| --- | --- | --- |
| Menu list item disabled trailing icon color | md.comp.menu.list-item.with-trailing-icon.disabled.trailing-icon.color | md.sys.color.on-surface |
| Menu list item disabled trailing icon opacity | md.comp.menu.list-item.with-trailing-icon.disabled.trailing-icon.opacity | 0.38 |

**Hover / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Menu list item hover label text color | md.comp.menu.list-item.hover.label-text.color | md.sys.color.on-surface |

**Hover / Leading icon**

| Name | Token | Value |
| --- | --- | --- |
| Menu list item hover leading icon color | md.comp.menu.list-item.with-leading-icon.hover.icon.color | md.sys.color.on-surface-variant |

**Hover / Trailing icon**

| Name | Token | Value |
| --- | --- | --- |
| Menu list item hover trailing icon color | md.comp.menu.list-item.with-trailing-icon.hover.icon.color | md.sys.color.on-surface-variant |

**Hover / State layer**

| Name | Token | Value |
| --- | --- | --- |
| Menu list item hover state layer color | md.comp.menu.list-item.hover.state-layer.color | md.sys.color.on-surface |
| Menu list item hover state layer opacity | md.comp.menu.list-item.hover.state-layer.opacity | md.sys.state.hover.state-layer-opacity |

**Focus / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Menu list item focus label text color | md.comp.menu.list-item.focus.label-text.color | md.sys.color.on-surface |

**Focus / Leading icon**

| Name | Token | Value |
| --- | --- | --- |
| Menu list item focus leading icon color | md.comp.menu.list-item.with-leading-icon.focus.icon.color | md.sys.color.on-surface-variant |

**Focus / Trailing icon**

| Name | Token | Value |
| --- | --- | --- |
| Menu list item focus trailing icon color | md.comp.menu.list-item.with-trailing-icon.focus.icon.color | md.sys.color.on-surface-variant |

**Focus / State layer**

| Name | Token | Value |
| --- | --- | --- |
| Menu list item focus state layer color | md.comp.menu.list-item.focus.state-layer.color | md.sys.color.on-surface |
| Menu list item focus state layer opacity | md.comp.menu.list-item.focus.state-layer.opacity | md.sys.state.focus.state-layer-opacity |

**Pressed / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Menu list item pressed label text color | md.comp.menu.list-item.pressed.label-text.color | md.sys.color.on-surface |

**Pressed / Leading icon**

| Name | Token | Value |
| --- | --- | --- |
| Menu list item pressed leading icon color | md.comp.menu.list-item.with-leading-icon.pressed.icon.color | md.sys.color.on-surface-variant |

**Pressed / Trailing icon**

| Name | Token | Value |
| --- | --- | --- |
| Menu list item pressed trailing icon color | md.comp.menu.list-item.with-trailing-icon.pressed.icon.color | md.sys.color.on-surface-variant |

**Pressed / State layer**

| Name | Token | Value |
| --- | --- | --- |
| Menu list item pressed state layer color | md.comp.menu.list-item.pressed.state-layer.color | md.sys.color.on-surface |
| Menu list item pressed state layer opacity | md.comp.menu.list-item.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |

**Focus indicator**

| Name | Token | Value |
| --- | --- | --- |
| Menu item focus indicator color | md.comp.menu.focus.indicator.color | md.sys.color.secondary |
| Menu item focus indicator thickness | md.comp.menu.focus.indicator.thickness | md.sys.state.focus-indicator.thickness |
| Menu item focus indicator offset | md.comp.menu.focus.indicator.outline.offset | md.sys.state.focus-indicator.inner-offset |

### Anatomy

![Diagram of 6 elements of a baseline menu.](https://lh3.googleusercontent.com/j5d1I8gfzjOWuHT_-hl99nkZRsYTe7HewZawtXqtHSrfZhzBSF92oFrF4O2icV5C3AUdsRZTxRIgSGBhA37l-s5SWozyvwe70RLG6OwzZUSoQw=s0)

1. List item
2. List item leading icon
3. List item trailing icon
4. Container
5. List item trailing text
6. Divider

### Color

![9 color roles of a baseline menu in light and dark themes.](https://lh3.googleusercontent.com/1vrmeDpf2FtiP2c9fRq9p_aeqONtRV3zqmzYfkoIOaJesocpZ19K_ZUuMj99rTWJxwAW_r9WSMEHiVvKYKjwvUcpYtdJ5Vz60I5nTjnhGSR5=s0)

1. On surface variant
2. On surface
3. On surface - opacity: 0.08
4. Surface container
5. On surface variant
6. On surface variant
7. On surface variant
8. Surface container highest
9. Outline variant

### States

#### Default menu items

![Diagram numbering the 5 default states of a baseline menu.](https://lh3.googleusercontent.com/9WZ8E98mBPsfeJqGE1w6ExWLXo1jACCCgppiykccySkhqcZCqFfrTs87Gp_XAlUNSqxRdv04cO62X2W3LQamj64dSRw2mEkG86v7cJaYZAI=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed

#### Selected menu items

![5 states of a selected baseline menu item.](https://lh3.googleusercontent.com/Eg2mSAl6lckNeGZn60i3N6b7ltjvGCbssGUhr-LWmLpa2HDbKhgxvA72PVKqTsT0ho7uQZWaK_buL-Y81PKV7_GpS90CXSbLfCU9JqkRq-Y=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed

Refer to the preceding token module for [state specifications](https://m3.material.io/m3/pages/menus/specs#c811d2fa-469a-4e4e-9d9f-0f535c5c9b4c).

### Measurements

![Diagram of a baseline menu’s padding, text alignment, height, and width.](https://lh3.googleusercontent.com/MRcY8zpznxkaZVmDq-MvnNSUQnLDJ3uftXolOX1MZ7ZczEmBCp4nro5uy3WDlxm8De9S3E9m7yoHTUtCD1IJmm-KOI975AQnrXOePAhR8TWM=s0)

Standard dimensions and padding for the menu

| Attribute                                   | Value                |
| ------------------------------------------- | -------------------- |
| Container width                             | 112dp min, 280dp max |
| Corner radius                               | 4dp                  |
| Vertical label text alignment               | Center-aligned       |
| Horizontal label text alignment             | Start-aligned        |
| Left/right padding                          | 12dp                 |
| Left/right padding with-icon                | 12dp                 |
| List item height                            | 48dp                 |
| Padding between elements within a list item | 12dp                 |
| Divider top/bottom padding                  | 8dp                  |
| Divider height                              | 1dp                  |
| Divider width                               | Dynamic              |
| Leading/trailing icon size                  | 24dp                 |

### Configurations

When a user engages with a control, action, or button, a baseline menu is displayed.

Some instances:

1. Button
2. Text field
3. Icon button
4. Selected text

![Examples of 4 baseline menu inputs.](https://lh3.googleusercontent.com/qaQR6Vom4qUYAtiLZOaGC34kpj4PCzx3--sowDis88NJ1VOQiwhipAIlwryE8_cYmOrso8ZXJ8O56o-PeU4ZC0SvopP5Ej5WB23rBIQmn9kL=s0)

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This requires designers to utilize color values linked to tokens. During development, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

Two color mappings are used for Menus:

- Standard: Surface-based
- Vibrant: Tertiary-based

Different levels of visual weight are offered by these mappings. Because vibrant menus stand out more, use them in limited quantities.

![2 vertical menus: 1 with lower visual emphasis, and 1 vibrant menu with bold shades.](https://lh3.googleusercontent.com/UQTohIy6KP6b1-pM2Mvhf_SyQW6J3ibpKvf3Z5T8dI48XoYQ6DqhwG5ILCidkiXxCje50h4Tdx6VPzv1-2LVN2sSo_4JfItM9mhfrHEdHV8H=s0)

1. Standard color scheme
2. Vibrant color scheme

### Standard colors

![2 vertical menus with standard color roles mapped to 11 elements.](https://lh3.googleusercontent.com/nA4wviKihXfkWje8PlNIZNpYajfpoudcjVm30OYpC8UdMEdquwj9QeSziFOs7KjJ3IR-fioXjTLMlZsyKMaUgi3Bfy70RpHTCCsGaJX5hWkc=s0)

1. On surface variant
2. On surface
3. On surface (state layer)
4. Surface container low
5. On surface variant
6. On surface variant
7. Tertiary container (selected)
8. On tertiary container (selected)
9. On surface variant
10. On surface variant
11. On tertiary container (selected)

### Vibrant colors

![2 vertical menus with vibrant color roles mapped to 11 elements.](https://lh3.googleusercontent.com/6B9lmZdfYRC5nkKI-x6hS9U37bZC1o0jRWDkYe90mc-TV-OjPicvEckz5sYKYsoyP2hRO_hR3An76jKHGR-b8qAYp_56q49AgW4kMo8Ez98=s0)

1. On tertiary container
2. On tertiary container
3. On tertiary container (state layer)
4. Tertiary container
5. On tertiary container
6. On tertiary container
7. Tertiary (selected)
8. On tertiary (selected)
9. On tertiary container
10. On tertiary container
11. On tertiary (selected)

## Tokens

Moved to `menus.tokens.json`. The current rows are in `menus.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens menus`.

## Interaction states

<!-- sources: specs (single-source) -->

To convey the current condition of an interactive element or component, visual representations called states are employed. [Further details on interaction states](https://m3.material.io/m3/pages/interaction-states/overview) An active state is made expressive through shape morphing within vertical menus. The corner shape shifts to emphasize the active menu when focus transitions among submenus. [Further details on menu focus](https://m3.material.io/m3/pages/menus/guidelines#7cc1d01b-a454-48c7-8306-e60347ffd17f)

![6 vertical menu states in light and dark themes.](https://lh3.googleusercontent.com/9y63FlzafeIP9Tth6PTh9NKO6wwrYUZqCs6PTUKqIQPfYd7apIWRsvYx91maUHu43E0GoIkm7nDVC_DZA6K-15ItBpV-1KJ550QZCGSHlzo8=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed
6. Active (main menu reveals submenu)

## Responsive

<!-- sources: guidelines (single-source) -->

### Compact breakpoints

For smaller displays, think about using bottom sheets instead of menus. These provide extra room for extended labels and more items.

![A bottom sheet shows longer labels and improved readability on a compact window.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlm7yx1-16.png?alt=media)

On compact displays, a bottom sheet may be used instead of a menu

### Other breakpoints

Menus work best when shown alongside content on expanded and medium windows. For bigger screens, these menus may hold additional items and employ submenus for structuring intricate option groups.

![A menu with vibrant color on a mid-size screen, with the same elements as a bottom sheet.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlmbxni-17.png?alt=media)

A menu is frequently a better choice than a bottom sheet for large screens

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must enable users to perform these actions:

- Access, launch, and exit a menu
- Move through and pick menu items

### Interaction & style

Specific indicators are required for Menu items to make their selected state obvious:

- Selection typically triggers a shift in the color and shape of menu items
- A 3:1 contrast ratio is standard for distinguishing unselected from selected menu items
- Adding a secondary indicator, such as a checkmark, is advised

![A state dropdown menu with the selected item Alaska highlighted in a vibrant color, with a checkmark icon.](https://lh3.googleusercontent.com/sQHnduUnTdZmXVul2Np64bpBWRigAhD_49ObKd4Ks5y6nO0DHiY9tADgizMA9vOTkfNS_w-InRysGae7hxIwcyap_iuISouSE2W03bRdQWM=s0)

To indicate a selected item, employ several visual signals such as icons, shape, and color.

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Tab | The menu receives focus |
| Space or Enter | When menus are shut: triggers a submenu or menu, When menus are active: picks a menu item |
| Up and Down arrows | If menus are shut: Opens menu, If menus are active: Shifts focus toward the following item |
| Left and Right arrows | Toggles a submenu open or shut |
| Letters | The focus shifts toward the following menu entry that begins with the letter |
| Escape | Closes menu |

### Labeling elements

Screen readers and similar assistive technology devices utilize accessibility labels.

Ensure the menu item text matches the accessibility label.

Whether this role exists [varies by platform](https://m3.material.io/m3/pages/menus/accessibility#9c562e2c-da3a-4212-a2e3-ac91ba450b65).

![A “Preview” menu item has an accessibility label of ”preview”.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhkl2sea-07.png?alt=media)

UI text matches the accessibility label of the menu item

| Element | A11y label | Role (Web) | Role (Android Views) | Role (Jetpack Compose) |
| --- | --- | --- | --- | --- |
| Menu item text | Preview | Menu item | Generic actionable element | Generic actionable element |

To prevent repeating information, set the accessibility label of an icon to **decorative** when it accompanies text in menu items.

![A menu item icon of an eye next to the word “preview” has a note of “Decorative.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhkkynea-08.png?alt=media)

The accessibility label for an icon is decorative when the menu item contains both an icon and text.

## Flexibility & slots

<!-- sources: accessibility (single-source) -->

Be careful if you put slots into menus:

- Ensure that the menu stays reachable
- The menu component interaction patterns and rules must be obeyed by elements
- Maintain identical padding for menu items
- A minimum size of 48x48dp is required for targets

Avoid placing switches, buttons, or similar immediate triggers inside a menu item. Only a single action should be executed by nested elements. Including several actions might disrupt screen reader capabilities and keyboard navigation.

[Further details regarding menu slots](https://m3.material.io/m3/pages/menus/guidelines#8a1684bb-99a5-4a73-91a0-068d0b406127)

![1 diagram and 1 menu showing icons in each item’s leading slot.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhkskcq8-02-caution.png?alt=media)

exclamation Caution Only employ slots for scenarios where the menu's functionality and accessibility are preserved

## Focus

<!-- sources: accessibility (single-source) -->

**Initial focus**

The initial menu item must receive focus upon the menu opening. This ensures that users of assistive technologies or a keyboard can start their navigation right away.

**Closing a menu**

Users anticipate closing a menu through these methods:

- Pick a choice
- Press **Escape** or click beyond the menu
- Employ the system back button

The app determines where focus shifts once the menu closes.

![4 common keyboard navigation methods for menus on Android and web.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhkewf5t-03.png?alt=media)

1. Use Tab for menu item selection
2. Press Enter or Space to expand a menu
3. Press Enter or Space for menu item selection
4. Use Escape for menu closure

## Interactability

<!-- sources: accessibility (single-source) -->

Menu items that are disabled may be focused, though they cannot be selected.

Focus cannot be acquired by gaps or Dividers.

![A disabled menu item “Share” is in focus.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhkkp9r3-05-do.png?alt=media)

✓ **Do:** Allow focus for menu items that are disabled

![A divider with focus.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhkkqmt3-05-don't.png?alt=media)

✗ **Don’t:** Focus should not be possible for a gap or a divider

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- **Color** : Updated color associations and support for dynamic color
- **Variants** : Both the exposed dropdown menu and dropdown menu are now called menu, because the only difference is the component that triggers the menu surface

![Menu with gray color.](https://lh3.googleusercontent.com/lRkDtzZzv1cQwgvOMTY_hxx5v6LvsZjXrAo_zSvv-cqgB6vH92PvSw1XJMN925XPqGDdMB1OgVKZcud6-w4b9LZg709o_yEZGMjqyhsgs6Wz=s0)

M2: Backgrounds lack sufficient contrast with previous menu colors

![Menu with purple background and outline.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlt7xid-04.png?alt=media)

M3: Dynamic color and updated color mappings are part of Menus
