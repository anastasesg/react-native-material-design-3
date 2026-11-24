---
name: new-component
description: Build a new M3 component that follows the component standard, starting from its spec, button.tsx and the stack playbook. Plans first, stops for approval, then implements, documents and verifies. Use when the user types /new-component or asks for a component that does not exist in src/components/ui yet.
argument-hint: spec slug as in docs/spec/components (for example checkbox, switch)
disable-model-invocation: true
---

# New component

```
/new-component <spec-slug>
```

Builds a component that does not exist yet. For a component that exists but is legacy, use `/rewrite-component`.

## 1. Gather (read-only)

1. Run `bash scripts/component-info.sh <spec-slug>`. Stop if the slug is unknown, the spec is `MISSING`, or the source already exists (point to `/rewrite-component` or an edit instead). If the slug has no row in `scripts/component-map.tsv`, add one in the same change.
2. Read `.claude/rules/components.md` explicitly. Path-scoped rules do not reliably load for a file that does not exist yet.
3. Read `src/components/ui/button.tsx` (the reference), the whole spec file, and the building-block docs in `docs/building-blocks/`. Read `.claude/rules/tokens.md` for the token-to-theme mapping.
4. Read the `docs/stack-playbook.md` sections for the motion patterns this component needs, and `.claude/rules/motion.md`.
5. If the spec has a `<slug>.tokens.json`, query it with `jq` for exact values.

## 2. Plan, then stop

Present a plan and end the turn. The plan message contains no Edit, Write or Agent call, and no question except whether the direction is right. It covers:

- The sub-component tree and the exports (`Component`, `ComponentX`, `useComponent`), as a short JSX usage example.
- The context shape: what state the parent owns and what the sub-components read.
- Props with defaults, as `button.tsx` documents them; controlled and uncontrolled state through `useControllableState`.
- Which building blocks it uses (`Pressable`, `Surface`, `StateLayer`) and which it does not, with the reason.
- The motion pattern for each animation, taken from the playbook, and the spring tokens it uses.
- Spec items deliberately left out, and Expressive values chosen where the spec gives both.
- Files that will be created or changed: `src/components/ui/<name>.tsx`, `docs/components/<name>.md`, the example screen, `scripts/component-map.tsv` if needed.

Wait for an explicit yes. A reply that adjusts the plan is not a yes: restate the full plan and wait again.

## 3. Implement (after the yes)

1. Write `src/components/ui/<name>.tsx` in the file shape `components.md` defines, starting with the five-line M3 spec link block. Do not add the file to `scripts/legacy-components.txt`.
2. Write `docs/components/<name>.md`, following the structure of `docs/components/button.md` (composition pattern, props, variants, internal architecture, state layer, accessibility, styling, exports, usage examples).
3. Add the example screen `example/app/components/<example>.tsx` following `example/app/components/buttons.tsx` (`DemoPage`, a `schema` that covers every public prop, variant and size, `useConfig`). Register it in `SCREENS` in `example/app/components/_layout.tsx` and on the landing page `example/app/components/index.tsx`. Icon-only demos carry an `accessibilityLabel`. (When `/new-demo` exists it takes over this step.)
4. Run `bun run verify` and read the log on failure (`logs/tooling/`). A failing check stops the work and is reported as a blocker, whoever caused it.
5. Run the `component-reviewer` agent on the new file (`model: "sonnet"`), read `logs/audits/<name>/review.md`, and fix what it finds that belongs to this component.

## 4. Report

State what was verified (which checks passed) and what was not. Name the specific behavior to check by hand in the example app: the press, hover and focus states, the shape morph, any animation. Do not call it green unless format, types, build and the component checker all passed.
