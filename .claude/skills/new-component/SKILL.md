---
name: new-component
description: Build a new M3 component that follows the component standard, starting from its spec, button.tsx and the stack playbook. Plans first, stops for approval, then builds it with its component page and example screen, verifies, audits it with one agent and fixes what the audit finds within the approved scope. Use when the user types /new-component or asks for a component that does not exist in src/components/ui yet.
argument-hint: spec slug as in docs/spec/components (for example checkbox, switch)
disable-model-invocation: true
---

# New component

```
/new-component <spec-slug>
```

Builds a component that does not exist yet. For a component that exists, use `/rewrite-component`.

The workflow runs `component-auditor` once and no reviewer. A repeat run or a stronger model happens only when the user asks. Work outside the approved scope needs its own approval. `<component>` is the source file's name without `.tsx`.

## 1. Gather (read-only)

1. Run `bash scripts/component-info.sh <spec-slug>`. Stop if the spec is `MISSING` or the source already exists (point to `/rewrite-component`). An unknown slug that has a spec file needs a row in `scripts/component-map.tsv`, which the plan adds; without a spec file, stop.
2. Read `.claude/rules/components.md` (including its Composition section), `library-docs.md` and `example.md` explicitly. Path-scoped rules do not reliably load for a file that does not exist yet.
3. Read `src/components/ui/button.tsx` (the reference), the building-block docs in `docs/building-blocks/`, including `ambients.md` and `scope.md`, and `.claude/rules/tokens.md`.
4. Read the spec, not whole: `bash scripts/spec.sh outline <slug>`, then `spec.sh section <slug> '<heading regex>'` for every section that describes the component's anatomy, variants, configurations, measurements, states, behavior or accessibility. Pick them from the outline: headings differ between specs, and the same heading can appear twice.
5. Read the `docs/stack-playbook.md` sections for the motion patterns this component needs, and `.claude/rules/motion.md`.
6. Get exact values from `bash scripts/spec.sh tokens <slug> '<filter>'` (TSV of the current token rows; the spec's Tokens section is only a pointer to it). For a style value, use `spec.sh tokens <style> '<filter>'`; do not read a style file whole.

## 2. Plan, then stop

Present a plan and end the turn. The plan message contains no Edit, Write or Agent call, and no question except whether the direction is right. It covers:

- The sub-component tree and the exports (`Component`, `ComponentX`, `useComponent`), as a short JSX usage example.
- The context shape: what state the parent owns and what the sub-components read.
- Props with defaults, as `button.tsx` documents them; controlled and uncontrolled state through `useControllableState`.
- An anatomy map: each part of the spec's anatomy, what it is built from (an existing component, building block or sub-component), and each new shared sub-component or part the component adds. If a missing shared part blocks the component, say so and propose building it first. See "Build from pieces" in `components.md`.
- Which building blocks it uses (`Pressable`, `Surface`, `StateLayer`) and which it does not, with the reason.
- Composition: which fields of the host frame the component reads (`content`, `selection`, `edges`, `layoutMotion`, `seam`), the one memoized `HostFrame` it publishes around its children and what that frame holds, which scopes it uses, which `Defaults` it reads, and which components it embeds, with the `Defaults` it sets for them. Write "none" if there are none.
- The motion pattern for each animation, taken from the playbook, and the spring tokens it uses.
- Spec items deliberately left out, which the page lists under Known limits, and Expressive values chosen where the spec gives both.
- The example screen, as "Plan, then stop" in `.claude/skills/new-demo/SKILL.md` describes it.
- Status: whether the component is to be marked Ready after the audit.
- Files that will be created or changed: `src/components/ui/<component>.tsx`, `docs/components/<component>.md`, the example screen and its registration, `scripts/component-map.tsv`, `scripts/docs-map.tsv` and the README roadmap.

Wait for an explicit yes. A reply that adjusts the plan is not a yes: restate the full plan and wait again.

## 3. Build (after the yes)

1. Write `src/components/ui/<component>.tsx` in the file shape `components.md` defines, starting with the five-line M3 spec link block. In the component body, follow the body order there: the `Defaults` read and the frame reads (`useEdges`, `useSelection`, `useHostFrame`) come first and resolve with `firstDefined(prop, ambient, default)`, and the component publishes one memoized `HostFrame` around its own children, with no stacked providers and no `reset` prop. Do not add the file to `scripts/legacy-components.txt`.
2. In the component's row of `scripts/component-map.tsv`, set the source and the example screen. The file's header describes the columns.
3. Write `docs/components/<component>.md` following `library-docs.md`, and add its row to `scripts/docs-map.tsv`. After reading the page against the source, run `bash scripts/check-docs.sh --stamp docs/components/<component>.md`.
4. Add the example screen by following `.claude/skills/new-demo/SKILL.md`, "Gather" and steps 1 to 3 of "Implement", in this session.
5. Run `bash scripts/readme-roadmap.sh`.
6. Run `bun run verify` and read the log on failure (`logs/tooling/`). A failing check stops the work and is reported as a blocker, whoever caused it.

## 4. Audit and fix

1. Run the `component-auditor` agent (`model: "sonnet"`) with the prompt `spec-slug: <spec-slug>`. When it has written the report, write `logs/audits/<component>/audit-base.txt` in two lines: `commit: <git rev-parse HEAD>` and `fingerprint: <value>`, where the value is what `bash scripts/readme-roadmap.sh --fingerprint <spec-slug>` prints.
2. Read `logs/audits/<component>/audit.md` and check every `must` finding against the cited lines and its support.
3. Fix the findings within the approved scope: those where the component falls short of what the plan says it does.
4. Ask through AskUserQuestion about every other finding (fix, leave unsupported or drop), each shared-piece proposal as its own question, and any observation you propose to fix. Make only the changes the answers approve, and list what stays unsupported under Known limits.

## 5. Finish

1. Mark the component Ready if the approved plan says so and "Mark Ready" in `.claude/skills/rewrite-component/SKILL.md` allows it. With no reviewer, check the approved items yourself.
2. If anything changed after the last `verify`, restamp the docs whose sources changed (after reading them against the sources), run `bash scripts/readme-roadmap.sh`, then `bun run verify`. If it fails, set the audit column back to `-`, regenerate the roadmap and report the blocker.

## 6. Report

State what was verified (which checks passed) and what was not. The fixes made after the audit have no separate review: say so. Name the specific behavior to check by hand in the example app (the press, hover and focus states, the shape morph, any animation), the component's status and every open finding. Do not call it green unless every `verify` step passed.
