# Product Requirements (scope)

What the app must do and what it must not. Progress is tracked in [TASKS.md](TASKS.md); brand and audience details are in [`client/brand_manifest.js`](../client/brand_manifest.js).

## Project Goals
A minimal **Coffee Mustache Admin** learning app, built from the old Contacts App. Waiters manage menu data, seating and tables, and place and manage orders. The repo, folder and Neon database keep the Contacts App name.

## Main Features
1. **Dashboard** — simple overview (counts / recent orders)
2. **Menu categories** — create, edit, delete categories
3. **Menu management** — create, edit, delete menu items (name, price, category)
4. **Seating areas** — Indoor, Outdoor, Smoking, etc.
5. **Tables** — tables belong to a seating area
6. **Orders** — place and view orders for a table (cart → place order)
7. **Simple bill** — show line items and total in the UI (no payments)

## User Stories
- As a waiter, I want a dashboard so I can see basic cafe status.
- As a waiter, I want to manage categories and menu items so I can keep the menu current.
- As a waiter, I want seating areas and tables so I can organize the floor.
- As a waiter, I want to build a cart and place an order for a table.
- As a waiter, I want to view a simple bill for an order/table total.

## Functional Requirements
- CRUD for categories, menu items, seating areas, and tables
- Place an order with one or more menu items and quantities for a table
- List/view orders
- Bill view: item names, quantities, line totals, grand total
- Basic required-field validation
- Success/error feedback for user actions
- Data persists in Neon PostgreSQL and survives refresh

## Out of Scope
- Authentication, roles, permissions
- Payments / payment gateways
- Inventory, accounting, payroll, valet, ads
- KOT printers, real-time kitchen screens, tips
- Search, filtering, pagination beyond what is needed for a tiny dataset
- Complex POS, sessions, multi-cafe, or multi-tenant logic

## Acceptance Criteria
- Waiter can manage categories, menu items, seating areas, and tables
- Waiter can add items to a cart, place an order for a table, and see that order
- Bill UI shows correct totals from order items
- Empty and error states are handled
- Data remains after page reload
- No auth and no payment features exist
