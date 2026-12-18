# Architecture

How the app fits together. Scope lives in [PRD.md](PRD.md), UI in [DESIGN.md](DESIGN.md), setup and env vars in the [README](../README.md).

## Overview
```
Browser (Next.js client :3000)
  page → services/*.js (axios + constants/API.js) ──HTTP/JSON──▶ Express server/index.js (:4000) ──pg──▶ Neon Postgres
  TanStack Query caches responses · Zustand holds the unsent cart and sidebar state
```
- No auth, no payments (see PRD out-of-scope).
- Repo, folder and Neon project are all named `cafe-portal`; brand values come from `client/brand_manifest.js`.

## Folders
```
cafe-portal/
├── client/                    Next.js App Router (JavaScript)
│   ├── app/                   Routes only: page, layout, providers, not-found
│   ├── components/            One component per file, one folder per page
│   │   ├── dashboard/         DashboardStats, StatCard, TableFloor, TableTile
│   │   ├── new-order/         MenuPicker, MenuItemCard, TablePicker (+ Floor, Tile), Cart, CartItems, CartBar, QuantityStepper
│   │   ├── orders/            OrderFilter
│   │   ├── bill/              Receipt, BillActions
│   │   ├── menu/              MenuCategory, MenuItemForm
│   │   ├── categories/        CategoryForm
│   │   ├── tables/            TableArea, TableForm
│   │   ├── seating-areas/     SeatingAreaForm
│   │   ├── shared/            Used by two or more pages: headers, messages, lists, dialogs, form fields
│   │   ├── layout/            App shell, header (theme switch, demo avatar), sidebar, mobile tabs
│   │   └── ui/                Generated shadcn/ui (TypeScript, not hand-edited)
│   ├── services/              One axios function per endpoint, re-exported by index.js
│   ├── store/                 useCartStore, useSidebarStore (Zustand)
│   ├── constants/             API.js, routes, queryKeys, nav, orderStatus, storageKeys
│   ├── utils/                 formatPrice, formatTime, formatElapsed, sumTotals, pluralize, isActiveRoute
│   ├── lib/utils.ts           shadcn `cn` helper
│   └── brand_manifest.js      Brand values (source of truth)
├── server/index.js            Every API route in one file
├── migrations/                Numbered .sql files, run by hand in Neon
└── docs/
```

## Client data flow
1. **Reads:** a page calls `useQuery` with a key from `constants/queryKeys.js` and a function from `services/`.
2. **Writes:** `useMutation` calls a service, then invalidates the matching query key. Each page writes its own `useQuery` and `useMutation` calls in the same pattern; this repetition is deliberate, so don't extract a shared CRUD hook.
3. **API calls:** every service follows one pattern: `axios({ url: API_URL.X.url, method: API_URL.X.type, data })`. Add an endpoint by adding an `API_URL` entry, then a service function.
4. **Cart:** `store/useCartStore.js` keeps `{ tableId, items[] }` until "Place order" sends `POST /orders`, then clears. Tapping a free table on the dashboard, or "New order" on a bill, sets `tableId` before opening `/orders/new`.
5. **UI preferences:** theme (next-themes) and sidebar state are stored in `localStorage` under the keys in `constants/storageKeys.js`. Nothing sensitive is stored in the browser.

## Pages
| URL | Page | Its components |
|---|---|---|
| `/` | `app/page.jsx` | `components/dashboard/` |
| `/orders/new` | `app/orders/new/page.jsx` | `components/new-order/` |
| `/orders` | `app/orders/page.jsx` | `components/orders/` |
| `/orders/:id` | `app/orders/[id]/page.jsx` | `components/bill/` |
| `/menu` | `app/menu/page.jsx` | `components/menu/` |
| `/categories` | `app/categories/page.jsx` | `components/categories/` |
| `/tables` | `app/tables/page.jsx` | `components/tables/` |
| `/seating-areas` | `app/seating-areas/page.jsx` | `components/seating-areas/` |
| any other | `app/not-found.jsx` | |

Navigation links for the sidebar and the mobile tabs all come from `NAV_ITEMS` in `constants/nav.js`. `app/categories/page.jsx` is the simplest complete page to copy when adding one.

## API (`server/index.js`)
| Method | Path | Body / query | Notes |
|---|---|---|---|
| GET, POST | `/seating-areas` | `{ name }` | name required |
| PUT, DELETE | `/seating-areas/:id` | `{ name }` | 404 if missing |
| GET, POST | `/tables` | `{ name, seating_area_id }` | list joins `seating_area_name` |
| PUT, DELETE | `/tables/:id` | `{ name, seating_area_id }` | 400 on unknown area |
| GET, POST | `/categories` | `{ name }` | |
| PUT, DELETE | `/categories/:id` | `{ name }` | |
| GET, POST | `/menu-items` | `{ name, price, category_id }` | price ≥ 0; list joins `category_name` |
| PUT, DELETE | `/menu-items/:id` | `{ name, price, category_id }` | |
| GET | `/orders` | `?table_id=` optional | newest first; includes `table_name` and `total` |
| GET | `/orders/:id` | | order + `items` |
| POST | `/orders` | `{ table_id, items: [{ menu_item_id, quantity }] }` | one transaction |
| PATCH | `/orders/:id` | `{ status: "active" \| "closed" }` | |
| GET | `/orders/:id/bill` | | `{ order (with table_name), items (with line_total), total }` |

Errors: `400` invalid body, `404` not found, `409` record in use or duplicate name, `500` with a generic message (details only in the server log).

## Data
- Schema source of truth: [`migrations/002_cafe_schema.sql`](../migrations/002_cafe_schema.sql), then `005_rename_open_status_to_active.sql`. Demo data: `004_seed_demo_data.sql`.
- Tables: `seating_areas` → `tables`; `categories` → `menu_items`; `orders` (per table, `active`/`closed`) → `order_items`.
- `order_items` copies the item `name` and `unit_price` at order time, so later menu edits never change old bills.
- Deletes are `RESTRICT` (for example, a category in use can't be deleted), except `order_items`, which cascade with their order.

## Security
- Parameterized SQL everywhere; request bodies validated on the server.
- CORS allows only `CLIENT_ORIGIN`. `DATABASE_URL` exists only in `server/`.
- **No authentication by design.** This is a local learning app; don't deploy it with real data until auth exists (see RULES "Secure by default").

## Decisions
| Decision | Why |
|---|---|
| JavaScript, not TypeScript | Beginner-friendly learning project; shadcn files stay TS because they're generated |
| One `server/index.js` | Every route readable in one place; no controller/repository layers to learn |
| `constants/API.js` + `services/` axios pattern | One place for URLs and methods; every call looks the same |
| `TableFloor`/`TableTile` and `TablePickerFloor`/`TablePickerTile` repeat each other | One is links, the other buttons. Two plain versions read more easily than one with switches |
| TanStack Query for server data | Caching, loading/error states and invalidation without hand-written state |
| Zustand for the cart and sidebar state | The only shared client state that isn't on the server; `persist` remembers the sidebar |
| No `cacheComponents` in Next config | All data loads in the browser, so it adds nothing and forces `Suspense` wrappers |
| next-themes | Already a dependency; replaces a hand-written provider and avoids hydration errors |
| Hand-run SQL migrations | The owner reviews every schema change; no migration runner |
| Bun | Fast installs, runs the server directly, loads `.env.local` automatically |
