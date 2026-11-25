---
paths:
  - "src/**/*.{ts,tsx}"
  - "example/**/*.{ts,tsx}"
---

# Unistyles (react-native-unistyles 3.8.x)

Source of truth is the official docs, mirrored at `.claude/skills/unistyles/references/llms-full.txt`. For anything below that needs more detail, load the `unistyles` skill and run `unistyles-docs.sh section "<heading>"` instead of guessing.

## Pitfalls

- Merge styles with array syntax, `style={[styles.a, styles.b]}`. Never spread a unistyle (`{...styles.a}`); it detaches the C++ state, merges in unpredictable order and warns in `__DEV__`. Shipping that warning is a bug.
- Read `theme` and `rt` inside the style that uses them. The Babel plugin marks each style's dependencies from the style's own code and does not follow a local variable, so a style that takes a color from a shared object (`const colors = { … theme.scheme.surface }`) never updates on a theme change, and nothing warns. Repeat the lines instead, as `app-bar.tsx` does. A local variable holding an `rt` value is missed the same way. A helper called inside the style with `theme` as its argument is tracked.
- Never put a unistyle inside `useAnimatedStyle` (`...styles.container`). Keep unistyles and Reanimated on separate style objects and combine them in the array: `style={[styles.container, animatedStyle]}`. Both libraries writing the same property on one view fight at the ShadowTree.
- Call `styles.useVariants({...})` before reading `styles.*` in the component body. Boolean variants are keyed `true` / `false`, with `default` as the fallback key.
- Pass animated or consumer overrides last in the style array; the last entry wins.
- Spreading a typography token into a `variants` object can widen its types under 3.8 (`fontWeight` becomes `string`). Keep typography tokens outside `variants`, as `navigation-rail.tsx` does, or narrow them where the type matters.
- The theme field is `pallettes` (double l) throughout this library.

## Reading the theme

- Inside `StyleSheet.create((theme, rt) => ...)`: the default. Use `rt` for insets, screen size and font scale.
- Inside a worklet (`useAnimatedStyle`, `useDerivedValue`): `useAnimatedTheme()` from `react-native-unistyles/reanimated`, read as `theme.value.<path>`. It re-runs the worklet on theme change without re-rendering, and respects a parent `ScopedTheme`. `UnistylesRuntime.getTheme()` does not trigger worklet updates.
- Inside an event handler or other one-shot callback: `UnistylesRuntime.getTheme()`.
- Animated colors that come from variants: `useAnimatedVariantColor(styles.x, 'backgroundColor')`.

## Third-party views: `withUnistyles`

Follow the docs' decision order: `react-native` and Reanimated views with `style` need nothing; wrap anything else (SVG `Path`/`Circle`, an `Icon` taking `color`, `NativeTextInput`) with `withUnistyles` so only that component re-renders. Map non-style props with `uniProps={(theme, rt) => ({ color: theme.scheme.onSurface })}`. Existing examples: `switch.tsx`, `slider.tsx`, `progress-indicator.tsx`, `text-field.tsx`. Create the wrapped component once at module scope, never inside a component.

## `useUnistyles`: allowed, but last

The hook re-renders the component whenever anything it reads changes, so it is the last resort, not forbidden. Acceptable cases: styling React Navigation props (navigation never re-renders screens), third-party views that `withUnistyles` cannot wrap, and example-app tooling such as `config-panel.tsx`. Never use it in a library component that `StyleSheet.create`, `withUnistyles` or `useAnimatedTheme` can serve. Only values actually read subscribe, so read `theme` / `rt` fields directly where used.

## `ScopedTheme`

`<ScopedTheme name="dark">` fixes a subtree to one registered theme; `invertedAdaptive` flips the adaptive theme and cannot combine with `name`; `reset` opts a child out. Library components must not assume the global theme: read styles through `StyleSheet.create` and `useAnimatedTheme` so a scoped parent is respected. Not used in this repo yet.

## Library-author notes

- The package is New Architecture only: react-native >=0.85, React 19, TypeScript >5.0. This matches the peer ranges in `package.json`.
- `StyleSheet.configure` must run before any user code references a library `StyleSheet`; this is why `react-native-material-design/init` exists.
- Consumers need the Babel plugin's `autoProcessPaths` to include this package's compiled output. Match a path narrow enough not to hit unistyles' own files (`react-native-material-design/lib`, never the bare package name), because the match is a substring on the full filesystem path.
- The experimental Metro integration (`react-native-unistyles/metro`, `withUnistylesConfig(config)` in `metro.config.js`) replaces the Babel plugin and needs no options; setting up both throws. With it, `styles.useVariants()` returns the styles to read (`const s = styles.useVariants({...})`); the Babel plugin form this library uses today still works. Do not migrate without being asked.
- If the React Compiler is added through `babel.config.js` in a bare project, it must run after the unistyles plugin, and the Metro integration cannot be combined with that setup. The example app enables `reactCompiler` through Expo, which needs no extra config.
- `initialTheme` together with `adaptiveThemes: true` in `StyleSheet.configure` throws. Pick one.
- Helper types `AppTheme`, `AppThemeName` and `AppBreakpoint` are exported from `react-native-unistyles` (confirmed in 3.8.2 `src/index.ts`).
- `RepackUnistylePlugin` is deprecated since 3.9.0; irrelevant here (Metro only).

## Version caveat

Installed: 3.8.2. The docs are published for the latest release and reference "since 3.9.0" for the Re.Pack deprecation, so other pages may describe behavior newer than 3.8.2. When a doc claim looks version-sensitive, check `node_modules/react-native-unistyles/src` before relying on it. The variant-widening note above is not from release notes (none were found for 3.8); the only evidence in this repo is that commit 3eb7eae moved the rail label typography out of `variants` during the upgrade.
