---
name: dialogs
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in dialogs.rewrites.json
sources:
  - page: components/dialogs/overview.md
    url: https://m3.material.io/components/dialogs/overview
    lastmod: 2026-07-28
  - page: components/dialogs/guidelines.md
    url: https://m3.material.io/components/dialogs/guidelines
    lastmod: 2026-07-28
  - page: components/dialogs/specs.md
    url: https://m3.material.io/components/dialogs/specs
    lastmod: 2026-07-28
  - page: components/dialogs/accessibility.md
    url: https://m3.material.io/components/dialogs/accessibility
    lastmod: 2026-07-28
---

# Dialogs

Sources: [Overview](https://m3.material.io/components/dialogs/overview) · [Guidelines](https://m3.material.io/components/dialogs/guidelines) · [Specs](https://m3.material.io/components/dialogs/specs) · [Accessibility](https://m3.material.io/components/dialogs/accessibility)

Contents:

- Overview
- Availability & resources
- Anatomy
- Basic dialog
- Full-screen dialog
- Usage
- Behavior
- Tokens
- Basic dialogs
- Full-screen dialogs
- Responsive
- Accessibility
- M2 to M3 differences

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Dialogs offer critical prompts within a user flow to ensure people respond to data. These components, available as full-screen or basic variants, focus on finishing one task and may show related details. They are frequently employed for verifying high-risk operations, such as the deletion of progress.

![Basic and full-screen dialog.](https://lh3.googleusercontent.com/6kWyLPu-M7uuqJv2DLtnQd6MuRy2S5Pu5MzM-Q54y9MiOOFlX-2CLU9r1lATTgQLiUR7hUB2pBSVzT5qyoe9A3T1TWQ-3WOG9V50IM33Jkt3fg=s0)

1. Basic dialog
2. Full-screen dialog

![Basic dialog in isolation](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sf9qay-01.png?alt=media)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/ThemeData/useMaterial3.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/dialog) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/Dialog.md) | Available |
|  | [Web](https://github.com/material-components/material-web/blob/main/docs/components/dialog.md) | Available |

## Anatomy

<!-- sources: guidelines (single-source) -->

### Basic dialog

![Diagram of 7 elements of basic dialog.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sfhos4-07.png?alt=media)

1. Container
2. Icon (optional)
3. Headline (optional)
4. Supporting text
5. Divider (optional)
6. Buttons label text
7. Scrim

### Full-screen dialog

![6 elements of full-screen dialog.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sfick9-08.png?alt=media)

1. Container
2. Header region
3. Icon (close affordance)
4. Headline (optional)
5. Button label text
6. Divider (optional)

### Container and scrim

Positioned over other screen components, Dialog containers house the dialog’s text, headline, list items, and buttons.

A transient overlay scrims the surfaces located behind the container, reducing their visibility to center the user's focus on the dialog.

![Basic dialog shown above a scrim overlay that reduces the prominence of the background elements.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sfkf69-09.png?alt=media)

A background scrim underlies basic dialogs

### Headline (optional)

Its buttons, actionable items, or headline must convey the goal of a dialog.

Headlines should:

- Use a concise, plain question or assertion
- Refrain from using vague phrasing ("Are you sure?"), urgent alerts ("Warning!"), or apologetic tones ("Sorry for the interruption")

![Dialog title asking “Use location service?”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sfl8j1-10_do.png?alt=media)

✓ **Do:** Ensure the dialog title asks a precise question, briefly describes the request's nature, and offers unambiguous actions

![Dialog title asking “Are you sure?”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sflmm0-11_don't.png?alt=media)

✗ **Don’t:** Avoid creating dialog titles that ask unclear questions

Keep headlines brief. If needed, they may span two lines or be cut off.

For dialogs that occupy the full screen, you may move headlines that are long or change in length (like translations) into the content area rather than the app bar.

![Example full-screen dialog with truncated long headline.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sfm2yt-12_Caution.png?alt=media)

exclamation Caution To prevent confusion caused by cut-off text, do not put lengthy headlines within the app bar (1) of a full-screen dialog

![Example full-screen dialog with short headline, and longer text in content area.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sfmezr-13_do.png?alt=media)

✓ **Do:** Put extended titles within the content area (1) of a full-screen dialog, and seek methods to condense app bar text

### Buttons

Buttons typically serve as Dialog actions, enabling a user to acknowledge, dismiss, or confirm an item.

To simplify usage, buttons sit at the dialog's trailing edge. The button for confirmation stays nearest to that boundary.

For languages that read from right to left, Button alignment adjusts on its own, placing the confirmation button at the left edge.

![Dialog with the confirmation button disabled because a required radio selection is missing.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sfmqqd-14_do.png?alt=media)

✓ **Do:** Keep confirming actions (1) inactive until a selection occurs. Never disable dismissive actions.

![Dialog with the dismissing action "Cancel" on the right of the 2 buttons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sfn276-15_don't.png?alt=media)

✗ **Don’t:** Avoid putting dismissive actions (1) on the right side of confirming actions. Put them on the left side instead.

![Dialog with a single-action button: “OK”.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sfq9tm-16_do.png?alt=media)

✓ **Do:** Provide only one action when it serves as an acknowledgement

![Dialog with 2 button choices: “Cancel”, “Got it”.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sfqm2i-17_don't.png?alt=media)

✗ **Don’t:** Refrain from giving users ambiguous options. Since no specific task is suggested, using Cancel is illogical.

No more than two actions should be included in Dialogs.

- An acknowledgement action is required when only one action is given
- When two actions are given, one should be for dismissing and the other for confirming

![Dialog with 2 buttons side-by-side: “Disagree”, “Agree”.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sfqzp1-18_do.png?alt=media)

✓ **Do:** Place two text buttons side by side

![Dialog with 2 stacked buttons: “Turn on speed boost”, “No thanks”.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sfre4i-19_caution.png?alt=media)

exclamation Caution While stacked buttons allow for lengthier text, they require additional space. Actions that confirm are placed over those that dismiss.

It is advised against offering a third option, like **Learn more**, because it directs the user out of the dialog and leaves the current task incomplete.

An inline expansion may show additional details instead of including a third action. Should more comprehensive data be required, present it before the dialog is opened.

![Dialog with 3 text buttons: Learn more, Disagree, Agree.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sfrskh-20.png?alt=media)

exclamation Caution Selecting the Learn more action (1) will redirect the user from this dialog, which might result in an indeterminate state

## Basic dialog

<!-- sources: guidelines (single-source) -->

Standard dialogs halt user activity to present critical data, specifics, or tasks. Typical scenarios for basic dialogs involve confirmation, quick selection, and alerts.

![Example of basic dialog action request.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sfumns-21.png?alt=media)

A user must perform an operation for simple dialogs to shut.

![Example of basic dialog confirmation.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sfuxlx-22.png?alt=media)

Simple dialogs allow users to verify a selection prior to finalizing it.

Standard dialogs frequently take the form of lists or alerts, though they may utilize diverse component mixes and layouts, such as time pickers, date pickers, and lists.

![Date picker dialog.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sfzk1g-23.png?alt=media)

Users can select a day within Date picker dialogs and then verify their choice by pressing OK

![Time picker dialog.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sfxxnd-24.png?alt=media)

Users can adjust the clock hand within Time picker dialogs and subsequently press OK to verify.

## Full-screen dialog

<!-- sources: guidelines (single-source) -->

Dialogs that occupy the whole screen house operations needing several steps for completion. An instance of this is adding a calendar item by specifying its time, location, date, and event title.

Since they occupy the whole display, full-screen dialogs represent the sole dialog type that allows additional dialogs to be layered on top.

To change a FAB to a full-screen dialog, employ a [container transform](https://m3.material.io/m3/pages/motion-transitions/transition-patterns#b67cba74-6240-4663-a423-d537b6d21187) approach.

[Video: Full-screen dialogs contain actions that require a series of tasks to complete](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmbh08c2v-GM3_Dialogs_Guidelines_25_IA_v02.mp4?alt=media)

A simple dialog pops up before a full-screen dialog shuts if no save occurred, asking the user to verify that unsaved modifications can be ignored.

[Video: A basic modal dialog appears when a full-screen dialog is closed without being saved](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmbh098mh-GM3_Dialogs_Guidelines_26_IA_v01.mp4?alt=media)

You can employ full-screen dialogs for activities or information that satisfy any of the following requirements:

- Dialogs containing elements like form fields that need keyboard input
- Cases where updates are not stored immediately
- Situations where other dialogs are launched by components inside the dialog

Only compact breakpoints, such as mobile devices, should utilize full-screen dialogs. A basic dialog is recommended for expanded and medium breakpoints.

### Saving selections

Employ **Save** to preserve a choice within a full-screen dialog. The dialog must shut when the user selects a dismissive option, like **Back** or **Cancel**, or the close icon.

### Confirmation

Make the confirmation action explicit regarding the following step, such as **Create** or **Send**. Refrain from employing ambiguous labels like **Close** , **OK** , or **Done** . A simple extra dialog should be launched solely when the action is unsuccessful. Keep the confirmation button enabled.

![Full-screen dialog with create button as confirmation action.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sg5wkr-27_do.png?alt=media)

✓ **Do:** Ensure the Create button explicitly indicates that an event is being generated

![Full-screen dialog with an additional basic dialog asking if you want to create this event.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sg67kv-28_don't.png?alt=media)

✗ **Don’t:** Avoid launching a basic dialog upon selecting the confirming action

### Dismissing

A basic dialog must be shown to verify the user's intent to lose unsaved edits after they close a full-screen dialog.

![A basic dialog with options to either keep editing or discard unsaved changes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sg91cq-29_do.png?alt=media)

✓ **Do:** To verify if a person intends to throw away changes not yet saved, employ a basic dialog

![A full-screen dialog with a Close button as the confirming action.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sg9bz5-30_don't.png?alt=media)

✗ **Don’t:** Avoid utilizing the confirming action for closing the full-screen dialog

### Error messages

Field-specific mistakes within the dialog must be shown inline at the point of origin. While certain elements, such as text fields, include integrated error alerts, others, including radio buttons and checkboxes, require messages placed beside them. For broad problems, like network failures during submission or saving, use a basic dialog upon the failure of the confirming action. Briefly and clearly describe the cause of the error and the solution in the message. Display every error on the screen simultaneously so users can resolve all issues before another attempt.

![A full-screen dialog with inline error messages for text fields.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sg9nzm-31_do.png?alt=media)

✓ **Do:** Show inline error messages for the fields

![A basic dialog mentioning that entries were not saved due to a connection issue.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sg9xoh-32_caution.png?alt=media)

exclamation Caution A basic dialog may show errors that are not linked to specific fields

### Dialog windows

When a full-screen dialog opens, the app's apparent elevation is briefly reset, which lets dialogs or basic menus be displayed on top of it. These elements occupy the entire screen rather than looking like a floating modal window.

### Navigation

Since full-screen dialogs are only meant to be closed, dismissed, or finished, the app bar must feature the close “X” icon button as its sole navigation choice.

## Usage

<!-- sources: guidelines (single-source) -->

To present vital data or request a choice, a dialog functions as a modal window overlaying the app content. While active, these components block every app feature and stay visible until the user dismisses them, confirms, or completes a necessary task.

Because Dialogs intentionally break a user's flow, employ them infrequently. For a choice that is less intrusive, try a dropdown menu, as it offers selections without halting the experience.

![Diagram of basic and full-screen dialogs.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sfc7pz-02.png?alt=media)

1. Basic dialog
2. Full-screen dialog

![Dialog in front of app content.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sfcqhr-03_do.png?alt=media)

✓ **Do:** Employ dialogs when critical data needs a user's decision, task, or acknowledgement, or for prompts that interrupt the standard app flow.

![Low-priority dialog in front of app content.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sfdc9w-03_dont.png?alt=media)

✗ **Don’t:** Avoid employing dialogs to convey medium- or low-priority data. Use a snackbar instead, as it may vanish on its own or be dismissed.

### Similar components

Important notifications are also what Snackbars are meant to display.

Select a component that matches the message's priority. This approach to messaging prevents the excessive use of dialogs.

![Snackbar on a phone saying that new photos were synced to the device. No buttons exist.](https://lh3.googleusercontent.com/XLiUu7mOltTNoUojZheRl95_BXn_O9vc9-PwyzL2W_vZPBccPC1bntpTZ6KwgzKDMDt8UGih90E9GPDGd-uyGWZz0eqLMZOItywMT-yiDxS7=s0)

Automatic dismissal is possible for Snackbars

| Component | Importance | Action needed |
| --- | --- | --- |
| Snackbar | Low importance | [More on buttons](/m3/pages/common-buttons/overview) |
| Dialog | High importance | Required: Dialogs block the main content until an action is confirmed |

## Behavior

<!-- sources: guidelines (single-source) -->

### Appearing

Users must halt what they are doing when Dialogs pop up unexpectedly. Since few settings or options justify such a break, employ them infrequently.

To show up, Dialogs employ a pattern for [entering and exiting](https://m3.material.io/m3/pages/motion-transitions/transition-patterns#e1c2a650-d7a4-4a6d-9025-e6b7845291ed) transitions.

[Video: A dialog appears with an enter and exit transition](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmbh0yk3u-GM3_Dialogs_Guidelines_37_IA_v01.mp4?alt=media)

### Position

Focus remains on Dialogs until they are closed or a user performs an operation, like selecting a setting. Unless they are full-screen dialogs, these should not be hidden by other components or shown only in part.

![A basic dialog covering a full-screen dialog.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sgqe15-38.png?alt=media)

Unless they are full-screen dialogs, other components must not hide Dialogs

### Scrolling

Avoid using scrolling for the majority of dialog content. If scrolling becomes necessary, keep the dialog title fixed at the top and the buttons fixed at the bottom. This allows the title and buttons to stay in view while the content is scrolled.

Backgrounds and other external components do not scroll along with Dialogs.

[Video: When viewing a scrollable list of options, the dialog title and buttons remain fixed](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmbh0z34p-GM3_Dialogs_Guidelines_39_IA_v01.mp4?alt=media)

## Tokens

Moved to `dialogs.tokens.json`. The current rows are in `dialogs.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens dialogs`.

## Basic dialogs

<!-- sources: specs (single-source) -->

![Anatomy diagram numbering dialog elements.](https://lh3.googleusercontent.com/8zwGCq50u42Pisi3XIhquY9uN3sTnFAYcLYzdMcQ-7RGPou4Uyy5QzWjN3NWXlHALJhtxMM-lECAxX1_duYupPka9gdFn-THeTzCdggkOUit=s0)

1. Container
2. Icon (optional)
3. Headline (optional)
4. Supporting text
5. Divider (optional)
6. Button label text
7. Scrim

### Basic dialog color

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![Color mapping diagram labeling 6 color roles across the dialog and scrim.](https://lh3.googleusercontent.com/OaqvzKCkUteypP4OIa5ABlelFupDNk5XXyc8cxl0SYBNXCJPqROSqNWKjvxWk1FJpSzOwqADZvwMhPgqsgj5tbMKKdvS8L1YWWmSvJ-sDi2K=s0)

1. Surface container high
2. Secondary
3. On surface
4. On surface variant
5. Primary
6. Scrim

### Basic dialog measurements

![Annotated diagram showing padding values.](https://lh3.googleusercontent.com/0b11O-Tlquj7LEzCkk4IOw1EuhHgUI6KmNyMozEEr2aANs_Q3FshFNUhXzUkn2c3occn1_9y1XSndIceqhSPiMyAT4g5lr6xwcWZtqCvpNdnHw=s0)

Standard dimensions for dialog size and padding

| Attribute                        | Value                |
| -------------------------------- | -------------------- |
| Container shape                  | 28dp corner radius   |
| Container height                 | Dynamic              |
| Container width                  | Min 280dp; Max 560dp |
| Divider height                   | 1dp                  |
| Icon size                        | 24dp                 |
| Minimum width                    | 280dp                |
| Maximum width                    | 560dp                |
| Alignment with icon              | Center-aligned       |
| Alignment without icon           | Start-aligned        |
| Top/Left/right/bottom padding    | 24dp                 |
| Padding between buttons          | 8dp                  |
| Padding between title and body   | 16dp                 |
| Padding between icon and title   | 16dp                 |
| Padding between body and actions | 24dp                 |

## Full-screen dialogs

<!-- sources: specs (single-source) -->

![Diagram numbering 6 full-screen dialog elements.](https://lh3.googleusercontent.com/DkDLF7N_cYRseSctPY0mcn5UU3s5M37UtbNZCMovSLfZacqNP1ZR-1ur4muZ0RXpZAxdcqi65q7Uc7GRZiLumQhf54hpWiUNMxgJbJNEIzc8RQ=s0)

1. Container
2. Header
3. Icon (close affordance)
4. Headline (optional)
5. Text button
6. Divider (optional)

### Full-screen dialog color

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value.

![Color mapping diagram shows 5 callout markers across the dialog.](https://lh3.googleusercontent.com/i7xYaPoPLi48zudMGabAj82oZQLxetMFg4YojUXfY9GlrVVdonnVQurEssQzX0LHqABfe9QcTts3lMtKa_-jYDektbV8HGkmAIKkiDuF573F8g=s0)

1. Surface container high
2. On surface
3. On surface
4. Primary
5. On surface variant

### Full-screen dialog measurements

![Diagram noting layout measurements for padding values, title, height, and action regions.](https://lh3.googleusercontent.com/5vPLkkKzW-CnlkhE29h4YwG8QzCsM7QdxQpOS0hRO82Ox4D7VqBbZgPWKd2nHnj916gkB29tjl7k_fnuuffRyMGOmS9Xg_MJpMIsMWY-Meo=s0)

Dimensions for size and padding of a full-screen dialog

| Attribute                    | Value                      |
| ---------------------------- | -------------------------- |
| Container shape              | 0dp corner radius          |
| Container height             | Dynamic                    |
| Container width              | Container width; Max 560dp |
| Header height                | 56dp                       |
| Header width                 | Container width            |
| Headline text alignment      | Start-aligned              |
| Divider height               | 1dp                        |
| Icon (close affordance) size | 24dp                       |
| Bottom action bar height     | 56dp                       |
| Bottom action bar width      | Container width            |
| Top/left/right padding       | 24dp                       |
| Padding between elements     | 8dp                        |

## Responsive

<!-- sources: guidelines (single-source) -->

Depending on the breakpoint, Dialogs may switch variants. A basic dialog might replace a full-screen dialog when breakpoints are larger, for instance.

![Example of full-screen dialog on left, simple dialog on right](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sgbmj3-33.png?alt=media)

1. Mobile devices using a full-screen dialog
2. A tablet using a Dialog

### Medium breakpoint

By default, basic dialogs are centered. To improve ergonomics, you can change their placement.

![Basic dialog on tablet photos app.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sgc676-34.png?alt=media)

A Dialog placed specifically along the right edge of the display

### Expanded breakpoint

For larger breakpoints such as desktop, Dialogs appear as modal windows atop a scrim. This ensures the dialog remains the primary focus, drawing the user's eye toward the requested action.

![Example of desktop dialog.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sgj2r1-35.png?alt=media)

Required actions are highlighted by dialogs on Desktop

On expansive displays, basic dialogs may be placed in custom locations, while following margins so they do not hit the edges.

![Basic dialog position diagram.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sgjir4-36.png?alt=media)

A personalized positioning zone for basic dialogs, which maintains a 56dp margin relative to the screen boundaries

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must enable users to:

- Launch and dismiss a dialog
- Enter and send additional data via interactive elements, like a selectable list or a text field
- Move through the dialog's interior to reach all information when it exceeds the dialog container

### Interaction & style

#### Use sparingly

Dialogs are designed to interrupt. Consequently, they overlay app content, breaking the experience for users who might be navigating via a screen reader.

Consequently, employ dialogs infrequently and solely for delivering vital data. Information that is less urgent ought to be shown without interrupting the user inside the app content flow.

![An inline tooltip doesn’t block a photo app’s content on a mobile screen.
A modal dialog blocks the content of a photo app on a mobile screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sgve0z-01_do.png?alt=media)

✓ **Do:** Use different UI elements inside the app content stream to show information that is not critical

![A modal dialog blocks the content of a photo app on a mobile screen.
A modal dialog blocks the content of a photo app on a mobile screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sgvt7t-02_don't.png?alt=media)

✗ **Don’t:** Refrain from placing data that is not essential inside a dialog

#### 200% text size

Select brief strings to prevent too much truncation or text wrapping.

Headlines on Android must remain brief so they stay under **four** lines when text scaling reaches 200%. Should a headline be cut off because it surpasses this length, offer a one-tap method to view the entire text.

![A dialog with 200% text wraps multiple times in the header and description. It covers most of the mobile screen.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8sh8mb2-03_caution.png?alt=media)

exclamation Caution Select brief strings to prevent too much truncation or text wrapping

#### Elements within dialogs

Since dialogs may house different components, check the specific accessibility rules for every element. A few typical instances are:

1. Text fields
2. Typography
3. Buttons

![3 elements of a full-screen dialog.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8x3m4cu-04.png?alt=media)

Diverse components, including (1) text fields, (2) typography, and (3) buttons, may be placed within full-screen dialogs, and each might follow distinct accessibility guidelines

### Initial focus

The initial interactive element inside a dialog must receive focus automatically upon the dialog's appearance.

![A modal dialog titled “Permanently delete?” whose second interactive element is focused by selecting the Tab key.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8wqpp2r-05.png?alt=media)

When a dialog opens, the first interactive element receives focus. Pressing the Tab key cycles focus through subsequent interactive elements.

![A modal dialog titled “Permanently delete?” whose previous interactive element is focused on by selecting both the Shift and Tab keys.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8wqq56l-06.png?alt=media)

Focus moves backward when the Shift and Tab keys are pressed simultaneously. Using the Enter or Space key activates or confirms the focused element's action.

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Tab | The next interactive component within the dialog receives focus, or the initial element if the final one is currently focused |
| Shift + Tab | The focus shifts to the prior interactive component within the dialog; if the first element is currently focused, it moves to the final one |
| Space or Enter | [Further details regarding focused state](/m3/pages/interaction-states/applying-states#bfc1624f-6bcc-4306-b0c1-425e2d8a1bf9) |
| Escape | Closes the dialog |

### Labeling elements

A dialog's title or headline usually serves as its accessibility label.

For web platforms, the **alert dialog** role is required for simple dialogs.

![An alert dialog with a title “Set up traffic updates?”  Its label is “Set up traffic updates?” and its role as “Alert Dialog.”](https://lh3.googleusercontent.com/lBX7M9XMiL98P1lM9cobZ7GLCzqaLJANo3iKDKkfG_RQRKbKZepzwsjLHXEDveGR3zjduX9QaCz-UIsW7qyHc2TqlHp_B-4RSR1BrYnZAPh-iw=s0)

On web, alert dialogs are the name for basic dialogs

Follow the particular guidelines for labeling elements like buttons that are placed inside the dialog.

Refer to these typical cases:

- Buttons
- Text fields

![A full-screen dialog titled “New event” containing a “Save” button and a text field, both with their own accessibility labels.](https://lh3.googleusercontent.com/XhxNfz1cPdhx_FBTjgzNKRYc047mN_rLn5N3jQsdL7OCeMe61us_nf42-JVISOD0ZDkjPuXfKLMkPbfxfxPVEBmDdG_L2P1TvSx72RXXkGUV=s0)

Follow the specific guidelines when labeling components inside a dialog

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Color: Updated color associations and support for dynamic color
- Layout : More padding because the title size and corner-radius grew
- Position: Ability to set custom basic dialog positioning
- Shape: A larger corner-radius
- Typography: A darker and bigger headline

![Basic dialog with rounded corner, larger headline.](https://lh3.googleusercontent.com/q8W8RpwCCScus4cQl-dtCeOGIWywtLjjCh3cFLmwYvEpaaKbny2HwDpi7qmX4qLlO9nOlnP5F0TYG8TozuGaZNbIis9Nu2zoaa806nkO-Wo=s0)

Fresh revisions for typography, shape, position, layout, and color
