---
name: m3-audit
description: This skill should be used when the user asks to "audit a component", "M3 audit", "check spec compliance", "audit button", "check accessibility compliance", "review component API", "spec check", or when evaluating a component against its M3 spec, accessibility requirements, the component standard, unistyles usage and performance. Reads the spec in docs/spec, runs six parallel agents and assembles a scored report in logs/audits/.
argument-hint: spec slug as it appears in docs/spec/components (for example buttons, switch, navigation-rail), optionally --axes 1,2
---

# M3 Component Audit

Evaluates one component on six axes with parallel agents and assembles a scored report. It reads; it never edits source files.

```
/m3-audit <spec-slug> [--axes 1,2]
```

The slug is a filename in `docs/spec/components/` without `.md`. `scripts/component-map.tsv` maps each slug to its source file.

`--axes` runs only the listed axes (1 spec, 2 accessibility, 3 API, 4 reuse, 5 unistyles, 6 performance). Use `--axes 1,2` after `/new-component` or `/rewrite-component`: `component-reviewer` already covers how the component is built (axes 3, 4 and 6 and the composition rules), so the audit only adds what it does not check, the spec and accessibility. The full six-axis run is for triaging a legacy component. Without `--axes`, run all six.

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

Remove only the previous axis files and report, so a `review.md` from `component-reviewer` survives. For a full run:

```bash
mkdir -p logs/audits/<slug> && rm -f logs/audits/<slug>/axis-*.md logs/audits/<slug>/report.md
```

For `--axes`, remove only the report and the files of the requested axes (`axis-1-spec.md`, `axis-2-a11y.md`, `axis-3-api.md`, `axis-4-reuse.md`, `axis-5-unistyles.md`, `axis-6-perf.md`).

When axis 1 or 2 runs, write the spec digests the two agents read, because they have no shell:

```bash
bash scripts/spec.sh digest <slug> logs/audits/<slug>
```

That writes `spec-axis-1.md` and `spec-axis-2.md` next to the axis files. The assembly script ignores them.

## Phase 3: Launch the agents in parallel

One message, one Agent call per requested axis (six without `--axes`), each with `model: "sonnet"` set explicitly (a hook blocks launches without a model). Each prompt gives the variables above plus its `output-file`:

- `m3-audit-spec-compliance` → `<output-dir>/axis-1-spec.md` (also `spec-file`, `styles-dir`)
- `m3-audit-accessibility` → `<output-dir>/axis-2-a11y.md` (also `spec-file`)
- `m3-audit-api-surface` → `<output-dir>/axis-3-api.md`
- `m3-audit-component-reuse` → `<output-dir>/axis-4-reuse.md`
- `m3-audit-unistyles-usage` → `<output-dir>/axis-5-unistyles.md` (also `styles-dir`)
- `m3-audit-performance` → `<output-dir>/axis-6-perf.md`

The agents know the output format (`output-format.md` in this skill's directory) and the Expressive-first stance; do not restate them in the prompts. Each agent replies with one completion line. Keep their findings out of your context until assembly.

## Phase 4: Assemble

Run `bash scripts/assemble-audit.sh <slug>`, or `bash scripts/assemble-audit.sh <slug> 1,2` for `--axes 1,2`. It checks that every requested axis file exists with valid frontmatter, computes the scorecard, and writes `logs/audits/<slug>/report.md` with the axis bodies inline. If it reports a problem, re-launch only the failing agent.

Then read the report and replace the two markers with Edit:

- `<!-- ACTION-ITEMS -->`: collect every non-passing finding tag across the six axes and sort into three lists of `- [ ] **[tag]** one-line summary`.
  - Priority 1, must fix: all `F` items and the `P` items that affect correctness or accessibility.
  - Priority 2, should fix: remaining `P` items and `M` items with real user impact.
  - Priority 3, nice to have: `I` items, low-impact `M` items, style-only concerns.
- `<!-- CROSS-CUTTING -->`: patterns that span axes, or building-block problems reported as `I`. Write "None." if there are none; do not force content.

## Phase 5: Present

Show the user the scorecard and the Priority 1 list, and give the report path. Do not paste the whole report. Offer `/rewrite-component <slug>` when the component is legacy and the findings point at the standard (axis 3 and 4 failures).

## Notes

- The spec is the source of truth for axes 1 and 2. The spec agents read the digests from Phase 2 and Grep `<slug>.tokens.tsv` for exact token values; they never read a spec, a `.tokens.json` or a style file whole. The `.md` carries prose and measurements, and the token values live in the `.tokens.tsv` and `.tokens.json` beside it. The component standard (`.claude/rules/components.md`) and `src/components/ui/button.tsx` are the source for axes 3 and 4. `.claude/rules/unistyles.md` and `tokens.md` are the source for axis 5. `.claude/rules/motion.md` and `docs/stack-playbook.md` are the source for axis 6.
- Never propose changes to the building blocks (`Pressable`, `Surface`, `StateLayer`) or the shared hooks as audit action items. Report building-block problems as cross-cutting observations.
- `docs/spec/` is generated by `bash scripts/sync-spec.sh` from the material-spec-extractor project. Never edit it by hand.
