---
paths:
  - "example/**/*.{ts,tsx}"
---

# Example app

`example/` is an Expo Router app that shows every library component. `example/app/components/buttons.tsx` is the reference screen. It is not published and has no tests; its job is to let a person try every prop, variant and size of a component. Build and check it with `bun run typecheck:example` and `bun run check:demos`; both run in `bun run verify`.

## A screen

One file per component in `example/app/components/<route>.tsx`, mapped to its spec slug in `scripts/component-map.tsv`.

- Declare `const schema = { ... } as const satisfies ConfigSchema`. One field per public prop, variant and size of the component, with the component's own default as `default`. Field types are in `example/components/demo/types.ts`: `select`, `switch`, `text`, `slider` (ordered stops such as sizes), `number`, `color`, `symbol` (a Material Symbol picker; `optional: true` allows `''`) and `action`.
- `const config = useConfig(schema)`, then `<DemoPage schema config renderPreview={(v) => ...} />`. `v` is typed from the schema, so a preview never casts.
- A screen renders no heading of its own. The app bar shows the `label` and `description` from its `SCREENS` entry.
- Screens that float an element over the page (menus, sheets, FAB menu) render `ConfigPanel` directly instead of `DemoPage`.
- The preview is written the way a consumer would write it: compound sub-components, content as children. Icon-only controls carry an `accessibilityLabel`.
- Controlled props (`open`, `selected`) get a `switch` field so the person can drive them; uncontrolled ones stay uncontrolled.
- A prop whose type is narrower than the schema value (an elevation level, a union) is narrowed by a small guard in the screen, as `toElevationLevel` does in `buttons.tsx`. Do not cast.

## Registering a screen

A new screen is wired in two places, and `bun run check:demos` fails if either is missing:

1. `SCREENS` in `example/app/components/_layout.tsx`: `{ name: '<route>', label, icon, section, description }`. `name` is the file's basename. `section` is one of the existing section strings.
2. `SECTIONS` in `example/app/components/index.tsx`: an item with `route: '/components/<route>'`. An item without `route` is a not-yet-implemented card, shown greyed out.

`scripts/legacy-demos.txt` lists screens that predate the pattern and may skip `DemoPage`/`ConfigPanel` (today: `navigation-drawer`). Remove an entry when its screen is converted; the checker reports a stale entry. Do not add to the list.

Use `/new-demo <slug>` to scaffold a screen and `demo-reviewer` to review one.

## Types and imports

- `any` and `as any` are banned in `example/` (ESLint `no-explicit-any`). The one place that holds untyped access is `useConfig`'s `untyped` accessor, built on `unknown`, which `ConfigPanel` uses to iterate the schema.
- Import the library through its public entry points: `react-native-material-design/ui/<name>`, `react-native-material-design/navigation/...`, `react-native-material-design` for theme utilities and types. Never import from `../src` or `../lib`.
- The example keeps relative imports for its own files (`../../components/demo/...`). The `@/*` alias in its tsconfig is unused; the library's `@/`-only rule (`.claude/rules/library-typescript.md`) is for `src/`.
- The example consumes the built library. After changing `src/`, run `bun run build` (or `bun run watch`) before checking the example; `typecheck:example` reads `lib/`.
- Styles use `StyleSheet.create((theme, rt) => ...)` from unistyles, like the library (`.claude/rules/unistyles.md`).

## Linking gotchas

- `example/babel.config.js` sets `autoProcessPaths` for the unistyles Babel plugin. It matches by **substring of the full file path**. The project folder is named `react-native-material-design`, so `autoProcessPaths: ['react-native-material-design']` matches every file, including unistyles' own, and crashes with `Cannot convert undefined value to object`. Keep it at `'react-native-material-design/lib'`.
- `example/metro.config.js` pins a list of peer dependencies (`peerDeps`) to `example/node_modules` and blocks the parent's copies, so there is one instance of each. When the library gains a peer dependency, add it to `peerDeps`, or two copies load and hooks or native modules break.
- The example resolves the library from `link:../` and the parent's `exports` map. A new public entry in `package.json` `exports` needs a matching path in `example/tsconfig.json` `paths`.

## Lab screens

For a throwaway experiment, add `example/app/components/lab.tsx`, register it in `SCREENS` only, and delete both before the work ends. `check:demos` flags a screen that is not linked from `SECTIONS`, so a lab screen left behind fails `verify`. Record what the lab showed in `logs/claude-config/` or the project's log folder, because the source is not kept.
