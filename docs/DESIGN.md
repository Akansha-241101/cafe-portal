# Design Document

## Visual Direction
Keep the current Contacts App look: light gray page background, white content panels, simple Tailwind utilities. No redesign into the full Coffee Mustache theme.

## Layout
- Top or side **nav** linking: Dashboard, Categories, Menu, Seating Areas, Tables, Orders
- Each feature page: title, primary form/actions, then list
- Bill: read-only panel with line items and total

## Shared UI Patterns
- Text inputs with labels; number input for price/quantity
- Selects for category / seating area / table
- Primary button for save/place order; secondary for cancel; danger for delete
- Confirm before destructive deletes when useful
- Toast or inline message for success/error

## Feature Screens (minimal)
| Screen | Content |
|--------|---------|
| Dashboard | Simple counts and/or recent orders |
| Categories | Name field + list with edit/delete |
| Menu | Name, price, category + list |
| Seating areas | Name + list |
| Tables | Name, seating area + list |
| Orders | Pick table → cart → place order; list/detail |
| Bill | Item, qty, unit price, line total; grand total |

## Cart (Orders)
- Show selected table
- List cart lines with qty controls
- Clear cart / Place order
- Cart is UI state (Zustand), not a Neon table

## States
- **Empty**: short message + CTA to add first record
- **Loading**: disabled controls or short loading text
- **Success / Error**: brief messages near the action

## Responsive
- Mobile-first single column
- Max-width container on larger screens
- Full-width inputs and buttons on small screens
