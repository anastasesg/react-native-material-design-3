---
name: rewrite-component
description: Rewrite a legacy component to the component standard (compound sub-components, context, Surface and Pressable layers, playbook motion). Diagnoses first, proposes the new API next to the old one, stops for approval, then implements, verifies and updates docs, the example screen and every consumer. Use when the user types /rewrite-component or asks to bring a legacy component up to the standard.
argument-hint: spec slug as in docs/spec/components (for example navigation-rail, chips)
disable-model-invocation: true
---

# Rewrite component

```
/rewrite-component <spec-slug>
```

Rewrites a component listed in `scripts/legacy-components.txt`. The result is a breaking API change, which is acceptable at `1.0.0-alpha.01`; every in-repo consumer is updated in the same change. For a component that does not exist yet, use `/new-component`.

## 1. Diagnose (read-only)

1. Run `bash scripts/component-info.sh <spec-slug>`. Stop if the source is `NOT IMPLEMENTED`. If its status is "follows the standard", say so and stop; ask what the user wants changed instead.
2. Read `.claude/rules/components.md` explicitly, `src/components/ui/button.tsx` (the reference), the whole spec, `.claude/rules/tokens.md`, `.claude/rules/motion.md`, and the `docs/stack-playbook.md` sections for this component's motion patterns. If the spec has a `<slug>.tokens.json`, query it with `jq`.
3. Read the legacy source in full.
4. If `logs/audits/<slug>/report.md` exists, read its Action Items. Do not run the audit just for this; offer `/m3-audit <slug>` if the user wants the full picture.
5. Build three lists, each with line references:
   - Style deviations: the checker's violations from the script output, located in the file (`cloneElement`, `child.type` scanning, content props, `forwardRef`, `any`, missing spec header, unlisted layers).
   - Spec gaps: variants, measurements, colors or states the spec requires that the code lacks or gets wrong. Expressive values are expected.
   - Playbook gaps: hand-rolled animation where the stack provides the feature, animated layout properties without a reason, duplicate geometry sources, `runOnJS`, springs without `mass`, hand-rolled mount and exit.

## 2. Propose, then stop

Present the proposal and end the turn. The message contains no Edit, Write or Agent call, and no question except whether the direction is right. It covers:

- The new compound API with old and new usage side by side, as short JSX pairs, including every sub-component, its props, and the context it reads.
- The three lists above, trimmed to what the rewrite changes.
- The motion approach per animation, from the playbook.
- A breaking-change statement: "This is a breaking API change at `1.0.0-alpha.01`."
- Every in-repo consumer that will be updated, from the script's consumer list (other `src/` files, the example screen, `docs/`, `README.md`), plus any file you found by reading the source.
- Files that will change: the component, `docs/components/<name>.md`, the example screen, consumers, the `scripts/legacy-components.txt` entry (removed), and the list of standard-following components in `.claude/rules/components.md`.
- Anything the rewrite deliberately does not fix.

Wait for an explicit yes. A reply that adjusts the plan is not a yes: restate the full plan and wait again.

## 3. Implement (after the yes)

1. Rewrite `src/components/ui/<name>.tsx` in the file shape `components.md` defines.
2. Update every consumer so the repo type-checks with the new API.
3. Remove the component's line from `scripts/legacy-components.txt` (the checker fails on a clean file that is still listed). Update the "Five components follow the standard today" sentence and list in `.claude/rules/components.md` to match.
4. Run `bun run verify`. A failing check stops the work and is reported as a blocker. Read the log in `logs/tooling/` instead of re-running.
5. Update `docs/components/<name>.md` (create it from the structure of `docs/components/button.md` if it does not exist) so it describes the new API, not the old one.
6. Update the example screen by following `.claude/skills/new-demo/SKILL.md` for this component, in this session: the `schema` covers every public prop, variant and size of the new API, and icon-only demos carry an `accessibilityLabel`. The plan above must include that skill's plan section for the screen (schema, preview, registration), so one yes covers both. Run its `demo-reviewer` step as well.
7. Run the `component-reviewer` agent on the rewritten file (`model: "sonnet"`), read `logs/audits/<name>/review.md`, and fix what belongs to this component.

## 4. Report

State what was verified and what was not, using "unverified" for anything that did not run. Name the behavior to check by hand in the example app: press, hover and focus states, the animations the playbook patterns produce, and any behavior that changed. List the consumers updated and the breaking changes a user of the library must apply.
