# Tasks

What's done and what's pending. Tick a box only after it has been tested for real. Scope: [PRD.md](PRD.md).

## Done
- [x] **Docs and scope**: PRD, architecture, design, rules
- [x] **Database SQL**: `migrations/002_cafe_schema.sql` (schema), `003_drop_contacts.sql`, `004_seed_demo_data.sql`
- [x] **Backend** (`server/index.js`): CRUD for seating areas, tables, categories and menu items; orders list/get/place/status; bill endpoint; validation and parameterized SQL
- [x] **Frontend foundation**: JavaScript Next.js client, TanStack Query, `constants/API.js` + `services/`, nav shell
- [x] **Admin CRUD pages**: categories, menu, seating areas, tables, with loading/empty/error states
- [x] **Cart, orders, bill**: Zustand cart, place order, orders list, bill view, close order, dashboard
- [x] **Shell**: shadcn sidebar (collapsible, remembered), mobile nav, light/dark theme
- [x] **Project foundation** (refactor to RULES.md, no UI or DB changes)
  - [x] `CLAUDE.md`, `docs/RULES.md`, merged `ROUTES.md` into `ARCHITECTURE.md`, rewrote README
  - [x] `client/brand_manifest.js`, mirrored in `globals.css`
  - [x] Env vars: `NEXT_PUBLIC_API_URL` (client), `PORT` and `CLIENT_ORIGIN` (server), plus `.env.example` files
  - [x] next-themes replaces the custom theme provider (fixes a light-mode hydration error)
  - [x] `useResourceCrud` and `useSidebarCollapsed` hooks; `NameListCard` merged into `ActionTable`
  - [x] Query keys, routes and storage keys in `constants/`; `formatPrice` and `isActivePath` utils
  - [x] `.claude/settings.json`: blocks reading `.env` files, sandbox on, Stop hook (lint, client typecheck, 120-line rule)
  - [x] Verified: lint, typecheck and build pass; every page compared old vs new in a browser (pixel-identical apart from text antialiasing)
- [x] Renamed the product to **Cafe Portal** (brand manifest, docs, package names, storage keys); repo and Neon project renamed to `cafe-portal` by the owner
- [x] **UI/UX refactor** around the waiter's journey (no database changes)
  - [x] Shell: grouped nav, sticky sidebar and header, one title per page
  - [x] Dashboard: tables by area (free/occupied) and open orders
  - [x] `/orders/new`: category menu, quantities, running total, goes straight to the bill
  - [x] Orders split into open and closed; bill shows table name, time, unit prices and "Reopen"
  - [x] Manage screens: add/edit in a dialog, delete names the record, clearer errors
  - [x] Verified: lint, typecheck, build; order → bill → close → reopen → close in the browser; mobile, desktop, light and dark
- [x] Mobile navigation opens in a shadcn `Sheet`, sharing its content with the desktop sidebar
- [x] Simplified the client: removed `Suspense` wrappers and the Next flags that required them, rethrow-only `try/catch` in services, and single-use wrappers (`showToast`, `ConfirmationModal`, `isActivePath`, `useSidebarCollapsed`)
- [x] Replaced `useResourceCrud`, `NameCrud` and `LinkedResourceForm` with plain `useQuery` and `useMutation` calls in each manage page
- [x] API: `table_name` and `total` on `GET /orders`, `table_name` on the bill, `409` for duplicate names and records in use
- [x] Database tables exist in Neon (the app reads and writes them)
- [x] Manual test: placing an order writes `orders` + `order_items`
- [x] Manual test: bill total equals the sum of its line items
- [x] Manual test: data survives a refresh
- [x] **UI/UX redesign, 13 phases** (UI only: no API, database or dependency changes)
  - [x] **Phase 1, shared components**: `PageHeader`, `Section`, `StatusMessage`, `StatusBadge`, `FilterChips`, `QuantityStepper`, loading skeletons
  - [x] **Phase 2, shell**: sidebar with "New order", bottom tab bar on mobile
  - [x] **Phase 3, dashboard**: key numbers, floor by seating area, open orders with the longest wait first
  - [x] **Phase 4, new order: table**: table picker that shows free and occupied tables
  - [x] **Phase 5, new order: menu**: category chips, item cards with inline quantity
  - [x] **Phase 6, new order: cart**: order panel on desktop, bottom bar and sheet on mobile
  - [x] **Phase 7, orders**: open, closed and all filter, whole-row links
  - [x] **Phase 8, bill**: receipt layout, next actions, other open orders at the table
  - [x] **Phase 9, manage building blocks**: dialogs, form field with inline errors, record row
  - [x] **Phase 10, menu**: items grouped by category, add straight into a category
  - [x] **Phase 11, categories and seating areas**: show what each one contains, explain blocked deletes
  - [x] **Phase 12, tables**: grouped by seating area, show occupied tables
  - [x] **Phase 13, polish**: not-found page, accessibility, mobile and light theme checks, final verification
  - [x] Verified in the browser against an in-memory copy of the API (not Neon): order → bill → close → reopen; add, edit and delete on every manage screen; empty, error and not-found states; 320px to 1280px; light and dark. Lint, typecheck and build pass
  - [x] **Fonts and surfaces**: Young Serif headings and Merriweather body text (as in Dayflow); dark surfaces moved to neutral black shades, light sidebar greys made neutral
  - [x] **App header**: sticky header with light/dark switch and a demo user avatar (shadcn `switch` and `avatar` added); theme toggle moved out of the sidebar; receipt outlined in the `border` colour
  - [x] **Dashboard stats**: four cards (total tables, free tables, active orders, revenue from closed bills) in the Dayflow stat-card layout: label and icon tile on top, value with a caption below
  - [x] **"Open" renamed to "active"**: order status value `open` is now `active` in the UI, the `ORDER_STATUS` constant (`client/constants/orderStatus.js`), the server's PATCH validation and the database (`migrations/005_rename_open_status_to_active.sql`)
  - [x] **Numbers in Merriweather**: `HeadingText` sets digits inside headings, table names and dialog titles in Merriweather; stat values and the cart total use Merriweather bold; "Free tables" caption reads "N occupied out of M"

## Pending
- [ ] **Owner: run `migrations/005_rename_open_status_to_active.sql` in the Neon SQL Editor** (until then the app finds no active orders and can't reopen bills)
- [ ] Manual test of the redesigned order journey against Neon
- [ ] Manual test: delete on each manage screen, including a record that is in use
- [ ] Manual test against Neon: CRUD for categories, menu, seating areas, tables
- [ ] Manual test: invalid payloads return 400s without crashing the server
- [ ] Decide on a test runner (test command is TBD; no tests yet)
- [ ] Fill the `TBD` brand values in `client/brand_manifest.js` (tagline, voice, domain, logo, contact, socials)
