---
name: m3-audit
description: This skill should be used when the user asks to "audit a component", "M3 audit", "check spec compliance", "audit button", "check accessibility compliance", "review component API", "spec check", or when evaluating a component against its M3 spec, accessibility requirements, the component standard, unistyles usage and performance. Reads the spec in docs/spec, runs six parallel agents and assembles a scored report in logs/audits/.
argument-hint: spec slug as it appears in docs/spec/components (for example buttons, switch, navigation-rail)
---

# M3 Component Audit

Evaluates one component on six axes with parallel agents and assembles a scored report. It reads; it never edits source files.

```
/m3-audit <spec-slug>
```

The slug is a filename in `docs/spec/components/` without `.md`. `scripts/component-map.tsv` maps each slug to its source file.

## Phase 1: Resolve

Run `bash scripts/component-info.sh <spec-slug>`. Read its output (also saved in `logs/tooling/component-info-<slug>.txt`).

- Unknown slug: the script lists the valid ones. Stop and say so.
- Spec `MISSING`: stop and report it.
- Source `NOT IMPLEMENTED`: report that the component is not implemented and stop.

Set these variables for the agents:

- `component-name`: the slug
- `spec-file`: `docs/spec/components/<slug>.md`
- `styles-dir`: `docs/spec/styles/`
- `source-file`: the `source:` path from the script
- `output-dir`: `logs/audits/<slug>`

## Phase 2: Prepare

Remove only the previous axis files and report, so a `review.md` from `component-reviewer` survives:

```bash
mkdir -p logs/audits/<slug> && rm -f logs/audits/<slug>/axis-*.md logs/audits/<slug>/report.md
```

## Phase 3: Launch six agents in parallel

One message, six Agent calls, each with `model: "sonnet"` set explicitly (a hook blocks launches without a model). Each prompt gives the variables above plus its `output-file`:

- `m3-audit-spec-compliance` → `<output-dir>/axis-1-spec.md` (also `spec-file`, `styles-dir`)
- `m3-audit-accessibility` → `<output-dir>/axis-2-a11y.md` (also `spec-file`)
- `m3-audit-api-surface` → `<output-dir>/axis-3-api.md`
- `m3-audit-component-reuse` → `<output-dir>/axis-4-reuse.md`
- `m3-audit-unistyles-usage` → `<output-dir>/axis-5-unistyles.md` (also `styles-dir`)
- `m3-audit-performance` → `<output-dir>/axis-6-perf.md`

The agents know the output format (`output-format.md` in this skill's directory) and the Expressive-first stance; do not restate them in the prompts. Each agent replies with one completion line. Keep their findings out of your context until assembly.

## Phase 4: Assemble

Run `bash scripts/assemble-audit.sh <slug>`. It checks that all six files exist with valid frontmatter, computes the scorecard, and writes `logs/audits/<slug>/report.md` with the axis bodies inline. If it reports a problem, re-launch only the failing agent.

Then read the report and replace the two markers with Edit:

- `<!-- ACTION-ITEMS -->`: collect every non-passing finding tag across the six axes and sort into three lists of `- [ ] **[tag]** one-line summary`.
  - Priority 1, must fix: all `F` items and the `P` items that affect correctness or accessibility.
  - Priority 2, should fix: remaining `P` items and `M` items with real user impact.
  - Priority 3, nice to have: `I` items, low-impact `M` items, style-only concerns.
- `<!-- CROSS-CUTTING -->`: patterns that span axes, or building-block problems reported as `I`. Write "None." if there are none; do not force content.

## Phase 5: Present

Show the user the scorecard and the Priority 1 list, and give the report path. Do not paste the whole report. Offer `/rewrite-component <slug>` when the component is legacy and the findings point at the standard (axis 3 and 4 failures).

## Notes

- The spec is the source of truth for axes 1 and 2. The component standard (`.claude/rules/components.md`) and `src/components/ui/button.tsx` are the source for axes 3 and 4. `.claude/rules/unistyles.md` and `tokens.md` are the source for axis 5. `.claude/rules/motion.md` and `docs/stack-playbook.md` are the source for axis 6.
- Never propose changes to the building blocks (`Pressable`, `Surface`, `StateLayer`) or the shared hooks as audit action items. Report building-block problems as cross-cutting observations.
- The spec format is changing (a `tokens.json` per component is being prepared in another project). The spec agent already queries a `<slug>.tokens.json` with `jq` when one exists next to the spec.
