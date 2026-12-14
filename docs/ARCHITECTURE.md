# Architecture Document

## Identity (unchanged)
- Folder, GitHub repo, and Neon database name stay **Contacts App** / existing Neon DB.
- App product scope becomes a minimal Coffee Mustache Admin for learning.
- Do not rename top-level folders (`client/`, `server/`, `docs/`, `migrations/`).

## Project Structure (target)
```
contacts-app/
├── docs/
├── migrations/              # Simple .sql files; you run them in Neon
├── server/
│   ├── index.js             # ALL API routes in one file
│   ├── .env                 # DATABASE_URL only
│   └── package.json
├── client/                  # Next.js App Router (existing setup)
│   ├── app/
│   │   ├── layout.jsx
│   │   ├── page.jsx         # Dashboard
│   │   ├── globals.css
│   │   └── ...feature pages / components
│   ├── constants/
│   │   └── API.js           # Central API URLs + HTTP methods
│   ├── services/
│   │   └── index.js         # Axios API functions
│   ├── store/
│   │   └── useCartStore.js  # Zustand cart only
│   ├── hooks/               # Small TanStack Query hooks if useful
│   └── package.json
└── README.md
```

## Responsibilities

### Frontend (`client/`)
- Next.js App Router + React
- **JavaScript only** (`.js` / `.jsx`) — no TypeScript
- Pages for: Dashboard, Categories, Menu, Seating Areas, Tables, Orders, Bill
- TanStack Query for server reads/writes and cache invalidation
- Zustand **only** for in-progress cart (add/remove/qty/clear) before placing an order
- Plain `axios` via `services/index.js` (no `axiosInstance`, no auth headers)
- Minimal Tailwind / existing CSS style — keep UI simple

### Backend (`server/`)
- One Express file: `server/index.js`
- All REST endpoints live there (no controllers/repositories/layers)
- Neon PostgreSQL via `pg` Pool
- Validate required fields; parameterized SQL
- CORS for `http://localhost:3000`

### Database (Neon PostgreSQL)
- Same Neon project/database name as today
- Replace contacts-focused schema with cafe admin tables (see below)
- Connection string only in `server/.env`

### Migrations (`migrations/`)
- Keep **all** schema changes as simple, clean, minimal `.sql` files in `migrations/`.
- One clear change per file when practical; numbered names (e.g. `002_cafe_tables.sql`).
- Prefer plain SQL: `CREATE TABLE`, `ALTER TABLE`, `DROP TABLE` — no migration frameworks, seed scripts, or auto-runners in the app.
- **You** review and execute each file in the Neon SQL Editor wisely; the agent/app must not run migrations against Neon for you.
- Do not put business logic or complex queries in migration files — schema only.

## Neon Schema (proposed)
```sql
CREATE TABLE seating_areas (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE tables (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  seating_area_id INTEGER NOT NULL REFERENCES seating_areas(id) ON DELETE RESTRICT
);

CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE menu_items (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE RESTRICT
);

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  table_id INTEGER NOT NULL REFERENCES tables(id) ON DELETE RESTRICT,
  status TEXT NOT NULL DEFAULT 'open', -- open | closed
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  menu_item_id INTEGER NOT NULL REFERENCES menu_items(id) ON DELETE RESTRICT,
  name TEXT NOT NULL,          -- snapshot at order time
  unit_price NUMERIC(10, 2) NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0)
);
```

Notes:
- Bill total = `SUM(unit_price * quantity)` for an order’s items (computed in API or UI).
- Snapshot `name` + `unit_price` on `order_items` so later menu edits do not rewrite old bills.
- Drop old `contacts` table with `migrations/003_drop_contacts.sql` (run after `002` if you no longer need it).

## API Organization
Keep everything in `server/index.js`. Suggested routes:

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET/POST | `/seating-areas` | List / create |
| PUT/DELETE | `/seating-areas/:id` | Update / delete |
| GET/POST | `/tables` | List / create |
| PUT/DELETE | `/tables/:id` | Update / delete |
| GET/POST | `/categories` | List / create |
| PUT/DELETE | `/categories/:id` | Update / delete |
| GET/POST | `/menu-items` | List / create |
| PUT/DELETE | `/menu-items/:id` | Update / delete |
| GET | `/orders` | List orders (optional `?table_id=`) |
| GET | `/orders/:id` | Order + items |
| POST | `/orders` | Place order from cart payload |
| PATCH | `/orders/:id` | Update status (e.g. close) |
| GET | `/orders/:id/bill` | Bill lines + total |

Frontend mirrors these in `constants/API.js` and calls them from `services/index.js`.

### Frontend API pattern
```js
// constants/API.js
export const REQUEST_TYPE = { GET: "get", POST: "post", PUT: "put", DELETE: "delete" };
export const API_URL = {
  GET_CATEGORIES: { url: "http://localhost:4000/categories", type: REQUEST_TYPE.GET },
  // ...
};

// services/index.js — plain axios, no auth instance
export const getCategories = async () => {
  try {
    const res = await axios({
      url: API_URL.GET_CATEGORIES.url,
      method: API_URL.GET_CATEGORIES.type,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to get categories:", error);
    throw error;
  }
};
```

Adopt the Coffee Mustache **shape** of `API_URL` + service functions; do **not** copy auth, multi-base URLs, or `axiosInstance`.

## State Management and Data Flow
1. **Server state** — TanStack Query loads lists (categories, menu, tables, seating areas, orders) and runs mutations; invalidate related queries after success.
2. **Cart state** — Zustand holds `{ tableId, items: [{ menuItemId, name, unitPrice, quantity }] }` with add / change qty / remove / clear.
3. **Place order** — mutation sends cart to `POST /orders`; on success clear cart and invalidate orders queries.
4. **Bill** — `GET /orders/:id/bill` (or derive from order detail) → simple UI total.

```
UI → service (axios + API_URL) → Express (index.js) → Neon
UI ← TanStack Query cache ← service response
Cart (Zustand) → POST /orders → order_items rows → Bill UI
```

## Technical Decisions
| Decision | Choice |
|----------|--------|
| Language | JavaScript only (migrate away from current `.ts`/`.tsx`) |
| Frontend framework | Keep existing Next.js App Router in `client/` |
| Backend | Single `server/index.js` Express app |
| DB | Existing Neon DB; schema via simple `migrations/*.sql` you run in Neon |
| HTTP client | Plain `axios` |
| Server cache | TanStack Query |
| Client cart | Minimal Zustand store |
| Auth | None |
| Payments | None |
| Package manager | Bun |
| Ports | Frontend `3000`, backend `4000` |

## Explicit Non-Goals
- Controllers, services layer on the backend, repositories
- Redux, immer-heavy cart, session maps like full Coffee Mustache
- Firebase, PWA, printers, analytics clones from the full admin app

## Current Code Reality (before rebuild)
- Working Contacts CRUD with `fetch` + `useState` in `client/app/`
- TypeScript files present today — convert to JS during implementation
- Docs previously said `web/`; actual folder is `client/`
- `migrations/001_contacts.sql` (old), `002_cafe_schema.sql` (new tables), `003_drop_contacts.sql` (optional drop)
