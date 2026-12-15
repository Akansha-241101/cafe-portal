# Phase 1 — Routes Overview (Coffee Mustache Admin)

## Frontend routes (7)

| # | Route | File |
|---|-------|------|
| 1 | `/` (dashboard) | `client/app/page.tsx` |
| 2 | `/categories` | `client/app/categories/page.tsx` |
| 3 | `/menu` | `client/app/menu/page.tsx` |
| 4 | `/seating-areas` | `client/app/seating-areas/page.tsx` |
| 5 | `/tables` | `client/app/tables/page.tsx` |
| 6 | `/orders` | `client/app/orders/page.tsx` |
| 7 | `/orders/:id` (detail / bill) | `client/app/orders/[id]/page.tsx` |

## Backend API routes (21) — `server/index.js`

### Seating areas
- `GET /seating-areas` — list
- `POST /seating-areas` — create
- `PUT /seating-areas/:id` — update
- `DELETE /seating-areas/:id` — delete

### Tables
- `GET /tables` — list
- `POST /tables` — create (requires valid seating_area_id)
- `PUT /tables/:id` — update
- `DELETE /tables/:id` — delete

### Categories
- `GET /categories` — list
- `POST /categories` — create
- `PUT /categories/:id` — update
- `DELETE /categories/:id` — delete

### Menu items
- `GET /menu-items` — list
- `POST /menu-items` — create (requires valid category_id, price >= 0)
- `PUT /menu-items/:id` — update
- `DELETE /menu-items/:id` — delete

### Orders
- `GET /orders` — list
- `GET /orders/:id` — get by id
- `POST /orders` — place order (body: table_id + items[])
- `PUT /orders/:id/status` — update status

### Bill
- `GET /orders/:id/bill` — line items + grand total
