---
paths:
  - "src/components/**/*.{ts,tsx}"
  - "src/theme/**/*.ts"
---

# M3 tokens in code

Values live in `src/theme/*.ts` (types and defaults) and in `docs/spec/styles/` (the M3 prose, plus a `tokens.json` per style: `color`, `elevation`, `icons`, `motion`, `shape`, `spacing`, `typography`). Query the token rows with `bash scripts/spec.sh tokens <style> '<filter>'` instead of reading a style file whole (`color.md` and `motion.md` are large). Read the file for the group you are using instead of trusting a copied value; this rule only says where each token group is and how a spec token maps to it.

## Theme groups

- `theme.scheme.<role>`: color roles, defined in `src/theme/scheme.ts`. Families: surface (`surface`, `surfaceDim`, `surfaceBright`, `surfaceContainerLowest` … `surfaceContainerHighest`, `onSurface`, `surfaceVariant`, `onSurfaceVariant`, `inverseSurface`, `inverseOnSurface`, `surfaceTint`, `background`, `onBackground`), accents (`primary`, `secondary`, `tertiary`, each with `on…`, `…Container`, `on…Container`; plus `inversePrimary`), fixed (`primaryFixed`, `primaryFixedDim`, `onPrimaryFixed`, `onPrimaryFixedVariant`, same for secondary and tertiary), error (`error`, `onError`, `errorContainer`, `onErrorContainer`), utility (`outline`, `outlineVariant`, `shadow`, `scrim`).
- `theme.shape.<token>`: corner radii, `src/theme/shape.ts` (`none`, `xsmall`, `small`, `medium`, `large`, `largeIncreased`, `xlarge`, `xlargeIncreased`, `xxlarge`, `full`).
- `theme.spacing[N]`: the 18 spacing steps in dp, `src/theme/spacing.ts` (`0`, `25`, `50`, `75`, `100`, `125`, `150`, `175`, `200`, `250`, `300`, `400`, `450`, `500`, `600`, `700`, `800`, `900`). Use it for padding, margin and gap.
- `theme.elevation[0..5]`: shadow styles, `src/theme/elevation.ts`. Spread one into a style, `...theme.elevation[1]`. Elevation is built through `Surface`; see `components.md`.
- `theme.motion.spring.<speed><Type>`: `fastSpatial`, `fastEffects`, `defaultSpatial`, `defaultEffects`, `slowSpatial`, `slowEffects`, each with `damping`, `stiffness` and `mass`. `theme.motion.springs.expressive` and `.standard` hold both presets. Use them through `useMotionConfig`, as `.claude/rules/motion.md` says. Also `theme.motion.easing.*` (bezier tuples) and `theme.motion.duration.*` (`short1` … `extraLong4`).
- `theme.state.<state>`: state layer and disabled opacities (`hover`, `focus`, `pressed`, `dragged`, `disabledContainer`, `disabledContent`).
- `theme.typography.<role>.<size>`: roles `display`, `headline`, `title`, `body`, `label`; sizes `small`, `medium`, `large`; label also has `largeProminent` and `mediumProminent`; `theme.typography.emphasized.<role>.<size>` holds the emphasized set. A style spreads a whole token, `...theme.typography.label.large`.
- `theme.pallettes`: raw tonal palettes, rarely read directly. The field is spelled `pallettes`.

## Spec token to code

- `md.sys.color.<role>` → `theme.scheme.<role>`
- `md.sys.shape.corner.<size>` → `theme.shape.<size>`
- `md.sys.measurement.space<N>` → `theme.spacing[N]`
- `md.sys.elevation.level<N>` → `theme.elevation[N]`
- `md.sys.motion.spring.<speed>.<type>` → `theme.motion.spring.<speed><Type>`
- `md.sys.motion.duration.<name>` and `md.sys.motion.easing.<name>` → the camelCase key under `theme.motion.duration` and `theme.motion.easing`
- `md.sys.typescale.<role>.<size>` → `theme.typography.<role>.<size>`
- `md.comp.X.container.color`, `.label-text.color`, `.state-layer.color` → a `theme.scheme.<role>` in the matching variant style
- `md.comp.X.container.shape` → a `theme.shape.<size>` through `Surface`'s `shape`, not a hand-set `borderRadius`
- `md.comp.X.container.elevation` → `Surface`'s `elevation` and `interactions.elevations`
- `md.comp.X.*.state-layer.opacity` and `md.comp.X.disabled.*.opacity` → `theme.state.<state>`; when the component spec differs from the system value, name the spec token in a constant's comment, as `button.tsx` does for its disabled container opacity
- `md.comp.X.container.height`, `.icon.size` → dp values in the size variant or a `Record<Size, number>` table

## Pitfalls

- Never animate a `borderRadius` from `9999`. `Surface` caps corner values at half the container height for this reason: iOS CoreAnimation glitches when interpolating from 9999.
- Nested rounded elements use `inner radius = outer radius - padding`.
- Spring configs always carry `mass`; `docs/stack-playbook.md` explains why.
- A spec value that differs from the system default stays a named module-level constant with the spec token in its comment, never an inline number.
- Elevation raises one level on hover and focus. Shadows protect busy backgrounds or invite interaction; do not add them otherwise.
