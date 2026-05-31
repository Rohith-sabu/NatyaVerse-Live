# Mudra Mate

A web app for learning Kathakali classical Indian dance hand gestures (mudras), with authentication, database persistence, AI voice guidance, and achievements.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/mudra-mate run dev` — run the frontend (port varies)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL`, `SESSION_SECRET`, `REPL_ID`

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS, shadcn/ui, framer-motion, wouter routing
- API: Express 5 + Replit Auth (OIDC/PKCE)
- DB: PostgreSQL + Drizzle ORM (tables: users, sessions, practice_sessions, achievements)
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/mudra-mate/src/` — React frontend
  - `lib/data.ts` — 12 mudra definitions, feedback strings, teacher responses
  - `lib/api.ts` — fetch helpers for progress/stats/achievements API
  - `lib/voice.ts` — browser TTS voice guidance (Web Speech API)
  - `pages/` — Dashboard, PracticeStudio, MudraLibrary, TeacherChat, Achievements, Profile
  - `components/Sidebar.tsx` — navigation with auth state and live streak
- `artifacts/api-server/src/` — Express API
  - `routes/auth.ts` — OIDC login/callback/logout
  - `routes/progress.ts` — sessions, stats, achievements endpoints
- `lib/db/src/schema/` — auth.ts (users, sessions), progress.ts (practice_sessions, achievements)
- `lib/api-spec/openapi.yaml` — source of truth for API contract

## Architecture decisions

- No real AI — voice uses browser Web Speech API (free, no key), feedback is mock with keyword matching
- No `@workspace/api-client-react` in mudra-mate — removed to prevent duplicate React instances
- `@workspace/replit-auth-web` is composite lib; must have `composite: true` in tsconfig
- `lib/api-zod/src/index.ts` exports Zod schemas from `api.ts` and only TypeScript types from `types/` to avoid duplicate export names
- Sessions saved to DB only when user is authenticated; unauthenticated users get mock-only experience

## Product

- **Dashboard** — today's featured mudra, live progress stats (logged-in users), recent sessions
- **Practice Studio** — webcam + mock AI analysis, voice guidance via browser TTS, save sessions to DB
- **Mudra Library** — searchable/filterable grid of 12 mudras with formation guides
- **Guru Chat** — keyword-aware mock teacher chat
- **Achievements** — 9 badges unlocked automatically based on practice milestones
- **Profile** — session history, stats, account management

## Gotchas

- Always run `pnpm --filter @workspace/api-spec run codegen` after changing `openapi.yaml`
- `api-zod/src/index.ts` must use `export type` for types from `./generated/types` to avoid name clashes with Zod schemas from `./generated/api`
- Do NOT add `@workspace/api-client-react` back to mudra-mate — causes duplicate React instance crash
- Browser TTS (voice) only works after a user gesture (browser security policy)
