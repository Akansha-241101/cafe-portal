# Cafe Portal

Minimal cafe admin learning app (menu, seating, tables, orders, bills). Repo, folder and Neon project are all named `cafe-portal`.

## Stack
- `client/`: Next.js 16 App Router in **JavaScript**, Tailwind 4, shadcn/ui, next-themes, TanStack Query, Zustand, axios
- `server/`: Express 5 in one file (`server/index.js`), `pg` → Neon Postgres
- Bun for installs and scripts. Next.js 16 differs from older versions: read `client/AGENTS.md` before using an unfamiliar Next API.
- SQL in `migrations/` is run by the owner in the Neon SQL Editor. Never run it yourself.

## Commands (run inside `client/` or `server/`)
| Task | client/ | server/ |
|---|---|---|
| Dev | `bun run dev` (:3000) | `bun run dev` (:4000) |
| Build | `bun run build` | none |
| Lint | `bun run lint` | none |
| Typecheck | `bun run typecheck` (shadcn .ts/.tsx only) | none (JS) |
| Test | TBD (no tests yet) | TBD |

@docs/RULES.md

## Read when the task needs it
- Scope and features: docs/PRD.md
- How it fits together, API routes, decisions, security: docs/ARCHITECTURE.md
- UI work: docs/DESIGN.md and client/brand_manifest.js
- What's done and pending: docs/TASKS.md
- Setup and env vars: README.md

After every change, update docs/TASKS.md and any doc the change affects.
