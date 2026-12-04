# App bar — Implementation Reference

> App bars display navigation, actions and the title of the page at the top of the screen. This document describes the library's `Appbar` implementation, its API, and how it maps to the M3 spec.

Source: [`src/components/ui/app-bar.tsx`](../../src/components/ui/app-bar.tsx) · Example screen: [`example/app/(main)/components/app-bars.tsx`](../../example/app/(main)/components/app-bars.tsx) · Local spec: [`docs/spec/components/app-bars.md`](../spec/components/app-bars.md)

Building blocks: [`ambients`](../building-blocks/ambients.md). The app bar has no motion of its own, and its icon buttons are the library's [`IconButton`](./icon-button.md).

M3 Spec: [Overview](https://m3.material.io/components/app-bars/overview) · [Specs](https://m3.material.io/components/app-bars/specs) · [Guidelines](https://m3.material.io/components/app-bars/guidelines) · [Accessibility](https://m3.material.io/components/app-bars/accessibility)

---

## Composition Pattern

`Appbar` is a column container. The consumer places each part in the slot it belongs to, and nothing scans `children`: the slot a child sits in says where it goes.

```tsx
import {
  Appbar,
  AppbarActions,
  AppbarContent,
  AppbarLeading,
  AppbarRow,
  AppbarSubtitle,
  AppbarTitle,
} from 'react-native-material-design-3/ui/app-bar';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';

// Small: the title block sits inside the row.
<Appbar>
  <AppbarRow>
    <AppbarLeading>
      <IconButton accessibilityLabel="Back">
        <Icon name="arrow_back" />
      </IconButton>
    </AppbarLeading>
    <AppbarContent>
      <AppbarTitle>Inbox</AppbarTitle>
    </AppbarContent>
    <AppbarActions>
      <IconButton accessibilityLabel="More">
        <Icon name="more_vert" />
      </IconButton>
    </AppbarActions>
  </AppbarRow>
</Appbar>;

// Flexible: the title block sits below the row.
<Appbar variant="medium-flexible">
  <AppbarRow>
    <AppbarLeading>…</AppbarLeading>
    <AppbarActions>…</AppbarActions>
  </AppbarRow>
  <AppbarContent>
    <AppbarTitle>Inbox</AppbarTitle>
    <AppbarSubtitle>3 new</AppbarSubtitle>
  </AppbarContent>
</Appbar>;
```

### Sub-components

- `Appbar` is the container. It reads `variant`, `elevation` and `textAlignment` and shares them through context with `useAppbar()`.
- `AppbarHeader` is an `Appbar` under the top safe-area inset, with the inset filled in the container color. Use it for the bar at the top of a screen.
- `AppbarRow` is the 64dp row. Its horizontal padding is 4dp, or 8dp in the search variant.
- `AppbarLeading` is the start slot, for the navigation icon button.
- `AppbarActions` is the end slot, for the action icon buttons. It sits at the end of the row.
- `AppbarContent` is the title block. In `small` it fills the row, or is centered on the bar with `textAlignment="centered"`. In the flexible variants it sits below the row with 16dp of horizontal padding and 20dp at the bottom.
- `AppbarTitle` and `AppbarSubtitle` are text. Their typography follows the variant. `AppbarTitle` has the `header` accessibility role. In `small` and `search` they stay on one line and end in an ellipsis, because the row is a fixed 64dp. The flexible variants wrap.
- `AppbarSearch` is the slot for a `Search` in the search variant. It fills the space between the other slots. It warns in `__DEV__` in any other variant.

---

## Props

### AppbarProps

`AppbarProps` extends `ViewProps`. `AppbarHeader` takes the same props.

| Prop            | Type                                                           | Default     | Description                                                                 |
| --------------- | -------------------------------------------------------------- | ----------- | --------------------------------------------------------------------------- |
| `variant`       | `'search'` \| `'small'` \| `'medium-flexible'` \| `'large-flexible'` | `'small'`   | Sets the minimum height, the row padding and the title typography.          |
| `elevation`     | `'flat'` \| `'on-scroll'`                                      | `'flat'`    | Container color: the page color, or the contrasting one for scrolled content. |
| `textAlignment` | `'leading'` \| `'centered'`                                    | `'leading'` | Where the title block sits (**M3 Expressive**).                              |

The other sub-components take the props of the `View` (or, for `AppbarTitle` and `AppbarSubtitle`, the `Text`) they render, without `variant` and `size` on the text.

### Variants

| Variant           | Minimum height | Title                | Subtitle       |
| ----------------- | -------------- | -------------------- | -------------- |
| `search`          | 64dp           | `title-large`        | `label-medium` |
| `small`           | 64dp           | `title-large`        | `label-medium` |
| `medium-flexible` | 112dp          | `headline-medium`    | `label-large`  |
| `large-flexible`  | 120dp          | `display-small`      | `title-medium` |

The heights are minimums: a wrapped title or a subtitle makes the bar taller. The baseline medium and large variants are discouraged by the spec and are not implemented.

---

## Ambients

`AppbarLeading` and `AppbarActions` set [`Defaults`](../building-blocks/ambients.md) for what they hold. Both set:

- `iconButton.variant` is `'standard'`, so a bare `IconButton` in a slot is drawn as M3 draws it.
- `tooltip.placement` is `'bottom'`, so a [`Tooltip`](./tooltips.md) in a slot opens under its trigger, as M3 places one in an app bar.

`AppbarLeading` also sets `iconButton.standardColor` to `'onSurface'`, the M3 color of the leading icon. It colors the icon and state layer of a standard icon button that is not selected. The icon buttons of `AppbarActions` keep `onSurfaceVariant`, the M3 color of the trailing icons.

The providers sit on the slots, not on the root, so a button the consumer places in the content area of a flexible bar keeps its own look. A `variant` on an icon button, or a `placement` on a `TooltipView`, still wins. `standardColor` has no prop: a `Defaults` inside the slot replaces it, and a `color` on the `Icon` replaces the glyph's color only. As with every `Defaults`, it reaches each icon button below the slot, however deeply nested.

`Appbar` reads nothing from the host frame and publishes none: it is not a seam host.

---

## Navigation hosts

`DrawerAppbar` and `RailAppbar` (from `navigation/drawer`, `navigation/rail` and their `expo` variants) are an `AppbarHeader` inside the navigator. They do not rewrite their children. The parts that need the navigator are components of their own:

- `DrawerTrigger` toggles the drawer. Wrap the button that should do it with `asChild`: it merges `onPress` and `aria-expanded` into the child (see [`Slot`](../building-blocks/slot.md)), and the child keeps its own label and look. Without `asChild` it renders a plain pressable around its children. A trigger from `navigation/drawer` works anywhere in the drawer's tree, so the `appbar` is not special.
- `DrawerAppbarTitle` and `RailAppbarTitle` are an `AppbarTitle` that shows the label of the focused screen unless they have children.

```tsx
<DrawerAppbar>
  <AppbarRow>
    <AppbarLeading>
      <DrawerTrigger asChild>
        <IconButton accessibilityLabel="Menu">
          <Icon name="menu" />
        </IconButton>
      </DrawerTrigger>
    </AppbarLeading>
    <AppbarContent>
      <DrawerAppbarTitle />
    </AppbarContent>
  </AppbarRow>
</DrawerAppbar>
```

---

## Accessibility

- `AppbarTitle` has `accessibilityRole="header"`, so a screen reader announces it as the title of the page.
- Every icon button needs an `accessibilityLabel` with a distinct name for its function. `IconButton` warns in `__DEV__` when it is missing.
- Focus order follows the tree, so the leading button, the first interactive part, is focused first.

---

## Known limits

- The bar does not watch a scroll view. `elevation="on-scroll"` is set by the consumer, and the hide-on-scroll and compress-to-small behaviors are not implemented.
- The on-scroll container has no level-2 shadow: it is a plain view, not a `Surface`.
- The flexible variants have no taller minimum for a subtitle (136dp and 152dp in the spec). The title block's own height decides.
- `Search` keeps an animated horizontal margin, and a `style` on it replaces that margin. Pass `style={{ marginHorizontal: 0 }}` to the `Search` in `AppbarSearch` and let the row padding set the spacing.

<!-- docs-sync: c9e3bae92b46 -->
