# Contacts App (Coffee Mustache Admin — learning)

Repo/folder/Neon DB name stay **Contacts App**. Product scope is a minimal cafe admin for learning: menu, seating, tables, orders, and a simple bill UI. No auth, no payments.

## Features
- Dashboard with counts and recent orders
- Menu categories and menu items
- Seating areas and tables
- Orders with a Zustand cart
- Bill view (totals only)

## Stack
- **Frontend**: Next.js App Router, React, JavaScript, Tailwind (minimal)
- **Data fetching**: TanStack Query + plain axios
- **Cart**: Zustand (minimal)
- **Backend**: Express in a single `server/index.js`
- **Database**: Neon PostgreSQL
- **Package manager**: Bun

## Docs
See `docs/` (`PRD`, `ARCHITECTURE`, `TASKS`, `RULES`, `DESIGN`).

## Prerequisites
- Bun
- Neon account (existing contacts DB is fine)

## Environment
`server/.env`:
```env
DATABASE_URL=your_neon_connection_string
```

## Migrations
Schema changes live in `migrations/` as simple, clean, minimal `.sql` files. Review each file, then run it yourself in the Neon SQL Editor:

1. `002_cafe_schema.sql` — cafe tables
2. `003_drop_contacts.sql` — optional drop of old `contacts`
3. `004_seed_demo_data.sql` — demo data (5 categories, 3 seating areas, 15 tables, 40 menu items, 10 orders)

The app does not auto-apply migrations. Restart the backend after pulling API changes (`bun run dev` in `server/`).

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
├── server/          # Express + Neon (all routes in index.js)
├── client/          # Next.js (JS), constants/, services/, store/
└── README.md
```

## Main API routes
`/seating-areas`, `/tables`, `/categories`, `/menu-items`, `/orders`, `/orders/:id/bill`
