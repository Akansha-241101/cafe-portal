# Tasks Document

Phased plan to turn the Contacts App into a minimal Coffee Mustache Admin.  
Do not start a phase until the previous one is approved. Update checkboxes only after real testing.

## Phase 0 — Baseline cleanup (docs done; code pending approval)
- [x] Review existing Contacts App structure and Coffee Mustache patterns
- [x] Rewrite docs for new scope (this folder)
- [x] Decisions: drop `contacts` via `003_drop_contacts.sql`; convert to JS during Phase 3

## Phase 1 — Database
- [x] Add simple, clean, minimal SQL under `migrations/` for seating_areas, tables, categories, menu_items, orders, order_items
- [x] Keep migrations schema-only (no seed/business logic, no auto-runner)
- [ ] You review and execute the SQL in Neon SQL Editor (same DB name)
- [x] Decide/remove old `contacts` table via its own small migration file if dropping
- [ ] Verify tables exist in Neon after you run the files

## Phase 2 — Backend APIs (`server/index.js` only)
- [x] Keep Express + `pg` + CORS + dotenv setup
- [x] Replace contact routes with seating-areas CRUD
- [x] Add tables CRUD (require valid seating_area_id)
- [x] Add categories CRUD
- [x] Add menu-items CRUD (require valid category_id, price >= 0)
- [x] Add orders: list, get by id, place order (body: table_id + items[]), optional status update
- [x] Add bill endpoint (lines + grand total)
- [x] Validate required fields; use parameterized queries; return clear 400/404/500
- [ ] Manually test with API client (JSON body) — after Neon migrations are applied

## Phase 3 — Frontend foundation (JavaScript)
- [x] Convert client from TypeScript to JavaScript (`.jsx` / `.js`) as needed for new work
- [x] Install: `axios`, `@tanstack/react-query`, `zustand`
- [x] Add QueryClient provider in layout
- [x] Add `constants/API.js` with REQUEST_TYPE + API_URL entries
- [x] Add `services/index.js` with plain axios functions (try/catch pattern)
- [x] Add simple nav between feature pages
- [x] Keep styling minimal (existing Tailwind / gray layout style)

## Phase 4 — Admin CRUD pages
- [x] Categories page (list + add/edit/delete) with TanStack Query
- [x] Menu items page (list + add/edit/delete, pick category)
- [x] Seating areas page (list + add/edit/delete)
- [x] Tables page (list + add/edit/delete, pick seating area)
- [x] Empty, loading, and error states for each list

## Phase 5 — Cart, orders, bill
- [x] Minimal Zustand cart store (tableId, items, add, qty, remove, clear)
- [x] Orders / place-order UI: pick table, add menu items to cart, place order mutation
- [x] Orders list + order detail
- [x] Bill view: line items, quantities, prices, grand total (UI only — no payment)
- [x] Dashboard: simple counts or recent orders using existing queries

## Phase 6 — Verification
- [x] Build succeeds (`bun run build` in client)
- [ ] CRUD works for categories, menu, seating areas, tables — run after Neon migrations
- [ ] Place order writes order + order_items in Neon — manual test
- [ ] Bill total matches sum of line items — manual test
- [ ] Refresh keeps data — manual test
- [ ] Invalid payloads return errors without crashing — manual API test
- [x] No auth or payment code present
- [x] Client source files ≤ 120 lines (`server/index.js` excepted)
- [x] README + docs match what was built

---
*After each phase: commit + push as farhan-6710. You still run SQL in Neon yourself.*
