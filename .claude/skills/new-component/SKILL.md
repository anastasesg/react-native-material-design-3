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
2. Read `.claude/rules/components.md` explicitly, including its Composition section. Path-scoped rules do not reliably load for a file that does not exist yet.
3. Read `src/components/ui/button.tsx` (the reference), the spec (not whole: `bash scripts/spec.sh outline <slug>`, then `spec.sh section <slug> '<heading regex>'` for the sections the component needs; Overview, Variants, Anatomy, Configurations, Measurements, Interaction states, Shape morph, Responsive, Usage and Accessibility, where the spec has them), and the building-block docs in `docs/building-blocks/`, including `ambients.md` and `scope.md`. Read `.claude/rules/tokens.md` for the token-to-theme mapping.
4. Read the `docs/stack-playbook.md` sections for the motion patterns this component needs, and `.claude/rules/motion.md`.
5. Get exact values from `bash scripts/spec.sh tokens <slug> '<filter>'` (TSV of the current token rows; the spec's Tokens section is only a pointer to it). For a style value, use `spec.sh tokens <style> '<filter>'`; do not read a style file whole.

## 2. Plan, then stop

Present a plan and end the turn. The plan message contains no Edit, Write or Agent call, and no question except whether the direction is right. It covers:

- The sub-component tree and the exports (`Component`, `ComponentX`, `useComponent`), as a short JSX usage example.
- The context shape: what state the parent owns and what the sub-components read.
- Props with defaults, as `button.tsx` documents them; controlled and uncontrolled state through `useControllableState`.
- An anatomy map: each part of the spec's anatomy, what it is built from (an existing component, building block or sub-component), and each new shared sub-component or part the component adds. If a missing shared part blocks the component, say so and propose building it first. See "Build from pieces" in `components.md`.
- Which building blocks it uses (`Pressable`, `Surface`, `StateLayer`) and which it does not, with the reason.
- Composition: which ambients and scopes the component reads, provides and resets (`Defaults`, `Edges`, `Selection`, a scope), and which components it embeds, with the `Defaults` it sets for them. Write "none" if there are none.
- The motion pattern for each animation, taken from the playbook, and the spring tokens it uses.
- Spec items deliberately left out, and Expressive values chosen where the spec gives both.
- Files that will be created or changed: `src/components/ui/<name>.tsx`, `docs/components/<name>.md`, the example screen, `scripts/component-map.tsv` if needed.

Wait for an explicit yes. A reply that adjusts the plan is not a yes: restate the full plan and wait again.

## 3. Implement (after the yes)

1. Write `src/components/ui/<name>.tsx` in the file shape `components.md` defines, starting with the five-line M3 spec link block. In the component body, follow the body order there: the ambient reads (`Defaults`, `Edges`, `Selection`) come first and resolve with `firstDefined(prop, ambient, default)`, and the component resets `Edges` and `Selection` around its own children. Do not add the file to `scripts/legacy-components.txt`.
2. Write `docs/components/<name>.md`, following the structure of `docs/components/button.md` (composition pattern, props, variants, internal architecture, state layer, accessibility, styling, exports, usage examples).
3. Add the example screen by following `.claude/skills/new-demo/SKILL.md` for this component, in this session: read the example rule, build the screen from `example/app/components/buttons.tsx`, register it in `SCREENS` and `SECTIONS`. The plan above must include that skill's plan section for the screen (schema, preview, registration), so one yes covers both. Run its `demo-reviewer` step as well.
4. Run `bun run verify` and read the log on failure (`logs/tooling/`). A failing check stops the work and is reported as a blocker, whoever caused it.
5. Run the `component-reviewer` agent on the new file (`model: "sonnet"`), read `logs/audits/<name>/review.md`, and fix what it finds that belongs to this component, including its composition findings. The reviewer does not check the spec or accessibility; in the handoff, offer `/m3-audit <name> --axes 1,2` for those two axes, rather than the full six-axis audit.

## 4. Report

State what was verified (which checks passed) and what was not. Name the specific behavior to check by hand in the example app: the press, hover and focus states, the shape morph, any animation. Do not call it green unless format, types, build and the component checker all passed.
