<!-- stack-versions: react-native-reanimated=4.7.1 react-native-worklets=0.13.1 react-native-gesture-handler=3.3.0 react-native=0.88.1 react=19.3.0 -->
<!-- stack-claim: reanimated-shared-element-flag-default=false -->
<!-- stack-claim: worklets-runOnJS-deprecated=true -->
<!-- stack-claim: reanimated-withSpring-default-mass=4 -->

# Stack playbook

Which primitive to use for each motion pattern, and why, for the versions in the header comments above. Written 2026-11-24 from the research reports in `logs/claude-config/stack-research/` (`reanimated.md`, `worklets-rn-react.md`, `gesture-handler.md`), the installed package sources, and a lab of five spikes. Run `bash scripts/check-stack.sh` after any dependency bump; it compares installed versions and the three claims above with this file and tells you what to re-check.

Docs at docs.swmansion.com track newer releases than the ones installed (Reanimated 4.8, gesture-handler 3.5). A claim sourced only from docs, not from the installed source, is marked "docs".

## How the evidence was gathered

- Research: docs, release notes and installed type definitions. Nothing in the research reports was run.
- Lab: `example/app/components/lab.tsx` (deleted after use). The user ran it on a device and reported "seems to be working great". That is one overall report, not a per-spike result, so the spike evidence below is recorded as user-reported, not measured. No frame rates, no Android run, and no accessibility test were captured.
- Spike 2 (shared element transition) ran as a control with the flag off, so shared element transitions are unverified.

## Rules that apply to every pattern

- Springs: always carry `mass`. `withSpring` merges your config over `GentleSpringConfig`, whose mass is 4, not 1 (installed `springConfigs.ts` and `spring.ts`). The theme tokens are written for mass 1 and now include `mass: 1`; see "Spring mass fix" below.
- JS callbacks from the UI thread: `scheduleOnRN(fn, ...args)` from `react-native-worklets`. `runOnJS` is `@deprecated` in worklets 0.13.1 and in Reanimated's re-export, and it is only a wrapper around `scheduleOnRN`. Do not add new `runOnJS` calls. `scheduleOnUI` replaces `runOnUI`; `runOnUISync` is not deprecated.
- Animate transforms and opacity. Layout properties (`width`, `height`, `flexGrow`) in `useAnimatedStyle` force a Yoga pass every frame; use them only where the spec needs neighbours to reflow, and keep the animated view count small. `flexBasis` cannot be animated on native.
- Keep Unistyles and Reanimated on separate style objects in an array. Never let both set the same property of the same view (see `.claude/rules/unistyles.md`).
- Callbacks in gesture-handler hook configs are auto-workletized only when written inline. A callback wrapped in `useCallback`/`useMemo` needs an explicit `'worklet'` directive or it silently runs on the JS thread.
- Reduced motion goes through `useMotionConfig` (`resolveSpring`), so every spring respects it. Layout and presence builders need `.reduceMotion()` or the same policy applied by hand.
- React Compiler: Reanimated docs say to use `.get()`/`.set()` instead of `.value` in component code under the compiler. `src/` uses `.value` throughout. This is harmless while the library is not compiled; if the library itself is ever compiled, plan a per-file `'use no memo'` or a migration. Unverified at runtime.

## Patterns

### Press feedback and interaction progress
- Use: shared values driven by `withSpring` from the UI-thread gesture callbacks. This is what `Pressable` already does (`useTapGesture`, `useHoverGesture`, `useLongPressGesture`, with separate spatial and effects springs).
- Why: no re-render and no thread hop; effects springs do not overshoot, spatial ones may.
- Do not replace with: gesture-handler's `Touchable` (native opacity/scale only, JS callbacks, no pressed or hover state exposed), or CSS pseudo-selectors (duration-based, no springs). CSS `:hover`/`:focus` is acceptable only for a plain state-layer opacity on web.
- Keep in mind: a plain `View` with `useTapGesture` may not get TalkBack or Android keyboard activation. Unverified; test on device before relying on it.

### Shape morph
- Use: `useAnimatedStyle` returning `borderRadius` (or the four corners) interpolated from the interaction progress. Not a layout property. Surface already owns this; consumers pass overrides through `style`.
- Clamp the interpolated radius, since spring overshoot can go below 0 (rendering of a negative radius per platform is unverified). Use absolute numbers, not percentages, when interpolating.

### Group choreography (siblings affect each other)
- Continuous, driven by a gesture or a selection: one group-level shared value, provided through the component context, and every item derives its own geometry from it. Spike 4 did this with a single `progress` shared value feeding a `useDerivedValue` that returns all widths and offsets, then one `useAnimatedStyle` per item. User report: works. This guarantees neighbours always agree, which is the failure that two separate geometry models cause. The navigation rail shares one expanded `progress` through its context this way.
- Discrete, driven by React state (items added, removed, reordered, a section expands): let React change the layout and put `layout={LinearTransition.springify()...}` on the affected siblings. Spike 1 and 3 ran this on Unistyles-styled views with a variant colour change; user report: works.
- Layout transition springs: `.springify().stiffness(s).damping(d).mass(1)`. The 4.7.1 builder drops falsy values, so `.duration(0)` and `.overshootClamping(false)` are ignored until 4.8.0.
- Open: a theme or breakpoint switch during a running layout transition has not been tried.

### Presence and exit
- Use: `usePresence` for anything orchestrated: one progress value drives several views (scrim, container, content) and completion flips the `mounted` flag. Neither React 19's `<Activity>` (no exit mechanism) nor Reanimated `exiting` (one view, no shared progress) replaces that.
- Use `exiting`/`entering` only for leaf cases: a removed chip, a list row, a snackbar with nothing else tied to it. Custom springs go through a worklet function or `FadeOut.springify()....withCallback()`.
- Today `usePresence` has no consumers: it ignores reduced motion, so `search` and `overlay.tsx` (which hosts the dialog, the pickers and the modal sheets) keep their presence on `useMotionConfig` with `scheduleOnRN`, and snackbar hand-rolls the `mounted` state. Adopting one presence path, and replacing the remaining `runOnJS(setMounted)` calls with `scheduleOnRN`, is component work for later sessions.
- Modal: layout animation and RN `Modal` removal is a known crash area (fixed in Reanimated 4.7.2/4.8.0). `src/` still uses `<Modal>` in 2 files, against the guidance in `.claude/rules/motion.md`.

### Selection indicator
- Use: shared values for `translateX` and `scaleX`, or `width` if the pill shape must not distort, targets from `onLayout`. A layout transition cannot move a view between parents, and shared element transitions are off in 4.7.1 and meant for screen transitions.

### Expand and collapse
- One-shot toggles: conditional children plus `layout={LinearTransition...}` on the container and its following siblings; no measuring, handles auto height.
- Interactive or partly open (accordion drag): measured height in a shared value, `height = progress * measured`, `overflow: 'hidden'`. Pays the per-frame layout cost. No `height: 'auto'` animation exists.

### Stagger
- `.delay(index * step)` on entering, exiting and layout builders, or `withDelay(index * step, withSpring(...))` for shared values. Each item keeps its own spring. Collapse the step to 0 under reduced motion.

### Gesture-driven motion
- Use: `usePanGesture`; store the start value in `onActivate` (not `onBegin`, which fires before the dead zone), write `start + e.translationX` in `onUpdate`, release with `withSpring(target, { ...spring, velocity: e.velocityX })` (the theme spring carries `mass`) in `onDeactivate`. Call JS with `scheduleOnRN`. Use `activeOffset*`/`failOffset*` so a vertical scroll wins until the pan is clearly horizontal.
- Shared values in the gesture config (`enabled`, `minDistance`, offsets, `hitSlop`) bind natively with no re-render; an `enabled` shared value does re-render the detector. Spike 5 toggled `enabled` and `minDistance` this way; user report: works. Keep config objects memoized, or they rebind every render.
- Detector rule: one `GestureDetector` takes hook gestures or legacy `Gesture.*` builders, never both, and relations between the two are unsupported. New code uses hooks only. The library has no `LegacyComposedGesture`.
- Apply animated styles to an `Animated.View` that is a child of the detector; the detector itself is `display: contents`.
- Gestures need a `GestureHandlerRootView` ancestor, including inside `Modal` content on Android (docs). `overlay.tsx` supplies one for every host, which covers the bottom sheet's pan gesture; unverified on a device.

## Not used, and why

- Shared element transitions: experimental and off in 4.7.1 (`ENABLE_SHARED_ELEMENT_TRANSITIONS: false`, native rebuild to change). 4.8.0 turns them on by default but needs worklets 0.14 and RN 0.87 to 0.89. They are a navigation and screen feature; do not build library components on them.
- CSS transitions and animations: no spring primitive. Pseudo-selector use with Unistyles is unverified.
- RN `Animated` and its 0.85 Animation Backend: no reason found to switch from Reanimated.
- `createWorkletRuntime` and Bundle Mode: app-level or irrelevant to a component library.
- `<Activity>`, `useEffectEvent`: `useEffectEvent` could replace the `eslint-disable` in `usePresence` (`onExitComplete`), but it must not be called from a worklet.

## Shared building blocks

Decided from the research and the lab, to be built in the component sessions that need them, not here:
- `usePresence` is the single presence path. Consume it from the overlays that hand-roll `mounted` today.
- A group-motion context, created with `createComponentContext`: one shared `progress` (or pressed index) plus a derived geometry value that items read. Needed by button groups, and used by the navigation rail for its expanded progress; confirmed only by spike 4.
- A small `useLayoutTransition(speed)` hook returning a memoized `LinearTransition` built from the theme spring with `mass(1)`. The shared values from `useMotionConfig` cannot feed builders, which need plain numbers.

## Spring mass fix

The theme tokens in `src/utilities/defaults/motion.ts` are written for mass 1. For example `fastSpatial` is `{ damping: 33.9, stiffness: 800 }`, a damping ratio of 0.6 at mass 1 (`2 * 0.6 * sqrt(800) = 33.9`). Before the fix no call passed `mass`, so all 90 `withSpring` calls in 20 files ran at Reanimated's default mass of 4: about half the damping ratio and half the natural frequency, so roughly twice as slow and twice as bouncy as the M3 token, with the effects springs (ratio 1, must not overshoot) overshooting. `resolveSpring` also computed reduced-motion damping assuming mass 1.

Fixed at the token source: `SpringConfig` now requires `mass`, every default token is built with `mass: 1`, and `resolveSpring` derives reduced-motion damping from `config.mass`. The 90 call sites pass the token through and did not change. A consumer override of `motion.springs` is deep-merged onto the defaults, so an override of `{ damping, stiffness }` keeps `mass: 1`. Spatial animations are now noticeably quicker and less bouncy than before; that is the specified M3 behaviour, confirmed by arithmetic and not yet compared on a device.

## Re-check list after a dependency bump

- Reanimated 4.7.2: patch bump within the same RN 0.86 to 0.88 and worklets 0.13 window; fixes Android entering-view bugs, `LayoutAnimation` crashes and Android text losing its last word after animating `fontSize`, `letterSpacing` or `lineHeight` (relevant to variable-font text animation).
- Reanimated 4.8.0 with worklets 0.14: turns shared element transitions on, fixes the builder's falsy-value handling, adds `runOnRNSync`. Needs a compatibility check first.
- gesture-handler 3.4 and 3.5: `immediatePressOut`; 3.5.0 removes `disableReanimated` (not used here).
- `react-native-worklets` is imported by `src/` but is not a declared peer dependency.

## Unverified

- Behaviour of the lab spikes beyond the user's overall report; no performance numbers; Android and web not exercised.
- Layout transitions coexisting with Unistyles theme or breakpoint writes mid-animation.
- Shared element transitions in this repo.
- TalkBack, VoiceOver and keyboard activation of a `View` with `useTapGesture`.
- `.value` under the current React Compiler, and plugin ordering with the worklets plugin.
- Whether the Touchable and Pressable hover callbacks work on iOS (release notes say yes, docs say Android and web).
