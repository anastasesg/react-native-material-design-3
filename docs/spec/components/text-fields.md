---
name: text-fields
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in text-fields.rewrites.json
sources:
  - page: components/text-fields/overview.md
    url: https://m3.material.io/components/text-fields/overview
    lastmod: 2026-09-08
  - page: components/text-fields/guidelines.md
    url: https://m3.material.io/components/text-fields/guidelines
    lastmod: 2026-09-08
  - page: components/text-fields/specs.md
    url: https://m3.material.io/components/text-fields/specs
    lastmod: 2026-09-08
  - page: components/text-fields/accessibility.md
    url: https://m3.material.io/components/text-fields/accessibility
    lastmod: 2026-09-08
---

# Text fields

Sources: [Overview](https://m3.material.io/components/text-fields/overview) · [Guidelines](https://m3.material.io/components/text-fields/guidelines) · [Specs](https://m3.material.io/components/text-fields/specs) · [Accessibility](https://m3.material.io/components/text-fields/accessibility)

Contents:

- Overview
- Availability & resources
- Anatomy
- Usage
- Choosing text fields
- Tokens
- Filled text field
- Outlined text field
- Responsive
- Accessibility
- M2 to M3 differences

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Text fields enable text entry within a UI and are frequently found in dialogs or forms.

- Ensure they appear interactive.
- Use either the outlined or filled variant.
- The current state of the text field, such as error, blank, or with input, must be immediately apparent.
- Use concise labels and error messages that are simple to address.

![2 variants of text fields, filled and outlined.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx2u2h3p-1.png?alt=media)

1. Filled text field
2. Outlined text field

![A side by side view of a filled and a outlined text field.](<https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyqb5o7k-1%20(1).png?alt=media>)

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/ThemeData/useMaterial3.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#textfield) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/TextField.md) | Available |
|  | [Web](https://github.com/material-components/material-web/blob/main/docs/components/text-field.md) | Available |

## Anatomy

<!-- sources: guidelines (single-source) -->

### Filled text field

![Diagram of filled text field indicating the 10 parts of its anatomy.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2j3kn4a-9.png?alt=media)

1. Container
2. Leading icon (optional)
3. Label text in empty field
4. Label text in populated field
5. Trailing icon (optional)
6. Focused active Indicator
7. Caret
8. Input text
9. Supporting text (optional)
10. Enabled active Indicator

### Outlined text field

![Diagram of an outlined text field indicating the 9 parts of its anatomy.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm2j3kqed-10.png?alt=media)

1. Enabled container outline
2. Label text in empty field
3. Leading icon (optional)
4. Label text in populated field
5. Trailing icon (optional)
6. Focused container outline
7. Caret
8. Input text
9. Supporting text (optional)

### Containers

By establishing a distinction from nearby elements, containers make text fields easier to find.

**Fill and stroke** A container for a text field utilizes a stroke and a fill, which may be located solely at the bottom or encircle the whole area. To signal that a text field is active, the stroke's thickness and color may be modified.

**Rounded corners** For a filled text field, the container features square bottom corners and rounded top corners; conversely, an outlined text field uses a container with rounded corners.

![Side by side view of the containers of a filled and outlined text field.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx31y44j-11.png?alt=media)

Containers for text field

### Label text

Users learn which data is needed via label text. A label must accompany each text field.

Ensure label text remains seen at all times and stays aligned with the input text. This text may sit at the container's top or be centered within a text field.

Avoid letting label text span several lines or get cut off. Ensure it remains brief, easy to understand, and entirely seen.

[Video: Label text should always be visible. When the field is selected, the label text moves from the middle of the text field to the top.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32tcjs-GM3-Components-TextFields-Guidelines-1-v01.mp4?alt=media)

![Text field with very long label text, too long to display fully display inside the text field container.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx31ykco-13_dont.png?alt=media)

✗ **Don’t:** Avoid cutting off label text. Ensure it remains brief, easy to understand, and entirely seen.

![Text field with very long label text split into 2 lines. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx320mke-14_dont.png?alt=media)

✗ **Don’t:** Avoid using more than one line for label text

### Adjacent label

If a distinct, nearby label clarifies the function of a text field, then a label is not necessary.

Position labels that are adjacent so they align with the text field container's leading edge.

![Mobile UI of a contact form with label texts placed outside and on top of the text fields. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32132w-15.png?alt=media)

Labels placed next to Text fields

### Required text indicator

Place an asterisk (*) beside the label text to signal a mandatory field, then use one of two methods to clarify that asterisks mark required fields:

- Text for support
- One note placed at the form's start

Further recommended methods are:

- Mark every field that is mandatory
- Apply the identical hue to the asterisk if the required text uses a specific color

![Mobile UI of a contact form showing supporting text below the text field, indicating an input is required. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx322ilp-16.png?alt=media)

Required supporting text accompanied by an asterisk

### Input text

Text that an individual typed into a text field is called input text.

Input text may be shown in Text fields using these methods:

- **Single line** text fields show just one line of text
- **Multi-line** text fields expand for several lines of text
- **Text areas** have a height that is fixed

![Text field with populated input text. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx322ww5-17.png?alt=media)

Entering text into a filled text field

[Video: In single-line fields, as the cursor reaches the right field edge, text longer than the input line automatically scrolls left. Single-line fields are not suitable for collecting long responses; use a multi-line text field or text area instead.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32tu4z-GM3-Components-TextFields-Guidelines-2-1-v01.mp4?alt=media)

[Video: In multi-line fields, overflow text causes the text field to expand, shifting screen elements downward and text wraps onto a new line. These fields initially appear as single-line fields, which is useful for compact layouts that need to accommodate large amounts of text.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32uir5-GM3-Components-TextFields-Guidelines-2-2-v01.mp4?alt=media)

[Video: Text areas are taller than text fields and wrap overflow text onto a new line. They are a fixed height and scroll vertically when the cursor reaches the bottom of the field. The large initial size indicates that longer responses are possible and encouraged. These should be used instead of multi-line fields on the web. Ensure the height of a text area fits within mobile screen sizes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32usx4-GM3-Components-TextFields-Guidelines-2-3-v01.mp4?alt=media)

### Prefix text

Prefix text, like a currency symbol, may be included in Text fields.

![Text field with a currency prefix before the input text. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx323bkz-21.png?alt=media)

A currency symbol text prefix within a text field

### Suffix text

Suffix text, like an email domain or unit of measurement, may be included in Text fields.

![Text field with a suffix after the input text indicating a maximum input of 100. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx323jpq-22.png?alt=media)

A grading scale serving as a suffix for a text field

![Text field with a suffix after the input text indicating an email address. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx3246iw-23.png?alt=media)

An email domain suffix within a text field

### Supporting text & character counter

Extra details regarding the input field, including its purpose, are provided by supporting text. While it might span several lines when necessary, a single line is preferred. This text may stay shown or appear only during focus.

Provide a counter for words or characters when a maximum length is set. These show the total character limit and the proportion of characters already entered.

![A side by side view of a text field with supporting text aligned with the trailing side, and a character counter aligned with the trailing side. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx324ofo-24.png?alt=media)

1. Supporting text
2. Character counter

### Error text

When using text fields that perform content validation, like passwords, use error text instead of supporting text. This substitution stops additional lines of text from shifting content and altering the layout.

- When a single error can occur, the error text must explain the way to prevent it
- When several errors can occur, the error text must explain the way to prevent the most probable error

[Video: check Do Swap supporting text with error text](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32v93h-GM3-Components-TextFields-Guidelines-3-1-v01.mp4?alt=media)

[Video: close Don’t Don't add error text in addition to supporting text, as their appearance will shift content](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32vmu8-GM3-Components-TextFields-Guidelines-3-2-v01.mp4?alt=media)

![Mobile UI of a sign up form with an invalid text field entry. The error message wraps to 2 lines. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx325xha-27_caution.png?alt=media)

exclamation Caution When space is limited, lengthy error messages might span several lines. To stop these multi-lined errors from interfering with layout content, make sure there is adequate padding between text fields.

### Error icon

Displaying an error icon is highly advised if the text field has an error state.

An extra sensory signal is offered here, which emphasizes the error for users who have visual impairments.

![2 text fields with error messages. The active text field has a thicker border. Both text fields have a trailing error icon.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm5vj8xje-28.png?alt=media)

To signal a text field error, the error icon serves as a vital additional visual cue.

### Icons & images

Including icons within text fields is not required. These icons may:

- Use a microphone icon to explain acceptable ways to enter data
- Offer ways to reach extra features, like emptying a field's text
- Indicate that an error occurred

Depending on whether the context is RTL or LTR, the placement of trailing and leading icons shifts.

Text fields can contain images with a height of 24dp. This specific image height aligns with suggested icon sizes and ensures the padding at the top and bottom of the field is ideal.

1. **Icon signifier** These icons can act as touch targets for internal components or explain what kind of data a text field needs. A date picker, for instance, might open when a calendar icon is pressed.
2. **Valid or error icon** To ensure error states are obvious to users with colorblindness, iconography can signal whether inputs are incorrect or correct.
3. **Clear icon** These allow a user to wipe a whole input field and only show up if text has been entered.
4. **Voice input icon** A microphone icon shows that voice-to-text input is available.
5. **Dropdown icon** An arrow for dropdowns shows that a selection component is nested within the text field.
6. **Image** To provide context for the needed text, such as a credit card number, an image can be used.

![Side by side view of text fields with different icons and images as trailing elements within the container. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx3270td-28.png?alt=media)

1. Icon signifier
2. Valid or error icon
3. Clear icon
4. Voice input icon
5. Dropdown icon
6. Image

### Read-only fields

Text fields that are read-only show pre-filled content which users are unable to modify.

Styling for a read-only text field matches a standard text field, but it is explicitly marked as read-only.

![Read only filled text field. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32b33u-29.png?alt=media)

A read-only text field with a filled style

![Read only outlined text field. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32b91b-30.png?alt=media)

A read-only text field with an outline

## Usage

<!-- sources: guidelines (single-source) -->

Employ a text field for instances where a user must input text within a UI, like providing payment or contact details.

![Mobile UI of contact form with several text fields. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx31ssyn-1.png?alt=media)

Outlined text fields utilized in a contact form

Text fields come in two variants:

1. Filled text fields
2. Outlined text fields

A container is utilized by both text fields variants to signal interactivity and offer identical capabilities.

![Side by side view of a populated and unpopulated filled text field. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx31t4yp-2.png?alt=media)

Filled text field

![Side by side view of a populated and unpopulated outlined text field. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx31tc9a-3.png?alt=media)

Text field with an outline

### Outlined text fields

Compared to filled text fields, outlined text fields provide lower visual weight. In areas such as forms (where numerous text fields are grouped), this lower weight assists in making the layout simpler.

![App screen with 1 focused and 1 unfocused outlined text field.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx31u7r0-4.png?alt=media)

Outlined text fields on a Login screen

## Choosing text fields

<!-- sources: guidelines (single-source) -->

### Choosing text fields

Functionality is identical for both text field versions. Choosing a specific text field variant may be based solely on style.

Select the version that:

- Aligns optimally with the visual aesthetic of an app
- Most effectively serves the objectives of the UI
- Remains most distinguishable from nearby content and other components (like buttons )

![Mobile UI of a contact form with several filled text fields. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx31v0nn-5.png?alt=media)

Filled text fields in a mobile form

![Mobile UI of a contact form with several outlined text fields. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx31vds5-6.png?alt=media)

Outlined text fields utilized in this identical mobile form

### Using both text field variants on the same screen

When a UI employs both text field variants, avoid mixing them in one area; instead, apply them uniformly across separate sections.

As an illustration, employ filled text fields within one area and outlined text fields in a different one.

![Mobile UI of a contact form with several filled text fields, and an open dialog on top using an outlined text field. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx31vnye-7_do.png?alt=media)

✓ **Do:** Divide the UI into distinct areas if you employ two different text field versions.

![Mobile UI of a contact form with a mix of outlined and filled text fields.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx31vw2z-8_dont.png?alt=media)

✗ **Don’t:** Avoid placing two different text field variants side by side or inside a single form.

## Tokens

Moved to `text-fields.tokens.json`. The current rows are in `text-fields.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens text-fields`.

## Filled text field

<!-- sources: specs (single-source) -->

![Diagram of a filled text field indicating the 10 parts of its anatomy.](https://lh3.googleusercontent.com/X9POJ7yw_vGiALE8gBKfttJ_56zdy0ncjv5fYNyJVl1Y8SzdDbDA2VCVqWZDA0BYUfjgn3o1jfQ__CB1_3HLphvEi-u8Vex9Q1VZjqkR1HOG=s0)

1. Container
2. Leading icon (optional)
3. Label text in empty field
4. Label text in populated field
5. Trailing icon (optional)
6. Focused active Indicator
7. Caret
8. Input text
9. Supporting text (optional)
10. Enabled active indicator

### Filled text field color

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![Diagram of a filled text field indicating its color mappings. ](https://lh3.googleusercontent.com/3QvK6g9HSsTheSVwbJnhS3xny_okcH05M7S-VzIzT8Y20T1azDNw3ab6oTjCFDJDqfz8rgA9If_Ra96-wTC9GoAVkjS1XvSfbPyAgiT3LHQcdw=s0)

1. Surface container highest
2. On surface variant
3. On surface variant
4. Primary
5. On surface variant
6. Primary
7. Primary
8. On surface
9. On surface variant
10. On surface

### Filled text field states

To convey the current condition of an interactive element or component, visual representations called states are employed. [Read further on interaction states](https://m3.material.io/m3/pages/interaction-states/overview)

![Side by side view of empty and populated filled text fields across different states, showing the differences between enabled, focused, hovered, and disabled. ](https://lh3.googleusercontent.com/oKmfNMCJ_ViUQMDGqTLkxCQj9pqlu69kIuzt96fo0YC7mb_vceZF4LQUwYQViUk_oDf38-KSOFZVsM8Car1RCvjy6JPXVv92WCZIJzbEwNuJ_g=s0)

1. Enabled (empty)
2. Focused (empty)
3. Hovered (empty)
4. Disabled (empty)
5. Enabled (populated)
6. Focused (populated)
7. Hovered (populated)
8. Disabled (populated)

### Filled text field error states

Visual cues called error states signal the condition of an interactive element or component. Guidance for resolving the issue may be provided via an error message. Such messages appear as supporting text underneath the text field until the problem is corrected.

![Side by side view of empty and populated filled text fields across different error states, showing the differences between enabled, focused, hovered. ](https://lh3.googleusercontent.com/nuNzqyBbqzPQww1YvytMccqt-cGwmw0Brm79oYB6w-Z1am626wYtqGd6pN2nx393wXxEIJRPia-Fb3WuFB61iDiuXmt4F5ERiaV8fcDWYDqs=s0)

1. Enabled (empty)
2. Focused (empty)
3. Hovered (empty)
4. Enabled (populated)
5. Focused (populated)
6. Hovered (populated)

### Filled text field measurements

![Diagram showing layout values and paddings for filled text fields without icons. ](https://lh3.googleusercontent.com/2AoiwzxCOioxZi9xQyWBalI9wO_Q2Xvt-udVeaI-UDY00zFWxtWZHUvOZa5PFbRwRJrOOQDlMra63kpmnbLyU0GxAKCCL4d-ZlhN50HdtSPn=s0)

Dimensions for size and padding when icons are absent

![Diagram showing layout values and paddings for outlined text fields with leading and trailing icons. ](https://lh3.googleusercontent.com/hG_Z6Lx5Jfmhqu7Rnds8d_Ia4DGHtlVW1oCZbwwqD29FtoXf2_g24bzr81cvy3i7nQxSxDzTXYqKrZ4kKSRIB8yz4QSOK1wDfR1jy2psSypxyQ=s0)

Icon dimensions and padding values

![A diagram showing layout values and paddings for supporting text, and supporting text in combination with a character count. ](https://lh3.googleusercontent.com/QbiBv3lVHm9nL8hoQllo5jKgQ6AA37Ngmcd3R0DuB37MAANtap_k0woqbUvLxZJqDgPznP0tIBzy1o0GTKPCp9Omo-StlisHHInPTWMcl9vN=s0)

Dimensions for size and padding, including character totals and helper text

| Attribute                                             | Value               |
| ----------------------------------------------------- | ------------------- |
| Default container height                              | 56dp                |
| Label alignment (unpopulated)                         | Vertically centered |
| Top/bottom padding                                    | 8dp                 |
| Left/right padding without icons                      | 16dp                |
| Left/right padding with icons                         | 12dp                |
| Icon alignment                                        | Vertically centered |
| Padding between icons and text                        | 16dp                |
| Supporting text and character counter top padding     | 4dp                 |
| Padding between supporting text and character counter | 16dp                |
| Target size                                           | 56dp                |

### Filled text field configurations

![Side by side view of filled text fields in different configurations.](https://lh3.googleusercontent.com/KpOprJPDbuBUSURPtov109LS7MrNCFY0Ek20qjx5tGAzycWbhUb1YSwjT7Bc7KEu3_7woFXY5msSf47VLtW_WDLOBO-g298eC7JmWKfvuXNOGQ=s0)

1. Supporting text
2. Trailing icon
3. Leading icon
4. Leading and trailing icons
5. Prefix
6. Suffix
7. Multi-line text field

## Outlined text field

<!-- sources: specs (single-source) -->

![Diagram of an outlined text field indicating the 9 parts of its anatomy](https://lh3.googleusercontent.com/juT_ZbiIpoR4u-rL6ab7C0pqjMMp9nEOCEx43GdSNJ0jPkt4RAwIeOy3k047QwD4VLaHhkG4Xc7ZW5tN_AjXfY75D7vByomGUGoz5Y9JfBxyTQ=s0)

1. Enabled container outline
2. Leading icon (optional)
3. Label text in empty field
4. Label text in populated field
5. Trailing icon (optional)
6. Focused container outline
7. Caret
8. Input text
9. Supporting text (optional)

### Outlined text field color

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

![Diagram of an outlined text field indicating its color mappings ](https://lh3.googleusercontent.com/QRrrzuYpe5zpPsCu6AbhllIu1DaJBehUTcv2cIVtd6O7bLdl-ZuUnukzJePt9Y4_-szZKPRj8u0vgwnRAsGDeXih4qprDvoIvyh1_ST_UQUM=s0)

1. Outline
2. On surface variant
3. On surface variant
4. Primary
5. On surface variant
6. Primary
7. Primary
8. On surface
9. On surface variant

### Outlined text field states

To convey the current condition of an interactive element or component, visual representations called states are employed. [Read further on interaction states](https://m3.material.io/m3/pages/interaction-states/overview)

![Side by side view of empty and populated outlined text fields across different states, showing the differences between enabled, focused, hovered, and disabled. ](https://lh3.googleusercontent.com/7ChV4X-ZSeY8_BCyeu3u3qdlGOmI9fGOOM00iO7V4hK0Ci3rwp_hy9EoMRpsX5t-SnO-nesLg-wBoom_2uX0Ix15ZtmzEQJZFf1ufQaSCWY=s0)

1. Enabled (empty)
2. Focused (empty)
3. Hovered (empty)
4. Disabled (empty)
5. Enabled (populated)
6. Focused (populated)
7. Hovered (populated)
8. Disabled (populated)

### Outlined text field error states

Visual cues called error states signal the condition of an interactive element or component. Guidance for resolving the issue may be provided via an error message. Such messages appear as supporting text underneath the text field until the problem is corrected.

![Side by side view of empty and populated filled text fields across different error states, showing the differences between enabled, focused, hovered. ](https://lh3.googleusercontent.com/JzpL2KJVz10gQRdqaY43CbT_rimzZySTQc-l3ZSUVIdVIYgAXeOvtbuBqIpR3MUIV7uGKVPnHPzTZ8N0SMaRGCeKf7dpiLc4AhE9kxWWdLYp=s0)

1. Enabled (empty)
2. Focused (empty)
3. Hovered (empty)
4. Enabled (populated)
5. Focused (populated)
6. Hovered (populated)

### Outlined text field measurements

![A diagram showing layout values and paddings for outlined text fields without icons. ](https://lh3.googleusercontent.com/fbPahcRVZOrZP4b6Iro8dbT09lSK22S5Fy_Pi_z0Kjiqd_11BD-7MOoRsO3qcXo5x--D8HprVru2ChlRr2BSl-OxHPE5TqKZaVVsMXXD7tJz=s0)

Dimensions for size and padding when icons are absent

![A diagram showing layout values and paddings for outlined text fields with leading and trailing icons. ](https://lh3.googleusercontent.com/IPC3bKvB5geLDysQJQQsC4IYzNggiZUaqGguykwiwZvUKkNbtAH4_QXRM2MRS3kK04txiDciUgwDAPqLOfunUBEFJBw3lyXuoJPln5nweeyo=s0)

Icon dimensions and padding values

![A diagram showing layout values and paddings for supporting text, and supporting text in combination with a character count. ](https://lh3.googleusercontent.com/_JjJwZsUzwXoqZBtCVcypOsMMq3BPaHVC11s604XWSrXVgPsm5_Jd2mFcMk0lbxVFr2XZSOrtwQeGZAytx0F6sDF42Dz15nNf0_vLAbNBLI=s0)

Dimensions for size and padding, including character totals and helper text

| Attribute                                             | Value               |
| ----------------------------------------------------- | ------------------- |
| Container height                                      | 56dp                |
| Left/right padding without icons                      | 16dp                |
| Left/right padding with icons                         | 12dp                |
| Padding between icons and text                        | 16dp                |
| Icon alignment                                        | Vertically centered |
| Supporting text and character counter top padding     | 4dp                 |
| Padding between supporting text and character counter | 16dp                |
| Label alignment                                       | Vertically centered |
| Left/right padding populated label text               | 4dp                 |
| Target size                                           | 56dp                |

### Outlined text field configurations

![A side by side view of outlined text fields in different configurations.](https://lh3.googleusercontent.com/-FpsbRTgumDQyTLpD4LAvrmPPGOU5CXnJFFxPPHNWfN6Fml9KUbuwsV-Uzz7EWlfTKXjfUnGqwv0l1HqTXO7EcMtHgY2BEkZ-XLYOYew_7Nn=s0)

1. Supporting text
2. Trailing icon
3. Leading icon
4. Leading and trailing icons
5. Prefix
6. Suffix
7. Multi-line text field

## Responsive

<!-- sources: guidelines (single-source) -->

Use adaptable container sizes for text fields when layouts change for various breakpoints and bigger screens. To improve readability as layouts grow, define max and min limits for padding, margins, and container dimensions so typography can shift.

![UI for creating a new album in a side by side view on mobile and tablet. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32c2h0-Full%20to%20max%20-%201P.png?alt=media)

Text fields may occupy the entire screen width on compact breakpoints. On expanded and medium breakpoints, they ought to be limited by containers or flexible margins.

Prevent the use of static typography properties and margins when text fields grow within fluid layouts. Doing so might result in text fields that are excessively long.

As an illustration, text fields must avoid stretching across the entire width on a large screen.

![Tablet UI with text fields spanning the complete width of the screen. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32d5ny-responsive-layout-dont.png?alt=media)

✗ **Don’t:** Avoid applying static text field margins when using large devices. A large screen should not be filled entirely by the width of text fields.

### Density

Users can more easily review and interact with extensive data using dense text fields.

![Tablet UI with desne text field as part of event creation form. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32dfqc-31.png?alt=media)

Text fields in a dense form

#### **Avoid applying density by default**

Avoid using density for text fields initially. Doing so reduces their touch areas to less than the suggested 48x48 CSS pixels. Rather, offer users an option for increased density, such as picking a more compact layout or adjusting the theme.

Maintain a minimum size of 48x48 CSS pixels for every target used to toggle this density setting, so that it remains simple to undo.

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Capabilities for the user include:

- Use assistive technology to find and focus on a text field
- Enter data within the text field
- Comprehend error messages and supporting text provided
- Locate and click on interactive icons

### Interaction & style

Both outlined and filled text fields utilize containers that work identically. Visual signals for interaction are clarified through adjustments to stroke thickness and color.

![2 filled text fields in enabled empty state and in focused populated state have visual cues to identify their state.](https://lh3.googleusercontent.com/ueFOTTaBZqSJw0sLrnS0-JLzMtDWg-4J7Ot0sn6SkEiXvbCZ7l3OFYNhv1NlzBfKYVD7RzDXuo_ySEsBH7IEiBF_TnqAr16URqNt5-uWfmU=s0)

Text fields that are filled

![2 outlined text fields in enabled empty state and in focused populated state have visual cues to identify their state.](https://lh3.googleusercontent.com/0s1xBLUmS9DAStbieTHQwGKQq42pyoUiZdSTjlczK97CYRbrKPV58n7m02pcCtSY4XlgiRyv3WRHfZuF7_cSq9SF8pX2uoUNW3zTzU-nQkFp=s0)

Text fields with outlines

By establishing a difference between the text field and nearby elements, containers make text fields easier to find. Outlined text fields may enhance how fields are perceived in certain situations, provided there is a contrast ratio of 3:1 or more between the background and the container outline.

![An outlined text field with label text that passes the minimum contrast of 3:1.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32k7wf-3.png?alt=media)

✓ **Do:** Ensure a contrast ratio of at least 3:1 exists between the background and the container outline

![An outlined text field with label text fails the minimum 3:1 contrast.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32kef6-4.png?alt=media)

✗ **Don’t:** Avoid selecting colors failing to meet the 3:1 minimum contrast of Material

### Keyboard navigation

| Keys | Actions                                      |
| ---- | -------------------------------------------- |
| Tab  | The (non-disabled) text field receives focus |

### Labeling elements

When UI text is properly connected, tools for assistance (like a screenreader) announce the UI text and then the role of the component. For a text field, its accessibility label matches the text field label.

![The text field  and accessibility label both read “Email.” The role is “textbox.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32ks8b-5.png?alt=media)

The UI text must be part of a text field’s label

An accessibility label explains the purpose of interactive trailing icons when they are used in text fields.

Consider a case where a password remains concealed; the view icon's label reads "Show password," but it changes to "Hide password" once the password appears. If an icon lacks a functional purpose, such as an error icon, its label is "Error."

![The trailing icon’s accessibility label “Show Password.” The role is “Button.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32l5y8-6.png?alt=media)

If the field's trailing icon serves as a button, use the label to describe its purpose and the role to identify the component type.

Symbols or abbreviations are offered by text field suffixes and prefixes to assist users in inputting accurate data. A distinct id attribute is required for the accessibility label of a suffix or prefix, such as using the currency name for a prefix currency symbol.

![Text field accessibility labels “UI text” are “Euro” for a currency prefix and “At gmail dot com” for the email address suffix.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32leg0-7.png?alt=media)

A form that has fields featuring a currency prefix as well as an email address suffix

The role receives the "alert" attribute and the text label displays the error message during an error.

When a text field shows error text as well as supporting text, the label must present the supporting text before the error text.

![The text field accessibility labels is: UI text “Not a valid ZIP code.” The role is “Alert.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32lojq-8.png?alt=media)

For accessibility labels, an “alert” role must be assigned to error messages in a Text field

To explain how many characters a text field accepts, the character counter uses an accessibility label.

![A character counter's accessibility label  reads: UI text (“Character count, 5/20”)](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32m4pa-9.png?alt=media)

Inside the label, the name for the character counter that stays should be “character count”

Its accessibility label also utilizes the string shown as supporting text.

![The accessibility label uses the supporting text. It reads: UI text (“Please use the company email address”). Role [No role].](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32meu7-10.png?alt=media)

An accessibility label must be provided for the supporting text of a Text field

Place an asterisk after the text field label to show that input is mandatory. Ensure the accessibility label also contains the asterisk.

![Accessibility label reads: UI text (“Username*”).  The role is “Textbox.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32mlzg-11.png?alt=media)

Any auxiliary text must be part of the accessibility label for a required text field

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Color: Updated color associations and support for dynamic color

![A filled and outlined text field with M3 color mappings.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx2u3e4d-2.png?alt=media)

Updated color mappings are used for Text fields
