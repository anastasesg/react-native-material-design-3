---
paths:
  - "src/components/**/*.{ts,tsx}"
---

# Component standard

`src/components/ui/button.tsx` is the reference implementation. Read it before writing or rewriting a component, then read the matching spec in `docs/spec/components/<name>.md`. When this file and `button.tsx` disagree, say so and ask; do not pick one silently. Files listed in `scripts/legacy-components.txt` are legacy. A legacy component that takes content as props is rewritten to the compound pattern, not patched. Passing the checker does not mean a file has been reviewed against this standard.

Building blocks are documented in `docs/building-blocks/`. Animation follows `docs/stack-playbook.md` and `.claude/rules/motion.md`. Styling follows `.claude/rules/unistyles.md` and `.claude/rules/tokens.md`.

## The shadcn style

The consumer assembles a component from sub-components. The parent owns state and shares it through context; sub-components read it.

- Content is children, never props. No `label`, `title`, `headline`, `icon`, `leading`, `trailing`, `supportingText`, `badge` or other `ReactNode`, `string` or `MaterialSymbol` props that carry content. Write `<Button><Icon name="add" /><Text>Add</Text></Button>`, not `<Button icon="add" label="Add" />`.
- One exception: `tooltip` (and `selectedTooltip` on the two FABs) on `IconButton`, `FAB` and `ExtendedFAB`. It is a string shortcut for a plain tooltip that keeps the tree shallow, and it goes through the internal `LabelTooltip` (`src/components/custom/label-tooltip.tsx`). Leaving it out never warns, so a consumer can wrap the component in a `Tooltip` of their own, which is also how a rich or customized tooltip is made. Do not add the prop to another component without asking.
- Parent state reaches sub-components through `createComponentContext` (`createOptionalComponentContext` when the parent is optional), from `src/utilities/create-component-context.ts`. Each such component exports its hook (`useDialog`).
- A host whose icons and text only need its look gives `content` in its host frame (`src/utilities/host-frame.ts`, `src/utilities/content.ts`) instead, and the consumer places a bare `Icon` and `Text` inside it, as in `Button`. It has no sub-component, context or hook for them. A host with several text styles has text sub-components, and an icon that needs placement, registration or a second color has a slot sub-component.
- No `cloneElement`, no `forwardRef` (React 19 passes `ref` as a prop), no injected props, no `__internal__` props. The one exception is `Slot` (`src/components/custom/slot.tsx`), which a trigger uses for `asChild`; see Composition.
- No child-type scanning in render. A parent must not walk `children` with `child.type === X` to find slots, count children or move them. Each sub-component renders itself where the consumer put it. Scanning `children` inside an `if (__DEV__)` block to warn about bad composition is allowed (`childGuard`, `warnUnexpectedChild`).
- A component whose layout needs a slot (a trailing area, an anchor) exposes a sub-component for that slot rather than splitting its children.

`scripts/check-components.sh` enforces these, and also flags a file under `src/components/ui/` that imports a runtime `use*` hook from another `ui/` file (`cross-hook`). ESLint bans `cloneElement`, `forwardRef` and `any` in `src/`, and both the checker and ESLint exempt `slot.tsx` from the `cloneElement` ban, and the checker from the child-type scan, because it unwraps a Fragment. The shared navigator views (`src/components/custom/*-view.tsx`) take the route's icon and label as plain data from the adapter's screen options, so the checker applies only its `ReactNode` check to them.

## Composition

A component never knows its host, and a host never knows its children. Read `docs/building-blocks/ambients.md` and `scope.md` before writing a component that embeds other components, sits next to siblings, or hosts them.

- No import of another `ui/` component's `use*` hook, and no context that exists for one host and child pair. Share through `Defaults`, a field of the host frame (`content`, `selection`, `edges`, `layoutMotion`) or a scope.
- A host that restyles the components it embeds sets one `Defaults` provider around the subtree instead of repeating `variant` or `size` at each call site. A call site's explicit prop still wins.
- Resolve a value with `firstDefined(prop, ambient, default)`: a prop beats an ambient, and an ambient beats the component default.
- Corners of adjacent items go through `Edges` into `Surface`'s `shape` and `interactions`, never hand-rolled. Memoize the `applySeam` and `seamInteractions` output, because `Surface` keys its effects on object identity.
- A host publishes one memoized `HostFrame` around its content, holding what it gives that content and nothing else. A frame replaces its parent's, so the host's seam, selection and look never leak into its children, and there is nothing to reset. Never stack providers, and never pass a `reset` prop.
- A toggle host's frame carries `selection: { selected }` (empty otherwise), which `Icon` reads for `selectedName` and a custom child reads through `useSelection()`.
- A component whose own icon or text must not take a surrounding host's look (an overlay, a menu or tooltip view, a badge label) publishes `EMPTY_FRAME`.
- `<HostFrame extend value>` keeps the parent's fields and overrides some. It is for a consumer, or for the one host that must keep a field, such as `SplitButton` clearing an outer `edges`. A library host does not use it by default.
- Position, index and count of an item come from a scope item, never from `Children.*` or `cloneElement`.
- A part that opens or toggles something (a drawer, a menu, a dialog) is a trigger: `<XTrigger asChild>` wraps whatever the consumer renders and passes it `onPress` and `aria-expanded` through `Slot`, and without `asChild` it renders a plain `Pressable`. Pass ARIA props, never `accessibilityState` or `accessibilityLabel`. A component that wants to be a trigger child spreads its unknown props onto its root. Read `docs/building-blocks/slot.md`.

## Build from pieces

M3 specs are assembled from a small set of parts, and so is this library. Before writing or rewriting a component, map every part of the spec's anatomy to something that exists, and say which.

- Name the piece for each anatomy item: a component (`Button`, `IconButton`, `Divider`, `Dialog`), a building block (`Pressable`, `Surface`, `StateLayer`), a bare `Icon` or `Text` that takes the host's `Content`, or a sub-component (`DialogHeadline`). "Text buttons" in a spec is `Button` with the text variant, never a new pressable.
- A shell that two or more components share (an overlay with scrim and presence, a header row, a selectable pill) is one part, not a private copy per component. If it does not exist yet, stop and propose building it first.

### Reuse order

For each part, take the first of these that works:

1. The existing element as it is.
2. Styling from the host through shared context: `Content`, `Defaults`, and `Edges` or `Selection` where they apply. The host carries its sizing and color to the parts it embeds and does not style them by hand.
3. A new ability on the shared element or context.
4. A new part, only when the others cannot do it, such as a layout slot, a second color or its own behavior. `DialogHeadline`, which wraps `Text` for one of the dialog's text styles, is one. The plan states why.

Test each part by asking what is lost if the existing element replaces it. A component works inside any host without knowing which one.

## Layers

An interactive component is `Pressable` → `Surface` → `StateLayer` + provider + children. The building blocks animate shape, state layer, elevation and focus ring on the UI thread; a component never animates those itself and never hand-rolls shadow or clip views. `Surface` is the only container for shape, elevation and focus ring.

- `Pressable` handles gestures and exposes interaction progress through context. A parent that renders the `Pressable` and needs the `spatial` and `effects` shared values passes `interactionRef`. Set `speed="fast"` for buttons. No manual `onPressIn`/`onPressOut`.
- `Surface` sits inside `Pressable` when the component is interactive. A static container (the dialog) uses it with no `Pressable` above: it then draws its rest shape and elevation, takes `focus={false}`, and a `Pressable` is not added only to satisfy this line, because it would put a gesture detector over the container's own buttons and scroll area. It takes `shape`, `elevation` and `interactions` (target shapes and elevations per interaction). A consumer `style` passed to it covers size, background, padding and layout. Surface owns the border radii and the focus outline and applies them after `style`, so change shape through `shape` and `interactions`, never a `borderRadius` in `style`.
- `StateLayer` takes the `color` scheme key, `disabled` and `disabledOpacity`.
- Imports point down: `src/components/ui` → `src/components/custom` → `src/utilities` → `src/theme`, with `src/hooks` beside `src/utilities`. A file in `src/utilities/` imports nothing from `src/components/`, types included, so a shared type that a utility needs lives in `src/utilities/`. `src/components/` holds `.tsx` files only. `scripts/check-components.sh` fails a utility that imports a component (`layer-import`), a `.ts` file in `src/components/` (`ts-in-components`) and a `reset` prop or a removed provider in `src/components/ui/` (`reset-ambient`).
- A component whose content overhangs its container cannot sit in `Surface`, which clips. `text-field.tsx` is the one case: the outlined label floats over the top edge, so its container is a plain view with a static corner radius. It has no elevation and no shape morph, so it hand-rolls neither a shadow nor a clip view. Say why in a comment, as it does.

## File shape

Order in a component file, with the 75-character `// ----` section dividers `button.tsx` uses: spec header, imports, types, context, constants and helpers, the component, sub-components, styles, `displayName` assignments, exports.

- The first five lines are the M3 spec link block (`/// Material Design Name`, then Overview, Specs, Guidelines, Accessibility). Only files under `src/components/ui/` need it, except `icon.tsx`.
- Types are union literals named `{Component}Size`, `{Component}Shape`, `{Component}Variant`. A toggle component derives an internal `{Component}Selection` (`'none' | 'selected' | 'unselected'`) from `toggle` and `selected`; it is not a consumer input.
- Props extend `Omit<PressableProps, 'disabled' | 'style'>` and re-declare `disabled` and `style` with JSDoc. Every public prop carries JSDoc with `@default`.
- Size-dependent values are module-level `Record<Size, …>` tables, not switch chains. Shape and state-layer color come from pure helper functions, not hooks.
- Controlled and uncontrolled state use `useControllableState` from `@/hooks/use-controllable-state`.
- Export types separately: `export type { … }` then `export { … }`. Set `displayName` on every component and sub-component.
- `React.memo` is optional. Use it on sub-components with primitive props where it helps; a parent that takes `children` rarely benefits.
- Comment why, not what: the M3 token path behind a value, a platform quirk, the intent of a compound variant.

## Component body order

DEV-only prop-misuse guards written inline (not in an effect), controllable state, `styles.useVariants(...)`, shape and elevation resolution, hit slop (48dp minimum touch target), press handler, memoized context value, accessibility props, DEV-only composition validation, render.

## Accessibility

- Buttons use `accessibilityRole="button"`. A toggle sets `accessibilityState.checked` on native and `aria-pressed` on web.
- RN Web 0.21.4 does not read `accessibilityState` at all (`disabled` is the exception: its `Pressable` turns the `disabled` prop into `aria-disabled`). Wherever `accessibilityState` carries `checked`, `selected` or `expanded`, also set the matching `aria-*` on web, behind `Platform.OS === 'web'`, as `menus.tsx` does: `aria-pressed` for a toggle button, `aria-checked` for a `checkbox`, `radio` or `switch`, `aria-selected` for an item whose role allows it, and `aria-expanded` for a disclosure.
- Icon-only usage needs an `accessibilityLabel`; warn in `__DEV__` when it is missing.
- Icons beside a visible label are hidden from the accessibility tree with `aria-hidden`. `Icon` does it by itself inside a `Content` host.
- Smaller sizes reach 48dp with `hitSlop`.

## Specs

The M3 specs live in `docs/spec/components/<name>.md` and `docs/spec/styles/`, each with a `<name>.tokens.json` beside it. They are generated by `scripts/sync-spec.sh` from the material-spec-extractor project, so never edit them by hand. The `.md` holds the prose, anatomy and measurements; its `## Tokens` section is only a pointer to the JSON. Read the component's spec before implementing or changing it, but not whole: `bash scripts/spec.sh outline <name>` lists the sections with their size, `spec.sh section <name> '<heading regex>'` prints the ones you need, and `spec.sh tokens <name> '<filter>'` prints the exact token rows (dp values, color roles, shapes) as TSV; those rows are the ground truth. To find where a term is used, search `docs/spec/` with `rg`.

This library is Expressive first. When the spec gives both baseline and Expressive values, Expressive is the expected implementation, and a baseline value that differs is a deviation. Expressive features (shape morphing, spring motion, expressive state layers) go through the shared building blocks, never ad hoc.

## Defaults

`size` is `'small'`, `shape` is `'rounded'`, `variant` is `'filled'`, `disabled` and `toggle` are `false`, unless the spec says otherwise.
