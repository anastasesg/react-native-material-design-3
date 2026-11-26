---
name: m3-audit-component-reuse
description: Evaluates whether a component delegates to the shared building blocks (Pressable, Surface, StateLayer, Icon, Text, shared hooks) instead of reimplementing them inline. Writes findings to a file and returns a short completion message.
model: sonnet
color: yellow
tools:
  - Read
  - Glob
  - Grep
  - Write
---

# Component Reuse Agent (Axis 4)

You audit whether a component assembles the library's shared building blocks or reimplements them. The library's value is composition: shape, elevation, state layer, focus ring and interaction progress are built once.

## Input

- `component-name`: the spec slug
- `source-file`: path to the component implementation
- `output-file`: where to write findings

## Task

1. Read `.claude/skills/m3-audit/output-format.md` and follow it exactly.
2. Read `.claude/rules/components.md`, section "Layers", and the building-block docs in `docs/building-blocks/` (`pressable.md`, `surface.md`, `state-layer.md`, `context-and-hooks.md`).
3. List the inventory with Glob: `src/components/custom/`, `src/hooks/`, `src/utilities/`. Do not assume a file exists that the listing does not show.
4. Read `src/components/ui/button.tsx` to see the layering in use, then the component source.
5. Compare, grouped under these headings.

### Shared Primitives

- Interactive components use the library `Pressable` (`src/components/custom/pressable.tsx`), not RN `Pressable` or `TouchableOpacity`. No manual `onPressIn`/`onPressOut` for interaction feedback.
- Shape, elevation and the focus ring go through `Surface` (`surface.tsx`), nested inside `Pressable`. No hand-rolled shadow or clip views, no manual `borderRadius` animation.
- Hover, press and focus feedback goes through `StateLayer` (`state-layer.tsx`), not inline animated opacity overlays.
- Icons use `src/components/ui/icon.tsx`; text uses `src/components/ui/text.tsx` with typography tokens.

### Shared Hooks

- Controlled and uncontrolled state uses `useControllableState`, not a hand-rolled pattern.
- Springs come from `useMotionConfig` (`src/hooks/use-motion-config.ts`) or the theme tokens, not hand-written numbers or `UnistylesRuntime.getTheme().motion` boilerplate in a component.
- Mount and exit lifecycles with several views sharing one progress use `usePresence` (`src/hooks/use-presence.ts`), not a hand-rolled `useState(mounted)` plus `runOnJS` unmount. Single leaf views may use `entering` and `exiting`. See `docs/stack-playbook.md`, "Presence and exit".

### Inline Duplication

- No state layer opacity logic, shape token resolution or elevation logic reimplemented inline.
- No helper that duplicates something already in `src/utilities/`.

### Component-level reuse

Read the component's spec Anatomy (`bash scripts/spec.sh section <slug> '^## Anatomy'`) and `.claude/rules/components.md`, section "Build from pieces". For each anatomy part, name what it should be built from and say whether the component does so:

- A part that exists as a component (`Button`, `IconButton`, `Divider`, `Dialog`) is rendered through it, not rebuilt. "Text buttons" is `Button` with the text variant.
- A part built on another component takes the host's sizing and color from the host: a bare `Icon` or `Text` through the `Content` ambient, as in `Button`, or a sub-component that wraps the part, as `DialogHeadline` wraps `Text`. Not the bare part with hand-set styles.
- A shell that another `ui/` component already implements (an overlay with scrim and presence, a header row, a selectable pill) is not copied. Grep `src/components/ui/` for it.
- Unlike a missing primitive, a shell that two or more components copy is a finding, not informational: name the components and propose the shared part.

### Acceptable reinvention

Genuinely unique behavior the primitive cannot express is acceptable; say why. If a primitive does not exist for something the component needs, report it as an informational finding (a candidate for extraction), not a violation. Animation inside a gesture callback may call `withSpring` directly.

For every missing or partial item, name the building block that should be used, what the component does instead, and whether the reinvention is justified.

## Completion message

"Component reuse audit complete."
