---
paths:
  - "src/**/*.{ts,tsx}"
---

# Library TypeScript

The library's additions and exceptions to the global TypeScript rules.

## Imports

- Import through the `@/` alias (`@/*` maps to `src/*`), never a relative path. Siblings count: `import { Icon } from '@/components/ui/icon'`, not `./icon`. This covers `import`, `export … from`, `import()` types and `require`.
- Import from the file that declares the symbol, never from a barrel. The only entry files are the package entry points `src/index.ts` and `src/init.ts`; `src/index.ts` re-exports explicit files, not directories. ESLint errors on a relative import in `src/`, and `scripts/check-components.sh` flags any other `index.ts`.
- `@/` works in the built JavaScript through Babel's module resolver, and in the declarations through `scripts/fix-dts-aliases.mjs`, which `bun run build` runs after `bob build`. Do not drop that step: `tsc` leaves `@/` in `lib/typescript`, where consumers cannot resolve it.

## Types

- No `any` and no `as any`. Reach for `unknown` and narrow it, or fix the signature. ESLint errors on both in `src/`; files on `scripts/legacy-components.txt` are exempt until they are rewritten.
- Plain `as` is allowed for narrowing where the compiler cannot infer the type. This is the one place the library departs from the global no-`as` rule. The global ban on `@ts-expect-error` to get past a real type error still applies.
