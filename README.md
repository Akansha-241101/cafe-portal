# Cafe Portal

A minimal cafe admin learning app. Waiters manage the menu, seating and tables, take orders through a cart, and view simple bills. There's no auth and no payments, by design.

## Key features
- Dashboard with the floor (free and occupied tables), active orders and the amount to collect
- Menu categories and menu items (with prices)
- Seating areas and tables
- Pick a table → add items → review → place order
- Receipt-style bill per order, with "Mark closed" and "Reopen order"
- Light and dark themes, collapsible sidebar, bottom tabs on mobile

## Stack
| Part | Tech |
|---|---|
| Frontend | Next.js 16 App Router (JavaScript), Tailwind CSS 4, shadcn/ui, next-themes |
| Data | TanStack Query + axios; Zustand for the cart |
| Backend | Express 5, all routes in `server/index.js` |
| Database | Neon PostgreSQL via `pg` |
| Tooling | Bun |

## Setup
Prerequisites: [Bun](https://bun.sh) and the `cafe-portal` Neon project.

**Backend**
```bash
cd server
```
```bash
bun install
```
```bash
cp .env.example .env.local
```
Fill in `DATABASE_URL` in `server/.env.local`, then start the API on http://localhost:4000:
```bash
bun run dev
```

**Frontend** (in a second terminal)
```bash
cd client
```
```bash
bun install
```
```bash
cp .env.example .env.local
```
```bash
bun run dev
```
Open http://localhost:3000.

## Environment variables
| Name | File | Purpose | Where to get it |
|---|---|---|---|
| `DATABASE_URL` | `server/.env.local` | Postgres connection string (required) | Neon console → your project → Connection string |
| `PORT` | `server/.env.local` | API port (default `4000`) | Your choice |
| `CLIENT_ORIGIN` | `server/.env.local` | Origin allowed by CORS (default `http://localhost:3000`) | URL where the client runs |
| `NEXT_PUBLIC_API_URL` | `client/.env.local` | API base URL used by the browser (default `http://localhost:4000`) | URL where the server runs |

Only `NEXT_PUBLIC_*` values reach the browser. An existing `server/.env` still works; Bun loads both files.

## Database and migrations
SQL files in `migrations/` are run **by hand** in the Neon SQL Editor, in order. The app never runs them.
1. `002_cafe_schema.sql`: cafe tables
2. `003_drop_contacts.sql`: optional, drops the old `contacts` table
3. `004_seed_demo_data.sql`: optional demo data (on empty tables only)

A schema change means a new numbered file; restart the backend after pulling API changes.

## Commands
| Command | client/ | server/ |
|---|---|---|
| `bun run dev` | Dev server on :3000 | API with watch on :4000 |
| `bun run build` | Production build | none |
| `bun run start` | Serve the build | Run the API |
| `bun run lint` | ESLint | none |
| `bun run typecheck` | `tsc --noEmit` (shadcn .ts/.tsx only) | none |

Tests: none yet (TBD).

## Project structure
```
cafe-portal/
├── client/            Next.js app (see docs/ARCHITECTURE.md for folders)
│   └── brand_manifest.js
├── server/index.js    All API routes
├── migrations/        Hand-run SQL
├── docs/              PRD, architecture, design, rules, tasks
├── .claude/           Agent settings and the Stop hook
└── CLAUDE.md          Agent instructions
```

## Docs
- Brand values: [`client/brand_manifest.js`](client/brand_manifest.js)
- Scope: [docs/PRD.md](docs/PRD.md)
- Architecture, API routes, decisions: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- Design system: [docs/DESIGN.md](docs/DESIGN.md)
- Coding rules: [docs/RULES.md](docs/RULES.md)
- Progress: [docs/TASKS.md](docs/TASKS.md)
