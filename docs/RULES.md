# Rules Document

## Core Principles
- Write clean, pragmatic, beginner-friendly code.
- One clear responsibility per function, component, and module.
- Prefer simple, explicit logic. Some duplication is fine.
- Avoid overengineering, extra layers, and premature abstraction.
- Follow KISS, YAGNI, and Occam’s razor.

## Strict File-Size Rule
- No source file may exceed **120 lines** (imports, blanks, comments included).
- Split before hitting the limit; do not create meaningless files.
- Ask before adding files only to satisfy the limit when unsure.
- **Exception:** `server/index.js` may exceed 120 lines because all API routes live in that one file by design.
- **Exception:** Generated shadcn files under `client/components/ui/` may remain TypeScript (tooling output). App feature code stays JavaScript.

## Naming Conventions
| Item | Convention | Example |
|------|------------|---------|
| Constants | SCREAMING_SNAKE_CASE | API_URL |
| Components | PascalCase | MenuItemForm |
| Variables / functions | camelCase | placeOrder |
| Utility / hook files | kebab-case or descriptive camelCase | useCartStore.js |

## Architecture
- Frontend in `client/`, backend in `server/`.
- **All backend routes stay in `server/index.js`.**
- Frontend: `constants/API.js`, `services/index.js`, optional `hooks/`, `store/` for cart only.
- Use TanStack Query for server data; Zustand only for cart.
- Use plain `axios` with the `API_URL` + try/catch service pattern (no `axiosInstance`, no tokens).
- Do not add backend controllers, repositories, or auth.

## Language
- **JavaScript only** for app code going forward.
- Do not introduce TypeScript types, interfaces, or new `.ts`/`.tsx` files.
- Convert touched TypeScript files to JS when implementing features.

## Configuration
- `DATABASE_URL` only in `server/.env` (never in frontend).
- Backend URL: `http://localhost:4000`.
- Frontend: `http://localhost:3000`.
- Neon remains the database; do not rename the Neon project/DB for branding.

## Migrations
- Store every schema change as simple, clean, minimal SQL in `migrations/`.
- Keep files short and readable; schema-only (no app business logic).
- Do not add a migration runner or execute SQL against Neon from the app/agent.
- You run each migration yourself in the Neon SQL Editor after reviewing it.

## UI Standards
- Follow `DESIGN.md`.
- Simple, clean, responsive admin screens.
- Clear labels, empty/loading/error/success feedback.
- No heavy animations or design-system sprawl.

## Security (minimal)
- Never commit real credentials; keep `.env` gitignored.
- Validate mutating request bodies on the server.
- Use parameterized SQL only.
- CORS limited to the local frontend origin.
- No authentication by design — not production-ready for sensitive data.
- Do not expose raw DB errors to the client.

## Scope Guardrails
- Allowed: dashboard, categories, menu, seating areas, tables, orders, simple bill UI.
- Forbidden: auth/roles, payments, inventory, accounting, printers, multi-cafe complexity.
- Do not copy the full Coffee Mustache Admin app; reuse only the agreed patterns.
- Do not claim something works until implemented and tested.

## Documentation and Workflow
- Read `PRD.md`, `ARCHITECTURE.md`, and this file before changing direction.
- Work in small steps; keep the app runnable.
- Keep `TASKS.md` and README accurate.
- After each implementation step: show changed code, explain simply, say how to test, wait for approval.

## Definition of Done
- Scoped admin features work end-to-end against Neon.
- Bill UI shows correct totals.
- Single backend file; JS frontend; TanStack Query + minimal Zustand cart.
- Files ≤ 120 lines; docs match reality; no auth/payment extras.
