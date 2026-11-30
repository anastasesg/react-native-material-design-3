# React Native Material Design

A cross-platform **Material Design 3** component library for React Native.

[![Alpha](https://img.shields.io/badge/status-alpha-orange.svg)]()
[![npm version](https://img.shields.io/npm/v/react-native-material-design.svg)](https://www.npmjs.com/package/react-native-material-design)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Platform](https://img.shields.io/badge/platform-ios%20%7C%20android%20%7C%20web-lightgrey.svg)](https://reactnative.dev/)

> **Alpha Software** — This library is under active development. APIs may change between releases. We welcome contributors, but don't use this in production yet.

## Design Philosophy

### Compose, don't configure

Components are assembled from sub-components rather than configured through props. You control the structure — the library handles the styling.

```tsx
<Button variant="filled" size="medium">
  <Icon name="send" />
  <Text>Send Message</Text>
</Button>
```

There's no `icon` prop, no `label` prop, no `trailing` slot. You compose what you need, in the order you want. The parent coordinates styles across its children automatically.

Button, Icon Button, Split Button, FAB and Extended FAB follow this pattern today. The other components are being rewritten to it, and some still take content through props.

### Built against the spec

Every component is implemented against the actual [Material Design 3 specifications](https://m3.material.io/components) — dimensions, color roles, state layers, motion, and accessibility.

### Animations that feel native

All animations run on the UI thread via `react-native-reanimated`. State layers, ripple-like interactions, layout transitions, and gesture-driven components all target 60fps without touching the JS thread.

### Theming from a single color

One source color generates an entire Material Design 3 color scheme — 49 semantic color roles, light and dark variants, tonal palettes — using Google's own [`@material/material-color-utilities`](https://github.com/material-foundation/material-color-utilities). The theme system is built on `react-native-unistyles` for C++-level style binding performance.

## Features

- **38 M3 components** — actions, navigation, selection, containment, communication, text input
- **Dynamic color** — generate complete themes from a single hex color
- **Adaptive themes** — automatic light/dark mode following system settings
- **3900+ icons** — Material Symbols in Outlined, Rounded, and Sharp styles
- **Cross-platform** — iOS, Android, and Web
- **TypeScript** — full type definitions for all components and theme tokens
- **Tree-shakeable** — import only what you use

## Quick Start

### Install

#### Expo

```bash
npx expo install react-native-material-design react-native-unistyles@^3.8.0 react-native-reanimated react-native-worklets react-native-gesture-handler react-native-svg react-native-nitro-modules@^0.37.1
```

#### React Native (bare)

```bash
bun add react-native-material-design react-native-unistyles@^3.8.0 react-native-reanimated react-native-worklets react-native-gesture-handler react-native-svg react-native-nitro-modules@^0.37.1
cd ios && pod install
```

### Babel configuration

The library uses `react-native-unistyles` internally. Since the Unistyles Babel plugin doesn't process `node_modules` by default, whitelist this package:

```js
// babel.config.js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'], // or your preset
    plugins: [
      [
        'react-native-unistyles/plugin',
        {
          root: 'app', // your app's source directory
          autoProcessPaths: ['react-native-material-design/lib'],
        },
      ],
    ],
  };
};
```

The path must be `react-native-material-design/lib`, not the bare package name: `autoProcessPaths` matches by substring of the full file path. In a bare React Native project, also add `'react-native-worklets/plugin'` as the last plugin. See [docs/setup.md](docs/setup.md) for details and the TypeScript setup.

### Initialize

Import the init module once at the root of your app. This configures the default theme and loads the icon fonts.

```tsx
// App.tsx or _layout.tsx
import 'react-native-material-design/init';
```

### Use a component

```tsx
import { View } from 'react-native';
import { Button } from 'react-native-material-design/ui/button';
import { Icon } from 'react-native-material-design/ui/icon';
import { Text } from 'react-native-material-design/ui/text';

export default function App() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text variant="headline" size="large">
        Hello, Material Design 3
      </Text>

      <Button variant="filled" size="medium">
        <Icon name="stars" />
        <Text>Get Started</Text>
      </Button>
    </View>
  );
}
```

## Theming

Generate a complete M3 color scheme from a single source color:

```tsx
import { generateTheme } from 'react-native-material-design';

const light = generateTheme({ dark: false, sourceColor: '#1976D2' }); // light theme from blue
const dark = generateTheme({ dark: true, sourceColor: '#1976D2' }); // dark theme from blue
```

To use a custom source color instead of the default purple, call `configure()` before any component renders, in place of the `init` import:

```tsx
// theme-config.ts — import this before components
import { configure } from 'react-native-material-design';

configure({ sourceColor: '#00796B' });
```

`configure()` also takes the motion scheme, font family, breakpoints and theme overrides; see [docs/setup.md](docs/setup.md).

Each theme provides `scheme` (49 color roles), `shape` (border radii), `typography` (17 type styles plus emphasized variants), `elevation` (shadow levels 0-5), `motion` (springs, easing curves and durations), `state` (interaction opacities) and `pallettes` (tonal palettes).

## Components and roadmap

Components are imported individually from `react-native-material-design/ui/*`.

<!-- roadmap:start -->

<!-- Generated by scripts/readme-roadmap.sh from scripts/component-map.tsv. Do not edit by hand. -->

**0 of 36 planned components are Ready.**

| Status                  | Count | Meaning                                                                             |
| ----------------------- | ----- | ----------------------------------------------------------------------------------- |
| Ready                   | 0     | Audited, with the fixes and checks done; anything unsupported is listed on its page |
| Usable, not yet audited | 27    | Implemented, with no current audit                                                  |
| Rewrite pending         | 8     | Implemented on an older API that will change                                        |
| Not started             | 1     | Planned, not implemented yet                                                        |
| Not planned             | 1     | Will not be implemented                                                             |

Ready does not mean tested on a device. A component stops being Ready when the audited part of its spec or tokens changes. Changes to the style specs or to the code do not reset it.

### Actions

| Component         | Status                  | Note                                                             |
| ----------------- | ----------------------- | ---------------------------------------------------------------- |
| Button            | Usable, not yet audited |                                                                  |
| Button Group      | Usable, not yet audited |                                                                  |
| Extended FAB      | Usable, not yet audited |                                                                  |
| FAB               | Usable, not yet audited |                                                                  |
| FAB Menu          | Usable, not yet audited |                                                                  |
| Icon Button       | Usable, not yet audited |                                                                  |
| Segmented Buttons | Not planned             | No longer recommended by Material 3; use connected button groups |
| Split Button      | Usable, not yet audited |                                                                  |

### Communication

| Component          | Status                  | Note |
| ------------------ | ----------------------- | ---- |
| Badge              | Rewrite pending         |      |
| Loading Indicator  | Usable, not yet audited |      |
| Progress Indicator | Rewrite pending         |      |
| Snackbar           | Usable, not yet audited |      |
| Tooltip            | Usable, not yet audited |      |

### Containment

| Component    | Status                  | Note |
| ------------ | ----------------------- | ---- |
| Bottom Sheet | Usable, not yet audited |      |
| Card         | Usable, not yet audited |      |
| Carousel     | Usable, not yet audited |      |
| Dialog       | Usable, not yet audited |      |
| Divider      | Usable, not yet audited |      |
| List         | Rewrite pending         |      |
| Side Sheet   | Usable, not yet audited |      |

### Navigation

| Component         | Status                  | Note                                                                  |
| ----------------- | ----------------------- | --------------------------------------------------------------------- |
| App Bar           | Usable, not yet audited |                                                                       |
| Navigation Bar    | Rewrite pending         |                                                                       |
| Navigation Drawer | Rewrite pending         | No longer recommended by Material 3; use the expanded navigation rail |
| Navigation Rail   | Rewrite pending         |                                                                       |
| Search            | Usable, not yet audited |                                                                       |
| Tabs              | Rewrite pending         |                                                                       |
| Toolbar           | Usable, not yet audited |                                                                       |

### Selection

| Component    | Status                  | Note |
| ------------ | ----------------------- | ---- |
| Checkbox     | Usable, not yet audited |      |
| Chips        | Usable, not yet audited |      |
| Date Picker  | Usable, not yet audited |      |
| Menu         | Usable, not yet audited |      |
| Radio Button | Usable, not yet audited |      |
| Scroll Field | Not started             |      |
| Slider       | Rewrite pending         |      |
| Switch       | Usable, not yet audited |      |
| Time Picker  | Usable, not yet audited |      |

### Text Input

| Component  | Status                  | Note |
| ---------- | ----------------------- | ---- |
| Text Field | Usable, not yet audited |      |

### Foundations

Icon, Shape, Text. These have no component spec, so they carry no status.

### Road to 1.0

- [ ] All planned components Ready (0 of 36)
- [ ] Stable API
- [ ] Tests
- [ ] Documentation site
- [ ] CI/CD

<!-- roadmap:end -->

## Requirements

| Dependency                   | Version   |
| ---------------------------- | --------- |
| React Native                 | >= 0.85   |
| react-native-unistyles       | ^3.8.0    |
| react-native-reanimated      | >= 4.7    |
| react-native-gesture-handler | >= 3      |
| react-native-svg             | >= 13     |
| react-native-nitro-modules   | >= 0.37.1 |
| TypeScript                   | > 5.0     |

Optional: `expo-router >=58` and `@react-navigation/native >=7` for navigation integration.

The example app runs on Expo 58 and React Native 0.88.

## Contributing

This project is open to contributions. It's early — things will break, APIs will change, and that's fine.

### Getting started

```bash
git clone https://github.com/anastasesg/react-native-material-design.git
cd react-native-material-design
bun install
bun run build
```

To run the example app:

```bash
bun run example:ios    # or example:android, example:web
```

The library builds via `react-native-builder-bob`. Run `bun run watch` during development for automatic rebuilds. Components follow the standard described in [docs/architecture.md](docs/architecture.md); `button.tsx` is the reference implementation.

### What we need help with

- **Bug reports** — if something doesn't match the M3 spec or doesn't work on a platform, open an issue
- **Component rewrites** — only five components follow the compound standard so far; the rest are listed in `scripts/legacy-components.txt` and need rewriting
- **Accessibility** — screen reader support, focus management, and keyboard navigation need attention
- **Testing** — there is no test suite yet
- **Documentation** — component-level docs, usage guides, and a docs site

### Before you submit a PR

- Run `bun run verify` (lint with fixes, typecheck, component and demo conformance checks, build, example typecheck). Any failing step blocks the PR
- Keep changes focused — one component or concern per PR
- If you're making a large change, open an issue first to discuss the approach

## License

MIT License — see [LICENSE](LICENSE) for details.

## Resources

- [Material Design 3](https://m3.material.io/)
- [M3 Components](https://m3.material.io/components)
- [Material Symbols](https://fonts.google.com/icons)
- [react-native-unistyles](https://reactnativeunistyles.vercel.app/)
- [react-native-reanimated](https://docs.swmansion.com/react-native-reanimated/)
