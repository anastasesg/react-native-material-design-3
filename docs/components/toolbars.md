# Toolbars — Implementation Reference

> Toolbars hold the common actions of the active page. This document describes the library's `Toolbar` implementation, its API, and how it maps to the M3 spec.

Source: [`src/components/ui/toolbars.tsx`](../../src/components/ui/toolbars.tsx) · Example screen: [`example/app/(main)/components/toolbars.tsx`](../../example/app/(main)/components/toolbars.tsx) · Local spec: [`docs/spec/components/toolbars.md`](../spec/components/toolbars.md)

Building blocks: [`surface`](../building-blocks/surface.md) and [`ambients`](../building-blocks/ambients.md). The toolbar has no motion of its own, and the actions inside it are the library's [`IconButton`](./icon-button.md), [`Button`](./button.md) and [`FAB`](./fab.md).

M3 Spec: [Overview](https://m3.material.io/components/toolbars/overview) · [Specs](https://m3.material.io/components/toolbars/specs) · [Guidelines](https://m3.material.io/components/toolbars/guidelines) · [Accessibility](https://m3.material.io/components/toolbars/accessibility)

---

## Composition Pattern

`Toolbar` is the layout root. The consumer puts the actions in a `ToolbarContainer` and, for a floating toolbar, a FAB in a `ToolbarFab`. Nothing scans `children`: the slot a child sits in says what it is.

```tsx
import { FAB } from 'react-native-material-design-3/ui/fab';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';
import { Toolbar, ToolbarContainer, ToolbarFab } from 'react-native-material-design-3/ui/toolbars';

// Docked: fills the width, along the bottom of the window.
<Toolbar>
  <ToolbarContainer>
    <IconButton accessibilityLabel="Bold">
      <Icon name="format_bold" />
    </IconButton>
    <IconButton accessibilityLabel="Italic">
      <Icon name="format_italic" />
    </IconButton>
  </ToolbarContainer>
</Toolbar>;

// Floating, vibrant, with a FAB.
<Toolbar variant="floating" colorStyle="vibrant">
  <ToolbarContainer>
    <IconButton accessibilityLabel="Bold">
      <Icon name="format_bold" />
    </IconButton>
  </ToolbarContainer>
  <ToolbarFab>
    <FAB accessibilityLabel="Add">
      <Icon name="add" />
    </FAB>
  </ToolbarFab>
</Toolbar>;
```

### Sub-components

- `Toolbar` is the root. It reads `variant`, `colorStyle`, `layout` and `elevated` and shares them through context with `useToolbar()`. A docked toolbar is 100% wide. A floating one is centered, in a row, or a column when vertical, with 8dp between the container and the FAB.
- `ToolbarContainer` is the bar. It is a static `Surface` with no `Pressable` above it, so it draws the shape, the color and the shadow and has no interaction of its own. Inside the `Surface` a `View` with `accessibilityRole="toolbar"` lays the actions out, and a `style` on `ToolbarContainer` goes to that `View`.
- `ToolbarFab` is the slot for a `FAB` beside a floating toolbar.

---

## Props

### ToolbarProps

`ToolbarProps` extends `ViewProps`.

| Prop         | Type                         | Default        | Description                                                                              |
| ------------ | ---------------------------- | -------------- | ---------------------------------------------------------------------------------------- |
| `variant`    | `'docked'` \| `'floating'`   | `'docked'`     | Docked fills the width. Floating hovers over the content and can sit beside a FAB.       |
| `colorStyle` | `'standard'` \| `'vibrant'`  | `'standard'`   | `surface-container`, or `primary-container` (**M3 Expressive**).                         |
| `layout`     | `'horizontal'` \| `'vertical'` | `'horizontal'` | Direction of a floating toolbar. A docked toolbar is always horizontal and warns in `__DEV__` otherwise. |
| `elevated`   | `boolean`                    | `true`         | Whether a floating toolbar casts its level 3 shadow. Does nothing when docked.           |

`ToolbarContainer` and `ToolbarFab` take the props of the `View` they render.

### Measurements

| Variant             | Size                          | Padding at the ends | Between actions | Shape  | Elevation |
| ------------------- | ----------------------------- | ------------------- | --------------- | ------ | --------- |
| docked              | 64dp high, full width         | 16dp                | 4dp minimum     | `none` | none      |
| floating horizontal | 64dp high                     | 8dp                 | 4dp             | `full` | level 3   |
| floating vertical   | 64dp wide                     | 8dp                 | 4dp             | `full` | level 3   |

A vertical toolbar is taller than it is wide, and `Surface` caps `full` at half the height, so the container passes 32dp corners (half the width) instead. The 16dp (horizontal) and 24dp (vertical) margins from the window edge are the consumer's, because the toolbar does not know its host.

---

## Ambients

`ToolbarContainer` sets `Defaults.iconButton` to the standard variant, so a bare `IconButton` in it is drawn as M3 draws it. The provider sits on the container, not on the root, so a button the consumer places elsewhere keeps its look. A `variant` on an icon button still wins, which is how one action takes a filled or tonal variant to carry the emphasis.

`ToolbarFab` sets `Defaults.fab` to the regular size, 56dp. The `small` FAB is 40dp, so it is not the toolbar's. A `size` on the FAB still wins.

`Toolbar` reads nothing from the host frame and publishes none: it has no seam or selection of its own, so a button group inside it behaves as it does anywhere else.

---

## Accessibility

- The `View` inside `ToolbarContainer` has `accessibilityRole="toolbar"`. The spec asks for the role on web and a general container on mobile, and React Native maps the role to the right one on each.
- Every action carries its own accessibility rules. An icon-only `IconButton` needs an `accessibilityLabel` and warns in `__DEV__` when it is missing.
- Focus order follows the tree: the first action is focused first, and Tab moves through the rest.

---

## Known limits

- The embedded buttons keep their own colors in a vibrant toolbar. The spec wants `on-primary-container` icons and, for a selected toggle, a `surface-container` fill with `on-surface`. `IconButton` has no color axis, and `Defaults` cannot carry one.
- The spec publishes no docked vibrant token, so a docked vibrant toolbar uses the floating `primary-container`.
- The FAB inside a floating toolbar keeps its own level 3 shadow. The spec wants level 1, and `Defaults.fab` does not carry elevation.
- The docked 32dp maximum between actions is not enforced. Actions are distributed evenly, and a `justifyContent` in the `style` of `ToolbarContainer` aligns them to a side instead.
- Hide on scroll and collapse to a single action are the consumer's. The toolbar does not watch a scroll view.
- Square icon buttons in a floating toolbar are against the spec, and nothing warns about them.
- A `ToolbarFab` in a docked toolbar and `layout="vertical"` on a docked one warn in `__DEV__`.

<!-- docs-sync: 8297ef0eec04 -->
