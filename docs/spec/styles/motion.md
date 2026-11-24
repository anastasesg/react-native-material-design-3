---
name: motion
category: styles
stage: composed
prose: rewritten in new words by a local model; the rewrites are in motion.rewrites.json
sources:
  - page: styles/motion/overview/how-it-works.md
    url: https://m3.material.io/styles/motion/overview/how-it-works
    lastmod: 2026-07-17
  - page: styles/motion/overview/specs.md
    url: https://m3.material.io/styles/motion/overview/specs
    lastmod: 2026-07-17
  - page: styles/motion/easing-and-duration/applying-easing-and-duration.md
    url: https://m3.material.io/styles/motion/easing-and-duration/applying-easing-and-duration
    lastmod: 2026-07-17
  - page: styles/motion/easing-and-duration/tokens-specs.md
    url: https://m3.material.io/styles/motion/easing-and-duration/tokens-specs
    lastmod: 2026-07-17
  - page: styles/motion/transitions/applying-transitions.md
    url: https://m3.material.io/styles/motion/transitions/applying-transitions
    lastmod: 2026-07-17
  - page: styles/motion/transitions/transition-patterns.md
    url: https://m3.material.io/styles/motion/transitions/transition-patterns
    lastmod: 2026-07-17
---

# Motion

Sources: [Overview how it works](https://m3.material.io/styles/motion/overview/how-it-works) · [Overview specs](https://m3.material.io/styles/motion/overview/specs) · [Easing and duration applying easing and duration](https://m3.material.io/styles/motion/easing-and-duration/applying-easing-and-duration) · [Easing and duration tokens specs](https://m3.material.io/styles/motion/easing-and-duration/tokens-specs) · [Transitions applying transitions](https://m3.material.io/styles/motion/transitions/applying-transitions) · [Transitions transition patterns](https://m3.material.io/styles/motion/transitions/transition-patterns)

Contents:

- Overview: How it works
- Overview: Specs
- Easing and duration: Applying easing and duration
- Easing and duration: Tokens specs
- Transitions: Applying transitions
- Transitions: Transition patterns

## Overview: How it works

<!-- sources: how-it-works (single-source) -->

A UI becomes intuitive and vivid through the motion physics system

[Video: Showcase of expressive components and motion curves.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm9d3dbjl-00_Hero%20Expressive%20New_Export.mp4?alt=media)

### A motion system designed for expression

**May 2025**

M3 Expressive brought the **motion physics system** to Material. Interactions and transitions seem more natural, fluid, and vivid thanks to this physics-driven approach. It serves as a fresh motion language for Google products, offering simpler customization and implementation than previously possible.

A physics system now takes the place of the old one that relied on [easing and duration](https://m3.material.io/m3/pages/motion-easing-and-duration/applying-easing-and-duration/).

[Further details regarding M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

### Availability & resources

| Type | Link | Status |
| --- | --- | --- |
| Implementation | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md) | [See specs](https://m3.material.io/styles/motion/overview/specs) |
|  | Flutter | Unavailable |
|  | [Jetpack Compose](https://developer.android.com/reference/kotlin/androidx/compose/material3/MotionScheme) | Available |
|  | Web | [See specs](https://m3.material.io/styles/motion/overview/specs) |

### The basics: Motion schemes

Two predefined motion patterns, **standard** and **expressive**, are provided by the physics system. Your selection of a motion scheme determines the product's feel. Although a single scheme should typically govern most product motion, [advanced customizations](https://m3.material.io/m3/pages/motion-overview/how-it-works#fef83d57-b139-4c40-b538-9f1e9872df1b) allow for switching schemes to highlight important instances.

**Expressive** represents the preferred motion style of Material; apply it to the majority of cases, especially primary interactions and hero moments.

[Video: The expressive motion scheme overshoots the final values to add bounce](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g74buu-00_Scheme_Spring%20Expressive%20Export.mp4?alt=media)

**Standard** is intended for utilitarian products, as it appears more functional due to its minimal bounce.

[Video: The standard motion scheme eases into the final values](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g75t7b-00_Scheme_Spring%20Standard%20Export.mp4?alt=media)

Looking for alternatives to the default schemes? [Build your own!](https://m3.material.io/m3/pages/motion-overview/how-it-works#f4ec8b84-3e39-4699-bba3-0fe7ec5cb79e) Because of the physics system, you can simply develop personalized motion schemes that go past standard and expressive, yet still utilize theming. You can readily toggle schemes among custom, standard, or expressive based on your requirements.

### How it works: Springs

**springs** are utilized by motion schemes. Three attributes—initial velocity, damping, and stiffness—combine to form a spring and govern every aspect of motion behavior.

**Springs are versatile** . A single spring is usable in various contexts, including gestures, button effects, or transitions. This ensures that expression and motion remain uniform across the product.

**Springs feel natural**. To mimic the way things bounce and shift, springs are built for predictability. They manage animations for retargeting, interruptions, and gestures in a fluid manner.

[Video: All component motion is driven by two tokens: expressive fast spatial and expressive fast effects](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g79o8z-00_Versatile%20Export.mp4?alt=media)

### Spring tokens

These springs can be found as [spring tokens](https://m3.material.io/m3/pages/motion-overview/specs/) within Android Views (MDC-Android) and Jetpack Compose. To ensure motion remains uniform and expected on various platforms, utilize tokens for any element. Refer to [specs](https://m3.material.io/m3/pages/motion-overview/specs) regarding the conversion of springs for platforms such as Web.

Three different durations—**slow**, **fast**, and **default**—exist for tokens regarding **effects** and **spatial** movement.

As an illustration, you can invoke the "expressive" motion scheme and then employ the md.sys.motion.spring.fast.spatial token to implement spatial, fast, and expressive motion.

Observe that the "expressive" scheme is not integrated into the token. Instead, it is invoked at the product level and affects every token. This simplifies switching schemes since assigned tokens remain unchanged.

![A chart of the token structure. A scheme has 3 speeds. Each speed has a spatial token and an effects token.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm8or28vc-5.png?alt=media)

For two categories of motion (spatial, effects), three velocities (fast, default, slow) exist within every scheme (expressive, standard).

#### Style

**Spatial** spring tokens animate elements across the display, such as their size, rotation, x and y position, or rounded corners. This spring bounces before settling on the end value.

[Video: Spatial springs apply to movement](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g7et1l-00_Tokens%20Spatial%20Pos%20Export.mp4?alt=media)

[Video: Spatial springs apply to rotation](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g8hvpt-00_Tokens%20Spatial%20Rotation%20Export.mp4?alt=media)

To handle animations for attributes like opacity and color without any overshoot, utilize **Effects** spring tokens.

[Video: Effects springs applied to opacity](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g8j35o-00_Tokens%20Effects%20Opacity%20Export.mp4?alt=media)

[Video: Effects springs applied to color](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g8k2bk-00_Tokens%20Effects%20Color%20Export.mp4?alt=media)

#### Speed

Three different velocities exist for effect and spatial spring tokens: **default**, **fast**, and **slow**. Use the default speed for the majority of motion, but apply slow for bigger elements and fast for tinier ones.

| Speed | Spatial example | Effects example |
| --- | --- | --- |
| Default | [More on bottom sheets](/m3/pages/bottom-sheets/overview) | [More on navigation rails](/m3/pages/navigation-rail/overview) |
| Fast | [More on switches](/m3/pages/switch/overview) | [More on switches](/m3/pages/switch/overview) |
| Slow | Full-screen animations | Full-screen content refresh |

[Video: Spatial motion in fast, default, and slow speeds](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g8v98f-00_AllSpeeds_Expressive%20Export.mp4?alt=media)

[Video: Effects motion in fast, default, and slow speeds](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g8u69a-00_AllSpeeds_Standard%20Export.mp4?alt=media)

Across various hardware, spring tokens function. As an illustration, while the spatial fast token remains quicker than slow or default, the specific values for these tokens vary based on whether a tablet, phone, or wearable is used. This makes the motion seem fast relative to the device.

### Application

#### Components

By default, 21 Material components on Jetpack Compose utilize the motion physics system. Support for Android Views (MDC-Android) will be available shortly. You can apply spring tokens to integrate the motion physics system into different components, such as those you build yourself. [Check complete specifications](https://m3.material.io/m3/pages/motion-overview/specs)

[Video: Material components use the physics motion system to feel more expressive](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g8ypfu-00_Components%20Export.mp4?alt=media)

### Advanced customizations

Select the motion application level most suitable for your particular component or product from several available options.

#### Level 1: Use a default motion scheme

All motion requirements can be met using the standard and expressive schemes. These are the default schemes for components in Jetpack Compose.

[Video: Switch using the expressive motion scheme](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g90urt-00_Customization%20Switch%20Expressive%20Export.mp4?alt=media)

[Video: Switch using the standard motion scheme](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0qp1jmp-00_Customization%20Switch%20Standard%20Export.mp4?alt=media)

#### Level 2: Create a custom motion scheme

To modify the standard motion scheme utilized by every transition and component in Jetpack Compose, define a unique MotionScheme object and provide a distinct AnimationSpec for every motion scheme property.

[Video: FAB menu with an extra stiff custom scheme](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g93afq-00_Customization%20Fab%20Instant%20Export.mp4?alt=media)

[Video: FAB menu with very low stiffness custom scheme](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g946r2-00_Customization%20Fab%20Soft%20Export.mp4?alt=media)

#### Level 3: Swap the default motion scheme per element

Instead of a single scheme, why not employ several? For Jetpack Compose, if you want most of your product to utilize **expressive** but wish to switch specific elements to **standard**, simply override the CompositionLocal for that element, screen, or composable.

## Overview: Specs

<!-- sources: specs (single-source) -->

### Cross-platform experiences

Android Views (MDC-Android) and Jetpack Compose both support the motion physics system, which is also simple to port to different platforms.

| Platform | Status | How to apply |
| --- | --- | --- |
| Jetpack Compose | Available | Use built-in components and spring tokens. |
| Android Views (MDC-Android) | Available. Not added to components. | Use built-in spring tokens. |
| Web | Compatible | [View web conversion table](/m3/pages/motion-overview/specs#e3e4f10b-6314-47b7-9051-988066081fa0) |

### Tokens and specs

Motion physics systems utilize **spring composite** tokens. To simplify implementation, these composites merge two **spring** tokens (stiffness and damping) into one. You may disregard **easing**, **duration**, and **path** tokens, as they belong to the legacy system.

##### Motion

**Spring**

| Name | Token | Value |
| --- | --- | --- |
| Motion spring fast spatial damping | md.sys.motion.spring.fast.spatial.damping | 0.9 |
| Motion spring fast spatial stiffness | md.sys.motion.spring.fast.spatial.stiffness | 1400 |
| Motion spring fast effects damping | md.sys.motion.spring.fast.effects.damping | 1 |
| Motion spring fast effects stiffness | md.sys.motion.spring.fast.effects.stiffness | 3800 |
| Motion spring default spatial damping | md.sys.motion.spring.default.spatial.damping | 0.9 |
| Motion spring default spatial stiffness | md.sys.motion.spring.default.spatial.stiffness | 700 |
| Motion spring default effects damping | md.sys.motion.spring.default.effects.damping | 1 |
| Motion spring default effects stiffness | md.sys.motion.spring.default.effects.stiffness | 1600 |
| Motion spring slow spatial damping | md.sys.motion.spring.slow.spatial.damping | 0.9 |
| Motion spring slow spatial stiffness | md.sys.motion.spring.slow.spatial.stiffness | 300 |
| Motion spring slow effects damping | md.sys.motion.spring.slow.effects.damping | 1 |
| Motion spring slow effects stiffness | md.sys.motion.spring.slow.effects.stiffness | 800 |

**Easing**

| Name | Token | Value |
| --- | --- | --- |
| Emphasized | md.sys.motion.easing.emphasized | M 0,0 C 0.05, 0, 0.133333, 0.06, 0.166666, 0.4 C 0.208333, 0.82, 0.25, 1, 1, 1 |
| Emphasized accelerate | md.sys.motion.easing.emphasized.accelerate | .3, 0, .8, .15 |
| Emphasized decelerate | md.sys.motion.easing.emphasized.decelerate | .05, .7, .1, 1 |
| Standard | md.sys.motion.easing.standard | .2, 0, 0, 1 |
| Standard accelerate | md.sys.motion.easing.standard.accelerate | .3, 0, 1, 1 |
| Standard decelerate | md.sys.motion.easing.standard.decelerate | 0, 0, 0, 1 |
| Legacy | md.sys.motion.easing.legacy | .4, 0, .2, 1 |
| Legacy accelerate | md.sys.motion.easing.legacy.accelerate | .4, 0, 1, 1 |
| Legacy decelerate | md.sys.motion.easing.legacy.decelerate | 0, 0, .2, 1 |
| Linear | md.sys.motion.easing.linear | 0, 0, 1, 1 |

**Duration**

| Name         | Token                              | Value |
| ------------ | ---------------------------------- | ----- |
| Short 1      | md.sys.motion.duration.short1      | 50    |
| Short 2      | md.sys.motion.duration.short2      | 100   |
| Short 3      | md.sys.motion.duration.short3      | 150   |
| Short 4      | md.sys.motion.duration.short4      | 200   |
| Medium 1     | md.sys.motion.duration.medium1     | 250   |
| Medium 2     | md.sys.motion.duration.medium2     | 300   |
| Medium 3     | md.sys.motion.duration.medium3     | 350   |
| Medium 4     | md.sys.motion.duration.medium4     | 400   |
| Long 1       | md.sys.motion.duration.long1       | 450   |
| Long 2       | md.sys.motion.duration.long2       | 500   |
| Long 3       | md.sys.motion.duration.long3       | 550   |
| Long 4       | md.sys.motion.duration.long4       | 600   |
| Extra long 1 | md.sys.motion.duration.extra-long1 | 700   |
| Extra long 2 | md.sys.motion.duration.extra-long2 | 800   |
| Extra long 3 | md.sys.motion.duration.extra-long3 | 900   |
| Extra long 4 | md.sys.motion.duration.extra-long4 | 1000  |

**Style**

| Name        | Token              | Value  |
| ----------- | ------------------ | ------ |
| Motion path | md.sys.motion.path | Linear |

### Web: Convert springs to curves

| Spring                     | Curve                                     |
| -------------------------- | ----------------------------------------- |
| Expressive fast spatial    | 0.42, 1.67, 0.21, 0.90. Duration =  350ms |
| Expressive default spatial | 0.38, 1.21, 0.22, 1.00. Duration =  500ms |
| Expressive slow spatial    | 0.39, 1.29, 0.35, 0.98. Duration =  650ms |
| Expressive fast effects    | 0.31, 0.94, 0.34, 1.00. Duration =  150ms |
| Expressive default effects | 0.34, 0.80, 0.34, 1.00. Duration =  200ms |
| Expressive slow effects    | 0.34, 0.88, 0.34, 1.00. Duration =  300ms |
| Standard fast spatial      | 0.27, 1.06, 0.18, 1.00. Duration =  350ms |
| Standard default spatial   | 0.27, 1.06, 0.18, 1.00. Duration =  500ms |
| Standard slow spatial      | 0.27, 1.06, 0.18, 1.00. Duration =  750ms |
| Standard fast effects      | 0.31, 0.94, 0.34, 1.00. Duration =  150ms |
| Standard default effects   | 0.34, 0.80, 0.34, 1.00. Duration =  200ms |
| Standard slow effects      | 0.34, 0.88, 0.34, 1.00. Duration =  300ms |

### Easing and duration

For animating transitions, the initial duration and easing tokens remain in use and can be utilized as backups. [Check the easing and duration system](https://m3.material.io/m3/pages/motion-easing-and-duration/applying-easing-and-duration)

## Easing and duration: Applying easing and duration

<!-- sources: applying-easing-and-duration (single-source) -->

Motion becomes expressive and responsive through duration and easing

> ★ **Note:** In the expressive update, components and motion now use the [motion physics system](https://m3.material.io/m3/pages/motion-overview/) , which uses springs. Products should migrate to the new system. The easing and duration system is still used for transitions and can be used by teams that haven't yet updated to GM3 Expressive, but is no longer maintained.

### Suggested easing and duration pairs

Selecting an appropriate duration and easing pair might be difficult. For a basic beginning, these reasonable defaults suit most transitions.

| Easing                | Duration | Transition type         |
| --------------------- | -------- | ----------------------- |
| Emphasized            | 500ms    | Begin and end on screen |
| Emphasized decelerate | 400ms    | Enter the screen        |
| Emphasized accelerate | 200ms    | Exit the screen         |
| Standard              | 300ms    | Begin and end on screen |
| Standard decelerate   | 250ms    | Enter the screen        |
| Standard accelerate   | 200ms    | Exit the screen         |

### Easing

Real-world items do not begin or cease motion immediately. Rather, they require a period to accelerate and decelerate. Easing makes a transition seem more organic, whereas one lacking it feels robotic and rigid.

[Video: 1. A transition with easing 2. A transition without easing](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxo5kg57-GM3-Styles-Motion-EasingAndDuration-1-v01.mp4?alt=media)

M3 easing feels more emotive than the functional approach of M2. Its animations start quickly and conclude with great smoothness.

Compared to M2, durations are a bit more extended. This ensures that transitions conclude smoothly and do not seem sudden.

[Video: 1. M2 easing and duration 2. M3 easing and duration](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxo5kzx8-GM3-Styles-Motion-EasingAndDuration-2-v01.mp4?alt=media)

#### Choosing an easing set

To reflect the M3 aesthetic, the [**Emphasized easing set**](https://m3.material.io/m3/pages/motion-easing-and-duration/tokens-specs#cbea5c6e-7b0d-47a0-98c3-767080a38d95) is suggested for the majority of transitions.

For brief, utility-centric animations, employ the [**Standard easing set**](https://m3.material.io/m3/pages/motion-easing-and-duration/tokens-specs#601d5552-a6e6-4d74-9886-ff8f24b9ec35). This set also serves as a substitute on platforms such as Web and iOS where Emphasized easing is unavailable.

[Video: Emphasized easing is used for this full screen transition](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxo5meuq-04%20-%20Emphasized%20easing.mp4?alt=media)

[Video: Standard easing is used for this Text field transition on Web. The simple style fits the utility of this component.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxo5ncde-GM3-Styles-Motion-EasingAndDuration-3-2-v01.mp4?alt=media)

#### Choosing an easing type

Depending on the movement of a transition relative to the screen, specific easing types are selected.

##### Begin and end on screen

**Emphasized** easing is utilized for these transitions. To highlight the conclusion of the movement, it accelerates rapidly before slowing down smoothly.

[Video: This transition begins and ends on screen so it uses Emphasized easing](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxo5oi36-01%20-%20Start%20and%20End%20on%20screen_1.mp4?alt=media)

##### Enter the screen

**Emphasized decelerate** easing is utilized for these transitions. It starts with maximum speed and then slows down smoothly.

##### Exit the screen permanently

**Emphasized accelerate** easing is utilized for these transitions. Starting from a standstill, it reaches maximum speed at the finish. This peak velocity at the end suggests that the component leaving is gone for good.

[Video: This Bottom sheet enters with Emphasized decelerate and exits permanently with Emphasized accelerate](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxo5p261-02%20-%20Enter%20and%20Exit%20the%20screen.mp4?alt=media)

##### Exit the screen temporarily

**Emphasized** easing is utilized for these transitions. Because it stops while slightly outside the screen, it suggests that the component leaving can be brought back.

[Video: This drawer enters and exits temporarily with Emphasized easing](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxo5po4q-03%20-%20Exit%20Temporarily.mp4?alt=media)

### Duration

Avoid transitions that are abruptly quick or sluggish enough to make users feel they are waiting. Fluid and reactive transitions result from a proper blend of easing and duration.

[Video: check Do A transition with a well tuned duration is quick and easy to follow](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxo5s08u-05%20-%20Duration%20-%20Do%202.mp4?alt=media)

[Video: close Don’t Avoid transitions with such a short duration they become jarring](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxo5r2t6-04%20-%20Duration%20-%20Dont%202.mp4?alt=media)

#### Choosing a duration

These standards guide the selection of durations:

##### Transition size

Brief durations are used for transitions spanning tiny screen sections. Conversely, transitions crossing expansive regions last longer. A uniform feeling of velocity is achieved by adjusting duration based on the transition area's scale.

[Video: This transition covers a small area with a short 200ms duration](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxo7qkkx-06%20-%20Small%20area%202.mp4?alt=media)

[Video: This transition covers a large area with a long 500ms duration](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxo7qvzl-08%20-%20Large%20area%202.mp4?alt=media)

##### Enter vs. exit transitions

Briefer timeframes are applied to transitions that collapse, dismiss, or exit a component. Because the user's subsequent activity needs more focus, exit transitions occur more quickly.

Extended durations are utilized for transitions that stay visible or arrive on the display. This assists users in directing their focus toward novel screen elements.

[Video: 1. An Enter transition has a long duration of 500ms 2. An Exit transition has a short duration of 200ms](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxo7rtzk-09%20-%20Enter%20Exit.mp4?alt=media)

[Video: 1. An Enter transition has a long duration of 500ms 2. An Exit transition has a short duration of 200ms](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxo7sfc7-10%20-%20Enter%20Exit.mp4?alt=media)

## Easing and duration: Tokens specs

Moved to `motion.tokens.json`. The current rows are in `motion.tokens.tsv` (set, state, element, name, token, value), also printed by `bash scripts/spec.sh tokens motion`.

## Transitions: Applying transitions

<!-- sources: applying-transitions (single-source) -->

Users are assisted by transitions while moving through an app

> ★ **Note:** M3 transitions use the legacy easing and duration system. They'll eventually be updated to use the motion physics system.

### What makes a good transition?

Effective transitions ought to possess the following traits:

#### Follows accessibility settings

To assist individuals sensitive to movement, many systems offer a setting for diminished animation. When this option is active, transitions must:

- Opt for gentle fades rather than strong scaling or sliding animations
- Turn off shape morphing or parallax such as decorative effects

[Video: 1. Transitions with a default motion setting 2. Transitions with a reduced motion setting turned on](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygy2t4f-GM3-Styles-Motion-Transitions-ApplyingTransitions-1-v01.mp4?alt=media)

#### Consistent

Apps seem more unified and intuitive when the correct transition style is used uniformly.

[Video: These four Android apps use the same forward and backward transition, making them feel like a cohesive family of apps](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygy4536-GM3-Styles-Motion-Transitions-ApplyingTransitions-2-v01.mp4?alt=media)

#### Stable layouts

Implement skeleton loaders to maintain stable and coherent UI elements while transitioning. Prevent content from suddenly appearing or changing its location during loading, as this creates a frustrating and distracting experience.

[Video: check Do Transitions should use skeleton loaders with a subtle pulsing animation to stabilize a layout as it loads](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygy6hgi-GM3-Styles-Motion-Transitions-ApplyingTransitions-3-1-v01.mp4?alt=media)

[Video: close Don’t Content should not pop in and shift locations during a transition](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygy75ou-GM3-Styles-Motion-Transitions-ApplyingTransitions-3-2-v01.mp4?alt=media)

#### No jarring jump cuts

Avoid using jump cuts as a standard practice because they might confuse people. When moving immediately between screens, users receive no hints to assist their orientation.

A jump cut might be better when maximum speed is the main goal, such as when a productivity app opens a menu.

[Video: check Do Animated transitions help users orient themselves as they navigate](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygy7y9g-GM3-Styles-Motion-Transitions-ApplyingTransitions-4-1-v01.mp4?alt=media)

[Video: close Don’t For most common transitions, jump cuts are jarring and disorienting](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygy8zr2-GM3-Styles-Motion-Transitions-ApplyingTransitions-4-2-v01.mp4?alt=media)

#### Coherent spatial model

To create a consistent spatial framework, transitions are employed. This assists users in grasping the app's physical arrangement.

[Video: check Do These carousel transitions have a coherent spatial layout while navigating between a collapsed and expanded view](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygya5u9-GM3-Styles-Motion-Transitions-ApplyingTransitions-5-1-v01.mp4?alt=media)

[Video: close Don’t Switching between horizontal and vertical carousel layouts creates a confusing spatial model](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygyav9v-GM3-Styles-Motion-Transitions-ApplyingTransitions-5-2-v01.mp4?alt=media)

#### Unified direction

Movement during a transition must follow a single direction. Rather than shifting separately, components are clustered and travel along one main axis. Only key items, such as hero images, stay constant while the transition occurs. This technique directs the attention of the user.

[Video: check Do This transition has a simple vertical motion that’s easy to follow](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygybwyn-GM3-Styles-Motion-Transitions-ApplyingTransitions-6-1-v01.mp4?alt=media)

[Video: close Don’t Don’t animate many persistent elements independently. The various moving parts are distracting](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygycnpj-GM3-Styles-Motion-Transitions-ApplyingTransitions-6-2-v01.mp4?alt=media)

#### Clean fades

Ensure old content vanishes completely prior to the appearance of new content. This prevents partially transparent items from overlapping, which would create cluttered and distracting frames.

Ensure any cross fade is brief and masked by the most rapid phase of the transition.

[Video: check Do Fade content out before fading new content in to maintain a clean design](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygydts6-GM3-Styles-Motion-Transitions-ApplyingTransitions-7-1-v01.mp4?alt=media)

[Video: close Don’t Avoid showing cross faded content, the overlap of partially transparent elements can result in messy and distracting frames](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygyekln-GM3-Styles-Motion-Transitions-ApplyingTransitions-7-2-v01.mp4?alt=media)

Avoid using slow fades for components appearing or disappearing over other elements. Such effects produce distracting cross faded frames. When a fade is required, such as for a Dialog appearing centrally, employ a short duration to mask that transition segment.

[Video: close Don’t Don't fade a bottom sheet as it enters and exits, it creates distracting cross faded frames](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygyfxw6-GM3-Styles-Motion-Transitions-ApplyingTransitions-8-v01.mp4?alt=media)

#### Simple style

Avoid using overly ornate motion for transitions. Because they occur often, cover much of the display, and mainly exist to assist users in completing goals, they should remain simple.

[Video: check Do Transitions should have a simple style](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygyi588-GM3-Styles-Motion-Transitions-ApplyingTransitions-9-1-v01.mp4?alt=media)

[Video: close Don’t Common transitions should not use overt style effects like bouncy springs](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygyja80-GM3-Styles-Motion-Transitions-ApplyingTransitions-9-2-v01.mp4?alt=media)

### Choosing a transition pattern

To select an appropriate transition for a specific scenario, keep these points in mind:

#### Container transform

Establishing a connection among components is done very efficiently with this approach. Because its visual impact is the most intense, apply it only in appropriate situations. Think about employing it for:

1. Expressive hero moments
2. Elements that expand to show detail and then collapse within shallow hierarchies
3. Establishing a fluid link among elements

**Check out the studies regarding container transform advantages [here](https://material.io/blog/motion-research-container-transform).**

[Video: check Do A container transform creates a clear connection between the thumbnail and expanded image. It also makes this hero transition more expressive.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygykdgf-GM3-Styles-Motion-Transitions-ApplyingTransitions-10-1-v01.mp4?alt=media)

[Video: close Don’t Don't use container transform in apps with deep hierarchies, the motion becomes excessive. The expressive style also doesn't fit this utility focused navigation.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygyl1ui-GM3-Styles-Motion-Transitions-ApplyingTransitions-10-2-v01.mp4?alt=media)

Instead of utilizing backward and forward transitions, employ a container transform transition during hero moments.

[Video: close Don’t Don't use forward and backward transitions on hero moments like opening a photo memory](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygyn2vj-GM3-Styles-Motion-Transitions-ApplyingTransitions-11-v01.mp4?alt=media)

#### Forward and backward

Platform standard settings for backward and forward navigation ought to be utilized by iOS and Android. This approach remains up to date during platform refreshes and is uncomplicated to execute. A basic motion style is provided by these, which fits this frequent transition.

[Video: check Do Platform default forward and backward transitions are a sensible choice for common navigation](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygyo6nk-GM3-Styles-Motion-Transitions-ApplyingTransitions-12-1-v01.mp4?alt=media)

[Video: exclamation Caution Container transform transitions require custom implementations and the motion may feel excessive when used frequently](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygyoxdg-GM3-Styles-Motion-Transitions-ApplyingTransitions-12-2-v01.mp4?alt=media)

#### Lateral

To explore related items within a single group, such as moving across tabs in a media library, use lateral transitions. Horizontal sliding suggests that the content area can be swiped to move between peer elements.

[Video: check Do A tab component uses a lateral transition type](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygyq7yo-GM3-Styles-Motion-Transitions-ApplyingTransitions-13-1-v01.mp4?alt=media)

[Video: exclamation Caution Fading content as it slides makes the peer relationship and swipe gesture less obvious. The style also may be confused with a forward and backward transition.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygyr0oo-GM3-Styles-Motion-Transitions-ApplyingTransitions-13-2-v01.mp4?alt=media)

Avoid employing a Lateral transition when moving between screens in a hierarchy. Shifting content across the entire screen width feels too much for a transition that happens often. Furthermore, it suggests that screens are equal peers, which does not reflect their actual hierarchical structure.

[Video: close Don’t A lateral transition should not be used for common forward and backward navigation as it results in an excessive amount of motion](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygysi3q-GM3-Styles-Motion-Transitions-ApplyingTransitions-14-v01.mp4?alt=media)

#### Top level

A rapid fade effect handles the shift to another destination upon selecting a drawer, rail, or navigation bar. Because top level destinations may be unrelated, this movement is designed to avoid implying a link between pages.

Avoid using a lateral transition pattern for this navigation style. Because it suggests top level destinations are swipeable, it clashes with components such as swipe-able list items or carousels.

[Video: check Do A top level transition type is used with a navigation bar, rail and drawer](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygytotc-GM3-Styles-Motion-Transitions-ApplyingTransitions-15-1-v01.mp4?alt=media)

[Video: close Don’t Don't use a lateral transition to move between top level destinations. The gesture conflicts with carousel and list item gestures.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygyuc8i-GM3-Styles-Motion-Transitions-ApplyingTransitions-15-2-v01.mp4?alt=media)

#### Enter and Exit

Employ this transition style when presenting a component within the primary UI of a screen. It might function as a modal, such as a dialog that demands user input. Alternatively, it can permit concurrent interaction with two UI areas, similar to a typical bottom sheet placed atop a map.

Avoid employing this style to move through hierarchical screens. Because it slides content across the entire screen height, the connection between screens becomes ambiguous and the effect is too much.

[Video: check Do This bottom sheet uses an enter and exit transition pattern](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygyvia4-GM3-Styles-Motion-Transitions-ApplyingTransitions-16-1-v01.mp4?alt=media)

[Video: close Don’t Don't use an enter and exit pattern for navigating hierarchical screens](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygywcfr-GM3-Styles-Motion-Transitions-ApplyingTransitions-16-2-v01.mp4?alt=media)

## Transitions: Transition patterns

<!-- sources: transition-patterns (single-source) -->

Brief animations known as transitions link separate components or entire app screens. Since they clarify app functionality, they are essential for superior user experiences. An expressive, premium feel results from transitions that are crafted well. For any robust motion implementation, these must be the primary focus.

Six typical ways to transition are listed here:

1. [Container transform](https://m3.material.io/m3/pages/motion-transitions/transition-patterns#b67cba74-6240-4663-a423-d537b6d21187)
2. [Forward and backward](https://m3.material.io/m3/pages/motion-transitions/transition-patterns#df9c7d76-1454-47f3-ad1c-268a31f58bad)
3. [Lateral](https://m3.material.io/m3/pages/motion-transitions/transition-patterns#8d4ec98f-60dc-47a9-901e-88fa2c43f18a)
4. [Top level](https://m3.material.io/m3/pages/motion-transitions/transition-patterns#f852afd2-396f-49fd-a265-5f6d96680e16)
5. [Enter and exit](https://m3.material.io/m3/pages/motion-transitions/transition-patterns#e1c2a650-d7a4-4a6d-9025-e6b7845291ed)
6. [Skeleton loaders](https://m3.material.io/m3/pages/motion-transitions/transition-patterns#b39a0641-1b44-4864-83f5-fac38e0bd94a)

[Video: Small, colorful blobs are animated with different motion styles corresponding to the six transition patterns.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfqbdij-GM3-Transitions-TransitionPatterns-1-v01.mp4?alt=media)

### Container transform

To display additional information, this method smoothly converts a component, such as a Card that grows into a details page.

- **Frequent pairings:** chips, FABs, sheets, search boxes, image galleries, lists, and Cards
- **Further details:** [UX Research](https://material.io/blog/motion-research-container-transform), [Guidelines](https://m3.material.io/m3/pages/motion-transitions/applying-transitions#50f9fc3f-c7e2-4099-b614-7c36b1c5285d), [Android implementation](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md#container-transform)

To link the initial and final phases of a transition smoothly, persistent elements are employed. A container, defined as a shape denoting a bounded region, serves as the typical persistent element. Significant items, such as a hero image, may also fulfill this role. This specific transition pattern establishes the most powerful bond among elements and is viewed as the most expressive.

[Video: A container transform is used when opening an app and a card. This makes the relationship between screens clear and gives an expressive quality to the transition.](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfqc556-GM3-Transitions-TransitionPatterns-2-v01.mp4?alt=media)

##### Between full-screen views

[Video: A container transform is used to expand this image to a fullscreen view](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfqdipk-GM3-Transitions-TransitionPatterns-3-1-v01.mp4?alt=media)

[Video: A container transform is used to expand this List item to a fullscreen view](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrbw3w-GM3-Transitions-TransitionPatterns-3-2-v01.mp4?alt=media)

[Video: A container transform is used to expand this Card and Search box to a fullscreen view](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrcr6e-GM3-Transitions-TransitionPatterns-3-3-v01.mp4?alt=media)

##### Within a screen

[Video: A container transform is used to expand this search box](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrdrxa-GM3-Transitions-TransitionPatterns-3-4-v01.mp4?alt=media)

[Video: This container transform FAB transition has a persistent container and icon](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrem0q-GM3-Transitions-TransitionPatterns-3-5-v01.mp4?alt=media)

[Video: A container transform is used on an expanding Sheet](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrf9ld-GM3-Transitions-TransitionPatterns-3-6-v01.mp4?alt=media)

### Forward and backward

Employ this method to move across screens in sequential hierarchical tiers, such as going from an inbox into a message thread.

- **Typical pairings** : buttons, links, cards, Lists
- **Further reading:** [Guidelines](https://m3.material.io/m3/pages/motion-transitions/applying-transitions#41b11a78-b88f-4972-904c-880bc348acc8) , [Android implementation](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md#shared-axis)

Moving between screens in a forward or backward direction is signaled by a horizontal sliding motion. Default styles vary across iOS and Android:

**1. Android** employs a fade during screen slides. Because screens avoid sliding across the entire device width, the quantity of motion is lowered.

**2.** A parallax effect is employed by **iOS**, which causes the foreground to move faster than the background. Motion is decreased by this as well.

[Video: 1. Android’s default forward and backward transition 2. iOS’ default forward and backward transition](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrilua-GM3-Transitions-TransitionPatterns-4-v01.mp4?alt=media)

[Video: A filled button on Android uses a forward and backward transition](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrjhm3-GM3-Transitions-TransitionPatterns-4-1-v01.mp4?alt=media)

[Video: A card on iOS uses a forward and backward transition](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrkcfn-GM3-Transitions-TransitionPatterns-4-2-v01.mp4?alt=media)

[Video: A search icon button in Android uses a forward and backward transition](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrldpn-GM3-Transitions-TransitionPatterns-4-3-v01.mp4?alt=media)

[Video: Tapping a list item on a tablet uses a forward and backward transition](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrmnfg-GM3-Transitions-TransitionPatterns-4-4-v01.mp4?alt=media)

### Lateral

Employ this method to move across equivalent content within a single hierarchical tier, such as when you swipe through content library tabs.

- **Typical pairings:** image galleries, carousels, and Tabs
- **Further details:** [Guidelines](https://m3.material.io/m3/pages/motion-transitions/applying-transitions#3d5c16ce-7350-4a33-9d2b-598a7591d4e6)

A sliding movement, akin to moving back and forth, defines lateral transitions, though they avoid parallax or fade effects. Elements move together as groups, which establishes a clear peer relationship. This suggests that navigation can be achieved by swiping elements gesturally.

[Video: A lateral transition is used when tapping or swiping a Tab component](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrnslm-GM3-Transitions-TransitionPatterns-5-1-v01.mp4?alt=media)

[Video: A lateral transition is used when swiping through a photo album](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfroshf-GM3-Transitions-TransitionPatterns-5-2-v01.mp4?alt=media)

[Video: A lateral transition used with a Carousel component](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrpmn2-GM3-Transitions-TransitionPatterns-5-3-v01.mp4?alt=media)

### Top level

To move among the primary areas of an application, such as by selecting a spot in a Navigation bar, employ this method.

- **Typical pairings:** navigation drawer, navigation rail, and Navigation bar
- **Further details:** [Guidelines](https://m3.material.io/m3/pages/motion-transitions/applying-transitions#ab8885f6-5517-419d-80de-bea50cd10467) , [Android implementation](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md#fade-through)

A fade-out effect occurs for the departing screen, followed by a fade-in for the arriving one. Because top level destinations may lack a clear connection, this animation avoids using persistent elements or grouping to avoid implying a tight link between screens.

[Video: A navigation bar uses a top level transition](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrrw39-GM3-Transitions-TransitionPatterns-6-1-v01.mp4?alt=media)

[Video: Tapping an item in a navigation drawer uses a top level transition to move between destinations](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfs0nn2-GM3-Transitions-TransitionPatterns-6-2-v01.mp4?alt=media)

[Video: A navigation rail uses a top level transition](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfs1jfp-GM3-Transitions-TransitionPatterns-6-3-v01.mp4?alt=media)

### Enter and exit

Employ this method for adding or taking away a component from view. Elements might arrive and depart inside the screen's edges, such as a dialog that pops up above an app. Alternatively, they may move across the screen's borders to enter or leave, similar to how a bottom sheet or navigation drawer slides in and out.

#### Within screen bounds

- **Typical pairings:** tooltips, time pickers, snackbars, menus, dialogs and FABs
- **Further details:** [Guidelines](https://m3.material.io/m3/pages/motion-transitions/applying-transitions#56675bd6-5e69-4fa8-b075-d694e8cb3ad4)

**Android** elements grow or shrink on the y or x axis during their entrance and exit. Motion on the z-axis or scaling is not used because these suggest shifts in elevation, contradicting the diminished elevation approach of M3.

**iOS** elements consistently resize while appearing and disappearing during transitions.

[Video: 1. Android enter and exit transitions 2. iOS enter and exit transitions](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfs2znj-GM3-Transitions-TransitionPatterns-7-1-v01.mp4?alt=media)

Where a component is positioned on the display determines its entry path, as it grows away from the border of the device. For instance, a snackbar located at the screen bottom grows upwards, while a menu at the screen top grows downwards.

[Video: A menu at the top of the screen expands downwards as it enters](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfs4dk9-GM3-Transitions-TransitionPatterns-7-2-v01.mp4?alt=media)

[Video: A snackbar and FAB use an enter and exit transition](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfs56ki-GM3-Transitions-TransitionPatterns-7-3-v01.mp4?alt=media)

#### Beyond screen bounds

- **Typical pairings:** sheets, navigation drawer, navigation rail, navigation bar, banners, and App bars
- **Further details:** [Guidelines](https://m3.material.io/m3/pages/motion-transitions/applying-transitions#1b704202-167d-48d5-bca1-614cf050de1b)

**Android** elements grow or shrink across the y or x axis while sliding off or onto the display. This highlights their form, giving a basic transition added expression.

**iOS** elements move across the display edges while maintaining their form.

[Video: 1. Android enter and exit transitions 2. iOS enter and exit transitions](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfs6out-GM3-Transitions-TransitionPatterns-7-4-v01.mp4?alt=media)

Main content may share an elevation level with components such as a side sheet during their entry and exit. Coplanar sheets reduce the space available for content.

[Video: A coplanar side sheet uses an enter and exit transition](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygxnh2p-GM3-Transitions-TransitionPatterns-7-5-v01.mp4?alt=media)

By using a scroll gesture, components may move in or out of the visible screen area. This creates additional room for browsing.

[Video: A top app bar slides off and on screen during a scroll](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygxorck-GM3-Transitions-TransitionPatterns-7-6-v01.mp4?alt=media)

[Video: A navigation bar slides off and on screen during a scroll](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygxpdy1-GM3-Transitions-TransitionPatterns-7-7-v01.mp4?alt=media)

To create a consistent spatial framework for an application, use the location components enter and exit.

1. To show that the notification drawer is pullable from above, a **notification** slides in from the top
2. A **nav drawer** slides in from the left side to clarify its off-screen position for users
3. From the screen's base, the keyboard and a **bottom sheet** appear. Because the bottom area is most accessible, this is a logical default entry point for sheets.

[Video: The direction of enter and exit transitions help establish a coherent spatial model](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygxqtbv-GM3-Transitions-TransitionPatterns-7-8-v01.mp4?alt=media)

### Skeleton loaders

To move from a brief loading phase to a complete UI, employ this pattern.

- **Read more** : [Guidelines](https://m3.material.io/m3/pages/motion-transitions/applying-transitions#b82b5150-609b-4540-903b-2b900ef830aa)

To signal where data shall be displayed after loading, UI abstractions called Skeleton loaders are employed. These are paired with additional transitions to minimize the feeling of delay and keep layouts steady during content retrieval.

[Video: A skeleton loader is used after an app launches to indicate content is loading](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygxs24v-GM3-Transitions-TransitionPatterns-8-1-v01.mp4?alt=media)

To show that progress is indeterminate, Skeleton loaders utilize a gentle pulsing effect. This motion begins in the upper left corner and travels toward the lower right.

After the content loads, it rapidly appears over the skeleton loader via a fade effect.

[Video: A pulsing animation indicates indeterminant loading](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygxtkjx-GM3-Transitions-TransitionPatterns-8-2-v01.mp4?alt=media)

[Video: Content quickly fades in once it's loaded](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygxuime-GM3-Transitions-TransitionPatterns-8-3-v01.mp4?alt=media)
