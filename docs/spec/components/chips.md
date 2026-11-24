---
name: chips
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in chips.rewrites.json
sources:
  - page: components/chips/overview.md
    url: https://m3.material.io/components/chips/overview
    lastmod: 2026-07-17
  - page: components/chips/guidelines.md
    url: https://m3.material.io/components/chips/guidelines
    lastmod: 2026-07-17
  - page: components/chips/specs.md
    url: https://m3.material.io/components/chips/specs
    lastmod: 2026-07-17
  - page: components/chips/accessibility.md
    url: https://m3.material.io/components/chips/accessibility
    lastmod: 2026-07-17
---

# Chips

Sources: [Overview](https://m3.material.io/components/chips/overview) · [Guidelines](https://m3.material.io/components/chips/guidelines) · [Specs](https://m3.material.io/components/chips/specs) · [Accessibility](https://m3.material.io/components/chips/accessibility)

Contents:

- Overview
- Availability & resources
- Updates
- Anatomy
- Assist chips
- Filter chips
- Input chips
- Suggestion chips
- Usage
- Tokens
- Assist chip
- Filter chip
- Input chip
- Suggestion chip
- Accessibility
- M2 to M3 differences

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Chips allow users to trigger actions, filter content, make selections, or provide information. They are used to display options within a particular context.

There are four variants:

- assist
- filter
- input
- suggestion

While chip elevation is 0 by default, it can be increased to provide greater visual separation.

![4 chip variants.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flzthj7vk-1.png?alt=media)

1. Assist chip
2. Filter chip
3. Input chip
4. Suggestion chip

![4 chip variants: Assist, filter, input, and suggestion.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8smcq59-01.png?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/Chip-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/chip) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/Chip.md) | Available |
|  | [Web](https://github.com/material-components/material-web/blob/main/docs/components/chip.md) | Available |

## Updates

<!-- sources: overview (single-source) -->

**Aug 2024**

The **outline variant** token now replaces **outline** for the stroke color.

![A chip with a clear outline is now a chip with a subtle outline.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sdpshu-02.png?alt=media)

To enhance the visual hierarchy of buttons versus chips, the stroke color was made softer

## Anatomy

<!-- sources: guidelines (single-source) -->

![Diagram of 4 elements of a chip.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flztjtuyd-10.png?alt=media)

1. The container
2. Text for the label
3. An image or icon at the start (optional)
4. An icon at the end (mandatory for input chips, but optional for filter chips)

### Container

An 8dp corner gives every chip a slightly rounded look.

![Diagram of rounded corner of chip container.](https://lh3.googleusercontent.com/vQmC7jK0blnznQXHhWp0CdSBv5rz2kM_HaE4_6bNjPYJZ7m8esMLk2mjsq3d_YYoNHL1DVWS0mNeggD2YPKFRWq7LmdauD2q4_QeqAhbh7ZFng=s0)

Corners of Chips are rounded

**Shadows & elevation**

When positioned over a dynamic background or an image, Chip containers may use elevation.

![3 elevated assist chips above image of restaurant photograph.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm99ytacz-13.png?alt=media)

Chip containers may use elevation if the background is complex

![3 variants of chips in an outlined style.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8smkogw-14_do.png?alt=media)

✓ **Do:** For standard backgrounds, employ an outline to mark the chip's container boundary

![3 variants of chips in an elevated style above restaurant photograph.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sml3zk-15_do.png?alt=media)

✓ **Do:** When positioned over an image, Chips can employ elevation

![4 elevated chips above blank background.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8smnajs-16_don't.png?alt=media)

✗ **Don’t:** Avoid giving Chips elevation if they are positioned straight on the page

![Elevated chip in pressed state.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm9a01xre-17_don't.png?alt=media)

✗ **Don’t:** Do not rely on elevation for showing a chip is pressed. Use the ripple effect visually instead.

### Label text

The text for a Chip label must not exceed 20 characters and should utilize the typography style found in buttons.

Keep Chip labels short because of the restricted area. To conserve room, ignore standard grammatical norms, like using articles (take "a" walk).

![Filter chip in maps app labeled “Walking.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flztjz5d8-17-do.png?alt=media)

✓ **Do:** Ensure labels for chip components remain brief

![Filter chip in maps app labeled “Walking navigation session."](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flztjzmjd-18-dont.png?alt=media)

✗ **Don’t:** Keep chip labels from exceeding 20 characters

### Leading icon or image (optional)

A leading logo, circular image, or icon may be included in Chips. To assist in recognizing the category of a chip, employ a system icon.

![2 input chips, 1 with a leading circular avatar and the other with a leading icon.](https://lh3.googleusercontent.com/54paAbiWax0rtT9FkGkAokFuFZqCr77ChCZATiYDeSdKuytmj1yIEIO62QDdSfxj4J7O3l5DX-BNOXTkj8b7RTpJRIxe6Wvioy0UPzXRudFQ=s0)

A circular image, icon, or logo may be included in Chips

Theming allows for the modification of the leading icon color on chips that are not selected. Although **primary** is the standard color role, using **on surface variant** works well if the icon style needs to be more subtle.

![2 screens of a restaurant page with chips labeled "Add photos" and "Add dishes." The leading icons are purple in 1, grey in the other.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flztk48sd-20.png?alt=media)

Left: Primary color; right: on surface variant color

To allow for greater detail, leading circular images have a larger size than leading icons. Small sizes are what icons are built to be legible at.

Refer to the [Specs tab](https://m3.material.io/m3/pages/chips/specs/) to find exact dimensions.

![2 input chips, 1 with a 24dp leading avatar and the other with an 18dp leading icon.](https://lh3.googleusercontent.com/iY2D7FmINqLpS43Y2mhnr_dlNru2sEZCNSyKFwJS_NVseYGAGlY-nRl_qYY4hn_zu4NTZV40NTysX2qaS3NPnh_J6StQbI4mlzvSQkQm3RU=s0)

Avatars and other leading images have a larger size than logos or leading icons

### Trailing icon (optional, input and filter chips only)

Input and filter chips include a trailing icon.

For input chips, this is mandatory and serves to delete the chip. For filter chips, it is not required, and may be utilized for chip removal or to launch a menu.

An interaction target of 48x48dp is required for secondary actions (like a **Remove** trailing icon button) so they do not obstruct the primary action of the chip (such as **Drag** or **Edit** ). You can ensure this by setting the label text to at least 42dp in width, or the chip to at least 88dp.

![A chip with 88dp min width has 2 touch targets of 48x48dp.](https://lh3.googleusercontent.com/FF2wTImHI_AYyfSWhT1XCU8XZj6mbCYc84FMCxjtZZ_lLum6wzABXhazLjGsceEqE9PWB44gmD3DO-j7lbjTrqCa507LWu-t7hdlSLxXt-M=s0)

A size of 48x48 is used for interaction targets of functions such as Close or Edit. You can do this by making the minimum container width 88dp.

## Assist chips

<!-- sources: guidelines (single-source) -->

Smart or automated tasks, like launching a calendar event via the home screen, are shown by Assist chips. These chips act as if a user requested an assistant to perform the task. A UI should display them contextually and dynamically.

Buttons serve as a substitute for assist chips, and they must be shown in a steady and constant manner.

![2 assist chips labeled “Add to my itinerary” and “12 mins from hotel” on map screen about Los Cantantes.](https://lh3.googleusercontent.com/uNDidhMjsDIxQhluaJHdkbRj_xJDpjTTfZN_YLW9tgVUwfShHRsuZgBfzSHWqjR4XJaPR-Hd1AqajUFnrPbtW1LW0c6NrrNYgNb5efdO7pbr=s0)

A brief verb, such as "Get" or "Add", typically starts the text for most assist chips.

![2 assist chips labeled “Event location” and “Chat” on phone lock screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8smwopa-25.png?alt=media)

Contextual actions and extra data, such as a calendar event, can be displayed by an assist chip.

![Assist chip transformed into time picker with radio buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8smx4qo-26.png?alt=media)

Assist chips may change into modals, shift toward full-screen displays of different content, or modify their layout to show additional inline results while interacting.

An action can be started, or confirmation and progress displayed, by Assist chips.

Draft assist chips in a manner similar to buttons by beginning with a verb. When the state shifts, modify the text accordingly, such as changing **Save** into **Saved** .

[Video: Tapping an assist chip triggers a contextual action](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm6bar2g2-GM3-Components-Chips-Guidelines-1.1-3P-v01.mp4?alt=media)

[Video: Assist chips can show progress and confirmation feedback](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm6af1abe-GM3-Components-Chips-Guidelines-1.2-v01.mp4?alt=media)

You can place Assist chips following the main content, for instance at the base of a screen or underneath a card.

![3 assist chips labeled “Turn on lights”, “Set alarm”, and "Close Blinds" on Welcome Home screen.](https://lh3.googleusercontent.com/uqMzoI8CijB6iWV4gF5J6aL2rQ4W7JhsIrcJN98krkKJzpyDj1q9Oij6s5VAl7NVQ_LKzVyXwPf3B12ssVbtX8qsCHB7JUmPYjP8nXwY2pWNpw=s0)

Place Assist chips below the main content

## Filter chips

<!-- sources: guidelines (single-source) -->

To refine content, Filter chips employ descriptive words or tags. When browsing search results or a list, these may serve as a useful substitute for checkboxes or segmented buttons.

A filter chip is activated when tapped, which adds a leading checkmark icon at the start of the chip label.

Use nouns for filter chips that identify which category to **include** within the results. Do not use negative wording such as **Exclude images** .

![4 filter chips labeled “Docs” “Slides” “Sheets” and “Images” with “Slides” and “Sheets” selected](https://lh3.googleusercontent.com/_FpN2Q4Pn2ev44ZnzH3j7EUtUJdwZ7AqRLNVQjhY8btJIKk135AcrsJAjufT287fOoUU5QbPvcm586-RL9RJTPDGJSBQAW7WZ1QIQabJ5P1Naw=s0)

Content is filtered by Filter chips using descriptive words or tags

![5 filter chips representing popular electronics categories in a shopping app. The chip “Game consoles” is selected. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sn3s8s-32.png?alt=media)

A shopping app utilizing Filter chips

![6 filter chips representing apartment amenities in a real estate app. 2 of the chips are selected.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sn4ehq-33.png?alt=media)

A real estate application utilizing Filter chips

Select a chip by tapping it. You can choose or deselect several chips.

![6 filter chips representing apartment amenities in a real estate app. 3 selected chips include checkmarks while 3 don’t.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm9a0g8g2-34.png?alt=media)

To show that a filter chip is selected, you can include an icon

![3 amenities chips are selected, and 2 neighborhoods. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm9a0gd06-35.png?alt=media)

As a user begins picking filters, the suggested Filter chip options may update automatically

One chip may be chosen instead. This serves as a substitute for single select menus , radio buttons , or segmented buttons .

Nevertheless, do not combine different chip set functions. Every chip set within a page must be either multi-select or single-select.

[Video: Filter chips can be set so that selecting a single chip automatically deselects all other chips in the set](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm8zkgr9j-GM3_Chips_Guideline_36_IA_v01.mp4?alt=media)

For expanded and medium breakpoints, a trailing icon can be included in filter chips to trigger an options menu or delete the chip immediately.

When windows are compact, the target zone for the trailing icon lacks sufficient size for independent access. Nevertheless, the chip remains likely accessible if selecting the entire chip triggers the action.

![Filter chip with trailing remove icon.](https://lh3.googleusercontent.com/AuxLEZb_nITl-CQputrqxzcMPXUeBkAvV1sFuT342wVPxav9dFEaTYNz201yWxHk9c6yEh-UInDpcA3h2-7znxXB9F3PCNiJIl5mzaTD3l0DFQ=s0)

Users can delete the filter using the remove icon

![Filter chip with trailing menu icon.](https://lh3.googleusercontent.com/fi0lCD-KiEpAYuO3SZr2jI2I3WWk6us7PlDgn7VIJ2Q7BBCY9fy0LFaLaq3HFIm3JUbnOp8ULGZ5_QEXYFT27T6cbUGSVpuC8mDcsbWcjwiqzg=s0)

A menu with additional filtering choices may be launched by Filter chips

A filter chip triggers a set of choosable items when paired with a menu.

[Video: exclamation Caution In compact windows, make sure the whole chip opens the menu. Otherwise, the target area is likely too small to be accessible.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm8zkn8ku-GM3_Chips_Guideline_39_IA_v01.mp4?alt=media)

You can combine Filter chips with different elements, including sheets and search fields.

![4 filter chips below search field](https://lh3.googleusercontent.com/gVJ_TV4PsMN0Mhs-oAUEG47Gu9cYDp-T3LPvFLnsFv6yImHWTuuocs9l9en82TB_OrYoW31ffefMMp-rM8UQLo9RnXM5KCNjnbaC2cHrJNim=s0)

A search field may have Filter chips displayed below it

![Filter chips used as tags in a side sheet on a file application.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sni3vn-41.png?alt=media)

Arrange numerous filter chips by employing a side sheet

![6 filter chips wrapping to 2 rows](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flztl3mne-41.png?alt=media)

It is possible for Filter chips to flow onto another line. When they occupy more than two rows, you might want to implement horizontal scrolling for full access.

![4 filter chips with right-most chip partly offscreen, indicating the chips are horizontally scrollable](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flztl40h2-42.png?alt=media)

To display numerous choices, Filter chips support horizontal scrolling

![Single filter chip option beneath the header “Category”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flztl535g-43-dont.png?alt=media)

✗ **Don’t:** Avoid using Filter chips to show just one choice

## Input chips

<!-- sources: guidelines (single-source) -->

Information provided by a user, like filter options in a search field or Gmail contacts, is represented by Input chips.

These allow for entering data and confirm it by transforming text into chips.

![Contacts transformed into 2 input chips in a draft event invite](https://lh3.googleusercontent.com/UDjFkP1FOVQtew8xhKWpOI1bUKi2OeWXXgjETDRqn-1ZKzXFw0YNX3UYDJgk_b5s0rKIdh4CJEsU9LARx6SyEmwlGQ8CeeNVyhDxNu1EcQze=s0)

Text is converted by input chips according to what a user enters

To modify information, like an email address, Input chips may allow editing. The chip transforms into a text string while in edit mode. This state is activated by engaging with the chip, either through a single selection or a subsequent action following selection.

[Video: Input chips converted from email addresses are editable](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm6baqmrn-GM3-Components-Chips-Guidelines-4-3P-v01.mp4?alt=media)

[Video: Using the backspace key with the cursor before a chip selects the entire chip. The chip can then be deleted when the user taps the backspace key again.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8spbow8-GM3_Chips_Guideline_49_IA_v01.mp4?alt=media)

Multiple input chips may be placed within one field. It is possible to shift these chips or change their sequence.

![2 input chips in the “To” field of an email draft](https://lh3.googleusercontent.com/RgxqbsfzegYgXFAqY6gFgnc_m2Y36fjQfW7cr4h2J7Ar-4eMA8m0sHuYBD9omPg3Fkq4HkU7pIYsAccWpS-kWnkS97zPCTRG7B6rcY7hQfE=s0)

Several input chips within a single field

![1 input chip moved from the “To” field to the “CC” field of an email draft](https://lh3.googleusercontent.com/ei0DgkxK6YByXQJYx-ZgaGig9oudQEyPHJ8RwkOQ5txRR4sS9ZrlCXyd0Q0Z2N7lQohHqVgD7hvMnuz21gYIfDzTZN3FrsZnHyvM0aPTsQNE=s0)

Moving input chips between different fields

To display further choices or data, Input chips are capable of expanding. Additional material is uncovered via a container transform transition pattern.

[Video: Input chips can expand](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm6baqa1g-GM3-Components-Chips-Guidelines-6-3P-v01.mp4?alt=media)

### Placement

Other components may be combined with Input chips.

Their placement may be:

- Positioned beside the text field cursor
- Within a vertical stack
- Inside a list allowing horizontal scrolling

![4 input chips wrapping to 2 rows.](https://lh3.googleusercontent.com/6ESM4iq-ENjgdXPRgFeaoVpZE2mUv1aL6soIeRHZgDxwAUJTQ2HYdWnCUQSYjaWVl5l7kvSbi9Rtn7NICABYNrE_6230Wv7OxhfoXLs6uN5kSg=s0)

If every chip must be shown, Input chips are able to flow onto another row.

[Video: Input chips can scroll horizontally](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm8zkwi4x-GM3_Chips_Guideline_58%20-%203P%20-_IA_v01.mp4?alt=media)

### Icons & images

For input chips, the leading icon may consist of a logo, an icon, or a round image.

![2 input chips, 1 with leading thumbnail, 1 with leading icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8snzt8q-60.png?alt=media)

An icon, logo, or round picture may be included in Input chips

Positioned at the container's end side, the trailing icon is consistently aligned. Its placement is:

- Positioned rightward when using left-to-right (LTR) tongues, like English
- Positioned leftward when using right-to-left (RTL) tongues, like Farsi

![2 input chips with trailing icons following the label text.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flztl8hee-55.png?alt=media)

For refining search outcomes, input chips may offer greater versatility than filter chips.

![3 input chips with trailing icons following the label text.](https://lh3.googleusercontent.com/OW0kvrMWhnBCzG4I54KY3xyHktBmFAy75DO82QINdcwZjOKXf4O1cd8TH6sxo2ptCx7Y7wkGkxDnPLfuaI-CLAcLAx-BbkdleTuyJDLH5fBw=s0)

Adding or deleting contacts is simplified by using Input chips

[Video: Overflowed chips in a text field should follow the same behavior as regular text. An unfocused text field with overflowed content should display the beginning of the input. Tapping the field snaps the user to the end of the input with the cursor and keyboard active.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8so4v60-GM3_Chips_Guideline_64_IA_v01.mp4?alt=media)

## Suggestion chips

<!-- sources: guidelines (single-source) -->

By offering search filters or potential replies, Suggestion chips assist in refining what a user wants through suggestions created dynamically.

Depending on the situation, use short phrases or nouns for suggestion chips. Try to stay under 20 characters.

![3 suggestion chips offering ID options in a photo-recognition app.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm99yzvnz-65.png?alt=media)

Nouns or brief phrases typically make up the text labels inside suggestion chips

![3 suggestion chips with automated reply options in a chat app.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flztlb0cw-60.png?alt=media)

In email or chat applications, Suggestion chips may provide fast-response choices

![2 suggestion chips with search options “What song is this?” and “What are the lyrics?”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flztlbx06-61.png?alt=media)

Users may begin searching with the aid of a suggestion chip

### Placement

Arrange several chips in a horizontal row rather than a vertical list. If they exceed the width, let the chips wrap to a new line.

Chip sets may utilize horizontal scrolling when the field consists of just one row.

Maintain at least 8dp of separation among chips. A minimum target size of 48dp is mandatory for chips, no matter their density or where they are placed. The target may go past the chip's visible container if necessary.

Keep chip text labels brief. If the window width is exceeded or a wrapped layout is used, these labels will truncate.

![Diagram of margins between a set of chips.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flztlcsh2-62.png?alt=media)

1. Margins between chips
2. Margin between each line

## Usage

<!-- sources: guidelines (single-source) -->

Users can utilize Chips to input data, choose options, refine results, or start processes. Their primary purpose is to simplify and accelerate the completion of a user's active goal.

![3 assist chips in restaurant review app.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8smdd4g-02.png?alt=media)

Interactive elements are displayed as a group of Chips

### Chips aren’t buttons

Buttons and Chips share similarities. Both offer visual signals that encourage users to perform tasks or choose options.

Buttons maintain a steady look and use common calls to action, whereas chips adapt to the context and are shown as a collection of interactive elements.

Employ chips for promoting action and improving a user's present path. For major tasks and moving users forward within the product, utilize buttons.

![Chips used for “Reserve a table” and “Order delivery” in a restaurant app.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flztjonhj-3-do.png?alt=media)

✓ **Do:** Employ chips for displaying additional, contextual choices

![Chips used for Save and Cancel actions in a dialog.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flztjp9f8-4-dont.png?alt=media)

✗ **Don’t:** Do not use chips instead of primary actions. Buttons must always be used for actions that move users between steps.

While a button acts as a constant element within a layout, Chips must provide different actions that change based on the active task.

Buttons signify sequential actions, whereas Chips indicate diverging options for a present activity.

![Button labeled “Save task” in a task management app.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flztjqmoj-5-do.png?alt=media)

✓ **Do:** For a task's concluding action, employ buttons

![Chip labeled “Save task” in a task management app.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flztjqyzl-6-dont.png?alt=media)

✗ **Don’t:** Refrain from employing chips for task completion or advancement

Groups of chips are meant to be shown together, but a single layout must contain no more than 3 buttons.

Horizontal scrolling is supported for Chip sets.

![Multiple chips in event reminder.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8smf6wp-07_do.png?alt=media)

✓ **Do:** Horizontal scrolling is supported for Chips

![Single chip in event reminder.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8smfmgg-08_don't.png?alt=media)

✗ **Don’t:** Avoid showing one chip alone. They must be presented as a group.

### Variants

Select a chip variant according to who created it and its intended use.

Is the chip used for filtering results (filter chip) or for an action (assist chip)?

Does the product create the content (suggestion chip), or does the user (input chip)?

![4 chip variants.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8smgjsw-09.png?alt=media)

1. Assist
2. Filter
3. Input
4. Suggestion

| Purpose | Chip variant | Rationale | Example |
| --- | --- | --- | --- |
| Action | [Assist chip](/m3/pages/chips/guidelines#5dd1928c-1476-4029-bdc5-fde66fc0dcb1) | Assist chips represent smart or automated actions that can span multiple apps | Add to calendar action |
| Filter | [Filter chip](/m3/pages/chips/guidelines#8d453d50-8d8e-43aa-9ae3-87ed134d2e64) | Filter chips represent filters for a collection | Platform selector on material.io/components |
| Information, user-authored | [Input chip](/m3/pages/chips/guidelines#4d2d5ef5-3fcd-46e9-99f2-067747b2393f) | Input chips represent discrete pieces of information entered by a person | Gmail contact in the To field |
| Information, product-authored | [Suggestion chip](/m3/pages/chips/guidelines#36d7bb16-a9bf-4cf6-a73d-8e05510d66a7) | Suggestion chips help narrow a person’s intent by presenting dynamically-generated suggestions | Suggested chat response |

## Tokens

Moved to `chips.tokens.json`. The current rows are in `chips.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens chips`.

## Assist chip

<!-- sources: specs (single-source) -->

![Assist chip diagram numbering 3 elements.](https://lh3.googleusercontent.com/UipTazZY6lB09YYRrq_uydfwLG0Xj5EIIlJVA252BfyovfvZXXXPGP66wGx4ZT0jOXqI6eQ7OLB6zVCjzqJ8CCJEqPW8Gw34jd-gSSA7qHsdIQ=s0)

1. Container
2. Label text
3. Leading icon

### Assist chip color

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![Assist chip diagram numbering 4 color elements.](https://lh3.googleusercontent.com/CgU4dUqBVfaebvIlmiYeW8i9Geq2Z3kASKWrVMHXl1kgDAx2tDJ40MrFVDf7tqkPEKuX4au-iLvzbSBoRQDxQokAEP5Y9-y3vwkFIyl6c0Hy=s0)

1. Surface container low (optional)
2. On surface
3. Outline
4. Primary

### Assist chip states

To convey the current condition of an interactive element or component, visual representations called states are employed. [Read further on interaction states](https://m3.material.io/m3/pages/interaction-states/overview)

![36 assist chips illustrating combinations of styles, selection and non-selection, and 6 interaction states.](https://lh3.googleusercontent.com/s6LyjzP2TrQRGesL7fSbWcwEr94zeAaCTl8Zj7vDx6EsJ9Hn-9fNov0mtodXBs61mOtW6OnsmyPnirrfIzoRgYUxPDTIeH_4bXq-29iBOnxE=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed
6. Dragged

### Assist chip measurements

![3 assist chips with measurements shown for variants with and without a leading icon.](https://lh3.googleusercontent.com/tDL76BxJhx73568XEIJ3nbFUBxkn1ac2zO3Vqrf0CmFLPBi3yuLhjPYhZHmEFv6_cfjXMg-16mB2O5c11x-0yDMvb9L4QB7oHVHVLm29QvCH=s0)

Dimensions and padding for the Assist chip

| Attribute                       | Value             |
| ------------------------------- | ----------------- |
| Height                          | 32dp              |
| Shape                           | 8dp corner radius |
| Icon size                       | 18dp              |
| Vertical label text alignment   | Center-aligned    |
| Horizontal label text alignment | Start-aligned     |
| Left/right padding              | 16dp              |
| Left/right padding with icon    | 8dp               |
| Padding between elements        | 8dp               |

## Filter chip

<!-- sources: specs (single-source) -->

![Filter chip diagram numbering 4 elements.](https://lh3.googleusercontent.com/WczxPrTlNqVqk9HILdgclP7OR_TQ6sLWYPB9qIHvZ6QLGDS9Uo1Sjm30UFiVAJmo8DVAWcZPacF_gyj-dGZDZ1JROW93iccqf-sa_rjqQ-S7=s0)

1. Container
2. Label text
3. Leading icon
4. Trailing icon

### Filter chip color

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![Filter chip diagram numbering 4 color elements.](https://lh3.googleusercontent.com/2raflfeNVlaC3gjYDipGLH5aIA6hJB4NL7ruSwZGbqk7Ec8W1AHpbd2Eyhxbeo0g0rVWSvHwdbjU16hJSB8o4AfiMqPzGn3K9uK4NDJIY-gu=s0)

1. On surface variant
2. On secondary container
3. Secondary container
4. Outline variant
5. Surface container low (optional)

### Filter chip states

To convey the current condition of an interactive element or component, visual representations called states are employed. [Read further on interaction states](https://m3.material.io/m3/pages/interaction-states/overview)

![24 filter chips showing combinations of elevated, non-elevated, selected, and non-selected styles, and 6 interaction states.](https://lh3.googleusercontent.com/KftllQmRE7STKHvBYUhxG13rWSMWMWOj_Y3mqpHMyKpj4Exvl-J7B4cBwB1_Cexx8oaCnXYw7hdPnk16YmZS-zyVWB7vbokHFJjfkahSM0Eo=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed
6. Dragged

### Filter chip measurements

![3 filter chips with measurements shown for types with and without a leading icon and trailing icon.](https://lh3.googleusercontent.com/22fmoqWkQTxchSh4qTgO2nrZ76sooCtX3ywKPLhqba5suVk8PW60_IA03iQ1yUdTipCKCFx0mRHhnWRs9Hm2oGdr2s9K9J8uaKukdPjGkNoA=s0)

Dimensions for Filter chip size and padding

| Attribute                       | Value             |
| ------------------------------- | ----------------- |
| Container height                | 32dp              |
| Container shape                 | 8dp corner radius |
| Icon size                       | 18dp              |
| Vertical label text alignment   | Center-aligned    |
| Horizontal label text alignment | Start-aligned     |
| Left/right padding              | 16dp              |
| Left/right padding with icon    | 8dp               |
| Padding between elements        | 8dp               |

## Input chip

<!-- sources: specs (single-source) -->

![Input chip diagram numbering 4 elements.](https://lh3.googleusercontent.com/MFMFJhZqnlfNlT6wWDldzAYdPhLBn9OvPgeAyUmocIf1YooTBamJN4doylmVzztWcDYbjHmV2OSQEaOoefcOMS8Uu0hEuGTGbTJYCxLfXKSu=s0)

1. Container
2. Label text
3. Trailing icon
4. Leading icon

### Input chip color

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![Input chip diagram numbering 5 color elements.](https://lh3.googleusercontent.com/YmMzczrJL0g0MAMFwW2zs8up57xJzcAxNJraHceXpaVZVPAEN2ukdjQwHpuYnVjEKQrnC-KGaC09_KYKNpWgMXg5iqhm8xGleC3-wuG0E0XYwg=s0)

1. On surface variant
2. Surface container low (optional)
3. On surface variant
4. On surface variant
5. Outline variant
6. Primary
7. Secondary container
8. On secondary container
9. On secondary container

### Input chip states

To convey the current condition of an interactive element or component, visual representations called states are employed. [Read further on interaction states](https://m3.material.io/m3/pages/interaction-states/overview)

![33 input chips illustrating combinations of styles, selection and non-selection, and 6 interaction states.](https://lh3.googleusercontent.com/ganq0HIgyGsa-HH5bnqU95oJCYypADT4v0LOgsmwQ9ek5B45GtD6EgJCpd589BbA4-tDKOpNCksyDIkrq7krkMG8_nJ0eHSu30BIj7OCqFE=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed
6. Dragged

### Input chip measurements

![2 input chips with measurements: 1 with a trailing icon only; 1 with an avatar as a leading icon and a trailing icon.](https://lh3.googleusercontent.com/LwwDa1dknxPJeGchp4qkldM7ofBH7mypUCmVb5VQRgeY0cICTc5_H0fHVUTbuY0TQ7VNaBlqfYrlPFwKL4FnRQL5N5chlOoz8EhVdkbmers=s0)

Dimensions and padding for the Input chip

| Attribute                       | Value              |
| ------------------------------- | ------------------ |
| Container height                | 32dp               |
| Container shape                 | 8dp corner radius  |
| Icon size                       | 18dp               |
| Avatar shape                    | 12dp corner radius |
| Avatar size                     | 24dp               |
| Vertical label text alignment   | Center-aligned     |
| Horizontal label text alignment | Start-aligned      |
| Left padding for avatar         | 4dp                |
| Right padding for avatar        | 8dp                |
| Left/right padding for icon     | 8dp                |
| Padding between elements        | 8dp                |
| Target size for close icon      | Min 48dp           |

## Suggestion chip

<!-- sources: specs (single-source) -->

![Suggestion chip diagram numbering 2 elements.](https://lh3.googleusercontent.com/ytfZyslYlVSL6feuGZznpeG6Wi6YP9sPrNyN7IDDr8cClF4pFIS2gdMGmX6GAG6oYN2ZAHE4hitoYzO2MSs88zdrks6vikOU8NHwkOGHeWU=s0)

1. Container
2. Label text

### Suggestion chip color

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![Suggestion chip diagram numbering 3 color elements.](https://lh3.googleusercontent.com/4Ni_EPMelCZDcAAcbhbIDdGj4ER5JGlUjPOtgO4Qx1IIooRh25eJo_y7LgMr7yD0tX-PcXu3vY6O7u-wlJRgFUK23JxG69NgKqYz6sSPywNx=s0)

1. Outline
2. Surface container low (optional)
3. On surface variant

### Suggestion chip states

To convey the current condition of an interactive element or component, visual representations called states are employed. [Read further on interaction states](https://m3.material.io/m3/pages/interaction-states/overview)

![24 suggestion chips illustrating combinations of styles across 6 interaction states.](https://lh3.googleusercontent.com/YYoIuUfDsUQqPR--eP-zfow9SJVnjSlY060t1WUqtVUdBkynNCTTe1IK16I4rpfBRRpHrZqDKEYftwwhLFa18FYaI3-aRJpqPTUpr1w5ekG0=s0)

1. Enabled
2. Disabled
3. Hovered
4. Focused
5. Pressed
6. Dragged

### Suggestion chip measurements

![2 suggestion chips with measurements shown for variants with and without a leading icon.](https://lh3.googleusercontent.com/ToyBZvY6HgToxkWV0wPdYIHq3FzSkIz4HUsgSzJD-Q30jS8TQTzRzN81nagH7Q1XDitG-Lgzav9wephSlFzWHaJn24mnANMqlm3KUNaeCRt6=s0)

Dimensions for size and padding of Suggestion chip

| Attribute                       | Value             |
| ------------------------------- | ----------------- |
| Container height                | 32dp              |
| Container shape                 | 8dp corner radius |
| Icon size                       | 18dp              |
| Vertical label text alignment   | Center-aligned    |
| Horizontal label text alignment | Start-aligned     |
| Left/right padding without icon | 16dp              |
| Left/right padding with icon    | 8dp               |
| Padding between elements        | 8dp               |

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Users utilizing assistive technology must have the capacity to perform these actions:

- Execute a task using a chip
- Move to a chip
- Trigger a chip

### Interaction & style

A contrast ratio of at least 3:1 is required between the background and the chip label.

To a platform's accessibility API, a chip used for triggering an action must offer identical semantics to those of a button.

![The chip label needs to pass 3:1 contrast.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm99z66s4-01.png?alt=media)

Stronger contrast makes it easier to tell apart grouped chips

#### Horizontal overflow

If a single row cannot hold all chips, offer a method to show every chip simultaneously instead of using scrolling.

**Reflow method:** To reorganize the horizontal list, employ a filter chip as the primary element. This action must move the underlying content downward, ensuring every chip is visible.

[Video: The Show all filter chip is used to reflow the list, displaying all chips at once and pushing down the content below](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm9a4c1yw-GM3_Chips_Guidelines_07_IA_v01.mp4?alt=media)

**Menu method:** To prevent content underneath from moving, employ a leading button that reveals every chip option within a menu.

Avoid applying the menu method to chips that feature an additional action, such as a remove icon.

[Video: The Show all leading button shows a menu of chip options, keeping the place of content below](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm9a4cs1u-GM3_Chips_Guidelines_08_IA_v01.mp4?alt=media)

#### Avoid applying density by default

Avoid using density for chips initially, as it reduces their touch areas to less than the 48x48 CSS pixels recommended. Rather, offer users options for increased density, such as switching the theme or picking a more compact layout.

Maintain a minimum size of 48x48 CSS pixels for every target used to toggle this density setting, so that users can undo the change simply.

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Tab | [Further details regarding enabled state](/m3/pages/interaction-states/applying-states#79d4c7b3-bd64-49ba-90f1-3eeb62f1b328) |
| Space or Enter | Toggles the selection state of the chip that has focus |
| Backspace or Delete | [Further details regarding focused state](/m3/pages/interaction-states/applying-states#bfc1624f-6bcc-4306-b0c1-425e2d8a1bf9) |
| Arrows | Shifts the focus from chip to chip |

### Labeling elements

| Element | A11y label | Role (Web) | Role (Android Views (MDC-Android)) | Role (Jetpack Compose) |
| --- | --- | --- | --- | --- |
| Image / Icon within chip | Hide image | - | - | - |
| Basic chip (one action) | “{chip content}” | gridcell | button | button |
| Selectable chip | “{chip content}” | gridcell | radio button | checkbox |
| Remove icon (no other action) | “Remove {chip content}” | - | - | - |
| Two actions (e.g., select + remove) | “{chip content}.” Then, “Remove {chip content}”. | button or checkbox | button or checkbox | button or checkbox |

A chip's label text serves as its accessibility label. Separate labels are used for extra actions, such as remove.

![Accessibility tags for a chip.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmderzcwe-02.png?alt=media)

Both the role and label must be part of accessibility tags

#### Multi-select

When using multi-select chip sets, you can pick the focused chip and choose every chip by pressing **Enter** or **Space**. Pressing **Enter** or **Space** also removes the selection from a focused chip.

![Accessibility tags for a multi-select chip.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmderoau5-25.png?alt=media)

A single chip may have focus, although several chips are selectable

#### Drop-down list

Ensure that the accessibility label matches the text label of every list item.

To prevent repetitive audio descriptions, set the accessibility label to decorative when a list item contains both an icon and text.

![Accessibility tags for a drop-down list chip.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmd78nzr3-04.png?alt=media)

Use the text label as the accessibility label

#### Input chip remove action

Show the remove icon for any chip that allows removal. For mobile devices, the remove icon is optional if no other chip actions exist. In that case, users can remove the chip by highlighting it and hitting the **Delete** key.

Every chip can be focused.

- When a chip contains solely a remove icon, that icon and the chip act as a single focusable element.
- When a chip includes another action, such as select, the remove icon and the chip content become two distinct focusable elements.

![A focused remove action within a chip.](https://lh3.googleusercontent.com/6ogPU6jU6ecd-bIOHVBsztMIVbrMh9QFdEYLITFw2dbd9atxkbPCtGrNHZfykUnYCCmQUR4-XY9KTUDAeDG3GCh60nDvFFCG41_E8r2o88yq=s0)

When a chip allows selection, the remove action receives focus

#### Showing chip interactivity

To ensure people with cognitive disabilities or low vision can identify them, Material mandates a secondary indicator for chips to signal their interactivity. Employ one of these techniques:

- Place a label like **Select type** ahead of the chip group to prompt user action

![Label saying “Select type” above a series of chips, with “Extra soft” selected.](https://lh3.googleusercontent.com/gkYkp2thJm8NuXg0WkQDTthTjMCckk44U7U8HKxA322oYbQbIfE60aLw8mRpl4zG3yP9iM7xRKvISOEvSe0IzALT4v90lUxmkhX8Gk7tgYVg=s0)

Text labels for a chip group may signal that selection is possible

- Offer a way to interact with page context, like **Filter results**, to show that chips help refine the output

![Page context saying “Filter results” above chips listing different categories.](https://lh3.googleusercontent.com/jEO4v0siZwhGUJRWwN3qHEggxZU7YO42T-yV1X2_7zuBm9bW_mHSE1cJ1U2YAh6fDxdvjv10zK9Jzn9tbNH7qdhR7ftNlEZUoNmMlN4oCjcPQg=s0)

Choosing chips may show how search results are filtered based on page context

- To guarantee at least 3:1 contrast, employ the **outline** color role rather than **outline variant**
- Add a leading icon or an interactive chip label, like **Turn on lights**

![A selectable chip with more pronounced outline stroke.](https://lh3.googleusercontent.com/3mkdqveEbxIinncg25_qmQvewzApIKUm8jK3Nml2ratbJLBLBhBUCNYcrGFsb-7nevBxFssZdACgsezFIgK8Rh_1MrIi8kmE2fxWpLg1iDSQ=s0)

A more saturated border hue indicates that Chips are clickable

![A chip labeled “Turn on lights” with a leading icon related to lights.](https://lh3.googleusercontent.com/-PJSF2Rl5Xam0GLsqoqkWXhm3VNqDgZh7B3Ck1pLkVFTuPzwhSR9H-DXgfQOVggcz-CaZrqh4kh8DAR0LsSUZuwOBKeyMN75JYf5L_e2rKigVQ=s0)

To indicate interactivity, Chips may incorporate a label or leading icon

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Color: Updated color associations and support for dynamic color
- Shape: A rectangle with rounded corners
- Variants: Suggestion chips and assist chips now comprise the split Action chips. Filter chips now include Choice chips as a subset

![M2 chip variants.](https://lh3.googleusercontent.com/2QvL9BG6dybkEq8-MxokwRvnU_5-Yxey0SZtSxa9o6KlczyP2t5hAtUxTyZRJbGF9i7m6oOrZCWKJT4CQikVZP3D0cxsKj0yYaMJT4QjnE5q=s0)

M2: Input, choice, filter, and action chips are the different chip variants

![M3 chip variants.](https://lh3.googleusercontent.com/3W0HJhJSBgfi_3TWYvZlXCPDg42elT_0VwxJmTTK5l61ZFdC9l9mPQPqPcUOBXNIce2r3aDWGNECHLcoe41RXvv2rr1bjDL6BsCCvjkxUto=s0)

M3: Updated chip versions including suggestion, input, filter, and assist chips
