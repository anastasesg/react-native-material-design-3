---
name: time-pickers
category: components
stage: composed
prose: rewritten in new words by a local model; the rewrites are in time-pickers.rewrites.json
sources:
  - page: components/time-pickers/overview.md
    url: https://m3.material.io/components/time-pickers/overview
    lastmod: 2026-11-17
  - page: components/time-pickers/guidelines.md
    url: https://m3.material.io/components/time-pickers/guidelines
    lastmod: 2026-11-17
  - page: components/time-pickers/specs.md
    url: https://m3.material.io/components/time-pickers/specs
    lastmod: 2026-11-17
  - page: components/time-pickers/accessibility.md
    url: https://m3.material.io/components/time-pickers/accessibility
    lastmod: 2026-11-17
---

# Time pickers

Sources: [Overview](https://m3.material.io/components/time-pickers/overview) · [Guidelines](https://m3.material.io/components/time-pickers/guidelines) · [Specs](https://m3.material.io/components/time-pickers/specs) · [Accessibility](https://m3.material.io/components/time-pickers/accessibility)

Contents:

- Overview
- Expressive variants
- Baseline variants
- Availability & resources
- M3 Expressive update
- Anatomy
- Usage
- Customization
- Configurations
- Placement
- Behavior
- Measurements
- Baseline
- Color
- Tokens
- Interaction states
- Responsive
- Accessibility
- Navigation
- M2 to M3 differences

## Overview

<!-- sources: overview, guidelines, specs, accessibility (multi-source) -->

Users can choose and define a particular time using Time pickers

- Modals, lists, sheets, or pages can all host time pickers
- Provide **input pickers** for typing, while **dial pickers** suit modals and **scroll pickers** work inline
- Support vertical or horizontal layouts, as well as 24-hour and 12-hour formats
- Limit usage to picking minutes and hours
- Ensure mobile device users can select time without difficulty

![A scroll time picker, with the ability to select day of the week, next to a 12-hour dial time picker.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmugz32pr-01.png?alt=media)

Various input methods allow access to time selection, which may be combined with a day of the week.

![Full-scale presentation of three time picker variants: scroll, input, and dial.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmurj5247-01.png?alt=media)

1. Scroll time picker
2. Input time picker
3. Dial input picker

## Expressive variants

<!-- sources: specs (single-source) -->

The expressive update introduced the scroll time picker. Visuals for the dial and input time pickers were refreshed.

![Three expressive variants: scroll, input, and dial time pickers.](https://lh3.googleusercontent.com/5O5_jBMYyjbwAhqegI6YjI_BoZfv4fjK5zcB0RgJyASnE12T4HmAtoN2m1g6XRWS8ylN_TwTfcjcvEXiMMHunqNbmGkkieWPu-oAkdJNcX2a=s0)

1. Scroll time picker
2. Input time picker
3. Dial time picker

## Baseline variants

<!-- sources: specs (single-source) -->

It is no longer advised to use baseline variants for the dial time picker and input time picker. [View baseline time picker specs](https://m3.material.io/m3/pages/time-pickers/specs#298a79d2-01ae-42ac-bbf0-ec89cecd7d6e)

![Baseline versions of input and dial time picker.](https://lh3.googleusercontent.com/jleceY4Qt4ejjOMlAJfK8paDociqr-5dQ-CTfzr0nNBNcu1cSRZuJnIb6YCBnzjn-Krh4e7QspZDvElBmYekhGV-jX4m-IhdnCpiuNgXc4kx=s0)

Avoid using baseline time pickers:1. Input time picker2. Dial time picker

| Variant            | M3        | M3 Expressive |
| ------------------ | --------- | ------------- |
| Scroll time picker | --        | Available     |
| Input time picker  | Available | Available     |
| Dial time picker   | Available | Available     |

## Availability & resources

<!-- sources: overview (single-source) -->

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460) | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/TimePickerDialog-class.html) | Available |
|  | [Jetpack Compose](https://developer.android.com/develop/ui/compose/components/time-pickers) | Available |
|  | [Jetpack Compose: Expressive](https://developer.android.com/reference/kotlin/androidx/compose/material3/VibrantTimePickerDialog.composable) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/TimePicker.md) | Available |
|  | Android Views (MDC-Android): Expressive | Unavailable |
|  | Web | Unavailable |
|  | Web: Expressive | Unavailable |

## M3 Expressive update

<!-- sources: overview (single-source) -->

All variants received revised color styling and shapes, while the scroll time picker variant was introduced via the expressive update. [Further details about M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

> ★ **Note:** In Jetpack Compose, the Expressive styling is called "vibrant"

**Oct 2026**

Naming and variants

- Introduced the **scroll time picker**
- Refined the **input time picker** and **dial time picker** using more expressive styling

Expressive styles

- Increased contrast for the dial selector and the minute and hour fields
- Distinctive behavior, color, and shape for the PM and AM buttons
- The **select time** label was deleted

![Expressive variants for time picker: scroll, input, and dial.](https://lh3.googleusercontent.com/rY2Q1QNrh2lRO5443KzA34v6gb0wOFboJYE-eW_8neAxzRxlQw1yqUTEexYS2W6V2jrVKC_1QgfdTsmGSrpFXNBbidKCxEgCsbM4B2xx4SUCYw=s0)

Input, dial, and scroll time pickers were modified by the expressive update

## Anatomy

<!-- sources: specs (single-source) -->

### Scroll time picker

![Diagram identifying the 4 elements of a scroll time picker.](https://lh3.googleusercontent.com/mGunN-W1R_HfwPEqnk1NXkcwny2sbZgy9--O8SlOhm3u1zbXUV6jreMuXJOPpg0INf14pJr5U-oDnb6OZLuvbVL_9igdkofUdZBj5WveGjpJ=s0)

1. Scroll field
2. Separator
3. Period selector
4. Input mode toggle

### Input & dial time picker

![Diagram identifying the 13 elements of a dial and input time picker.](https://lh3.googleusercontent.com/romTeX8K3RQ6Zv7xwRLhaMu8mIcXhI4doxw4IxK6V8GHGA_wcZWI90GwX9Vu8R7BUMVuGzUu2owpct5S6i34o8JEG-qrsNz2m33dkKg0SFGqKQ=s0)

1. Scroll field
2. Selected active value
3. Separator
4. Container
5. Toggle label button
6. Period selector label text
7. Clock dial selector center
8. Clock dial selector track
9. Text buttons
10. Icon button
11. Clock dial selector container
12. Clock dial label text
13. Clock dial container

## Usage

<!-- sources: guidelines (single-source) -->

To input a precise time, typically minutes and hours, use time pickers. These may be situated within modal dialogs, menus, side sheets, bottom sheets, or inline with other material. To keep nearby content in view, position time pickers inline whenever it is feasible.

A variety of scenarios can utilize Time pickers, such as:

- Setting an alarm
- Scheduling a meeting
- Choosing a time range

Three types of time pickers exist: **dial**, **input**, and **scroll**.

![Scroll time picker setting an alert with an option for recurring alert and additional fields for day of week and AM or PM.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmukwm4vp-02.png?alt=media)

To configure an alert, a scroll time picker may be placed inline

### Scroll time picker

For choosing time in a condensed format, use the scroll time picker. While it works well on a modal dialog, menu, or sheet, placing it inline with surrounding content is ideal.

Choose **scroll** time pickers over **dial** pickers if you wish for users to view nearby content.

**input** time pickers can be switched to from **Scroll** time pickers.

![Scroll time picker for a 12-hour clock, with AM/PM selector visible.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmukwr3dh-03-VQA.png?alt=media)

An AM/PM selector is shown on this 12-hour clock scroll time picker

### Input time picker

Time is entered via keyboard in the input time picker. It functions like the scroll time picker, supporting modal or inline placement across various surfaces.

To guarantee that entering time is accessible, **dial** and **scroll** time pickers can both switch over to **input** time pickers.

![Input time picker for a 12-hour clock with the hour field active and highlighted and AM/PM selector visible.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmukwux7f-04.png?alt=media)

A 12-hour clock input selector, including an AM/PM selector

### Dial time picker

While dial time pickers offer the highest level of interaction for choosing time, they require the most room and function exclusively within modal dialogs rather than inline.

Do not employ dial time pickers when precise time choices are needed, like milliseconds in a stopwatch application.

**input** time pickers can be switched to from **Dial** time pickers.

![Dial time picker for a 12-hour clock with hour 7 selected.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmukx1dy5-05.png?alt=media)

In the outer ring, digits are displayed exclusively when a 12-hour clock is employed for dial select.

### Toggling to input selector

By utilizing the keyboard icon button, users may switch the input selector between the scroll selector and the dial.

Use a clock icon to return to the dial picker. Use a swipe icon to return to the scroll picker.

[Video: Selecting the keyboard icon switches to direct input. Selecting the dial icon switches back to dial input.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmukx8qrj-Gm3%20-%20Time%20Pickers%20-%20Guidelines%2006%20-IA%20-v01.mp4?alt=media)

### 24-hour time selection

The time picker must automatically adapt for 24-hour time configurations by omitting the PM and AM buttons and incorporating the inner dial. In the dial picker, the outer dial displays 0-11, then the inner dial shows 12-23, and finally the outer dial reverts to 00 for the 24th hour.

![Time picker with scroll input, with the hour field set to 18 and the minute field set to 30.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmukxgdhf-07.png?alt=media)

AM and PM buttons are absent from input time pickers and scroll pickers using a 24-hour format

![Time picker with dial input selecting hour 20. Hours 0–11 use an outer dial, while hours 13–24 use an inner dial.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmukxhknr-08.png?alt=media)

An inner dial is present in the 24-hour dial time picker, which lacks buttons for PM and AM.

### Alternate time selection components

Employ time pickers solely for scenarios where any minute is selectable. For selections limited to specific intervals or predefined times, a more compact element such as a combo box , menu , or button group might be better.

![Button groups listing multiple reservation times, with some missing.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmukxojjq-09-do.png?alt=media)

✓ **Do:** Employ button groups if specific choices for time cannot be selected

![A calendar app showing multiple times for a meeting, in 15-minute increments.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmukxqalv-10-do.png?alt=media)

✓ **Do:** Opt for combo boxes or menus if a range includes a small number of time choices

## Customization

<!-- sources: guidelines (single-source) -->

### Text & containers

To create more emotive time selection interfaces, you can modify Typography by rounding, narrowing, or stretching the characters.

Ensure scroll field heights are increased when applying larger or narrower typography, making sure nearby choices remain at least half-visible.

![Scroll time picker with large, bold, and narrow numerals.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmukxv7vt-11.png?alt=media)

Modify the height of the scroll field container as typography size grows

### Color

Ensure that the contrast ratio needed for the scroll field background is preserved by both inactive and active values during color customization.

![Scroll time picker with custom colors applied.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmukxzmuq-12.png?alt=media)

Ensure the scroll field and numerals have adequate contrast while you adjust colors

### Container (modal)

A time picker container must remain seen while inside a modal dialog, positioned over a scrim and other screen elements.

When placed alongside other elements, the container is typically unnecessary.

![2 input time pickers, with and without containers.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmuky2avc-13.png?alt=media)

1. A time picker input in a modal (using a container)
2. An inline time picker input (lacking a container)

### Input toggle button

To switch between a scroll or dial time picker and an input time picker, an icon button is required.

Ensure a toggle is located close by if the integrated toggle is not utilized.

![Cropped portion of dial selector without keyboard icon, removing path to input selector.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmuky4v6z-14-dont.png?alt=media)

✗ **Don’t:** Unless you offer an alternative method for toggling, avoid deleting the integrated toggle button found in scroll time pickers or dial components.

## Configurations

<!-- sources: specs (single-source) -->

### Behavior: Inline or modal

You may put expressive scroll and input time pickers within the page flow. Only a modal can host baseline input time pickers.

#### Scroll time picker

![Inline and modal scroll time pickers. Modal has text buttons for OK and Cancel.](https://lh3.googleusercontent.com/WJMUtvDzRttZHlsSFhk85iQLuQWdrp_24I8g0DCi3RUSmqumdd9uuAXuWPGmbr7Iz9rTAr7pLq1CB-m_pqLchn1Wog43PlPIvcqsHmTJyEGX_w=s0)

1. Inline
2. Modal

#### Input time picker

![Inline and modal input time pickers. Modal has text buttons for OK and Cancel.](https://lh3.googleusercontent.com/STmWmsa55hBHGqvS6bchEfAQWuHWllT9UApDloKKZ6xU5K4_jDKYV13ZpZEyu3W2u8UQbp6Dn_mVFqQAVVZtV3su8jncqhXHWmOeeHZ4tbq9rA=s0)

1. Inline
2. Modal

#### Dial orientation: horizontal or vertical

![Comparing vertical and horizontal dial time pickers.](https://lh3.googleusercontent.com/BpALszuJPzlM_TJzeYUJboIdjVDUL6IMOZgNpM1yoC791jkvVlt8toDLJcqKoLIoSPdN7HOQAG_Y3KMvocwhL3rIVFSelwVckNDlS8z0b3jP5Q=s0)

1. Vertical layout (default on mobile)
2. Horizontal layout

#### Time length: 12-hour or 24-hour

Because they lack AM or PM buttons, 24-hour time pickers occupy less width in modal mode. For dial time pickers, the outer dial represents 0 to 11, while the inner dial covers 12 to 23.

##### Scroll time picker

![2 24-hour scroll time pickers with vertical and horizontal layouts.](https://lh3.googleusercontent.com/jToJFGNTxBNJQS2dJpv6dFsId5XhK4PG7H97HK9WWBndUy__rWgrLJzh3N8hGOk63H3xIoWjPuigVvUVybKmC-8uBQ1VjREO5rONaFK5G2tZ=s0)

1. Inline
2. Modal

##### Dial time picker

![2 24-hour dial time pickers with vertical and horizontal layouts.](https://lh3.googleusercontent.com/ssXWi08YaBOrEFHSLVGa6Nh0SfHwDjhH8BScMhkvpgY_5Srv1v3OBl-sSEstiipdrb1zd9SzP060js7miFm_avgZjS-00boEKa_sOZB5uHpr=s0)

1. A vertical arrangement for the 24h dial (the mobile standard)
2. A horizontal arrangement for the 24h dial

##### Input time picker

![12-hour and 24-hour input time pickers.](https://lh3.googleusercontent.com/76uCVNZ-yvVdbni8G3jiBdCXvDEXU_CHyK8no2pUUgFp4tt24rpAVK3afPvLsPjAKQk5G1m60dYGBoag74cS3fpJ2BL8pHxVBuG4LjWEGsWN=s0)

1. Inline
2. Modal

| Category | Configuration | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Behavior | Inline | Available (input only) | Available (input & scroll only) |
|  | Modal | Available | Available |
| Time length | 12-hour, 24-hour | Available | Available |
| Dial orientation | Horizontal, vertical | Available | Available |

Both baseline and expressive styles share identical horizontal and vertical orientations for the dial time picker.

#### 24-hour dial time picker

![2 24-hour baseline time picker dials with vertical and horizontal layouts.](https://lh3.googleusercontent.com/QxMO9mq0HWSUN4lz5cLLKynPOOfMXLSZ-lFivXnf9VKP1p6_NbtDP_0eWwKroJz37FikHb3YRzjAJkFr45i-xi_Gm8mURfpzFfHONUir68hf=s0)

1. A vertical arrangement for the 24h dial (the mobile standard)
2. A horizontal arrangement for the 24h dial

#### 12-hour and 24-hour input time pickers

![Compare 12-hour and 24-hour baseline time picker inputs.](https://lh3.googleusercontent.com/O9BGM2tjMTG7Y3o0r2ygUgcLBu-bln0_cXa1dBn_90ea9l73cmURsfh-Je_h2X1rKbdNWRPoY_s5fuvxwDWIDLzuW2aCij2p7QEsz9DKyRrNjA=s0)

1. 12h input
2. 24h input

### Anatomy

#### Input time picker

![Diagram identifying the 10 elements of a baseline input time picker.](https://lh3.googleusercontent.com/RjYIGw6cRdDIJb6Mb40bqPM1QP88IeYtrW9cEHJEhhjg1wvMFRWMccQFGJ-UCmG6Agi7vcxa0foo7JY0TwYiqDYurGiTp4tlR1STwgwYc5xD=s0)

1. Headline
2. Time input field separator
3. Container
4. Period selector container
5. Period selector label text
6. Text buttons
7. Icon button
8. Time input field supporting text
9. Time input field label text
10. Time input field container

#### Dial time picker

![Diagram identifying the 14 elements of a baseline dial time picker.](https://lh3.googleusercontent.com/zXTGkqWN_mEhaZLaPRRKvWOoGg66XNi3MCCGv8wha8q0cLz7XOkr5Arkr0nDcHGeEjlxNumHBlLtnwC0WFf6SP-w3glfxhcHgTtFv0H4Gno=s0)

1. Headline
2. Time selector separator
3. Container
4. Period selector container
5. Period selector label text
6. Clock dial selector center
7. Clock dial selector track
8. Text buttons
9. Icon button
10. Clock dial selector container
11. Clock dial label text
12. Clock dial container
13. Time selector label text
14. Time selector container

### Color

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

#### Input time picker color

![Side-by-side light and dark diagrams indicating the 13 different color elements of a time picker input.](https://lh3.googleusercontent.com/UPw8Js0HoKe8mQgWKipCfJqg6XAuzOe_mvbr30vGpmyqt3mD108J1O50ZZnF7CzXanVt4T3uD09YN_dDVfoLsGd08G-fWqzF_EyNrf7WAGg=s0)

1. On surface variant
2. On surface
3. Surface container highest
4. On surface
5. Tertiary container
6. On tertiary container
7. Surface container high
8. Outline
9. On surface
10. Primary
11. On surface variant
12. On primary container
13. Primary container

#### Dial time picker color

![Side-by-side light and dark diagrams identifying the 17 different color elements of a baseline dial time picker.](https://lh3.googleusercontent.com/dyKvb_HaJcV9UPA1_MMOR4YdtAAqXkz4F1A9yRt_QyE2g4IqHnmqHTeRvBBM_CMMUT8GyYVBNZvjdqz8loXrx7MkfhBHdWc1oO9cX0xqh6I=s0)

1. On surface variant
2. On surface
3. Surface container highest
4. On surface
5. Tertiary container
6. On tertiary container
7. Surface container high
8. Outline
9. On surface
10. Primary
11. On primary
12. Primary
13. On surface variant
14. On surface
15. Surface container highest
16. On primary container
17. Primary container

### States

![Digram showing the 4 interactive states of a time picker, in both light theme and dark theme.](https://lh3.googleusercontent.com/i62EOAkNAgKofejbz6lkGcfbhUl6N_Huq5YfdV25H5Z8VMTT0wX4-C-7Xgxl-4Su05-TZGPv0EJnQ50bovPx_cMRIssZPhy3ZkewNVPad9Y=s0)

1. Enabled
2. Hover
3. Focus
4. Pressed

Refer to the preceding token module for [details on states](https://m3.material.io/m3/pages/time-pickers/specs#2ccd9809-9246-4667-85fa-7747f4ac7349).

### Measurements

#### Input time picker

![Diagram of time picker input measurements.](https://lh3.googleusercontent.com/kAbzSccQxzDU206rinW0mU_g75e-Zw1eTuFXbCZfOiU8r-OcgU5oMPybtF4BAsRc8_bKRK2LZfUxxsdonJGRVzqIS1GZBHr_FOt3hNIPeE21sg=s0)

Dimensions for size and input padding of the Time picker

| Element                    | Attribute | Value   |
| -------------------------- | --------- | ------- |
| Container                  | Width     | Dynamic |
| Height                     | Dynamic   |         |
| Headline alignment         | Left      |         |
| Top/bottom padding         | 24dp      |         |
| Left/right padding         | 24dp      |         |
| Time input field container | Width     | 96dp    |
| Height                     | 72dp      |         |
| Period selector container  | Width     | 52dp    |
| Height                     | 72dp      |         |

#### Dial time picker (vertical)

![Diagram of baseline vertical dial time picker measurements.](https://lh3.googleusercontent.com/7RPhsaMgtMBeehu4YuzF7eUx2q-xldVsKiR3gWjQzKQALyLGACbutgDjTP3MymSldwHvAZ2kgtwbNgs5a-J2bR9G50GLe-V952kIIs7pdBT2fA=s0)

Dimensions for size and padding of the vertical dial time picker

| Element                    | Attribute               | Value   |
| -------------------------- | ----------------------- | ------- |
| Container                  | Width                   | Dynamic |
| Height                     | Dynamic                 |         |
| Headline alignment         | Left                    |         |
| Top/bottom padding         | 24dp                    |         |
| Left/right padding         | 24dp                    |         |
| Time selector container    | Width                   | 96dp    |
| Width (24h vertical)       | 114dp                   |         |
| Height                     | 80dp                    |         |
| Period selector container  | Width (vertical layout) | 52dp    |
| Height (vertical layout)   | 80dp                    |         |
| Width (horizontal layout)  | 216dp                   |         |
| Height (horizontal layout) | 38dp                    |         |
| Clock dial container       | Size                    | 256dp   |
| Clock dial selector handle | Size                    | 48dp    |
| Clock dial selector center | Size                    | 8dp     |
| Clock dial selector track  | Width                   | 2dp     |

#### Dial time picker (horizontal)

![Diagram of baseline horizontal dial time picker measurements.](https://lh3.googleusercontent.com/uzLUzr8NJrf-HvAgePPxCVpIDcsrAfcfvBwQ1pwjaXCsT5tj6yiTy_eZ2WH5YHNeCa0aWG8v2PtzBRz3CrWYOQzTbwuY27rGtfGjOdrRSX-H=s0)

Dimensions for size and padding of the Horizontal dial time picker

| Element                    | Attribute               | Value   |
| -------------------------- | ----------------------- | ------- |
| Container                  | Width                   | Dynamic |
| Height                     | Dynamic                 |         |
| Headline alignment         | Left                    |         |
| Top/bottom padding         | 24dp                    |         |
| Left/right padding         | 24dp                    |         |
| Time selector container    | Width                   | 96dp    |
| Width (24h vertical)       | 114dp                   |         |
| Height                     | 80dp                    |         |
| Period selector container  | Width (vertical layout) | 52dp    |
| Height (vertical layout)   | 80dp                    |         |
| Width (horizontal layout)  | 216dp                   |         |
| Height (horizontal layout) | 38dp                    |         |
| Clock dial container       | Size                    | 256dp   |
| Clock dial selector handle | Size                    | 48dp    |
| Clock dial selector center | Size                    | 8dp     |
| Clock dial selector track  | Width                   | 2dp     |

## Placement

<!-- sources: guidelines (single-source) -->

### Inline

Avoid using a modal dialog for time pickers if you can put them inline with content instead. Doing this allows users to more easily check other page information while they decide.

[Video: Inline time pickers can be shown and hidden to preserve space when not in use](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmukygx94-Gm3%20-%20Time%20Pickers%20-%20Guidelines%2016%20-IA%20-v02.mp4?alt=media)

### Menus

For touch devices, a scroll time picker within a menu is a suggested alternative if inline placement is not possible.

[Video: If inline layout is not possible, use a menu to fully display the time picker](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmukyl4kd-GM3%20-%20Time%20Pickers%20-%20Guidelines%2017%20-%20IA%20-%20v01.mp4?alt=media)

### Modals

A scrim can underlie modal dialogs containing Time pickers. Such modals ought to be employed infrequently, specifically if the UI lacks space for additional components.

Modals are the sole location where dial time pickers can be used.

![A modal showing input time picker above a UI filled with fields for event details.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmukyo1bf-17.png?alt=media)

While they can conserve room within a crowded UI, Modals prevent any other activity while they are open.

## Behavior

<!-- sources: guidelines (single-source) -->

### Scroll time pickers

Pick a time value by swiping the scroll fields. Once let go, values snap into place.

To move to the dormant value, press it either above or below.

Switching to an input time picker is done via the keyboard icon.

[Video: The scroll time picker supports both scrolling and direct input](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmul1fz56-GM3%20-%20Time%20Picker%20-%20Guidelines%2019%20-%20IA%20-%20v01.mp4?alt=media)

### Dial time pickers

The hour field is active initially upon opening the dial time picker. After the dial is used to pick an hour, the minutes field becomes active for selecting minutes via the dial.

Picking any field triggers the reactivation of its linked dial for choosing a different option.

Switching to an input time picker is done via the keyboard icon.

[Video: The dial time picker supports both direct and dial input](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmul1ikkm-GMe-%20Time%20Pickers%20-%20Guidelines%2021%20-%20IA%20-v02.mp4?alt=media)

### Input time picker

Click a text field to enable keyboard typing and enter a time value.

An error color scheme must highlight the incorrect field, with error messages displayed underneath the time picker.

![Input time picker with swiping icon to access scroll selector.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmul1msdq-22-VQA.png?alt=media)

Using the swipe icon, the input selector can change into a scroll selector

### Modals & motion

Time pickers employ [appearing and disappearing transitions](https://m3.material.io/m3/pages/dialogs/guidelines#71058dbd-d228-4cd5-95e6-eb39761f4c29) like those of dialogs when they are shown in a modal.

Selecting the **OK** button validates the choice and shuts the modal. The modal closes and discards modifications when the **Cancel** button is pressed or the scrim is touched.

[Video: OK or Cancel closes the modal](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmul1scnh-GM3-%20Time%20Pickers%20-%20Guidelines%2023%20-%20IA-%20v02.mp4?alt=media)

## Measurements

<!-- sources: specs (single-source) -->

### Inline time picker (input & scroll)

![Diagram of scroll time picker measurements.](https://lh3.googleusercontent.com/vg3dkSOy9rvUAC_iJXjMhHe5_IhLFwbbTgDFPbUjaXl3l2NoFLKS7uV8EOa_deO3Cr-_xW3qswHKS6QbGw0vH5o4L81V5xkQWW0J9vYDvWM=s0)

Dimensions for size and padding of the scroll time picker

### Modal time picker (input & scroll)

![Diagram of input time picker measurements.](https://lh3.googleusercontent.com/iwmHRH_xoTMazmYovn6eAyvCabFEaslEBOmeUxzyjQoy7ZG38U4puvDJ44lJinSaZMbu6WNM-iE3HaND7jzOx4xX0fnmXs1IDZMfKEBPiXyB=s0)

Dimensions and padding for the time picker input

### Dial time picker (vertical)

![Diagram of vertical dial time picker measurements.](https://lh3.googleusercontent.com/9-qN0p20APU2HxNu1_xxG9JeIh6lSsAXNd8cTZzhrFeAvGG7aXaXftpBzZA10BB558xG173sl1iZF8Me7b-ZMNHpNpg35FFwvSBtHwzvlQYW=s0)

Dimensions for size and padding of the vertical dial time picker

### Dial time picker (horizontal)

![Diagram of horizontal dial time picker measurements.](https://lh3.googleusercontent.com/loyIzSBx82pKgfc34MVqDHExnLo6KtgRT36pwjCoumk3wgDOp3oaXYtbBdgS5huMT2EHRLEqSwksMVAoG6GKHsZY7VYqJI_BPqKweklmfwo=s0)

Dimensions for size and padding of the Horizontal dial time picker

## Baseline

<!-- sources: specs (single-source) -->

### Tokens & specs

Use the menu of the table to pick a token set for display. For the time picker, baseline token sets are split between input and dial sets. [Read more on design tokens](https://m3.material.io/m3/pages/design-tokens)

#### Time picker - Input

**Enabled / Container**

| Name | Token | Value |
| --- | --- | --- |
| Time input container color | md.comp.time-input.container.color | md.sys.color.surface-container-high |
| Time input container elevation | md.comp.time-input.container.elevation | md.sys.elevation.level3 |
| Time input surface tint layer color | md.comp.time-input.surface-tint-layer.color | md.sys.color.surface-tint |
| Time input container shape | md.comp.time-input.container.shape | md.sys.shape.corner.extra-large |
| Time input time input field container color | md.comp.time-input.time-input-field.container.color | md.sys.color.surface-container-highest |
| Time input time input field container shape | md.comp.time-input.time-input-field.container.shape | md.sys.shape.corner.small |
| Time input period selector selected container color | md.comp.time-input.period-selector.selected.container.color | md.sys.color.tertiary-container |
| Time input period selector container shape | md.comp.time-input.period-selector.container.shape | md.sys.shape.corner.small |
| Time input period selector outline color | md.comp.time-input.period-selector.outline.color | md.sys.color.outline |
| Time input period selector outline width | md.comp.time-input.period-selector.outline.width | 1dp |
| Time input time input field container width | md.comp.time-input.time-input-field.container.width | 96dp |
| Time input time input field container height | md.comp.time-input.time-input-field.container.height | 72dp |
| Time input period selector container width | md.comp.time-input.period-selector.container.width | 52dp |
| Time input period selector container height | md.comp.time-input.period-selector.container.height | 72dp |

**Enabled / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Time input time input field label text color | md.comp.time-input.time-input-field.label-text.color | md.sys.color.on-surface |
| Time input time input field label text font | md.comp.time-input.time-input-field.label-text.font | md.sys.typescale.display-medium.font |
| Time input time input field label text line height | md.comp.time-input.time-input-field.label-text.line-height | md.sys.typescale.display-medium.line-height |
| Time input time input field label text size | md.comp.time-input.time-input-field.label-text.size | md.sys.typescale.display-medium.size |
| Time input time input field label text weight | md.comp.time-input.time-input-field.label-text.weight | md.sys.typescale.display-medium.weight |
| Time input time input field label text tracking | md.comp.time-input.time-input-field.label-text.tracking | md.sys.typescale.display-medium.tracking |
| Time input time input field label text type | md.comp.time-input.time-input-field.label-text.type | Aa |
| Time input period selector selected label text color | md.comp.time-input.period-selector.selected.label-text.color | md.sys.color.on-tertiary-container |
| Time input period selector unselected label text color | md.comp.time-input.period-selector.unselected.label-text.color | md.sys.color.on-surface-variant |
| Time input period selector label text font | md.comp.time-input.period-selector.label-text.font | md.sys.typescale.title-medium.font |
| Time input period selector label text line height | md.comp.time-input.period-selector.label-text.line-height | md.sys.typescale.title-medium.line-height |
| Time input period selector label text size | md.comp.time-input.period-selector.label-text.size | md.sys.typescale.title-medium.size |
| Time input period selector label text weight | md.comp.time-input.period-selector.label-text.weight | md.sys.typescale.title-medium.weight |
| Time input period selector label text tracking | md.comp.time-input.period-selector.label-text.tracking | md.sys.typescale.title-medium.tracking |
| Type style | md.comp.time-input.period-selector.label-text.type | Aa |

**Enabled / Headline**

| Name | Token | Value |
| --- | --- | --- |
| Time input headline color | md.comp.time-input.headline.color | md.sys.color.on-surface-variant |
| Time input headline font | md.comp.time-input.headline.font | md.sys.typescale.label-medium.font |
| Time input headline line height | md.comp.time-input.headline.line-height | md.sys.typescale.label-medium.line-height |
| Time input headline size | md.comp.time-input.headline.size | md.sys.typescale.label-medium.size |
| Time input headline weight | md.comp.time-input.headline.weight | md.sys.typescale.label-medium.weight |
| Time input headline tracking | md.comp.time-input.headline.tracking | md.sys.typescale.label-medium.tracking |
| Time input headline type | md.comp.time-input.headline.type | Aa |

**Enabled / Supporting text**

| Name | Token | Value |
| --- | --- | --- |
| Time input time input field supporting text color | md.comp.time-input.time-input-field.supporting-text.color | md.sys.color.on-surface-variant |
| Time input time input field supporting text font | md.comp.time-input.time-input-field.supporting-text.font | md.sys.typescale.body-small.font |
| Time input time input field supporting text line height | md.comp.time-input.time-input-field.supporting-text.line-height | md.sys.typescale.body-small.line-height |
| Time input time input field supporting text size | md.comp.time-input.time-input-field.supporting-text.size | md.sys.typescale.body-small.size |
| Time input time input field supporting text weight | md.comp.time-input.time-input-field.supporting-text.weight | md.sys.typescale.body-small.weight |
| Time input time input field supporting text tracking | md.comp.time-input.time-input-field.supporting-text.tracking | md.sys.typescale.body-small.tracking |
| Type style | md.comp.time-input.time-input-field.supporting-text.type | Aa |

**Enabled / Separator**

| Name | Token | Value |
| --- | --- | --- |
| Time input time input field separator color | md.comp.time-input.time-input-field.separator.color | md.sys.color.on-surface |
| Time input time input field separator font | md.comp.time-input.time-input-field.separator.font | md.sys.typescale.display-large.font |
| Time input time input field separator line height | md.comp.time-input.time-input-field.separator.line-height | md.sys.typescale.display-large.line-height |
| Time input time input field separator size | md.comp.time-input.time-input-field.separator.size | md.sys.typescale.display-large.size |
| Time input time input field separator weight | md.comp.time-input.time-input-field.separator.weight | md.sys.typescale.display-large.weight |
| Time input time input field separator tracking | md.comp.time-input.time-input-field.separator.tracking | md.sys.typescale.display-large.tracking |
| Type style | md.comp.time-input.time-input-field.separator.type | Aa |

**Hovered / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Time input time input field hover label text color | md.comp.time-input.time-input-field.hover.label-text.color | md.sys.color.on-surface |
| Time input period selector selected hover label text color | md.comp.time-input.period-selector.selected.hover.label-text.color | md.sys.color.on-tertiary-container |
| Time input period selector unselected hover label text color | md.comp.time-input.period-selector.unselected.hover.label-text.color | md.sys.color.on-surface-variant |

**Hovered / State layer**

| Name | Token | Value |
| --- | --- | --- |
| Time input time input field hover state layer color | md.comp.time-input.time-input-field.hover.state-layer.color | md.sys.color.on-surface |
| Time input time input field hover state layer opacity | md.comp.time-input.time-input-field.hover.state-layer.opacity | md.sys.state.hover.state-layer-opacity |
| Time input period selector selected hover state layer color | md.comp.time-input.period-selector.selected.hover.state-layer.color | md.sys.color.on-tertiary-container |
| Time input period selector unselected hover state layer color | md.comp.time-input.period-selector.unselected.hover.state-layer.color | md.sys.color.on-surface-variant |
| Time input period selector hover state layer opacity | md.comp.time-input.period-selector.hover.state-layer.opacity | md.sys.state.hover.state-layer-opacity |

**Focused / Focus indicator**

| Name | Token | Value |
| --- | --- | --- |
| Time input focus indicator color | md.comp.time-input.focus.indicator.color | md.sys.color.secondary |
| Time input focus indicator thickness | md.comp.time-input.focus.indicator.thickness | md.sys.state.focus-indicator.thickness |
| Time input focus indicator offset | md.comp.time-input.focus.indicator.outline.offset | md.sys.state.focus-indicator.outer-offset |

**Focused / Container**

| Name | Token | Value |
| --- | --- | --- |
| Time input time input field focus container color | md.comp.time-input.time-input-field.focus.container.color | md.sys.color.primary-container |
| Time input time input field focus outline color | md.comp.time-input.time-input-field.focus.outline.color | md.sys.color.primary |
| Time input time input field focus outline width | md.comp.time-input.time-input-field.focus.outline.width | 2dp |

**Focused / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Time input time input field focus label text color | md.comp.time-input.time-input-field.focus.label-text.color | md.sys.color.on-primary-container |
| Time input period selector selected focus label text color | md.comp.time-input.period-selector.selected.focus.label-text.color | md.sys.color.on-tertiary-container |
| Time input period selector unselected focus label text color | md.comp.time-input.period-selector.unselected.focus.label-text.color | md.sys.color.on-surface-variant |

**Focused / State layer**

| Name | Token | Value |
| --- | --- | --- |
| Time input period selector selected focus state layer color | md.comp.time-input.period-selector.selected.focus.state-layer.color | md.sys.color.on-tertiary-container |
| Time input period selector unselected focus state layer color | md.comp.time-input.period-selector.unselected.focus.state-layer.color | md.sys.color.on-surface-variant |
| Time input period selector focus state layer opacity | md.comp.time-input.period-selector.focus.state-layer.opacity | md.sys.state.focus.state-layer-opacity |

**Pressed (ripple) / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Time input period selector selected pressed label text color | md.comp.time-input.period-selector.selected.pressed.label-text.color | md.sys.color.on-tertiary-container |
| Time input period selector unselected pressed label text color | md.comp.time-input.period-selector.unselected.pressed.label-text.color | md.sys.color.on-surface-variant |

**Pressed (ripple) / State layer**

| Name | Token | Value |
| --- | --- | --- |
| Time input period selector selected pressed state layer color | md.comp.time-input.period-selector.selected.pressed.state-layer.color | md.sys.color.on-tertiary-container |
| Time input period selector unselected pressed state layer color | md.comp.time-input.period-selector.unselected.pressed.state-layer.color | md.sys.color.on-surface-variant |
| Time input period selector pressed state layer opacity | md.comp.time-input.period-selector.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |

---

#### Time picker - Dial

**Enabled / Container**

| Name | Token | Value |
| --- | --- | --- |
| Time picker clock dial color | md.comp.time-picker.clock-dial.color | md.sys.color.surface-container-highest |
| Time picker clock dial shape | md.comp.time-picker.clock-dial.shape | md.sys.shape.corner.full |
| Time picker container color | md.comp.time-picker.container.color | md.sys.color.surface-container-high |
| Time picker container elevation | md.comp.time-picker.container.elevation | md.sys.elevation.level3 |
| Time picker surface tint layer color | md.comp.time-picker.surface-tint-layer.color | md.sys.color.surface-tint |
| Time picker container shape | md.comp.time-picker.container.shape | md.sys.shape.corner.extra-large |
| Time picker time selector selected container color | md.comp.time-picker.time-selector.selected.container.color | md.sys.color.primary-container |
| Time picker time selector unselected container color | md.comp.time-picker.time-selector.unselected.container.color | md.sys.color.surface-container-highest |
| Time picker time selector container shape | md.comp.time-picker.time-selector.container.shape | md.sys.shape.corner.small |
| Time picker period selector selected container color | md.comp.time-picker.period-selector.selected.container.color | md.sys.color.tertiary-container |
| Time picker period selector container shape | md.comp.time-picker.period-selector.container.shape | md.sys.shape.corner.small |
| Time picker period selector outline color | md.comp.time-picker.period-selector.outline.color | md.sys.color.outline |
| Time picker period selector outline width | md.comp.time-picker.period-selector.outline.width | 1dp |
| Time picker clock dial color ignore | md.comp.time-picker.clock-dial.color.ignore | md.sys.color.on-surface-variant |
| Time picker clock dial shape ignore | md.comp.time-picker.clock-dial.shape.ignore | md.sys.shape.corner.full |
| Time picker clock dial selector handle container color | md.comp.time-picker.clock-dial.selector.handle.container.color | md.sys.color.primary |
| Time picker clock dial selector handle container shape | md.comp.time-picker.clock-dial.selector.handle.container.shape | md.sys.shape.corner.full |
| Time picker clock dial selector center container color | md.comp.time-picker.clock-dial.selector.center.container.color | md.sys.color.primary |
| Time picker clock dial selector center container shape | md.comp.time-picker.clock-dial.selector.center.container.shape | md.sys.shape.corner.full |
| Time picker clock dial selector track container color | md.comp.time-picker.clock-dial.selector.track.container.color | md.sys.color.primary |
| Time picker time selector container width | md.comp.time-picker.time-selector.container.width | 96dp |
| Time picker time selector 24h vertical container width | md.comp.time-picker.time-selector.24h-vertical.container.width | 114dp |
| Time picker time selector container height | md.comp.time-picker.time-selector.container.height | 80dp |
| Time picker period selector vertical container width | md.comp.time-picker.period-selector.vertical.container.width | 52dp |
| Time picker period selector vertical container height | md.comp.time-picker.period-selector.vertical.container.height | 80dp |
| Time picker period selector horizontal container width | md.comp.time-picker.period-selector.horizontal.container.width | 216dp |
| Time picker period selector horizontal container height | md.comp.time-picker.period-selector.horizontal.container.height | 38dp |
| Time picker clock dial container size | md.comp.time-picker.clock-dial.container.size | 256dp |
| Time picker clock dial selector handle container size | md.comp.time-picker.clock-dial.selector.handle.container.size | 48dp |
| Time picker clock dial selector center container size | md.comp.time-picker.clock-dial.selector.center.container.size | 8dp |
| Time picker clock dial selector track container width | md.comp.time-picker.clock-dial.selector.track.container.width | 2dp |

**Enabled / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Time picker time selector selected label text color | md.comp.time-picker.time-selector.selected.label-text.color | md.sys.color.on-primary-container |
| Time picker time selector unselected label text color | md.comp.time-picker.time-selector.unselected.label-text.color | md.sys.color.on-surface |
| Time picker time selector label text font | md.comp.time-picker.time-selector.label-text.font | md.sys.typescale.display-large.font |
| Time picker time selector label text line height | md.comp.time-picker.time-selector.label-text.line-height | md.sys.typescale.display-large.line-height |
| Time picker time selector label text size | md.comp.time-picker.time-selector.label-text.size | md.sys.typescale.display-large.size |
| Time picker time selector label text weight | md.comp.time-picker.time-selector.label-text.weight | md.sys.typescale.display-large.weight |
| Time picker time selector label text tracking | md.comp.time-picker.time-selector.label-text.tracking | md.sys.typescale.display-large.tracking |
| Time picker time selector label text type | md.comp.time-picker.time-selector.label-text.type | Aa |
| Time picker period selector selected label text color | md.comp.time-picker.period-selector.selected.label-text.color | md.sys.color.on-tertiary-container |
| Time picker period selector unselected label text color | md.comp.time-picker.period-selector.unselected.label-text.color | md.sys.color.on-surface-variant |
| Time picker period selector label text font | md.comp.time-picker.period-selector.label-text.font | md.sys.typescale.title-medium.font |
| Time picker period selector label text line height | md.comp.time-picker.period-selector.label-text.line-height | md.sys.typescale.title-medium.line-height |
| Time picker period selector label text size | md.comp.time-picker.period-selector.label-text.size | md.sys.typescale.title-medium.size |
| Time picker period selector label text weight | md.comp.time-picker.period-selector.label-text.weight | md.sys.typescale.title-medium.weight |
| Time picker period selector label text tracking | md.comp.time-picker.period-selector.label-text.tracking | md.sys.typescale.title-medium.tracking |
| Time picker period selector label text type | md.comp.time-picker.period-selector.label-text.type | Aa |
| Time picker clock dial selected label text color | md.comp.time-picker.clock-dial.selected.label-text.color | md.sys.color.on-primary |
| Time picker clock dial unselected label text color | md.comp.time-picker.clock-dial.unselected.label-text.color | md.sys.color.on-surface |
| Time picker clock dial label text font | md.comp.time-picker.clock-dial.label-text.font | md.sys.typescale.body-large.font |
| Time picker clock dial label text line height | md.comp.time-picker.clock-dial.label-text.line-height | md.sys.typescale.body-large.line-height |
| Time picker clock dial label text size | md.comp.time-picker.clock-dial.label-text.size | md.sys.typescale.body-large.size |
| Time picker clock dial label text weight | md.comp.time-picker.clock-dial.label-text.weight | md.sys.typescale.body-large.weight |
| Time picker clock dial label text tracking | md.comp.time-picker.clock-dial.label-text.tracking | md.sys.typescale.body-large.tracking |
| Time picker clock dial label text type | md.comp.time-picker.clock-dial.label-text.type | Aa |

**Enabled / Headline**

| Name | Token | Value |
| --- | --- | --- |
| Time picker headline color | md.comp.time-picker.headline.color | md.sys.color.on-surface-variant |
| Time picker headline font | md.comp.time-picker.headline.font | md.sys.typescale.label-medium.font |
| Time picker headline line height | md.comp.time-picker.headline.line-height | md.sys.typescale.label-medium.line-height |
| Time picker headline size | md.comp.time-picker.headline.size | md.sys.typescale.label-medium.size |
| Time picker headline weight | md.comp.time-picker.headline.weight | md.sys.typescale.label-medium.weight |
| Time picker headline tracking | md.comp.time-picker.headline.tracking | md.sys.typescale.label-medium.tracking |
| Time picker headline type | md.comp.time-picker.headline.type | Aa |

**Enabled / Separator**

| Name | Token | Value |
| --- | --- | --- |
| Time picker time selector separator color | md.comp.time-picker.time-selector.separator.color | md.sys.color.on-surface |
| Time picker time selector separator font | md.comp.time-picker.time-selector.separator.font | md.sys.typescale.display-large.font |
| Time picker time selector separator line height | md.comp.time-picker.time-selector.separator.line-height | md.sys.typescale.display-large.line-height |
| Time picker time selector separator size | md.comp.time-picker.time-selector.separator.size | md.sys.typescale.display-large.size |
| Time picker time selector separator weight | md.comp.time-picker.time-selector.separator.weight | md.sys.typescale.display-large.weight |
| Time picker time selector separator tracking | md.comp.time-picker.time-selector.separator.tracking | md.sys.typescale.display-large.tracking |
| Time picker time selector separator type | md.comp.time-picker.time-selector.separator.type | Aa |

**Hovered / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Time picker time selector selected hover label text color | md.comp.time-picker.time-selector.selected.hover.label-text.color | md.sys.color.on-primary-container |
| Time picker time selector unselected hover label text color | md.comp.time-picker.time-selector.unselected.hover.label-text.color | md.sys.color.on-surface |
| Time picker period selector selected hover label text color | md.comp.time-picker.period-selector.selected.hover.label-text.color | md.sys.color.on-tertiary-container |
| Time picker period selector unselected hover label text color | md.comp.time-picker.period-selector.unselected.hover.label-text.color | md.sys.color.on-surface-variant |

**Hovered / State layer**

| Name | Token | Value |
| --- | --- | --- |
| Time picker time selector selected hover state layer color | md.comp.time-picker.time-selector.selected.hover.state-layer.color | md.sys.color.on-primary-container |
| Time picker time selector unselected hover state layer color | md.comp.time-picker.time-selector.unselected.hover.state-layer.color | md.sys.color.on-surface |
| Time picker time selector hover state layer opacity | md.comp.time-picker.time-selector.hover.state-layer.opacity | md.sys.state.hover.state-layer-opacity |
| Time picker period selector selected hover state layer color | md.comp.time-picker.period-selector.selected.hover.state-layer.color | md.sys.color.on-tertiary-container |
| Time picker period selector unselected hover state layer color | md.comp.time-picker.period-selector.unselected.hover.state-layer.color | md.sys.color.on-surface-variant |
| Time picker period selector hover state layer opacity | md.comp.time-picker.period-selector.hover.state-layer.opacity | md.sys.state.hover.state-layer-opacity |

**Focused / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Time picker time selector selected focus label text color | md.comp.time-picker.time-selector.selected.focus.label-text.color | md.sys.color.on-primary-container |
| Time picker time selector unselected focus label text color | md.comp.time-picker.time-selector.unselected.focus.label-text.color | md.sys.color.on-surface |
| Time picker period selector selected focus label text color | md.comp.time-picker.period-selector.selected.focus.label-text.color | md.sys.color.on-tertiary-container |
| Time picker period selector unselected focus label text color | md.comp.time-picker.period-selector.unselected.focus.label-text.color | md.sys.color.on-surface-variant |

**Focused / State layer**

| Name | Token | Value |
| --- | --- | --- |
| Time picker time selector selected focus state layer color | md.comp.time-picker.time-selector.selected.focus.state-layer.color | md.sys.color.on-primary-container |
| Time picker time selector unselected focus state layer color | md.comp.time-picker.time-selector.unselected.focus.state-layer.color | md.sys.color.on-surface |
| Time picker time selector focus state layer opacity | md.comp.time-picker.time-selector.focus.state-layer.opacity | md.sys.state.focus.state-layer-opacity |
| Time picker period selector selected focus state layer color | md.comp.time-picker.period-selector.selected.focus.state-layer.color | md.sys.color.on-tertiary-container |
| Time picker period selector unselected focus state layer color | md.comp.time-picker.period-selector.unselected.focus.state-layer.color | md.sys.color.on-surface-variant |
| Time picker period selector focus state layer opacity | md.comp.time-picker.period-selector.focus.state-layer.opacity | md.sys.state.focus.state-layer-opacity |

**Pressed (ripple) / Label text**

| Name | Token | Value |
| --- | --- | --- |
| Time picker time selector selected pressed label text color | md.comp.time-picker.time-selector.selected.pressed.label-text.color | md.sys.color.on-primary-container |
| Time picker time selector unselected pressed label text color | md.comp.time-picker.time-selector.unselected.pressed.label-text.color | md.sys.color.on-surface |
| Time picker period selector selected pressed label text color | md.comp.time-picker.period-selector.selected.pressed.label-text.color | md.sys.color.on-tertiary-container |
| Time picker period selector unselected pressed label text color | md.comp.time-picker.period-selector.unselected.pressed.label-text.color | md.sys.color.on-surface-variant |

**Pressed (ripple) / State layer**

| Name | Token | Value |
| --- | --- | --- |
| Time picker time selector selected pressed state layer color | md.comp.time-picker.time-selector.selected.pressed.state-layer.color | md.sys.color.on-primary-container |
| Time picker time selector unselected pressed state layer color | md.comp.time-picker.time-selector.unselected.pressed.state-layer.color | md.sys.color.on-surface |
| Time picker time selector pressed state layer opacity | md.comp.time-picker.time-selector.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |
| Time picker period selector selected pressed state layer color | md.comp.time-picker.period-selector.selected.pressed.state-layer.color | md.sys.color.on-tertiary-container |
| Time picker period selector unselected pressed state layer color | md.comp.time-picker.period-selector.unselected.pressed.state-layer.color | md.sys.color.on-surface-variant |
| Time picker period selector pressed state layer opacity | md.comp.time-picker.period-selector.pressed.state-layer.opacity | md.sys.state.pressed.state-layer-opacity |

## Color

<!-- sources: specs (single-source) -->

Design tokens are used to apply color values. This involves using tokens that match specific color values during the design phase. When implementing, a token serves as the color value by pointing to a specific value. [Read further on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

### Scroll time picker color

![Side-by-side light and dark diagrams identifying the 9 different color elements of a scroll time picker.](https://lh3.googleusercontent.com/wXR4kHMp4cDTdgKS8bn0dDwlyfhJeoEruz5zF0FUiTW-gyXZwPS3MW7BKOaVyyb0mDiF73khC2ROudjGNihZKNAfDFH_Mm1NlOpoDeFOSgTh=s0)

1. Surface container lowest
2. On surface
3. On surface
4. Outline
5. Primary container
6. On primary container
7. Surface container lowest
8. On surface variant
9. On surface variant

### Dial & input time picker color

![Side-by-side light and dark themed diagrams identifying the 13 different color elements of a dial and input time picker.](https://lh3.googleusercontent.com/-iRjxk5GhJ_pQEz1IQZa9hCpYEx0n7LJw-nKhB38pqESNAfUWr1myTMiCogeEfXvOV-fnAgLvcWDGYqaH_Gze93Yi3_CTSKZF-eZe6fkMkar=s0)

1. Primary
2. Primary
3. On surface
4. Surface container lowest
5. Primary container
6. On primary container
7. Surface container lowest
8. On surface variant
9. Surface container lowest
10. On surface
11. Primary
12. On surface variant
13. Primary

## Tokens

Moved to `time-pickers.tokens.json`. The current rows are in `time-pickers.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens time-pickers`.

## Interaction states

<!-- sources: specs (single-source) -->

![Digram showing the 4 interactive states of a time picker, in both light theme and dark theme.](https://lh3.googleusercontent.com/V7IXWklQbXo4Jg8E4nUTbtTArjbwUtG-PU9g5cPM6b2VEz5EYe5atvi5EgEo-oXdfevqJy_JCsQgkVcJEFchzYQp2WlTLJUpp3Lb9G_r4kWU=s0)

1. Enabled
2. Hovered
3. Focused
4. Pressed
5. Disabled
6. Error

![Digram showing the 3 interactive states of a time picker’s clock dials, in both light and dark theme.](https://lh3.googleusercontent.com/sqTMOvffpd1tTAz3KGmA7IeIA9wL1cGGKqCw-_6z_eceOe3F0UHL3laE1dAQMRrFwEJS_bj8jJE7Owd2KTGxfBGbEip0V8hGMIpN5ZMD1NJP=s0)

1. Enabled
2. Hovered
3. Focused

## Responsive

<!-- sources: guidelines (single-source) -->

Input and scroll time pickers are capable of adjusting their size to match the container they occupy. Every field must scale uniformly.

[Video: Scroll fields should expand in larger panes to allow for larger tap targets](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmukyuab1-GM3%20-%20Time%20Picker%20-%20Guidelines%2018%20-%20IA%20-%20v02.mp4?alt=media)

Depending on the vertical room and the breakpoint, dial time pickers must change their variant or orientation. Do not include scrolling for dial time pickers.

For example:

- Use the horizontal dial time picker instead of the vertical one on wider breakpoints that offer more room
- Switch to the landscape dial picker if vertical room decreases, such as during phone rotation, so the dial is not clipped or scrolled
- Change from a dial to an input or scroll time picker when the interface is zoomed or vertical space is extremely tight

![A dial time picker in vertical configuration, which is too tall for mobile in landscape mode.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmukyxufn-19_dont.png?alt=media)

✗ **Don’t:** Avoid cropping the dial time picker. Use a different time picker or switch to horizontal orientation instead.

## Accessibility

<!-- sources: accessibility (single-source) -->

### Use cases

Assistive technology must enable users to:

- Pick or Enter milliseconds, seconds, minutes, or hours
- Opt for a 24-hour or 12-hour clock style
- Use input fields to Enter time choices directly

### Interaction & style

Text input for manual time entry must be available in Material time pickers, alongside the dial and scroll selectors. The component includes this toggle automatically.

Permitting text entry simplifies the experience for individuals who prefer keyboard inputs over touch screens.

![Time picker with active manual text input for hours.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmul2bxcw-01.png?alt=media)

Both scroll and dial time pickers support text input

#### Targets

Inactive values within a scroll field require targets with a minimum height of 48dp.

A minimum size of 48x48dp is required for the tap targets of the input toggle and AM/PM button.

![Diagram showing scroll fields' target sizes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmul2f323-02.png?alt=media)

A minimum height of 48dp is required for scroll fields, regardless of their active or inactive state

Every dial item must have a target size of no less than 48x48dp.

![Dial time picker selector specs, selecting hour 7.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmul2ijk3-03.png?alt=media)

A size of at least 48x48dp is required for Dial targets

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Tab | The focus shifts to a (non-disabled) time slot, then advances to the following element |
| Shift + Tab | The preceding item receives focus |
| Arrow keys | Selection shifts between minutes or hours after picking a minute or hour field. When the AM/PM radio group has focus, the choice toggles between PM and AM. The next or previous choice in a scroll field is reached via down / up. |
| Space or Enter | Triggers the button or time slot (if not disabled)., Enables typing numbers directly into the input., Validates the minute and hour for scroll, input, and dial. |

### Labeling elements

Depending on which time picker is used, the roles of the minute and hour fields vary.

![Accessibility tag on a dial time picker's hour field lists “Toggle” for the element.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmwds4viy-04.png?alt=media)

Fields on dial time pickers function as toggles rather than text fields that can be edited directly

![Accessibility tag on an input time picker's hour field lists “Text input” for role.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmwds50lv-05.png?alt=media)

Text inputs serve as the fields for input time pickers

![Accessibility tag on a scroll time picker's hour  field lists “Rotor” for element. ](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmwds55qr-06.png?alt=media)

Rotors serve as the fields for scroll time pickers

Because only a single option is selectable, the AM/PM buttons employ a **radio group** role.

![Accessibility tag on the AM button lists “Label: AM, Role: Button.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmwds2ksd-07.png?alt=media)

A radio group forms the AM/PM buttons. Picking one deselects the second.

For a 12-hour dial, every hour on the dial input is shown out of 12. Sixty is the total for listed minutes. Examples:

- “Hour 7 of 12”
- “Hour 23”
- “Minute 24 of 60”

![Accessibility tag on the time picker's dial selector lists "Hour 7 of 12.”](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmul346rr-08.png?alt=media)

For a 12-hour dial, the dial time picker label displays the hour from 12.

| Element | Accessibility label | Role (Wiz and Jetpack Compose) | Role (Android Views) |
| --- | --- | --- | --- |
| Hour input | Hour | Text input | Text input |
| Hour scroll | Hour | Rotor (element) | Rotor (element) |
| Hour dial | Hour | Toggle (element) | Toggle (element) |
| Minute input | Minute | Text input | Text input |
| Minute dial | Minute | Rotor (element) | Rotor (element) |
| Minute toggle | Minute | Toggle (element) | Toggle (element) |
| AM/PM selection | AM, PM | Radio group | Radio group |
| Picker toggle button | Toggle input picker, Toggle dial picker, Toggle scroll picker | Button | Button |
| Cancel button | Cancel | Button | Button |
| OK button | OK | Button | Button |
| Clock dial time selection | 12-hour: Hour {Value} of 12, 24-hour: Hour {Value}, Minutes: Minute {Value} of 60 | Button | Button |

## Navigation

<!-- sources: accessibility (single-source) -->

### Initial focus

The hour field receives focus first.

![Dial time picker with hour in focus.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmwds3l1s-09.png?alt=media)

Initial focus is on the hour field

### Dial navigation

Navigate the AM/PM, minute, and hour choices by pressing **Tab**. To switch between PM and AM, employ arrow keys, then press **Enter** for selection.

Pressing **Enter** while in the minute or hour field enables picking particular digits. The dial starts at hour 12 or minute 0 when it gains focus. Use **Down** or **Right** to navigate hours or minutes in a clockwise direction. Move counter-clockwise by using **Up** or **Left**.

Pressing **Enter** validates the minute or hour.

[Video: Right or Down moves the dial clockwise. Left or Up moves the dial counter-clockwise.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmul49fpq-GMe-%20Time%20Pickers%20-%20Accessibility%2010%20-%20IA%20-%20V01.mp4?alt=media)

## M2 to M3 differences

<!-- sources: overview (single-source) -->

- Color: Dynamic color support and updated color mappings

![Time picker’s old color mappings. The selected hour of 7 and AM text is purple, on a purple background.](https://lh3.googleusercontent.com/NFgPP9w9yh9-ZxZ5gLA0Wh-SXsechSvgGQxRLjMkXeQ-XXhvNz4Tk5j5K8Swr0d7Bz8mCfP1HmqHFDnLPGruMHJ_MIitYq1Wnt8v_roUykJMVw=s0)

M2: Color assignments varied for time pickers

![Time picker's new color mappings. The selected hour of 7 and AM text is black, with different background colors.](https://lh3.googleusercontent.com/1wLfKTfayu3yrhYEQXGEPwB4uKnZmeMviMPOzNSCZJAC4u1JBq-DKFElfI5XXwtcp16tRp47M9mIKYv6y3OM3ocXqcsiUDwWZ-BDD_Qh8nxE=s0)

M3: Dynamic color is now supported by updated color mappings for Time pickers
