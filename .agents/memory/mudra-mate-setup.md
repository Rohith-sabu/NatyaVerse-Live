---
name: Mudra Mate setup quirks
description: Non-obvious decisions and gotchas for the Mudra Mate project
---

## Duplicate React fix
Never add `@workspace/api-client-react` to `artifacts/mudra-mate/package.json`. It imports a second copy of React which causes the "hooks can only be called inside a function component" crash. Use direct fetch calls in `lib/api.ts` instead.

**Why:** The api-client-react package bundles its own React peer dep resolution differently from the Vite bundler, resulting in two React instances at runtime.

## api-zod export conflict
`lib/api-zod/src/index.ts` must use `export * from "./generated/api"` for Zod schemas and `export type { ... } from "./generated/types"` (selective type exports only) for TypeScript interfaces. Using `export * from "./generated/types"` causes TS2308 duplicate member errors because both generated files export the same names.

**Why:** Orval generates both Zod schemas (in api.ts) and TypeScript interfaces (in types/*.ts) with identical names. The types barrel re-exports all of them.

## replit-auth-web composite requirement
`lib/replit-auth-web/tsconfig.json` must have `"composite": true` (plus `declaration`, `declarationMap`, `emitDeclarationOnly`) for any artifact that references it to typecheck without TS6306 errors.

**Why:** Non-composite libs cannot be used in `references` arrays of artifact tsconfigs.

## Zod schemas vs types in routes
In Express routes, use the Zod schema names from `@workspace/api-zod` that match the generated validator names (e.g. `GetUserStatsResponse`, not `UserStats`). The TypeScript type names differ from the Zod schema names. Import only what you need to validate responses.
