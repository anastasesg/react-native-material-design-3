---
name: shape
category: styles
stage: composed
prose: rewritten in new words by a local model; the rewrites are in shape.rewrites.json
sources:
  - page: styles/shape/overview-principles.md
    url: https://m3.material.io/styles/shape/overview-principles
    lastmod: 2026-07-17
  - page: styles/shape/corner-radius-scale.md
    url: https://m3.material.io/styles/shape/corner-radius-scale
    lastmod: 2026-07-17
  - page: styles/shape/shape-morph.md
    url: https://m3.material.io/styles/shape/shape-morph
    lastmod: 2026-07-17
---

# Shape

Sources: [Overview principles](https://m3.material.io/styles/shape/overview-principles) · [Corner radius scale](https://m3.material.io/styles/shape/corner-radius-scale) · [Shape morph](https://m3.material.io/styles/shape/shape-morph)

Contents:

- Overview principles
- Corner radius scale
- Shape morph

## Overview principles

<!-- sources: overview-principles (single-source) -->

Built-in shape morphing, a corner radius scale, and primary shapes are part of the M3 shape system.

- Apply non-representational forms with care to provide visual accent and ornament
- Utilize Material shapes to enable native shape morphing
- By default, rectangular shapes feature complete rounding on every corner
- Modify specific corners to produce asymmetrical rectangular shapes

![Illustration of range of irregular shapes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c35amt-1.png?alt=media)

Individuals may use non-representational forms to convey their feelings

### Availability & resources

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Shape library](http://figma.com/community/file/1035203688168086460/material-3-design-kit) | Available |
| Implementation | [Jetpack Compose](https://developer.android.com/reference/kotlin/androidx/compose/material3/MaterialShapes) | Available |
|  | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/theming/Shape.md) | Available |

### M3 Expressive update

**May 2025**

Both [Jetpack Compose](https://developer.android.com/reference/kotlin/androidx/compose/material3/MaterialShapes) and the [Material Shape Library](https://www.figma.com/community/file/1035203688168086460) (Figma Design Kit) now include **shape morphing** plus 35 **new shapes**.

Updated art direction and novel shape principles were introduced.

New tokens for corner radii were included:

- Large grew to 20dp
- Extra large grew to 32dp
- Extra extra large is 48dp
- Changed completely circular edges to employ **full**. A value of 50% of the component size was used before.

[Further details regarding M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

[Video: Overview of Material shapes](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8q813wo-01%20-%20shape-Overview%20%26%20principles%202.mp4?alt=media)

### Shape library

![35 shapes in the shape set.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c3rf47-3.png?alt=media)

Designs can simply utilize 35 shapes provided by M3

### Use shapes and text in harmony

Material 3 utilizes shapes as communicative components that mirror the primary aesthetic qualities of [M3 typography](https://m3.material.io/m3/pages/typography/overview/).

Combine type and shape so that products appear polished and cohesive.

![Fonts and mock UI screens showing a wide range of square, round, thin, and thick shapes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7pa01q8-4.png?alt=media)

Visual traits of roundness are common to Google Sans Flex and M3 shapes

[Video: Shape morphing should respond to user interaction](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fc1aun-03%20-%20shape-Overview%20%26%20principles-5.mp4?alt=media)

### Morph shapes to connect function and feeling

To enhance clarity and provide pleasing experiences, shapes ought to transition. Employ shape morph for improved communication of:

- Statuses of interaction, such as a selected button
- Ongoing actions, such as a loading page or a friend typing
- Environmental shifts, such as time of day, temperature, or sound

Consider the ways shapes might respond when users perform actions like long pressing, scrolling, swiping, tapping, or releasing.

### Be bold and dare to embrace tension

Unexpected shifts in the shape story, like the application of opposing forms, produce tension. One can achieve this by combining rounded and square shapes, odd shapes, or various other contrasting components.

Rounded forms were the primary focus of Material in the past. Conversely, incorporating sharp shapes introduces tension, resulting in a design that is more expressive, dynamic, and easier to remember.

You can employ this tension for various purposes, such as highlighting a specific element, indicating states, or enhancing the overall visual aesthetic.

![Round and square shape side-by-side.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fc4dnp-6.png?alt=media)

Mix square and round forms to generate tension

[Video: Shapes and motion can communicate actions in progress](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7p9sea1-GM3_Expressive_Shape_Overview%20and%20Principles_7_v17.mp4?alt=media)

### Shape is versatile, not semantic

Do not use shapes to represent literal objects or give one particular shape a unique purpose or definition.

As an illustration, a wavy loading indicator is possible, though a waveform does not exclusively represent progression. Rotating shapes or shape morph could also display progress. Additionally, button containers might utilize waveforms in contexts separate from progress.

### Use abstract shapes sparingly

Apply shapes to product UI with purpose. Avoid letting visual design diminish clarity.

Reflect on the way various shapes integrate with the general layout and how they harmonize with the whole arrangement when adding them. Make sure these forms align with the story of the product. Evaluate the reason for their use and the benefit they provide to the total user experience.

![8 shapes with icons.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c73wle-8.png?alt=media)

exclamation Caution Using Shapes that lack a distinct purpose for their variation may increase visual noise rather than providing pleasure

[Video: Essential shapes can use shape morph to communicate change](<https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7pa308e-GM3_Expressive_Shape_Overview%20and%20Principles_9_v17%20(1).mp4?alt=media>)

[Video: Use abstract shapes on imagery and decorative UI](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7pa3b28-GM3_Expressive_Shape_Overview%20and%20Principles_10_4x_V03.mp4?alt=media)

### Emphasize aesthetic moments with shape

Apply shape to non-interactive components, such as custom avatar masking, photography cropping, and graphics, to be more creative.

Shape can be utilized with the greatest creativity and flexibility during decorative moments.

### Shape can be 2.5D

By employing motion and shape correctly, 2D graphics can seem 3D. These elements create a sense of volume and depth, which makes imagery feel more organic and striking.

[Video: Apply motion and shape differently on each layer to give it the illusion of depth](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmnxek75a-GM3%20-%20Shape%20-%20Overview%2012%20-%20v12.mp4?alt=media)

## Corner radius scale

<!-- sources: corner-radius-scale (single-source) -->

A corner radius scale is utilized by Material components to specify every rectangular form, including dialogs, carousels, and buttons.

![Illustration of range of shapes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c80f7i-1.png?alt=media)

A shape scale is how M3 specifies corner radii. Both asymmetrical and uniform shapes can be produced this way.

### Shape tokens

To specify every corner, Material utilizes shape corner tokens, while corner-value tokens are used for single corners. [Read more on design tokens](https://m3.material.io/m3/pages/design-tokens/overview)

##### Shape

| Name | Token | Value |
| --- | --- | --- |
| Fully rounded | md.sys.shape.corner.full | Circular |
| Extra large top rounding | md.sys.shape.corner.extra-large.top | Rounded corners |
| Extra large rounding | md.sys.shape.corner.extra-large | Rounded corners |
| Large top rounding | md.sys.shape.corner.large.top | Rounded corners |
| Large end rounding | md.sys.shape.corner.large.end | Rounded corners |
| Large start rounding | md.sys.shape.corner.large.start | Rounded corners |
| Large rounding | md.sys.shape.corner.large | Rounded corners |
| Medium rounding | md.sys.shape.corner.medium | Rounded corners |
| Small rounding | md.sys.shape.corner.small | Rounded corners |
| Extra small top rounding | md.sys.shape.corner.extra-small.top | Rounded corners |
| Extra small rounding | md.sys.shape.corner.extra-small | Rounded corners |
| No rounding | md.sys.shape.corner.none | Rounded corners |
| Large increased rounding | md.sys.shape.corner.large-increased | Rounded corners |
| Extra large increased rounding | md.sys.shape.corner.extra-large-increased | Rounded corners |
| Extra extra large rounding | md.sys.shape.corner.extra-extra-large | Rounded corners |
| No corner value | md.sys.shape.corner-value.none | 0dp |
| Extra small corner value | md.sys.shape.corner-value.extra-small | 4dp |
| Small corner value | md.sys.shape.corner-value.small | 8dp |
| Medium corner value | md.sys.shape.corner-value.medium | 12dp |
| Large corner value | md.sys.shape.corner-value.large | 16dp |
| Large increased corner value | md.sys.shape.corner-value.large-increased | 20dp |
| Extra large corner value | md.sys.shape.corner-value.extra-large | 28dp |
| Extra large increased corner value | md.sys.shape.corner-value.extra-large-increased | 32dp |
| Extra extra large corner value | md.sys.shape.corner-value.extra-extra-large | 48dp |

#### Corner radius scale

Ten styles make up the size-based scale of the Material 3 shape system. Components receive styles according to how much roundedness is wanted.

1. None - 0dp
2. Extra small - 4dp
3. Small - 8dp
4. Medium - 12dp
5. Large - 16dp
6. Large increased - 20dp
7. Extra large - 28dp
8. Extra large increased - 32dp
9. Extra extra large - 48dp
10. Full - fully rounded corners

[Utilize tokens to implement shape styles](https://m3.material.io/m3/pages/design-tokens/overview)

![10 corner radii styles.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c881mj-1.png?alt=media)

The degree of corner rounding determines the name of each scale step.

![Components illustrating the old 3-level shape scale.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fc5xxg-3.png?alt=media)

M2: A shape scale with three levels determined by the component container's size

![Components illustrating the new 10-level shape scale.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fc5nak-4.png?alt=media)

M3: A shape scale with ten levels determined by how rounded the corners are

### Symmetry

Corner shapes for components may be asymmetric or symmetric. All corners share identical values in symmetric shapes, but asymmetric shapes allow for varying values across corners.

A shared 10-step scale is utilized by asymmetric and symmetric shapes alike.

M3 components featuring tightly clustered elements, like split buttons and menus, employ asymmetrical shapes. These are referred to as **inner corners**.

![3 shapes illustrating symmetrical and asymmetrical styles.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c8fgh9-2.png?alt=media)

Individual corner shape tokens are always the mapping for inner corner component tokens

### Customizing shapes

Material 3 shape styles are typically used uniformly across products. Nevertheless, for custom components or hero moments, tailoring these is occasionally required and even supported. You can modify shapes via the **component** or **style** level.

#### Style changes

You can modify the size of a corner radius shape style, such as **medium**.

Unless an override exists, every component linked to this shape style receives the modification.

[Video: Customizing the corner size of the medium style applies the change to all components using this style, such as cards and small FABs](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fbcwaf-08%20-%20Shape%20-%20Corner%20Radius%20Scale%206.mp4?alt=media)

#### Component changes

By adjusting the corner radius shape style it is linked to, you can modify the appearance of a particular component, like a button.

As an illustration, buttons utilize the **full** corner radius shape style initially. Should a less curved appearance be required for your product, assign the token to a different shape scale style, like **medium** or **small**.

[Video: Remapping the shape for a component to a different style applies the change to just that component across the UI](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fbdqeg-09%20-%20Diagram%20Corner%20Rounding.mp4?alt=media)

You can modify the shape style family, shifting it from **rounded** to **cut**. This replaces curved corners with straight lines.

Include additional padding so that content within components containing much information is not clipped.

Illustratively, content and images are clipped more by a card's large cut corner than by a rounded corner of an identical size.

[Video: exclamation Caution Be careful not to apply large or full corners to information-dense components, such as cards](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fma463q2b-10%20-%20shape%20-%20Corner%20Radius%20Scale%208.mp4?alt=media)

![Carousel with images with rounded corners.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c9cdvx-8.png?alt=media)

✓ **Do:** To increase visual diversity, you may make shapes more round.

![Carousel with full rounded shapes.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c9bsb5-9.png?alt=media)

✓ **Do:** Create surprising effects by alternating between shapes that are square and those that are fully rounded

#### Adjust for optical roundness

To prevent corners from appearing uneven, do not apply identical corner radii to both items when one rounded object is placed inside another.

Rather, make the corner radii proportional; this concept is known as optical roundness. Use these steps to determine optical roundness:

- Subtract padding from the outer radius to find the inner radius
- An instance: 48dp - 14dp = 34dp

![3 parts of corner radii to adjust.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c9fged-6-1.png?alt=media)

1. Padding
2. Outer radius
3. Inner radius

![Nested carousel with optical roundness.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c9h8uv-6.png?alt=media)

✓ **Do:** To achieve optical roundness, apply distinct corner radii values to components that are nested

![Nested radii with the same roundness as its container.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c9j8dt-7.png?alt=media)

✗ **Don’t:** Refrain from applying identical corner radius values to objects that are nested

#### Using the shape library

To build more engaging containers, utilize the Material 3 shape library. Primarily employ this library for visual components. Refrain from using unusual shapes on containers containing a lot of text.

To create points of joy and more potent focus, employ shapes in a limited manner.

![Unexpected shapes in carousel.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0c9mtiu-Frame%202134280407.png?alt=media)

Use the Material shape library to create delightful experiences

## Shape morph

<!-- sources: shape-morph (single-source) -->

Smoothly changing, or morphing, from one shape to another is possible with the Material shape library. Both the loading indicator and standard button group components utilize shape morph.

### Using shape morph

A platform-specific API provides the means to use the shape morph functionality and the Material shape library.

- Utilize the [Shapes in Compose API](https://developer.android.com/reference/kotlin/androidx/compose/material3/MaterialShapes) when developing for Android
- Support for Web is not provided at this time

By default, the expressive motion scheme is utilized for shape morphing. If necessary, the standard motion scheme may be selected instead.

[Video: The Material shape library contains many types of shapes that can all morph seamlessly into each other](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0f9yqna-11-shape_Shape%20morph%201.mp4?alt=media)

Shape morphing is employed by Material within loading indicator and standard button group components.

[Video: The standard button group uses shape morph to show interaction](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fa2ql9-12%20-%20Shape%20Morph%202.mp4?alt=media)

[Video: The loading indicator uses shape morph to show progress](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0faip5r-13%20-%20Shape%20Morph%203.mp4?alt=media)
