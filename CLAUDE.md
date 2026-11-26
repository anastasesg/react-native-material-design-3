# CLAUDE.md

Cross-platform Material Design 3 component library for React Native, built on react-native-unistyles (theming) and react-native-reanimated (motion). Version `1.0.0-alpha.01`: breaking API changes are acceptable, but a change must cover every in-repo consumer (library, `docs/`, example screen).

This library is Expressive first. When the M3 spec gives baseline and Expressive values, Expressive is the target and a differing baseline value is a deviation.

## Commands

`bun run verify` runs every check in order and stops at the first failure: `lint:fix`, `typecheck`, `check:components`, `check:demos`, `check:docs`, `build`, `typecheck:example`. It tees each step to `logs/tooling/<step>.txt`; read the log on failure instead of re-running. Lint runs with `--max-warnings=0`, so a warning is a failure. A failing check stops the work, whoever caused it. Green means all seven steps passed; anything less is unverified.

Single checks, when one is enough:

- `bun run typecheck`, `bun run typecheck:example`, `bun run lint`, `bun run lint:fix`
- `bun run check:components` (conformance checker for `src/components/`), `bun run check:demos` (example screens), `bun run check:docs` (docs against code, see Docs)
- `bun run build` (builder-bob, then `scripts/fix-dts-aliases.mjs`), `bun run watch`, `bun run clean`, `bun run package`
- `bun run example`, `example:ios`, `example:android`, `example:web` (each builds the library first)
- `bash scripts/check-stack.sh` after a dependency bump: compares installed versions with the claims in `docs/stack-playbook.md`

There is no test suite. Do not look for or suggest running tests. A green `verify` means the code compiles and conforms, not that the behavior is right; say which behavior you did not exercise.

## Where things live

- `src/components/ui/`: public M3 components, one file each. `src/components/custom/`: internal building blocks (`Pressable`, `Surface`, `StateLayer`, `Icon`, `Text`, and the `*-view` helpers).
- `src/hooks/`, `src/utilities/`, `src/theme/`: shared hooks (`use-controllable-state`, `use-motion-config`, `use-presence`), `createComponentContext` factories, `generateTheme` and `configure`, and the theme types and defaults.
- `src/navigation/`, `src/navigation/expo/`: React Navigation and Expo Router adapters.
- `example/`: Expo Router app with one screen per component. Reference screen: `example/app/components/buttons.tsx`.
- `docs/spec/components/`, `docs/spec/styles/`: the M3 specs, one `.md` and one `.tokens.json` each, generated from the material-spec-extractor project by `bash scripts/sync-spec.sh` (never edit them by hand). Read the component's spec before changing it, through `bash scripts/spec.sh outline|section|tokens <slug>` rather than whole.
- `docs/stack-playbook.md`: which Reanimated, worklets, gesture-handler and RN primitive to use for each motion pattern, with evidence. `docs/architecture.md`, `docs/building-blocks/` (`pressable`, `surface`, `state-layer`, `context-and-hooks`), `docs/components/<name>.md` (consumer docs for the rewritten components), `docs/setup.md`. Files matching `docs/*_PLAN.md` are plans, not documentation.
- `scripts/`: the checkers, `verify.sh`, `component-info.sh`, `demo-info.sh`, `assemble-audit.sh`, `spec.sh` (reads parts of a spec), `sync-spec.sh` (refreshes `docs/spec`), and the legacy lists.
- `logs/` is gitignored: `logs/tooling/` (check output), `logs/audits/<component>/` (audit and review reports), `logs/claude-config/` (planning notes for this setup). Every check or script whose result you rely on writes its full output there.
- `lib/` is build output. Do not edit it.

## Component status

`src/components/ui/button.tsx` is the reference implementation of the component standard (`.claude/rules/components.md`). Nineteen components follow it: `button`, `icon-button`, `split-button`, `button-group`, `fab`, `extended-fab`, `fab-menu`, `search`, `text-field`, `app-bar`, `dialog`, `date-picker`, `time-picker`, `toolbars`, `chips`, `menus`, `tooltips`, `side-sheets`, `bottom-sheet`. 13 files (8 in `ui/`, 5 in `custom/`) are listed in `scripts/legacy-components.txt` and are exempt from the checker and the ESLint bans until rewritten; `scripts/legacy-demos.txt` lists the legacy demo screens. The other 11 `ui/` files (`card`, `carousel`, `checkbox`, `divider`, `icon`, `loading-indicator`, `radio-button`, `shape`, `snackbar`, `switch`, `text`) pass the checker but have not been reviewed against the standard one by one.

The standard in one line: compound sub-components that read parent state through `createComponentContext`, bare `Icon` and `Text` styled by the host's `Content` ambient where one style is enough, no content passed through props, no child-type scanning, no `cloneElement` (only `Slot` clones, for `asChild`), `Surface` plus `Pressable` as the layers. `Surface` is the only container for shape, elevation and focus ring; never hand-roll shadow or clip views. It must sit inside a `Pressable`, reads interaction progress from it, and takes a consumer `style` for size, background, padding and layout. Surface owns the border radii and the focus outline and applies them after `style`, so a consumer changes shape through `shape` and `interactions`, never through a `borderRadius` in `style`. `Pressable` exposes `interactionRef` for a parent that needs the `spatial` and `effects` shared values. Legacy components that pass content as props are rewritten to the compound pattern, not patched. M3 is reusable pieces: before writing a component, map each part of its spec anatomy to an existing component, building block or sub-component, and build a missing shared part (an overlay shell, a selectable pill) once instead of copying it (`.claude/rules/components.md`, "Build from pieces").

Imports inside `src/` use the `@/*` alias (`./src/*`), and there are no barrel files except the entries in `package.json` `exports`.

## Rules, skills and agents

Path-scoped rules in `.claude/rules/` load when you read or edit a matching file:

- `components.md`, `tokens.md`: `src/components/**`; tokens also `src/theme/**`
- `library-typescript.md`: `src/**`; the library's exceptions to the global TypeScript rules
- `unistyles.md`, `motion.md`: `src/**` and `example/**`
- `example.md`: `example/**`

Skills (`.claude/skills/`):

- `/new-component`, `/rewrite-component`: plan first, stop for approval, then implement, run `verify`, update `docs/components/<name>.md`, and hand the example screen to `/new-demo`
- `/new-demo`: scaffold or update an example screen and register it
- `/m3-audit <component>`: six-axis audit into `logs/audits/<component>/`
- `unistyles`: deep lookup into the official unistyles docs, for what the rule does not answer

Agents: `component-reviewer` (after writing a component), `demo-reviewer` (after writing a screen), and the six `m3-audit-*` agents that `/m3-audit` runs.

## Docs

`bun run check:docs` (`scripts/check-docs.sh`) checks `README.md`, `docs/*.md`, `docs/building-blocks/` and `docs/components/` against the code: every file path a doc mentions exists, no doc mentions a removed thing, `pkg@range` strings match the `package.json` peer ranges, and each mapped doc's `<!-- docs-sync: <hash> -->` marker matches a hash of its source files. `scripts/docs-map.tsv` maps each doc to its sources, and a new doc under `docs/components/` or `docs/building-blocks/` needs a row there. `scripts/docs-ignore-paths.txt` lists intentional references to files that no longer exist.

When a doc is out of sync, read its sources, correct the doc, then run `bash scripts/check-docs.sh --stamp <doc>`. Stamping asserts you verified the doc, so never stamp one you did not read against the source.

A `Stop` hook (`scripts/docs-stop-hook.sh`, registered in `.claude/settings.json`) runs the checker at the end of a turn when `src/`, `docs/`, `README.md` or `package.json` have uncommitted changes, and sends Claude back to fix any drift once. `docs/spec/` and the two `*_PLAN.md` files are not checked.

## Theming and exports

`generateTheme(dark, sourceColor)` builds a full theme from one source color using `@material/material-color-utilities`. A theme holds `scheme`, `shape`, `pallettes` (double l, everywhere), `typography`, `elevation`, `motion` and `state`. Importing `react-native-material-design/init` configures unistyles with the default themes and loads the Material Symbols fonts.

Entries: `.` (theme utilities), `./init`, `./ui/*`, `./navigation/*`, `./navigation/expo/*`, and seven explicit utility entries (`./utilities/content`, `create-ambient`, `create-scope`, `defaults`, `edges`, `selection`, `slot`) for the composition primitives. Peer dependency ranges are in `package.json`; do not copy them here.

## Gotchas

- Do not use RN `Modal` for an animated overlay (`.claude/rules/motion.md`); the shared `Overlay` and 2 components in `src/components/ui/` still do.
- The example app links the library through `link:../` and a custom `metro.config.js`. `autoProcessPaths` in its babel config matches by substring of the full path, so it must stay `'react-native-material-design/lib'` (`.claude/rules/example.md`).
- Unistyles and Reanimated must never set the same property on one view (`.claude/rules/unistyles.md`).
