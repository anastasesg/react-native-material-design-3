---
name: unistyles
description: >-
  Deep lookup into the official react-native-unistyles docs (variants, compound variants, theming, breakpoints, media queries, Scoped Theme, withUnistyles, Babel and Metro setup, web features, FAQ, troubleshooting). Use when the always-loaded unistyles rule does not answer a styling question, when a view is not updating, or to refresh the local docs copy.
---

# Unistyles docs lookup

The pitfalls, theme-access patterns and library notes live in `.claude/rules/unistyles.md`. This skill is only the deep reference: a local copy of `https://unistyl.es/llms-full.txt` with a generated heading index. Git ignores the copy. `refresh` creates it under `references/`, so run it first if `section` or `index` reports no index.

Run the script by path; nothing needs to be read by line offset.

```bash
S=.claude/skills/unistyles/scripts/unistyles-docs.sh

$S section "Scoped Theme"        # print one section (exact heading first, then regex over the heading path)
$S index | rg -i "variant"       # find headings: start_line, end_line, level, path
$S refresh                       # download the docs and build the index
```

- A pattern that matches several headings prints the candidates and exits 2; refine it with the path form, for example `"Reanimated > Merging styles"`.
- `refresh` needs network access to `unistyl.es` and writes under this skill directory, so the sandbox must allow both. Run it when the installed unistyles version changes; the first line of `references/llms-full.txt` records the fetch date.
- The docs describe the latest release, not necessarily the installed one. Check `node_modules/react-native-unistyles/src` before relying on a claim that mentions a newer version.
- Useful headings: `Variants`, `Compound Variants`, `Theming`, `Scoped Theme`, `withUnistyles`, `useUnistyles`, `Reanimated`, `Merging styles`, `Dynamic Functions`, `Breakpoints`, `Media Queries`, `Unistyles Runtime`, `Mini Runtime`, `Babel plugin`, `Metro integration`, `Why my view doesn't update?`, `How to auto-update 3rd party views?`, `For library authors`, `FAQ`.
