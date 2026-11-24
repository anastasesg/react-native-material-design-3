---
name: snackbar
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in snackbar.rewrites.json
sources:
  - page: components/snackbar/overview.md
    url: https://m3.material.io/components/snackbar/overview
    lastmod: 2026-07-28
  - page: components/snackbar/guidelines.md
    url: https://m3.material.io/components/snackbar/guidelines
    lastmod: 2026-07-28
  - page: components/snackbar/specs.md
    url: https://m3.material.io/components/snackbar/specs
    lastmod: 2026-07-28
  - page: components/snackbar/accessibility.md
    url: https://m3.material.io/components/snackbar/accessibility
    lastmod: 2026-07-28
---

# Snackbar

Sources: [Overview](https://m3.material.io/components/snackbar/overview) · [Guidelines](https://m3.material.io/components/snackbar/guidelines) · [Specs](https://m3.material.io/components/snackbar/specs) · [Accessibility](https://m3.material.io/components/snackbar/accessibility)

Contents:

- Overview
- Availability & resources
- Anatomy
- Usage
- Configurations
- Placement
- Behavior
- Measurements
- Color
- Tokens
- Responsive
- Accessibility
- Accessibility requirements on web
- Focus
- M2 to M3 differences

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

At the screen's base, Snackbars display brief notifications regarding app activities.

- User flow should not be disrupted by Snackbars
- Typically they are located at the UI base
- They may vanish automatically or stay visible until a user responds

![Diagram of snackbar placement](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwow6ukp-1.png?alt=media)

![Snackbar at the bottom of a mobile device.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm6a9x4e1-1.png?alt=media)

![Diagram of snackbar indicating the four parts of its anatomy](https://lh3.googleusercontent.com/oe-jEgmWKP97u0jsjhWPp2985Zn00p4FweCCB7iQbvx_xh1kkNRctD67TGEeJU_on8ch67ncdBPf84JXcOvaNlSmUXC8ypG3_32cRuGMlhN7=s0)

1. Container
2. Icon (optional close affordance)
3. Action (optional)
4. Supporting text

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/SnackBar-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/snackbar) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/Snackbar.md) | Available |
|  | Web | Unavailable |

## Anatomy

<!-- sources: guidelines (single-source) -->

![4 elements of a snackbar.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoy0ibw-6.png?alt=media)

1. Container
2. Supporting text
3. Action (optional)
4. Close button (optional)

### Text label

A text label is included in Snackbars, which refers to the current operation. For compact breakpoints, this label may span as many as two lines.

![Snackbar on a mobile device reading: "Saved in Vacation album".](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoy1q93-7.png?alt=media)

Brief, lucid notifications regarding completed operations are provided by text labels

![Snackbar on mobile with one line of content.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoy2p4f-8.png?alt=media)

✓ **Do:** Try to ensure the snackbar text label occupies only one line

![Snackbar on mobile with two lines of content.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoy3zcx-9.png?alt=media)

✓ **Do:** For mobile, a text label may span as many as two lines

![Snackbar on mobile with an icon and one line of content.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoy4zjx-10.png?alt=media)

exclamation Caution Refrain from putting icons inside snackbars. Should an icon be required for your text, think about employing another component like a dialog.

![Snackbar on mobile with bolded and hyperlinked words.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoy6dj7-11.png?alt=media)

✗ **Don’t:** Refrain from putting inline links or stylized text inside snackbars, as this may create unnecessary complexity. Use another component or include a button if a link is required for your message.

### Container

Grey backgrounds define the rectangular containers where Snackbars appear. To ensure text labels are easy to read, these containers must be fully opaque.

![Snackbar showing a light text label on a black color container.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoy7luk-12.png?alt=media)

To ensure they are distinct from other content, Snackbar containers employ a shadow and a solid background color.

![A snackbar with button text the same color as supporting text.](https://lh3.googleusercontent.com/4ZjkkltqgNzA13m457i7C95ZkoGaUoXwgffmVQBnSzhDn_qqntogMKz1zoZ3atzRsf9Iu83GJ9KxWN36I8FPXrBHeStry3i6Y-QPP1AAcSL5RQ=s0)

✗ **Don’t:** Avoid using an identical color for the text button and its text label

![A snackbar with the action in elevated style.](https://lh3.googleusercontent.com/b3InMdZt65Rjhh2v0XIVdSSStbaGd_Hzb2lnxzGsqpOgwaGnTk-i5f4uZrNBwjViXGXis6FZhuu7ZbP73NMc0fLH6jPdDIgemxqSwr4ImN-P=s0)

✗ **Don’t:** Avoid placing an elevated or filled button inside a snackbar because it creates excessive focus

![An extended snackbar on tablet with a long text label. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoyabsh-13.png?alt=media)

✓ **Do:** Expand the width of the container for wide layouts so that longer text labels fit.

![Snackbar with a slightly transparent container and a clearly visible text label.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoyc9yp-14.png?alt=media)

exclamation Caution Provided that the text is easy to read, a container background may have a small amount of transparency applied by an app

![close Don’t Avoid significantly altering the shape of a snackbar container](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoydoed-15.png?alt=media)

✗ **Don’t:** Refrain from making major changes to the snackbar container shape

### Action

A single text button may be shown in Snackbars, allowing users to act upon an app process. To ensure app usability, Snackbars must not serve as the sole method for reaching a core use case.

![A snackbar container with rounded corners.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoyf085-16.png?alt=media)

Colored text is required for text buttons so that the label is separate from the action

![Snackbar with a long text button displayed on a third line.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxktjsxn-19.png?alt=media)

✓ **Do:** A third line may be used to show an action that is long

![Snackbar with a single text button labeled undo.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoz8scg-20.png?alt=media)

✓ **Do:** Provide an "Undo" action so that users can change their selections

![Snackbar with a single text button labeled dismiss.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoza8yz-21.png?alt=media)

exclamation Caution Since snackbars typically vanish automatically, a dismiss action is not required

## Usage

<!-- sources: guidelines (single-source) -->

Users receive notifications about app actions, past or future, via Snackbars. These pop up briefly near the screen's lower edge.

Avoid disrupting the user's flow. Users are able to view page information without needing to engage with the snackbar.

**Frequency** A single snackbar is the limit for simultaneous display.

**Actions** One action may be included in a snackbar. You can optionally add "cancel" or "Dismiss" actions.

![Snackbar showing 'Email archived' text with an 'Undo' text button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm6a9y0k8-2.png?alt=media)

### Similar components

Important notifications are also what Dialogs are meant for.

Select a component that matches the message's priority. Using this approach to messaging helps prevent the excessive use of snackbars.

![Dialog on a phone requiring the user to sign in to continue. Dismissing prevents them from progressing.](https://lh3.googleusercontent.com/-tiKvQVJlOCfknFRqwRFth2PAQgditPIXPneNZWGR_W7XuQHEfYzHpyZR8lkb7gDWylZmqw6jVl9ExMk2sIrWV5SJEDrph3YWse2wdx1X5fc=s0)

Prompt responses are needed for Dialogs

**When to use snackbars** Use snackbars for conveying information that is not very disruptive and needs no response from the user.

| Component | Priority | User action |
| --- | --- | --- |
| Snackbar | Low priority | Optional: Snackbars disappear automatically |
| Dialog | High priority | Required: Dialogs block app usage until the user takes a dialog action or exits the dialog (if available) |

### Accessibility requirements for web

Users with low vision or those needing more time to process data find auto-dismissing snackbars inaccessible on web. Two methods can fix this:

#### 1. Add inline feedback

You must provide an alternative accessible way to convey data from auto-dismissing snackbars, placing it inline or close to the action that caused the snackbar.

As an illustration, change a "Save" button label to “Saved”, while launching a snackbar that disappears automatically and conveys that identical info.

#### 2. Make the snackbar actionable

You can also include actions within the snackbar to prevent it from disappearing before a user responds.

![A button labelled "Save" changes to "Saved" after a moment. A snackbar confirms all changes are saved.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoxyec0-5.png?alt=media)

Place snackbar details close to the action that caused the snackbar to appear

## Configurations

<!-- sources: specs (single-source) -->

![5 snackbar configurations.](https://lh3.googleusercontent.com/Pd1qLYMI80pcYjx89JXrogC_QiOljw2S1pbGruxLf1oJu_bQnZBwoBxb7V3AnPcV-piQUix6mCFtdBH73KWXOmBI-Svt8rcfh8sRwlh6yJ26dg=s0)

1. Single line
2. Single line with action
3. Two lines
4. Two lines with action
5. Two lines with longer action

## Placement

<!-- sources: guidelines (single-source) -->

### At the bottom of a UI

Position Snackbars over the primary content at the UI base. To prevent covering bottom-aligned components like docked toolbars or FABs, these can occasionally be shifted higher.

Do not position a snackbar so it blocks navigation or touch targets that are used often.

![Snackbar appearing in front of photo content. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm6aa5hcy-22.png?alt=media)

✓ **Do:** Position the snackbar so it overlays the primary content

![Snackbar placed in front of the navigation components.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm6aa6688-23.png?alt=media)

✗ **Don’t:** Keep snackbars from covering navigation components

Prevent the snackbar from fully covering interactive parts to maintain web accessibility for those using a keyboard. When elements are hidden, identifying which item is selected or focused becomes hard.

![Thin snackbar in front of a focused element that is still visible.](https://lh3.googleusercontent.com/vg5GlpuWuNMO4YWdc0KGUyWNHahzYhB8tTa-uXWzkLg62Et6WGYvmeoY4A8iT5fW17tRL3aeUfWxEpl6Wyaz6hqqqfFp3ZuYeuhjmDhRvgSx=s0)

✓ **Do:** Modify snackbar dimensions so that focused elements are not obscured

![Larger snackbar that is obscuring a focused element.](https://lh3.googleusercontent.com/kpbBuDWBK_Ys0lIMzxCNuXCENtyVH4hR1fZew7Plf3CLFO6w5xF-w_3BdgmDkR2FUBahDMfcS1Hj9KqjAmhyog4PmEHnUy9tF9BBS92Y13Q=s0)

✗ **Don’t:** Avoid allowing the snackbar to completely obscure focused elements

Only in cases where persistent navigation components, such as navigation bars or app bars, are absent from the UI can Snackbars cover the full screen width.

When Snackbars occupy the full UI width, they may shift FABs upward upon appearing.

![Snackbar spanning the width of a mobile device is placed in front of the navigation components and FAB.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm6aa171j-26.png?alt=media)

exclamation Caution While Snackbars might cover a UI's full width, they must not block navigation or critical UI components, such as floating action buttons.

**Floating action buttons (FABs) and Snackbars**

FABs should be positioned below Snackbars.

![Snackbar placed above a FAB on a mobile device.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm6aa25mm-27.png?alt=media)

A FAB positioned below a Snackbar

![Snackbar placed in front of a FAB on a mobile device.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm6aa35y8-28.png?alt=media)

✗ **Don’t:** Avoid positioning a snackbar so it covers a FAB

![Snackbar placed behind a FAB on a mobile device.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm6aa41vd-29.png?alt=media)

✗ **Don’t:** Avoid putting a snackbar in back of a FAB

## Behavior

<!-- sources: guidelines (single-source) -->

### Appearing and disappearing

Snackbars pop up unexpectedly, yet they avoid preventing people from engaging with the content of a page.

Depending on the platform, Snackbars lacking actions may vanish automatically after 4–10 seconds. Unless inline feedback is provided, refrain from employing auto-dismissing snackbars on web.

[Video: Snackbar without an action button appearing and disappearing within 4 seconds from the screen of a mobile device.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwp03p7p-GM3-Components-Snackbar-Guidelines-1-v01.mp4?alt=media)

Until a user dismisses it or interacts with the action, Snackbars with actions must stay visible.

[Video: Snackbars with actions should remain on the screen until the user takes an action on the snackbar, or dismisses it.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm7ca02x7-m6f92ux5-GM3-Components-Snackbar-Behavior-1-v01.mp4?alt=media)

### Consecutive snackbars

Only one snackbar should be shown at once when several are queued.

Snackbars that lack actions vanish and show up on their own, but those featuring actions stay visible until they are closed. Nevertheless, an old snackbar may be instantly swapped for one containing current information.

[Video: Two snackbars appear sequentially on a mobile device. The first includes an action button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwp06c42-GM3-Components-Snackbar-Guidelines-2-4-v02.mp4?alt=media)

[Video: close Don’t Don’t stack snackbars on top of one another](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwp08dxf-GM3-Components-Snackbar-Guidelines-3-v01.mp4?alt=media)

[Video: close Don’t Don’t animate other components along with snackbar animations, such as the floating action button](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwp0a03k-GM3-Components-Snackbar-Guidelines-2-3-v01.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

![Diagram of snackbar with action](https://lh3.googleusercontent.com/n1bxJJHcB0rD_PQuOaQL4U-nFlVYJ27WJyM-bsxB1Es0KgiWp-4UDnXLHUIMA42rrSWGNZ7nYCQGRNj5hemAC1g672z6akYe7iX1pv0113Q=s0)

Dimensions for Snackbar size and padding

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![Diagram of snackbar indicating color and inverse text and labels](https://lh3.googleusercontent.com/TqN2bvamEg2OcfPTmDLrFjMzDjDhfoX3dVbCgn4qqFArx765sDUaubGeUw0RiTFP6y83dAh3XIhj8zds2PAmADSgaUSkxhWjYLzElENX55ca=s0)

1. Inverse surface
2. Inverse on surface
3. Inverse primary
4. Inverse on surface

## Tokens

Moved to `snackbar.tokens.json`. The current rows are in `snackbar.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens snackbar`.

## Responsive

<!-- sources: guidelines (single-source) -->

### Compact breakpoint

For compact breakpoints, snackbars must grow in height from 48dp to 64dp for one or two lines of text, keeping a constant gap from the bottom, trailing, and leading screen borders.

![Snackbar with its label text extending to the second line and maintaining fixed distance from the edges of a mobile device.  ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxktk5oy-28.png?alt=media)

### Medium & expanded breakpoints

For expanded and medium breakpoints, such as desktop and tablet, snackbars must adjust their horizontal size for lengthier text, noting that a typical line length of 40-60 characters is optimal.

A variable gap from the screen's trailing edge is utilized by Snackbars. On large and medium displays, these should ideally consist of one line of text and a possible button.

![A horizontally expanded snackbar placed at the bottom of screen on a medium-size device.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoztb40-29.png?alt=media)

For broad layouts, snackbars may align to the center or the left, provided they stay in one uniform position along the screen bottom.

![A left-aligned snackbar placed at the bottom of screen on a medium-size device.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwozw4lz-30.png?alt=media)

Snackbar aligned to the left

![A center-aligned snackbar placed at the bottom of screen on a medium-size device.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwozx768-31.png?alt=media)

Snackbar aligned to center

![Snackbar displayed at the left edge of the screen, near the bottom, on a medium-sized device.
](https://lh3.googleusercontent.com/31lW1WIYT75nNWrdmMIpaPc3F1li8pdovxS-wfb4EPMkAyZOwTPcOhw2EmNvQ7IsBKjkF-BnlA8ciLYiewbuRaf_A7fM3279CbPZEZkhgEw-=s0)

✗ **Don’t:** Avoid positioning snackbars directly against a single layout boundary

![2 snackbars placed side-by-side at the bottom of the screen on a medium-size device.](https://lh3.googleusercontent.com/OfYvxPiin9tChm76P70MCXk-eBs2mdE5Lg-EIsARo0YiUY5UDsthxozOFefNXX0RhhW-SJ7mKpeHpofakdr6uN5i2XBdNcNYjgv_MNXvlCT4=s0)

✗ **Don’t:** Avoid putting snackbars in a row or adjacent to each other

## Accessibility

<!-- sources: accessibility (single-source) -->

#### Use cases

People must have the capacity to:

- Notice a snackbar's arrival without feeling interrupted
- Shift focus toward a snackbar that allows actions
- Use assistive technology to interact with a snackbar

#### Interaction & style

Avoid auto-dismissing Snackbars that include actions. This allows people to engage with the content and read it on their own terms.

While Snackbars lacking actions may vanish automatically once enough time passes, a lack of extra feedback might still cause problems on web.

While different platforms maintain unique rules regarding auto-dismiss timing, a typical range of 4–10 seconds is generally acceptable.

![A snackbar saying "Email marked as read" with no button.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwp0j72d-1.png?alt=media)

Information in snackbars that dismiss automatically must stay visible for a sufficient duration to be read

A color meant to be distinct from other UI elements is used by Snackbars. To prevent problems with color conflicts, employ the default color mapping.

![Snackbar with a dark container on a UI page in light theme.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwp0k0la-2.png?alt=media)

A Snackbar must be visually distinct

#### Keyboard navigation

| Keys | Actions                               |
| ---- | ------------------------------------- |
| Tab  | Shifts focus across active components |
| Esc  | Closes the snackbar if it has focus   |

#### Labeling elements

When Snackbars emerge, they must be announced, yet they should not seize focus or hinder users as they finish their present activity.

- For web and Android, employ a polite (queued) live region announcement rather than an assertive one.
- By default, snackbars utilize polite announcements on iOS 17+.

When the app starts and a snackbar is shown, it must not be focused, though it should be spoken following the title of the page.

![Snackbar accessibility label examples.](https://lh3.googleusercontent.com/T_KwPf_rpSE3ree_3mFMt2C53xtXu1NZ67-FWB7-dRxb8jIeyk4T3J2-evC6G3Jly9WNV_gjKI-h98xqnBN3F_1npn_okXgBAUS4eo495UM=s0)

When Snackbars show up, they are announced, yet focus is not trapped

## Accessibility requirements on web

<!-- sources: accessibility (single-source) -->

For web users, snackbars that vanish automatically may pose navigation challenges for those needing more time to process data or having low vision. Two methods can improve the clarity of this information for everyone:

#### 1. Add inline feedback

Details provided by auto-dismissing snackbars should be shared as well inline or close to the action that caused the snackbar.

As an illustration, change a "Save" button label to “Saved”, while launching a snackbar that disappears automatically and conveys that identical info.

#### 2. Make the snackbar actionable

You can also include actions within the snackbar to prevent it from disappearing before a user responds. Snackbars with actions must not auto-dismiss.

![A "save" button changes to say "saved", alongside a snackbar that confirms changes were saved.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwp0kqjx-3.png?alt=media)

Display snackbar details close to the action that caused the snackbar

**Note: The snackbar component is not currently part of Material Web. However, these instructions remain relevant for snackbars created manually.**

## Focus

<!-- sources: accessibility (single-source) -->

These are the focus needs for Snackbars:

- Announce the text when a snackbar shows up, but keep focus where it is.
- Avoid shifting focus automatically.
- Avoid locking focus inside the snackbar. Navigation in and out must remain open for users.
- For web, provide a way to shift focus to snackbars containing actions via a shortcut (such as Alt+G). Make sure a help article or similar documentation explains this shortcut.

[Video: Focus returns from the snackbar (1) to the previously focused element (2)](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwp0eako-GM3-Components-Snackbar-Accessibility-1-v01.mp4?alt=media)

Depending on the platform, focus leaves the snackbar in various ways:

- It is best if focus reverts to the item that launched the snackbar, or shifts to the subsequent most sensible element.
- Within Jetpack Compose, focus might shift to the closest visible component, or the initial actionable item.

[Video: If the previously focused element is no longer on the page, focus should move from the snackbar (1) to the next most logical element (2)](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwp0g1ed-GM3-Components-Snackbar-Accessibility-2-v01.mp4?alt=media)

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Color: Updated color associations and support for dynamic color
- Behavior: Specified that snackbars may be non-dismissive (staying until a user acts) or dismissive (vanishing after a short time)

![Example of snackbar on screen bottom](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwow95bc-2.png?alt=media)

Updated color assignments are used for Snackbars
