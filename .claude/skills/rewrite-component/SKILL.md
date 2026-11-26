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
2. Read `.claude/rules/components.md` explicitly, `src/components/ui/button.tsx` (the reference), the spec (not whole: `bash scripts/spec.sh outline <slug>`, then `spec.sh section <slug> '<heading regex>'` for the sections the comparison needs), `.claude/rules/tokens.md`, `.claude/rules/motion.md`, and the `docs/stack-playbook.md` sections for this component's motion patterns. Read `docs/building-blocks/ambients.md` and `docs/building-blocks/scope.md` for the composition primitives. Get exact values from `bash scripts/spec.sh tokens <slug> '<filter>'`; for a style value use `spec.sh tokens <style> '<filter>'`.
3. Read the legacy source in full.
4. If `logs/audits/<slug>/report.md` exists, read its Action Items. Do not run the audit just for this; offer `/m3-audit <slug>` if the user wants the full picture.
5. Build five lists, each with line references:
   - Style deviations: the checker's violations from the script output, located in the file (`cloneElement`, `child.type` scanning, content props, `forwardRef`, `any`, missing spec header, unlisted layers).
   - Spec gaps: variants, measurements, colors or states the spec requires that the code lacks or gets wrong. Expressive values are expected.
   - Playbook gaps: hand-rolled animation where the stack provides the feature, animated layout properties without a reason, duplicate geometry sources, `runOnJS`, springs without `mass`, hand-rolled mount and exit.
   - Composition gaps: restyling props repeated on embedded components (`variant="standard" size="small"` at each call site), an import of another component's `use*` hook, `Children.*` or `cloneElement` used for position, index or count, a hand-written `{ value, onSelect }` group, and hand-rolled corner logic for adjacent items.
   - Reuse gaps: take every part of the spec's Anatomy and name what it is built from (a component, a building block, a bare `Icon` or `Text` that takes the host's `Content`, or a sub-component such as `DialogHeadline`). Report a part the legacy code hand-rolls although something exists, an `Icon`, `Text` or `Button` styled by hand where the host's `Content` or sub-component fits, a shell (overlay, header row, selectable pill) that another component already has, and a part that two or more components need but nothing provides, which is a shared part to build first. See "Build from pieces" in `components.md`.

## 2. Propose, then stop

Present the proposal and end the turn. The message contains no Edit, Write or Agent call, and no question except whether the direction is right. It covers:

- The new compound API with old and new usage side by side, as short JSX pairs, including every sub-component, its props, and the context it reads.
- The five lists above, trimmed to what the rewrite changes.
- An anatomy map: each part of the spec's anatomy, what it is built from, and each new shared sub-component or part the rewrite adds. If a missing shared part blocks the rewrite, say so and propose building it first, as its own rewrite or new component, before this one.
- A composition section, with old and new JSX: which ambients and scopes the component provides, reads and resets (`Defaults`, `Edges`, `Selection`, a scope), which `Defaults` it sets for the components it embeds, and which pair-specific imports or child scanning it drops. Write "none" if there are none.
- The motion approach per animation, from the playbook.
- A breaking-change statement: "This is a breaking API change at `1.0.0-alpha.01`."
- Every in-repo consumer that will be updated, from the script's consumer list (other `src/` files, the example screen, `docs/`, `README.md`), plus any file you found by reading the source.
- Files that will change: the component, `docs/components/<name>.md`, the example screen, consumers, the `scripts/legacy-components.txt` entry (removed), and the list of standard-following components in `.claude/rules/components.md`.
- Anything the rewrite deliberately does not fix.

Wait for an explicit yes. A reply that adjusts the plan is not a yes: restate the full plan and wait again.

## 3. Implement (after the yes)

1. Rewrite `src/components/ui/<name>.tsx` in the file shape `components.md` defines.
2. Update every consumer so the repo type-checks with the new API. For a host that embeds buttons, this includes its call sites: replace the repeated restyling props with one `Defaults` provider around the subtree. An explicit prop at a call site keeps working and wins.
3. Remove the component's line from `scripts/legacy-components.txt` (the checker fails on a clean file that is still listed). Update the sentence and list of standard-following components in `.claude/rules/components.md` to match.
4. Run `bun run verify`. A failing check stops the work and is reported as a blocker. Read the log in `logs/tooling/` instead of re-running.
5. Update `docs/components/<name>.md` (create it from the structure of `docs/components/button.md` if it does not exist) so it describes the new API, not the old one.
6. Update the example screen by following `.claude/skills/new-demo/SKILL.md` for this component, in this session: the `schema` covers every public prop, variant and size of the new API, and icon-only demos carry an `accessibilityLabel`. The plan above must include that skill's plan section for the screen (schema, preview, registration), so one yes covers both. Run its `demo-reviewer` step as well.
7. Run the `component-reviewer` agent on the rewritten file (`model: "sonnet"`), read `logs/audits/<name>/review.md`, and fix what belongs to this component, including its composition findings. The reviewer does not check the spec or accessibility; in the handoff, offer `/m3-audit <slug> --axes 1,2` for those two axes, rather than the full six-axis audit.

## 4. Report

State what was verified and what was not, using "unverified" for anything that did not run. Name the behavior to check by hand in the example app: press, hover and focus states, the animations the playbook patterns produce, and any behavior that changed. List the consumers updated and the breaking changes a user of the library must apply.
