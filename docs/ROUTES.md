# Phase 1 — Routes Overview (Coffee Mustache Admin)

Frontend base: `http://localhost:3000`
Backend base: `http://localhost:4000`

## Frontend routes (7)

| # | URL | File |
|---|-----|------|
| 1 | http://localhost:3000/ | `client/app/page.jsx` |
| 2 | http://localhost:3000/categories | `client/app/categories/page.jsx` |
| 3 | http://localhost:3000/menu | `client/app/menu/page.jsx` |
| 4 | http://localhost:3000/seating-areas | `client/app/seating-areas/page.jsx` |
| 5 | http://localhost:3000/tables | `client/app/tables/page.jsx` |
| 6 | http://localhost:3000/orders | `client/app/orders/page.jsx` |
| 7 | http://localhost:3000/orders/:id | `client/app/orders/[id]/page.jsx` |

## Backend API routes (21) — `server/index.js`

### Seating areas
- http://localhost:4000/seating-areas — list (GET)
- http://localhost:4000/seating-areas — create (POST)
- http://localhost:4000/seating-areas/:id — update (PUT)
- http://localhost:4000/seating-areas/:id — delete (DELETE)

### Tables
- http://localhost:4000/tables — list (GET)
- http://localhost:4000/tables — create (POST)
- http://localhost:4000/tables/:id — update (PUT)
- http://localhost:4000/tables/:id — delete (DELETE)

### Categories
- http://localhost:4000/categories — list (GET)
- http://localhost:4000/categories — create (POST)
- http://localhost:4000/categories/:id — update (PUT)
- http://localhost:4000/categories/:id — delete (DELETE)

### Menu items
- http://localhost:4000/menu-items — list (GET)
- http://localhost:4000/menu-items — create (POST)
- http://localhost:4000/menu-items/:id — update (PUT)
- http://localhost:4000/menu-items/:id — delete (DELETE)

### Orders
- http://localhost:4000/orders — list (GET)
- http://localhost:4000/orders/:id — get by id (GET)
- http://localhost:4000/orders — place order (POST)
- http://localhost:4000/orders/:id/status — update status (PUT)

### Bill
- http://localhost:4000/orders/:id/bill — line items + grand total (GET)
