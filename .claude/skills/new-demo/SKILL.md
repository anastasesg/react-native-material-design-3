---
name: new-demo
description: Build or update the example-app screen for a component, from its props and the reference screen buttons.tsx. Plans first, stops for approval, then writes the screen, registers it and verifies. Use when the user types /new-demo, or when /new-component or /rewrite-component reach their example-screen step.
argument-hint: spec slug as in docs/spec/components (for example buttons, checkbox)
disable-model-invocation: true
---

# New demo

```
/new-demo <spec-slug>
```

Creates the example screen for a component, or brings an existing screen in line with the component's current API. It does not change the component, and it runs no agent. Inside `/new-component` or `/rewrite-component`, the workflow's plan holds this skill's plan, and the workflow runs `verify` and reports.

## 1. Gather (read-only)

1. Run `bash scripts/demo-info.sh <spec-slug>`. Stop if the slug is unknown or the component is not implemented. If the slug has no screen in `scripts/component-map.tsv`, the plan adds the mapping.
2. Read `.claude/rules/example.md` explicitly. Path-scoped rules do not reliably load for a file that does not exist yet.
3. Read `example/app/components/buttons.tsx` (the reference), `example/data/config-types.ts` for the field types, and the screen itself if it exists.
4. Read the component's source file and `docs/components/<name>.md` for every public prop, variant and size, the sub-components, and which props it can control.
5. Read `example/components/home/components.ts` (`COMPONENTS`) for the section names, an icon, and where the entry belongs, and the home file of the component's category (`example/components/home/*-previews.tsx`) for how a card preview is written.

## 2. Plan, then stop

Present a plan and end the turn. The plan message contains no Edit, Write or Agent call, and no question except whether the direction is right. It covers:

- The schema as a table of field key, type, options or stops, and default, with the component prop each field drives. Props left out are listed with the reason.
- The preview as a short JSX example, the way a consumer would write it.
- Any guard needed to narrow a schema value to a prop type, and any new field type `types.ts` would need (propose it as a separate change).
- Registration: the `COMPONENTS` entry (route, label, icon, section, description, preview) and the card's preview component, and the `scripts/component-map.tsv` row if one is missing.
- For an existing screen, what changes and what stays.

Wait for an explicit yes. A reply that adjusts the plan is not a yes: restate the full plan and wait again.

## 3. Implement (after the yes)

1. Write or update `example/app/components/<route>.tsx` following `buttons.tsx`: `schema ... as const satisfies ConfigSchema`, `useConfig`, `DemoPage` (or `ConfigPanel` for a floating element). No `any`, no `as`.
2. Register it in `COMPONENTS`, with its card preview.
3. Check the screen against the component's source: `select` options and `slider` stops list every value of the prop's union type and no others, and a person can reach the disabled state, the selected or toggled state, and every state specific to the component.
4. Run `bun run verify` and read the log on failure (`logs/tooling/`). A failing check stops the work and is reported as a blocker, whoever caused it.

## 4. Report

State what was verified (which checks passed) and what was not. The screen has not been run on a device: name what to check by hand, which is the schema controls moving the preview, the toggle and disabled states, and icon-only labels. Do not call it green unless every `verify` step passed.
