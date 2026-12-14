# Contacts App (Coffee Mustache Admin — learning)

Repo/folder/Neon DB name stay **Contacts App**. Product scope is a minimal cafe admin for learning: menu, seating, tables, orders, and a simple bill UI. No auth, no payments.

## Features (planned)
- Dashboard
- Menu categories and menu items
- Seating areas and tables
- Orders with a simple cart
- Bill view (totals only)

## Stack
- **Frontend**: Next.js App Router, React, JavaScript, Tailwind (minimal)
- **Data fetching**: TanStack Query + plain axios
- **Cart**: Zustand (minimal)
- **Backend**: Express in a single `server/index.js`
- **Database**: Neon PostgreSQL
- **Package manager**: Bun

## Docs
See `docs/`:
- `PRD.md` — product scope
- `ARCHITECTURE.md` — structure, schema, APIs, data flow
- `TASKS.md` — phased checklist
- `RULES.md` — coding rules
- `DESIGN.md` — UI guidelines

## Prerequisites
- Bun
- Neon account (existing contacts DB is fine)
- VS Code / Cursor recommended

## Environment
`server/.env`:
```env
DATABASE_URL=your_neon_connection_string
```

## Migrations
Schema changes live in `migrations/` as simple, clean, minimal `.sql` files. Review each file, then run it yourself in the Neon SQL Editor. The app does not auto-apply migrations.

## Run locally

### Backend
```bash
cd server
bun install
bun run index.js
```
http://localhost:4000

### Frontend
```bash
cd client
bun install
bun run dev
```
http://localhost:3000

## Project structure
```
contacts-app/
├── docs/
├── migrations/
├── server/          # Express + Neon
├── client/          # Next.js
└── README.md
```

## Status
Documentation updated for the admin scope. Contacts CRUD still exists in code until implementation phases in `docs/TASKS.md` are approved and completed.
