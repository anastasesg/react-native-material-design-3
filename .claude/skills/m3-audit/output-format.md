# Audit output format

Every `m3-audit-*` agent reads this file first. `scripts/assemble-audit.sh` parses what the agents write, so the format is exact.

## Stance

This library is Expressive first. When the spec gives both baseline and Expressive values, Expressive is the expected implementation. A baseline value where Expressive differs is a deviation (partial or fail), never a pass. Expressive features (shape morphing, spring motion, expressive state layers) go through the shared building blocks, never ad hoc.

The shared building blocks (`Pressable`, `Surface`, `StateLayer` in `src/components/custom/`, and the hooks in `src/hooks/`) are stabilized infrastructure. Report a problem in them as an informational finding (`I`); never propose an action item that modifies them.

## File shape

The file starts with YAML frontmatter holding five integer counts, then a markdown body. Counts exclude nothing: every checkbox line below is counted once.

```yaml
---
pass: 12
partial: 5
fail: 0
missing: 3
na: 1
---
```

- `pass`: `- [x]` lines. `partial`: `- [~]` lines tagged `P`. `fail` and `missing`: `- [ ]` lines tagged `F` and `M`. `na`: lines marked N/A.
- Informational findings (`I`) are tagged and listed but not counted in any of the five.

## Body

Group findings under semantic headings given in your agent file. Each finding is one checkbox line:

- `- [x]` PASS: one line, cite the spec or standard where relevant.
- `- [~]` PARTIAL, `- [ ]` FAIL or MISSING: tagged, with the fields below.
- N/A: `- [x] N/A: <reason>`, counted under `na`, not `pass`.

## Tags

Every non-passing finding carries `[A{axis}-{type}{number}]`. Type is `F` fail, `P` partial, `M` missing, `I` informational. The number is sequential within the axis: `[A1-P1]`, `[A2-F1]`, `[A5-M1]`.

## Non-passing finding fields

- **Tag** and **Title**: short description with the source line as inline code, `` `(line 357)` ``.
- **Current**: what the code does now.
- **Spec** (axes 1–2) or **Expected** (axes 3–6): what the spec or standard requires, with the cited value or rule.
- **Detail**: why it is flagged, any nuance.
- **Resolution**: a concrete fix.

```markdown
- [ ] **[A1-P1] Small button horizontal padding deviates from spec** `(line 479)`
  - **Current**: `paddingHorizontal: 24`
  - **Spec**: `md.comp.button.small.leading-space = 16dp`
  - **Detail**: 24dp is the baseline value; the spec marks it not recommended for Expressive.
  - **Resolution**: Change to 16dp.
```

## Rules

- The output file does not exist yet. Write it directly; do not read it first.
- Lead each section with fail, missing and partial items. Keep pass items to one line.
- Cite lines for every non-passing finding. Do not flag micro-issues with no practical effect.
- After writing the file, reply with only the completion message your agent file names.
