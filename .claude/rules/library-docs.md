---
paths:
  - "docs/components/**/*.md"
---

# Component pages

`docs/components/<name>.md` is written for a library user: someone building an app with the component. A page adopts this rule when its component goes through new or rewrite work.

## Sections

In this order, leaving out what does not apply:

1. Composition
2. Props
3. Variants and behavior
4. Customization
5. Accessibility
6. Known limits
7. Examples
8. Exports

## Content

- No internals. A non-obvious reason becomes a code comment. Shared behavior that a user needs stays in `docs/building-blocks/`, and the page links to it.
- No migration notes or changelog until 1.0.
- Known limits hold only what does not work or is not supported. Verification status and future work go in a plan or log.
