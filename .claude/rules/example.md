---
paths:
  - "example/**/*.{ts,tsx}"
  - "example/*.config.js"
---

# Example app

`example/` is an Expo Router app that shows every library component. `example/app/(main)/components/buttons.tsx` is the reference screen. It is not published and has no tests; its job is to let a person try every prop, variant and size of a component. Build and check it with `bun run typecheck:example` and `bun run check:demos`; both run in `bun run verify`.

## A screen

One file per component in `example/app/(main)/components/<route>.tsx`, mapped to its spec slug in `scripts/component-map.tsv`.

- Declare `const schema = { ... } as const satisfies ConfigSchema`. One field per public prop, variant and size of the component, with the component's own default as `default`. Field types are in `example/data/config-types.ts`: `select`, `switch`, `text`, `slider` (ordered stops such as sizes), `number`, `color`, `symbol` (a Material Symbol picker; `optional: true` allows `''`) and `action`.
- `const config = useConfig(schema)`, then `<DemoPage schema config renderPreview={(v) => ...} />`. `v` is typed from the schema, so a preview never casts.
- A screen renders no heading of its own. The app bar shows the `label` and `description` from its `COMPONENTS` entry.
- Screens that float an element over the page (menus, sheets, FAB menu) render `ConfigPanel` directly instead of `DemoPage`.
- The preview is written the way a consumer would write it: compound sub-components, content as children. Icon-only controls carry an `accessibilityLabel`.
- Controlled props (`open`, `selected`) get a `switch` field so the person can drive them; uncontrolled ones stay uncontrolled.
- A prop whose type is narrower than the schema value (an elevation level, a union) is narrowed by a small guard in the screen, as `toElevationLevel` does in `buttons.tsx`. Do not cast.

## Registering a screen

`COMPONENTS` in `example/components/home/components.ts` is the one list of component screens. The component layout (drawer or rail and the app bar subtitle), the home cards and `check:demos` read it, and no file keeps its own list. A new screen is one entry, `{ route, label, icon, section, description, preview }`, and `bun run check:demos` fails if a screen file and its entry do not match:

- `route` is the file's basename, `section` is one of `COMPONENT_SECTIONS`, and the label and description are the home card's wording. Entries run in the order of the m3.material.io components page, alphabetical within a section.
- `preview` is a component that renders the live component in its simplest form. It sits in the home file for the component's category (`example/components/home/*-previews.tsx`).

`scripts/legacy-demos.txt` lists screens that predate the pattern and may skip `DemoPage`/`ConfigPanel`. Remove an entry when its screen is converted; the checker reports a stale entry. Do not add to the list.

Use `/new-demo <slug>` to scaffold a screen.

## Types and imports

- `any` and `as any` are banned in `example/` (ESLint `no-explicit-any`). The one place that holds untyped access is `useConfig`'s `untyped` accessor, built on `unknown`, which `ConfigPanel` uses to iterate the schema.
- Import the library through its public entry points: `react-native-material-design-3/ui/<name>`, `react-native-material-design-3/navigation/...`, `react-native-material-design-3` for theme utilities and types. Never import from `../src` or `../lib`.
- The example imports its own files through the `@/*` alias in its tsconfig (`@/hooks/use-config`), never with `../` climbs. Files sit by kind: `app/` (routes only), `components/`, `hooks/`, `data/` and `utilities/`.
- The example consumes the built library. After changing `src/`, run `bun run build` (or `bun run watch`) before checking the example; `typecheck:example` reads `lib/`.
- Styles use `StyleSheet.create((theme, rt) => ...)` from unistyles, like the library (`.claude/rules/unistyles.md`).

## Linking gotchas

- `example/babel.config.js` sets `autoProcessPaths` for the unistyles Babel plugin. It matches by **substring of the full file path**. The project folder is named `react-native-material-design-3`, so `autoProcessPaths: ['react-native-material-design-3']` matches every file, including unistyles' own, and crashes with `Cannot convert undefined value to object`. Keep it at `'react-native-material-design-3/lib'`.
- `example/metro.config.js` pins a list of peer dependencies (`peerDeps`) to `example/node_modules` and blocks the parent's copies, so there is one instance of each. When the library gains a peer dependency, add it to `peerDeps`, or two copies load and hooks or native modules break.
- The example resolves the library from `link:../` and the parent's `exports` map. A new public entry in `package.json` `exports` needs a matching path in `example/tsconfig.json` `paths`.

## Lab screens

For a throwaway experiment, add `example/app/(main)/components/lab.tsx` and open it by its URL, and delete it before the work ends. `check:demos` flags a screen that has no `COMPONENTS` entry, so a lab screen left behind fails `verify`. Record what the lab showed under `logs/`, because the source is not kept.
