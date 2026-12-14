# Design Document

## Visual Direction
Follow Digi Carotene SM App shadcn patterns: radix-nova components, Digi teal/orange CSS variables, light/dark themes on `body.dark`.

## Layout
- Left **sidebar** with Digi-style expand/collapse (persisted); icon-only when collapsed
- Horizontal compact nav on mobile
- Header: menu toggle + page title + dark/light toggle
- Main content capped (`max-w-5xl`); forms use `max-w-xl` / `max-w-2xl`
- Screens use shadcn `Card`, `Table`, `Button`, `Input`, `Select`, `Dialog`

## Shared UI Patterns
- Forms: `Label` + `Input` / `Select`
- Lists: shadcn `Table` with ghost icon actions
- Deletes: Digi-style `ConfirmationModal` (Dialog)
- Feedback: Digi-style `showToast` + Sonner (`Toaster` top-center)
- Theme: `ThemeModeToggle` in header (Digi pattern, simplified)

## Feature Screens (minimal)
| Screen | Content |
|--------|---------|
| Dashboard | Count cards + recent orders |
| Categories / Seating | Name form + table |
| Menu | Name, price, category + table |
| Tables | Name, seating area + table |
| Orders | Cart panel + orders table |
| Bill | Line items + total; close order |

## Cart (Orders)
- Zustand cart only; not a Neon table

## Responsive
- Sidebar hidden below `md`; mobile nav strip instead
- Content scrolls in main pane
