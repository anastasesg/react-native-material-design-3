---
name: rewrite-component
description: Bring an implemented component up to its M3 spec and the component standard. Audits it with one agent, proposes the fixes and stops for approval, then fixes, verifies, updates the component page, the example screen and every consumer, and has one agent review the changes. Use when the user types /rewrite-component or asks to bring a component up to spec or up to the standard.
argument-hint: spec slug as in docs/spec/components (for example navigation-rail, chips)
disable-model-invocation: true
---

# Rewrite component

```
/rewrite-component <spec-slug>
```

Works on any implemented component. A legacy component (listed in `scripts/legacy-components.txt`) is also rewritten to the component standard. Breaking API changes are acceptable at `1.0.0-alpha.01`; every in-repo consumer is updated in the same change. For a component that does not exist yet, use `/new-component`.

The workflow runs `component-auditor` at most once and `component-reviewer` at most once. A repeat run or a stronger model happens only when the user asks. Work outside the approved scope needs its own approval. `<component>` is the source file's name without `.tsx`.

## 1. Resolve (read-only)

1. Run `bash scripts/component-info.sh <spec-slug>`. Stop if the slug is unknown, the spec is `MISSING` or the source is `NOT IMPLEMENTED`.
2. Run `git status --porcelain --untracked-files=all`. If it lists anything besides `docs/*_PLAN.md`, name the files and stop: the review compares the tree against `HEAD`, so those changes would be reviewed as part of this work.

## 2. Audit

`logs/audits/<component>/audit-base.txt` records what a report was made from, in two lines: `commit: <git rev-parse HEAD>` and `fingerprint: <value>`, where the value is what `bash scripts/readme-roadmap.sh --fingerprint <spec-slug>` prints.

1. An earlier report is still current when `audit.md` and `audit-base.txt` both exist in `logs/audits/<component>/`, the fingerprint command prints the recorded value, and `git diff --quiet <recorded commit> -- src example` exits 0. Then ask through AskUserQuestion whether to use it or run a new audit, and recommend using it.
2. Otherwise, or when the user wants a new audit, run the `component-auditor` agent (`model: "sonnet"`) with the prompt `spec-slug: <spec-slug>`. When it has written the report, write `audit-base.txt`.

## 3. Check the report (read-only)

1. Read `logs/audits/<component>/audit.md`.
2. Read `.claude/rules/components.md`, `library-docs.md` and `example.md` explicitly, `src/components/ui/button.tsx` (the reference), `.claude/rules/tokens.md` and `motion.md`, the `docs/stack-playbook.md` sections for this component's motion patterns, and `docs/building-blocks/ambients.md` and `scope.md`.
3. Read the component's source in full, its page and its example screen.
4. Check every `must` finding, and every other finding the plan depends on, against the cited lines and its support (`bash scripts/spec.sh section <slug> '<heading regex>'`, `spec.sh tokens <slug or style> '<filter>'`). Say in the plan which findings do not hold, and why.

## 4. Plan, then stop

Present the plan and end the turn. The message contains no Edit, Write or Agent call, and no question except whether the direction is right. Leaving out what does not apply, it covers:

- The verdict. With no findings on the code, it is "up to spec", and the plan holds only page and status changes, which still need the yes.
- Every finding by ID with a proposal: fix, leave unsupported (listed under Known limits), or drop.
- Each shared-piece proposal on its own, with the findings it resolves, everything it affects and the fix without it.
- The observations, and which of them you propose to fix. An observation is fixed only when approved.
- API changes: old and new usage side by side as short JSX pairs, every new or changed sub-component with its props and the context it reads, and the statement "This is a breaking API change at `1.0.0-alpha.01`."
- Anatomy changes: what each new or changed part is built from. If a missing shared part blocks the work, propose building it first, as its own rewrite or new component. See "Build from pieces" in `components.md`.
- Composition, with old and new JSX: which fields of the host frame the component reads (`content`, `selection`, `edges`, `layoutMotion`, `seam`), the one memoized `HostFrame` it publishes around its children and what that frame holds, which scopes it uses, which `Defaults` it reads, the `Defaults` it sets for the components it embeds, and the pair-specific imports or child scanning it drops.
- The motion approach for each new or changed animation, from the playbook.
- Every consumer that changes: other `src/` files, the example screen, `docs/` and `README.md`, from the script's consumer list and from reading the source.
- The changes the component page needs to follow `library-docs.md`.
- The example screen, as "Plan, then stop" in `.claude/skills/new-demo/SKILL.md` describes it.
- Status: whether the legacy entry is removed, and whether the component is to be marked Ready (see "Mark Ready").
- Files that will change, and anything deliberately not fixed.

Wait for an explicit yes. A reply that adjusts the plan is not a yes: restate the full plan and wait again.

## 5. Record the approval

1. Ask about each shared-piece proposal as its own question through AskUserQuestion, along with any other choice the plan leaves open.
2. Write `logs/audits/<component>/approved.md`, the reviewer's only record of what was approved. Quote the user's words for each approval, and list nothing they did not approve:
   - finding IDs, with any adjustment
   - shared-piece IDs
   - other agreed changes, including observations to fix, the example screen and consumers
   - what stays unsupported
   - page and status changes

## 6. Fix

1. Change the component, in the file shape `components.md` defines, and the approved shared pieces.
2. Update every consumer so the repo type-checks. For a host that embeds buttons, this includes its call sites: replace repeated restyling props with one `Defaults` provider around the subtree. An explicit prop at a call site keeps working and wins.
3. Remove from `scripts/legacy-components.txt` each file that is now clean (the checker fails on a clean file that is still listed).
4. Update `docs/components/<component>.md` so that it follows `library-docs.md` and matches the source. A new page also needs a row in `scripts/docs-map.tsv`. After reading the page against the source, run `bash scripts/check-docs.sh --stamp docs/components/<component>.md`. Do the same for every other doc whose mapped sources changed: read it against them, correct it, stamp it.
5. Update the example screen by following `.claude/skills/new-demo/SKILL.md`, "Gather" and steps 1 to 3 of "Implement", in this session.
6. Run `bash scripts/readme-roadmap.sh`.
7. Run `bun run verify`. A failing check stops the work and is reported as a blocker, whoever caused it. Read the log in `logs/tooling/` instead of re-running.

## 7. Review

When nothing under `src/` or `example/` changed, skip this step and check the approved items yourself.

1. Run the `component-reviewer` agent (`model: "sonnet"`) with the prompt `spec-slug: <spec-slug>`, and read `logs/audits/<component>/review.md`.
2. Fix the approved items that are not `done` and the findings within the approved scope. A finding outside it, or one that changes a shared piece not yet approved, needs its own approval through AskUserQuestion; add the answer to `approved.md`. The review does not run again, so check these fixes yourself.

## 8. Finish

1. Mark the component Ready if the approved plan says so and "Mark Ready" allows it.
2. If anything changed after the last `verify`, restamp the docs whose sources changed (after reading them against the sources), run `bash scripts/readme-roadmap.sh`, then `bun run verify`. If it fails, set the audit column back to `-`, regenerate the roadmap and report the blocker.

## 9. Report

State what was verified and what was not, using "unverified" for anything that did not run. Name the behavior to check by hand in the example app: press, hover and focus states, animations, and any behavior that changed. List the consumers updated, the breaking changes a user of the library must apply, the component's status and every open finding.

## Mark Ready

A component is Ready only when all of these hold:

- its source is not listed in `scripts/legacy-components.txt`
- `bun run verify` passes
- every approved item is done, or cannot be told by reading
- the review findings within the approved scope are fixed
- every missing or broken behavior left unfixed is approved by the user and listed under Known limits on its page

A dropped finding with no effect on a library user does not block it. A component that stops meeting them has `-` in its audit column. To mark it, write the fingerprint recorded in `audit-base.txt` into the audit column of the component's row in `scripts/component-map.tsv`, then run `bash scripts/readme-roadmap.sh`. Use the recorded value, so that a spec change since the audit leaves the component "Usable, not yet audited".
