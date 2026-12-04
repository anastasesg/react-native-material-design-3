# CLAUDE.md

Cross-platform Material Design 3 component library for React Native, built on react-native-unistyles (theming) and react-native-reanimated (motion). Version `1.0.0-alpha.01`: breaking API changes are acceptable, but a change must cover every in-repo consumer (library, `docs/`, example screen).

This library is Expressive first. When the M3 spec gives baseline and Expressive values, Expressive is the target and a differing baseline value is a deviation.

## Commands

`bun run verify` (`scripts/verify.sh`) runs every check in order and stops at the first failure. It tees each step to `logs/tooling/<step>.txt`; read the log on failure instead of re-running. Lint runs with `--max-warnings=0`, so a warning is a failure. A failing check stops the work, whoever caused it. Green means every step passed; anything less is unverified.

Each check also runs on its own from `package.json` `scripts`:

- `bun run check:components` checks `src/` for conformance and import direction, `check:demos` the example screens, and `check:docs` the docs against the code (see Docs).
- The `bun run example*` scripts build the library first.
- Run `bash scripts/check-stack.sh` after a dependency bump. It compares installed versions with the claims in `docs/stack-playbook.md`.

There is no test suite. Do not look for or suggest running tests. A green `verify` means the code compiles and conforms, not that the behavior is right; say which behavior you did not exercise.

## Where things live

- `src/components/ui/`: public M3 components, one file each. `src/components/custom/`: internal building blocks.
- `src/components/ui/button.tsx` is the reference implementation of the component standard (`.claude/rules/components.md`). `scripts/legacy-components.txt` lists the files exempt from the checker and the ESLint bans until rewritten, and `scripts/legacy-demos.txt` the legacy demo screens.
- `src/hooks/`, `src/utilities/`, `src/theme/`: shared hooks, shared utilities including the composition primitives, and the theme types and defaults. Imports point down, `ui` → `custom` → `utilities` → `theme`: a utility never imports from `src/components/`, and `check:components` fails one that does.
- `src/navigation/`, `src/navigation/expo/`: React Navigation and Expo Router adapters.
- `example/`: Expo Router app with one screen per component. Reference screen: `example/app/(main)/components/buttons.tsx`.
- `docs/spec/components/`, `docs/spec/styles/`: the M3 specs, one `.md` and one `.tokens.json` each, generated from the material-spec-extractor project by `bash scripts/sync-spec.sh` (never edit them by hand). Read the component's spec before changing it, through `bash scripts/spec.sh outline|section|tokens <slug>` rather than whole.
- `docs/stack-playbook.md`: which Reanimated, worklets, gesture-handler and RN primitive to use for each motion pattern, with evidence.
- `docs/building-blocks/`: the shared building blocks. `docs/components/<name>.md`: component pages for library users (`.claude/rules/library-docs.md`). Files matching `docs/*_PLAN.md` are plans, not documentation.
- `scripts/`: the checkers and helper scripts.
- `logs/` is gitignored: `logs/tooling/` (check output), `logs/audits/<component>/` (audit and review reports). Every check or script whose result you rely on writes its full output under `logs/`.
- `lib/` is build output. Do not edit it.

## Rules, skills and agents

Path-scoped rules in `.claude/rules/` load when you read or edit a matching file.

Skills (`.claude/skills/`):

- `/rewrite-component <slug>`: audit any implemented component, plan the fixes and stop for approval, then fix, `verify` and review. Stopping at the plan gives the audit alone
- `/new-component <slug>`: plan and stop for approval, then build the component with its page and example screen, `verify`, audit and fix
- `/new-demo <slug>`: plan and stop for approval, then write or update an example screen and register it
- `unistyles`: deep lookup into the official unistyles docs, for what the rule does not answer

Agents: the component workflows run `component-auditor` and `component-reviewer`, on Sonnet, each at most once per workflow. A repeat run or a stronger model happens only when the user asks.

## Docs

`bun run check:docs` (`scripts/check-docs.sh`) checks `README.md`, `docs/*.md`, `docs/building-blocks/` and `docs/components/` against the code: every file path a doc mentions exists, no doc mentions a removed thing, `pkg@range` strings match the `package.json` peer ranges, and each mapped doc's `<!-- docs-sync: <hash> -->` marker matches a hash of its source files. It also fails when the README roadmap differs from what `scripts/readme-roadmap.sh` generates or the component map is invalid; run that script to regenerate the roadmap. It fails on a commit hash or history wording (`HISTORY` in the script) in `CLAUDE.md` and the Markdown files under `.claude/`, apart from the unistyles references. It also fails when a Ready component has no page, or its page has a `##` heading that is not a section of `.claude/rules/library-docs.md`, repeated or out of order. `scripts/docs-map.tsv` maps each doc to its sources, and a new doc under `docs/components/` or `docs/building-blocks/` needs a row there. `scripts/docs-ignore-paths.txt` lists intentional references to files that do not exist.

When a doc is out of sync, read its sources, correct the doc, then run `bash scripts/check-docs.sh --stamp <doc>`. Stamping asserts you verified the doc, so never stamp one you did not read against the source.

A `Stop` hook (`scripts/docs-stop-hook.sh`, registered in `.claude/settings.json`) runs the checker at the end of a turn when `src/`, `docs/`, `README.md`, `package.json`, the Claude setup (`CLAUDE.md`, `.claude/`), the checker's own files or the roadmap's inputs (component map, legacy list, roadmap script) have uncommitted changes, and sends Claude back to fix any drift once. `docs/spec/` and files matching `docs/*_PLAN.md` are not checked.

## Theming and exports

`generateTheme({ dark, sourceColor })` builds a full theme from one source color using `@material/material-color-utilities`. Importing `react-native-material-design-3/init` configures unistyles with the default themes and loads the Material Symbols fonts.

`package.json` `exports` defines the public entries; `./utilities/*` and `./custom/*` are one pattern each, shaped like `./ui/*`, so every file of `src/utilities/` and of `src/components/custom/` is importable. Peer dependency ranges are in `package.json`; do not copy them here.
