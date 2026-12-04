# Ambients

> Context that configures the components below it, so a container never needs to know its children and a child never needs to know its host.

Source: [`src/utilities/create-ambient.ts`](../../src/utilities/create-ambient.ts) · [`src/utilities/defaults.ts`](../../src/utilities/defaults.ts) · [`src/utilities/host-frame.ts`](../../src/utilities/host-frame.ts) · [`src/utilities/edges.ts`](../../src/utilities/edges.ts) · [`src/utilities/selection.ts`](../../src/utilities/selection.ts) · [`src/utilities/content.ts`](../../src/utilities/content.ts) · [`src/utilities/layout-motion.ts`](../../src/utilities/layout-motion.ts) · [`src/utilities/shape-spec.ts`](../../src/utilities/shape-spec.ts) · [`src/utilities/component-options.ts`](../../src/utilities/component-options.ts)

---

## Purpose

Some combinations are the consumer's to make: a button inside a toolbar, two buttons forming a split button, an icon button inside a text field. Without a shared mechanism each combination needs code in the library, and each host ends up restyling the components it embeds one call site at a time.

Two contexts carry configuration across component boundaries. The host frame is what one level gives the components directly inside it, and each host replaces it, so nothing leaks through. `Defaults` is the one value meant for a whole subtree. In both, the provider says what to aim at, and the component and its building blocks do the animating. Nothing knows who provided the value, so a consumer's own container is built from the same public pieces as the library's.

Three rules hold for both:

- An explicit prop wins over the frame or `Defaults`, and either wins over the component's default.
- The library never blocks an unusual combination. It only warns in `__DEV__`.
- A field is named for what it configures, never for who provides it. The set stays small.

Use `createComponentContext` for state a component shares with its own parts (`useDialog`). Use the host frame or `Defaults` for configuration that crosses component boundaries.

---

## createAmbient

```tsx
import { createAmbient } from '@/utilities/create-ambient';

const [DensityAmbient, useDensity] = createAmbient<{ compact?: boolean }>('Density');
```

`createAmbient<T>(name, merge?)` makes a subtree ambient: `Defaults` is the one the library has. It returns a provider and a hook. The hook returns `Partial<T>`, an empty object outside any provider. A component resolves a field with `firstDefined`, which returns the first argument that is not `undefined`:

```tsx
import { firstDefined } from '@/utilities/create-ambient';

const size = firstDefined(props.size, defaults?.size, 'small');
```

The last argument is the built-in default and the type requires it, so the result is never `undefined`. Only `undefined` falls through: `0`, `''` and `false` are set values, as with `??`.

The provider takes three props:

- `value` is what this provider sets. Entries that are `undefined` are skipped, so the parent's value survives.
- `reset` ignores the parent and starts from an empty ambient. The library never uses it, because `Defaults` is meant for the whole subtree.
- `children`.

The provider merges `value` over the parent's with `merge`. The default merge is one level (`shallowMerge`): a field replaces the same field in the parent. `mergePerKey` is two levels, for an ambient keyed by component.

### Stability

The merged value keeps its identity while its entries stay equal, compared two levels deep. An inline `value={{ button: { size } }}` is a new object on every render, and without this the whole subtree would re-render with it. Values that are not plain objects, such as a shared value, are compared by identity. The hook behind this, `useStableValue`, is exported so that [a scope](./scope.md) can keep its `shared` object stable the same way.

---

## The host frame

```tsx
import { EMPTY_FRAME, HostFrame, useHostFrame } from 'react-native-material-design-3/utilities/host-frame';
```

A frame is what one level gives the components directly inside it. It is one context (`src/utilities/host-frame.ts`) with one optional field per thing a host can say:

- `content`: how a bare `Icon` or `Text` looks. See [Content](#content).
- `selection`: what a group tells the toggle below it, or what a toggle host tells its `Icon`. See [Selection](#selection).
- `edges`: the corners a group wants for the component below. See [Edges](#edges).
- `layoutMotion`: how the parts of a host move when its size changes. See [LayoutMotion](#layoutmotion).
- `holdWidth` and `slot`: a group slot gives the one button inside it `holdWidth`, and a split button gives each half its `containerStyle` and `hitSlop` through `slot`.
- `seam`: the group a `Button` or `IconButton` registers with, set by the group's [scope](./scope.md).

`HostFrame` is the provider. By default it replaces the parent's frame, so nothing the parent set reaches this host's content: a host publishes what it gives its content and nothing else, and needs no reset. With `extend` it keeps the parent's fields and overrides the ones in `value`. `extend` is for a consumer too: `<HostFrame extend value={{ edges }}>` around a button in a group sets the corners of that one item and wins over the group's, and the button still registers, because `extend` keeps the `seam`. A plain `<HostFrame value>` in a group clears the `seam`, so the button inside stands alone.

A host publishes one memoized frame object, so no merge runs on the default path. The frame keeps its identity while its fields stay the same, so an inline `value={{ content: { icon: { size } } }}` does not re-render the subtree. `EMPTY_FRAME` is the frame outside any host, and a container with nothing to give its content, such as an overlay, a menu or a sheet, publishes it to cut off everything from the host it was opened from.

`useHostFrame()` returns the frame. `useContent`, `useSelection`, `useEdges` and `useLayoutMotion` return their field of it, and an empty object when it is not set.

---

## Defaults

```tsx
import { Defaults } from '@/utilities/defaults';

<Defaults value={{ button: { size: 'large' } }}>
  <Button>…</Button>
  <Button size="small">…</Button>
</Defaults>;
```

Subtree defaults keyed by component, then by field. The first button is large. The second is small, because the prop wins. Two nested providers merge field by field, so the inner one can set `variant` while the outer one sets `size`.

`Defaults` is consumer-facing as well as library-facing: a consumer sets defaults for a subtree, and a host sets the defaults for the components it embeds. Components never reset it, because subtree-wide is the point. A `Defaults` set by a dialog also reaches a button inside a card inside that dialog.

Hosts set it as narrowly as the buttons they place themselves, so a consumer's own buttons in the content keep their look. `SideSheetHeader` sets `iconButton` to small and standard for its back and close buttons. `DialogActions` sets `button` to the text variant, and `DialogHeader` (the full-screen dialog's header) does the same and also sets `iconButton` to standard for its close button. A button the consumer puts in a dialog's action row or full-screen header takes the same defaults, and a prop on it still wins. `ToolbarContainer` sets `iconButton` to the standard variant, and `ToolbarFab` sets `fab` to the regular size (56dp, where `small` is 40dp). `AppbarLeading` and `AppbarActions` set `iconButton` to standard the same way, and set `tooltip.placement` to `'bottom'`, so a tooltip in an app bar opens under its trigger. `AppbarLeading` also sets `iconButton.standardColor` to `'onSurface'`, and so do [`SearchLeading` and `SearchBack`](../components/search.md#ambients). [`NavigationRailHeader`](../components/navigation-rail.md) sets `iconButton` to the standard variant, for the rail's menu button. [`TooltipActions`](../components/tooltips.md) sets `button` to the small text variant. An icon button the consumer puts in a `SideSheetHeader` takes its defaults too. `SideSheetBack` relies on them, so outside a [`SideSheetHeader`](../components/side-sheets.md) it renders as a filled icon button.

`button`, `iconButton`, `fab`, `chip` and `tooltip` are registered. `tooltip` takes `placement`, which `TooltipView` reads. `button` and `iconButton` each take `size`, `variant`, `shape` and `disabled`, `fab` takes `size`, `colorStyle`, `disabled` and `iconSize` (the size in dp of an `Icon` inside, with no prop on the component), which `FAB` reads (`ExtendedFAB` does not), and `chip` takes `type`, `elevation` and `disabled`. `ChipGroup` sets `chip` from its own `type`, `elevation` and `disabled` props, so a set of filter chips does not repeat `type="filter"`. `FABMenuTrigger` sets a `fab` color for the FAB it wraps, and `FABMenuClose` sets its own FAB's color and a 20dp `iconSize`, and keeps it enabled. `button` also takes `containerStyle`, which is applied before the button's own `containerStyle`, and `hitSlop`, which a prop replaces. A split button sets its paddings and vertical touch target per half through the `slot` field of the [host frame](#the-host-frame) instead, which wins over `Defaults`, and a standard button group gives its buttons `holdWidth` there too: a shared value with the width the content row must hold, `0` at rest, so that a narrowed button loses width from its padding and not its label. Neither reaches a button nested inside the one it was given to. `iconButton` also takes `style` and `hitSlop`, which a group uses to drop the icon button's 48dp root box and give the touch target back as a `hitSlop`, and `standardColor`, an entry with no prop on the component: the theme color role of the icon and state layer of a standard button that is not selected. A `Defaults` style does not follow the prop-wins rule: the component applies it before its own `style`, so a consumer's margin adds to it instead of replacing it. `hitSlop` is a value, so a prop replaces it. A component's key is added when its first consumer is migrated. The registry takes the option types it names (`ButtonSize`, `ChipType`, `FABColorStyle` and the rest) from `src/utilities/component-options.ts`, and each component file re-exports its own under the same names, so a utility imports no component.

---

## Edges

Describes which sides of a component touch a sibling and what the corners are, per state.

```ts
type SeamState = 'rest' | 'selected' | 'press' | 'hover' | 'focus';

type Edges = {
  axis?: 'horizontal' | 'vertical';
  seam?: { start?: boolean; end?: boolean };
  inner?: Partial<Record<SeamState, ShapeCorner>>;
  outer?: Partial<Record<SeamState, ShapeCorner>>;
};
```

Sides are logical, so RTL works with no component knowing the direction. `axis` is the direction the siblings are laid out in, `'horizontal'` when left out. On `'vertical'`, `start` is the top side and `end` is the bottom side, so `applySeam` writes both top corners or both bottom corners, as the items of a [menu](../components/menus.md) and of a [segmented list](../components/lists.md) need. `inner` is the corner on a seam side per state, and `outer` is the corner on the sides that touch nothing, each a shape token or a number. A state left out keeps the component's own corner. `rest` is the shape with no interaction and no selection. `selected` is the rest shape of a toggle in its selected state, which a toggle does not fall back to `rest` for, because its own selected shape differs (a selected rounded button inverts to square). `outer` applies even when there is no seam, so a group of one can still set its outside. `ShapeCorner` is declared in `src/utilities/shape-spec.ts`, which `Surface` re-exports.

```tsx
// A container the library never shipped, built from the public pieces.
function PillPair({ children }: { children: ReactNode }) {
  const edges = useMemo(() => ({ seam: { end: true }, inner: { rest: 'xsmall', press: 'medium' } }), []);
  return (
    <HostFrame extend value={{ edges }}>
      {children}
    </HostFrame>
  );
}
```

### Pure helpers

`applySeam(shape, edges, state)` replaces the corners the group sets for `state`: the seam sides take `inner`, and the other sides take `outer`. When the group sets no corner for that state it returns `shape` itself, so a standalone component keeps its object identity.

`seamInteractions(rest, press, edges, state?)` builds the `Surface` interaction shapes: `press` is the component's press shape with the group's corners applied, and `hover` and `focus` exist only when `edges.inner` or `edges.outer` names them. They start from the rest shape the component shows, which is `rest` with the group's corners for `state` applied (`'selected'` for a selected toggle, `'rest'` by default), so a corner the group set at rest and left out of `hover` stays put instead of morphing back to the component's own. With no corners set the result is `{ press }`, which is what a standalone component passes.

Memoize the result of both. `Surface` keys its shape effects on the identity of `shape` and of each `interactions.shapes` entry, so a fresh object on every render restarts them.

### Standing alone

A component that reads `edges` publishes a frame of its own for its children, without `edges`. A button's seam is not its label's, and a button nested inside another component must stand alone. `Button` and `IconButton` do this through their one frame.

---

## Selection

```tsx
import { HostFrame } from 'react-native-material-design-3/utilities/host-frame';

<HostFrame extend value={{ selection: { selected, onSelectedChange: setSelected } }}>
  <Button>…</Button>
</HostFrame>;
```

What a group tells the toggle below it, in the `selection` field of the frame. Setting `selected` to `true` or `false` makes the component below a toggle in that state, so a button inside a group needs no `toggle` prop of its own, and the provider owns the state. `onSelectedChange` is called with the next state when the component is pressed.

```ts
type Selection = {
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
};
```

A component reads it with `useToggleState`, which resolves `toggle` and `selected` as prop, then frame, then default. It wraps `useControllableState`, so a toggle with no `selection` above it runs on its own props alone. An explicit `toggle={false}` keeps a button from toggling inside a group. Both handlers run on a change, the component's own first, so a consumer can listen to one button inside a group. A component that cannot toggle, such as a text button, passes `supported: false`, and the hook reports the request so the component can warn.

A component that reads `selection` to toggle publishes a frame of its own for its children, as with `Edges`: its content gets the component's resolved state, not the group's.

A host with a selected state that publishes `Content` (`Button`, `IconButton`, `FAB`, `ExtendedFAB`, `Chip`, `MenuItem`, `ListItem`, `Checkbox`, `RadioButton`, `Switch`, `Tab`, `NavigationBarItem`, `NavigationDrawerItem` and `NavigationRailItem`) sets `selection` to its own resolved state in that frame, so its content can show it. See [Content](#content). `Icon` only reads it, for `selectedName`, and has no children to publish it for.

### Selection groups

A selection group is two hooks around this field. `useSelectionGroup` holds which items are selected, by their `value`, and `useSelectionItem` turns that into the `Selection` of one item.

```ts
type SelectionGroup = {
  selected: readonly string[];
  select: (value: string, selected: boolean) => void;
};

function useSelectionGroup(input: SelectionGroupInput): SelectionGroup | null;
function useSelectionItem(group: SelectionGroup | null, value: string | undefined): Selection;
```

`useSelectionGroup` takes `selectionMode` (`'single'` or `'multi'`), `required`, `value`, `defaultValue` and `onValueChange`. In single mode the value is a string or `null`, and in multi mode it is an array. With `required`, pressing the last selected item does nothing. Without a `selectionMode` the hook returns `null`. The result keeps its identity until the selection, the mode or `required` changes. In controlled multi mode a new `value` array counts as a new selection, so pass a stable one.

The group shares the result with its items through its own context or scope. There is no global selection-group context, so an item never joins a group it was not written for. `useSelectionItem` returns an empty `Selection` without a group or without a `value`.

```tsx
// A container the library never shipped: bare buttons below it become its items.
function Choice({ value, children }: { value: string; children: ReactNode }) {
  const selection = useSelectionItem(useChoiceGroup(), value);
  return (
    <HostFrame value={{ selection }}>{children}</HostFrame>
  );
}
```

Here `useChoiceGroup` reads a context of the consumer's own, which holds what `useSelectionGroup` returned.

[`ButtonGroup`](../components/button-group.md) puts the group in its scope, and each button's slot publishes it in the frame. `RadioButtonGroup` puts it in its context, and each `RadioButton` reads its item directly, resolving `selected` as prop, then group, then `selection`. The group's content gets a frame of its own, so a frame above the group never reaches its radio buttons. An explicit `selected` inside a group overrides what the group says about that one button, and warns in `__DEV__`. `NavigationBar`, `NavigationRail`, `NavigationDrawer` and `Tabs` also put the group in their context, in `required` single mode. Their items read it directly, take nothing from a `selection` above them and only ever ask to be selected. A [`Tab`](../components/tabs.md), a [`NavigationBarItem`](../components/navigation-bar.md), a [`NavigationDrawerItem`](../components/navigation-drawer.md) and a [`NavigationRailItem`](../components/navigation-rail.md) publish their own state to their content.

---

## Content

```tsx
import { useContent } from 'react-native-material-design-3/utilities/content';
```

The appearance a host gives the [`Icon`](#what-icon-and-text-read) and `Text` placed in it, so a button needs no icon or label part of its own. It travels in the `content` field of the frame and carries appearance only. Selection travels in `selection`.

```ts
type Content = {
  icon?: { color?: keyof Scheme; interactionColor?: keyof Scheme; size?: number };
  text?: {
    color?: keyof Scheme;
    interactionColor?: keyof Scheme;
    variant?: TextVariant;
    size?: TextSize;
    numberOfLines?: number;
    style?: StyleProp<TextStyle>;
  };
  dimmed?: boolean;
};
```

A color is a theme color role passed as data, and `Icon` and `Text` resolve it in their own stylesheets, so a theme change and a `ScopedTheme` reach it. `text.style` is the layout a host needs from its text, as a FAB menu item needs `flexShrink`. `dimmed` draws icons and text at `theme.state.disabledContent` opacity.

`interactionColor` is the role an icon or text takes in place of `color` while the nearest `Pressable` is hovered, focused or pressed. It is how an inactive navigation item turns `onSurface`. `Icon` and `Text` blend to it by the strongest of the press, hover and focus progress on the effects springs, so it fades with the state layer, on the UI thread and with no re-render. Only content whose host sets it draws through that path, in an internal `InteractiveText`, so every other `Icon` and `Text` is unchanged. A `color` of its own on the `Icon`, or in its `style`, or in the `style` of a `Text`, keeps it out. Without a `Pressable` above, the color stays at `color`.

### Hosts

A host's frame replaces the one above it, so the nearest host wins outright and nothing from an outer one shows through. An outer container that must change what an inner host looks like does it through `Defaults`.

- `Button`, `ExtendedFAB` and `Chip` publish `icon`, `text` and `dimmed`. `Button` and `Chip` limit the text to one line, and `Chip` adds the label's margins.
- `IconButton`, `FAB`, `MenuItem` and `ListItem` publish `icon` and `dimmed`. A `Text` inside them keeps its own look, apart from the dimming. An unselected `MenuItem` in a vibrant menu sets `interactionColor` to `tertiary` for its icons.
- A FAB menu item publishes `icon` and `text`, with the text allowed to wrap.
- `Checkbox`, `RadioButton` and `Switch` publish `text` and `dimmed`, and `Switch` adds the label's start margin.
- `Tab` publishes `icon` and `text`. It limits the text to one line, and adds the label's centering and shrink. An inactive tab sets `interactionColor` to `onSurface`.
- `NavigationBarItem` publishes `icon` and `text`. It limits the text to two lines, and adds the label's centering, its place beside or under the icon and the active weight. An inactive item sets `interactionColor` to `onSurface`.
- `NavigationDrawerItem` publishes `icon` and `text`. It limits the text to one line, and adds the label's free width and the active weight. An inactive item sets `interactionColor` to `onSurface`.
- `NavigationRailItem` publishes `icon` and `text`. It limits the text to two lines, and adds the label's wrapping beside the icon or its centering and place under it. The type scale size and the active color follow the collapsed or expanded layout. An inactive item sets `interactionColor` to `onSurface`.
- `NavigationDrawerSection` publishes `text`, for its title. It limits it to one line and adds its padding.
- A slot publishes `icon` for the one place it marks: `ChipTrailing`, `TextFieldLeading`, `TextFieldTrailing` and `SearchLeading` with `dimmed` while disabled, and `DialogMedia`.

In `Button`, `IconButton`, `FAB`, `ExtendedFAB` and a FAB menu item, an enabled host's content color is its state layer color. The others take the content color tokens of their own spec. A disabled `Button`, `IconButton`, `Chip`, `ListItem`, `Checkbox`, `RadioButton`, `Switch`, `SearchLeading` or text field slot publishes `onSurface` and `dimmed`. A disabled `MenuItem` publishes `onSurface` in a baseline menu and for an unselected standard item, and keeps its tone's color otherwise.

### What Icon and Text read

A prop wins over the frame, the frame wins over the component's default, and a `style` applies last.

- `Icon` takes `size` (default 24) and its color role (default `onBackground`; a `color` prop or a `style` color wins). Under a frame whose `content` sets `icon` it is also `aria-hidden`, because the host's label or `accessibilityLabel` names the action. Pass `aria-hidden={false}` to expose it.
- `Text` takes `variant` (default `body`), `size` (default `medium`), `numberOfLines`, the color role and the layout style.

A host with a selected state also publishes `selection` with its own resolved state, which `Icon` reads for `selectedName` and a custom child reads through `useSelection()`. An indeterminate `Checkbox` is not selected. An `Icon` with a `selectedName` and no `name` renders nothing until selected.

```tsx
<IconButton toggle accessibilityLabel="Bookmark">
  <Icon name="bookmark_add" selectedName="bookmark_added" />
</IconButton>
```

### A host of your own

```tsx
function Tag({ children }: { children: ReactNode }) {
  return (
    <View style={styles.tag}>
      <HostFrame value={{ content: { icon: { color: 'primary', size: 16 }, text: { color: 'primary', variant: 'label', size: 'small' } } }}>
        {children}
      </HostFrame>
    </View>
  );
}
```

### Cutting content off

A component whose own text or icon must not take a surrounding host's look publishes a frame without `content`. Overlays, sheets, menus, tooltips and the FAB menu publish `EMPTY_FRAME`, which also drops `edges`, `selection`, `layoutMotion` and the `seam`, so one opened from inside a button group stands alone, one opened from inside a button keeps its own text and icon styles, and one opened from inside a rail does not move with the rail. `Badge` does it around its own label only, so the content it wraps still takes the host's color and size.

---

## LayoutMotion

```tsx
import { useLayoutMotion } from 'react-native-material-design-3/utilities/layout-motion';
```

How the parts of a host move when the host's own size changes, in the `layoutMotion` field of the frame. It carries one field, `transition`, a Reanimated `LinearTransition`. A host that reflows its children publishes it, and a part passes it as `layout` to an `Animated.View`, so it glides with its siblings instead of jumping.

```tsx
function MyDivider() {
  const { transition } = useLayoutMotion();
  return <Animated.View layout={transition} style={styles.line} />;
}
```

The navigation rail publishes it for its items, its section labels and every `Divider` between them, built from the theme's fast spatial spring, and publishes none under reduced motion. A host's frame replaces the one above it, so a host without a transition does not inherit an outer one. `Divider` reads it and renders as before when nothing publishes it. A part with no host above it gets no transition.

An overlay, menu, tooltip or sheet opened from inside the host publishes `EMPTY_FRAME`, so its own parts do not move with the host.

---

## How Button and IconButton use them

`Button` and `IconButton` resolve `size`, `shape`, `variant` and `disabled` as prop, then `Defaults`, then their built-in default. Their toggle state comes from `useToggleState`. Their rest shape is the size, shape and selection token passed through `applySeam`, with the state `selected` for a selected toggle and `rest` otherwise, and their interaction shapes come from `seamInteractions`. A button with no `edges` and no `selection` above it stands alone: it keeps its own corners and toggle state. An explicit `restShape` or `interactionShapes` on a `Button` is used as given and ignores `edges`.

For their content, both publish one host frame with `content` and `selection` set to their own state, which replaces the frame above them, like every host's. A toggle nested inside a toggle host would take that state with no change handler and could not change it. Pressables are not nested, so this is not guarded.

See [Button](../components/button.md#ambients) and [IconButton](../components/icon-button.md#ambients).

<!-- docs-sync: 6f7ed3b4e2fe -->
