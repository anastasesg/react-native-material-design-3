# Search — Implementation Reference

> Search lets people enter a keyword or phrase and see results. This document describes the library's `Search` implementation, its API, its motion, and how it maps to the M3 spec.

Source: [`src/components/ui/search.tsx`](../../src/components/ui/search.tsx) · Example screen: [`example/app/(main)/components/search.tsx`](../../example/app/(main)/components/search.tsx) · Local spec: [`docs/spec/components/search.md`](../spec/components/search.md)

Building blocks: [`Pressable`](../building-blocks/pressable.md), [`Surface`](../building-blocks/surface.md), [`StateLayer`](../building-blocks/state-layer.md), [`ambients`](../building-blocks/ambients.md). Motion choices are explained in [`docs/stack-playbook.md`](../stack-playbook.md).

M3 Spec: [Overview](https://m3.material.io/components/search/overview) · [Specs](https://m3.material.io/components/search/specs) · [Guidelines](https://m3.material.io/components/search/guidelines) · [Accessibility](https://m3.material.io/components/search/accessibility)

---

## Composition Pattern

`Search` is a compound component with two halves: `SearchBar`, the collapsed pill that sits in the page, and `SearchView`, the expanded overlay. Each half holds its own `SearchInput`, because the bar shows a placeholder and the view's header holds the text field.

```tsx
import { Icon } from 'react-native-material-design-3/ui/icon';
import {
  Search,
  SearchBack,
  SearchBar,
  SearchContent,
  SearchHeader,
  SearchInput,
  SearchLeading,
  SearchView,
} from 'react-native-material-design-3/ui/search';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';

<Search open={open} onOpenChange={setOpen} layout="docked">
  <SearchBar>
    <SearchLeading>
      <Icon name="search" />
    </SearchLeading>
    <SearchInput placeholder="Search" value={query} />
    <IconButton accessibilityLabel="Voice search">
      <Icon name="mic" />
    </IconButton>
  </SearchBar>
  <SearchView>
    <SearchHeader>
      <SearchBack />
      <SearchInput placeholder="Search" value={query} onChangeText={setQuery} />
    </SearchHeader>
    <SearchContent>{/* suggestions or results */}</SearchContent>
  </SearchView>
</Search>;
```

Nothing scans `children`. `SearchBar` renders where the consumer puts it, `SearchView` renders its overlay in a `Modal`, and every part reads the state it needs from context with `useSearch()`.

### Sub-components

- `Search` is the root. It owns the open state and the expand and collapse motion.
- `SearchBar` is the collapsed pill. It is a `Pressable`, a `Surface` and a `StateLayer`, and a press opens the view.
- `SearchLeading` is the leading slot. A bare `Icon` in it takes the leading icon's size and color and is hidden from the accessibility tree. For a pressable one, put an `IconButton` in the slot: it takes the leading color.
- `SearchInput` is the placeholder text (or the current `value`) in the bar, and a `TextInput` in the header. It takes the props of a `TextInput`.
- `SearchView` is the expanded overlay. It renders nothing once the search has closed and the close animation has ended.
- `SearchHeader` is the pill at the top of the view. It starts over the bar and moves up to its place.
- `SearchBack` is the header's back button. It closes the view.
- `SearchContent` is the results area. Full screen it fills the rest of the screen, docked it is a dropdown under the header.

Trailing actions are plain `IconButton`s, so every one needs an `accessibilityLabel`.

---

## Props

### SearchProps

- `open`, `defaultOpen` and `onOpenChange` control the state. `defaultOpen` is `false`.
- `layout` is `'full-screen'` (default) or `'docked'`.
- `disabled` stops the bar from opening and disables the icon buttons in it. Default `false`.
- `style` applies to the wrapper around the bar, after the animated horizontal margin, so a `marginHorizontal` here replaces the animation. An app bar uses this to zero the margin.

### SearchBarProps

`Pressable` props except `disabled`, `style` and `children`. `onPress` runs after the press has asked the bar to open; on web the open state changes just after it. `style` is applied to the bar container for background, padding and layout. `accessibilityLabel` defaults to `'Search'`.

### SearchInputProps

`TextInput` props except `editable`; `style` is a text style. In a `SearchBar` only `value` and `placeholder` are used, and `style` and the other props apply to the header's text field. `placeholder` defaults to `'Search'`. `autoFocus` defaults to `true` and only applies in a `SearchHeader`, where the input takes focus about 100ms after the view opens.

### SearchBackProps

`IconButton` props except `children`. `accessibilityLabel` defaults to `'Back'`.

### SearchLeadingProps

`children` is a bare `Icon` or an `IconButton`, and `style` applies to the slot's 48dp box.

---

## Layouts

`full-screen` puts a surface (`surfaceContainerLow`) over the whole screen, with the header under the status bar and the content filling the rest.

`docked` dims the page with a scrim, moves the header from the bar's place to under the status bar, as full screen does, and shows the content in a dropdown 2dp below it. The dropdown is 360dp to 720dp wide, at least 240dp and at most two thirds of the screen high (bar included), with the medium corner (`md.comp.search-view.contained.docked.results.shape`).

Only the contained style is built. The divided style is the M3 baseline and the spec says to use contained with Expressive.

---

## Motion

One `progress` shared value (0 collapsed, 1 expanded) runs on the fast spatial spring (`md.comp.search-bar.contained.motion.spring`) and everything derives from it:

- The horizontal margin of the bar and the header goes from 24dp to 12dp. It is a layout property on purpose, because the bar grows and its neighbours must reflow.
- The header translates from the bar's measured position to its place under the status bar. The distance is measured when a press starts the expansion, and when a later change of `open` opens it, so that search starts from the bar too. A search that is open on its first render appears already expanded, and the measurement only serves the close animation.
- The full-screen surface, the docked dropdown and the scrim fade with `progress`, clamped.

The overlay stays mounted until the close spring finishes. Under reduced motion the spring becomes a near-instant snap through `useMotionConfig`.

The overlay is an RN `Modal`, like the library's other overlays. The library has no portal host yet, so `.claude/rules/motion.md`'s always-mounted overlay is not possible here.

---

## Ambients

`SearchBar` and `SearchHeader` set `Defaults` for `iconButton` to small and standard (and disabled when the search is), so the icon buttons a consumer places in either row look as the spec draws them. The `Defaults` sit on the two rows only, so a button inside `SearchContent` keeps its own look. A prop on an icon button still wins.

`SearchLeading` publishes one `HostFrame` with the [`Content`](../building-blocks/ambients.md#content) of its icon: 24dp, `onSurface`, and dimmed while the search is disabled.

`SearchLeading` and `SearchBack` also set `Defaults` for `iconButton.standardColor` to `onSurface`, the color of the leading icon. A standard icon button in the slot, and the back button, draw their icon and state layer in it. An icon button placed directly in the row keeps `onSurfaceVariant`, the color of the trailing icons. A `variant` or a nested `Defaults` still wins.

`Search` reads no `Edges` or `Selection`. The frame of `SearchLeading` replaces the one outside, so what a group around the search gives does not reach the slot's content.

---

## Layout details

- The bar and the header are 56dp high with 4dp padding at the sides and a 4dp gap. A leading icon or back button is a 48dp box, so the text starts one gap after it. With no leading icon the input adds 12dp, which puts the text 16dp from the edge.
- Whether a leading icon is there is not read from `children`: `SearchLeading` and `SearchBack` register with their row in a layout effect, and the row counts them.
- The bar has elevation level 3 (`md.comp.search-bar.container.elevation`) and no elevation while disabled. A disabled bar is dimmed with the state layer's disabled overlay, and its text and icon with the disabled content opacity. The header is a plain pill. The docked dropdown has no shadow: it is a plain view rather than a `Surface`, and the library does not hand-roll shadows.

---

## Accessibility

- The bar has `accessibilityRole="search"`, an `accessibilityLabel` (default `'Search'`) and `accessibilityState` with `disabled` and `expanded` (`aria-expanded` on web).
- A bare `Icon` in `SearchLeading` is hidden from the accessibility tree. An `IconButton` placed in the slot is not, and needs an `accessibilityLabel`.
- The scrim of the docked layout is a button labelled `'Close search'`.
- `SearchBack` is labelled `'Back'` and the hardware back button closes the overlay through `onRequestClose`.
- Trailing icon buttons need their own `accessibilityLabel`.

---

## Known limits

- With no trailing action the text can run to 4dp from the edge, where the spec has 16dp, because the bar cannot see that no icon button follows.
- The `autoFocus` timer is a fixed 100ms.
- `usePresence` is not used because it ignores reduced motion; the root keeps its own presence on `useMotionConfig`.
- The divided style and predictive back are not built.

<!-- docs-sync: ce36fae82415 -->
