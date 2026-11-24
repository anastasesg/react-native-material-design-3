---
paths:
  - "src/**/*.{ts,tsx}"
  - "example/**/*.{ts,tsx}"
---

# Motion

Full reasoning, evidence and the pattern-by-pattern guide are in `docs/stack-playbook.md`. Read the matching section before animating anything new or changing an existing animation. This file is the short version.

## Always

- Every spring carries `mass`. `withSpring` defaults to mass 4 when it gets only `stiffness` and `damping`, so the theme tokens include `mass: 1` and `SpringConfig` requires it. Take springs from the theme tokens (`useMotionConfig`, `usePresence`, or `motion.spring`), never hand-written numbers, and pass a derived config such as `{ ...spring, velocity }` with `mass` intact. Layout-transition builders need `.mass(1)` set by hand.
- Call JS from the UI thread with `scheduleOnRN(fn, ...args)` from `react-native-worklets`. Do not add `runOnJS`; it is deprecated. Convert a `runOnJS(f)(a, b)` you touch to `scheduleOnRN(f, a, b)`.
- Animate `transform` and `opacity`. A layout property (`width`, `height`, `flexGrow`) in `useAnimatedStyle` needs a reason, usually that neighbours must reflow, and a short comment saying so.
- Unistyles and Reanimated never set the same property on the same view; combine them as `style={[styles.x, animatedStyle]}`.
- Write gesture callbacks inline in the hook config. A callback inside `useCallback` or `useMemo` needs `'worklet'` as its first statement. Memoize the config object, not the callbacks one by one.
- One `GestureDetector` takes hook gestures only. Use `usePanGesture`, `useTapGesture` and the other `use*Gesture` hooks; do not add `Gesture.*` builders.

## Choosing a primitive

- Interaction progress, shape morph, gesture release: shared value plus `withSpring`.
- Siblings that move together: one group shared value in the component context and a derived geometry that every item reads. Do not give each item its own geometry maths.
- Items added, removed or reordered by state: `layout={LinearTransition.springify().stiffness(s).damping(d).mass(1)}`.
- Overlays with several views sharing one progress: `usePresence`. Single leaf views: `entering`/`exiting`.
- Selection indicator: `translateX` plus `scaleX` or `width`, from `onLayout`.

## Not in this library

- Shared element transitions (off in the installed Reanimated), CSS transitions for springs, RN `Animated`, worklet runtimes, `<Activity>` for exit animations.
- A new `<Modal>` for an animated overlay. RN `Modal` creates a native window on every mount, which causes visible animation lag. Use an always-mounted, absolutely positioned `View` with a `zIndex`, set `pointerEvents={isOpen ? 'auto' : 'none'}`, and animate opacity.

## When the stack changes

Run `bash scripts/check-stack.sh`. If it reports drift, re-check the playbook sections it names before trusting this rule.
