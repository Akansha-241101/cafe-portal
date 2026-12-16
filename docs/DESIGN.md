# Design

The design system as it exists today. Brand values live in [`client/brand_manifest.js`](../client/brand_manifest.js); tokens live in `client/app/globals.css`.

## Direction
- A quiet, warm admin tool for cafe staff: coffee-brown and cream on neutral greys, little decoration.
- **Dark theme is the default.** Light mode: brown primary on near-white. Dark mode: cream primary on near-black.
- Built around the waiter's main journey: **Dashboard → New order → Bill → Mark closed → Dashboard**.
- shadcn/ui `radix-nova` style, Lucide icons, `--radius: 0.5rem`.

## Tokens
- Use Tailwind token classes (`bg-primary`, `text-muted-foreground`, `border-border`…), never raw hex values in components.
- Brand colours and fonts in `globals.css` mirror the manifest. Change both together.
- Other tokens (`muted`, `accent`, `card`, `sidebar-*`, `chart-*`, shadows) are UI shades for shadcn components.
- Typography: system font stacks only (no web fonts). Page titles (one `h1` per page, in `PageHeader`) `text-2xl font-semibold tracking-tight`; descriptions `text-sm text-muted-foreground`.

## Layout
- **Desktop (≥ md):** sticky left sidebar, 256px wide, collapsing to 80px icon-only (state remembered). Sticky header: collapse button, theme toggle.
- **Mobile:** sidebar hidden; a menu button in the header opens the same navigation in a left shadcn `Sheet`, which closes after choosing a page.
- Navigation has two groups (`constants/nav.js`): **Service** (Dashboard, Orders) and **Manage** (Menu, Categories, Tables, Seating areas).
- Content is capped at `max-w-5xl`; the bill at `max-w-2xl`. Add/edit forms open in a dialog.
- Main actions use button size `lg` or `icon-lg`.

## Shared components
| Component | Use |
|---|---|
| `PageHeader` | Page title, description, optional actions |
| `SidebarContent` | Brand and nav links, shared by `AppSidebar` (desktop) and `MobileNav` (sheet) |
| `StatusMessage` | Every loading, empty and error message, with an optional action or "Try again" |
| `OrdersTable` | Order rows on the dashboard and Orders page |
| `NewOrderButton` | Link to `/orders/new` |
| `crud/NameCrud` | Full screen for name-only resources (categories, seating areas) |
| `crud/FormDialog` | Dialog around every add/edit form |
| `crud/LinkedResourceForm` | `FormDialog` with name + extra fields + a shadcn `Select` for the parent record |
| `crud/ActionTable` | List table with edit/delete icon buttons and loading/empty/error states |
| `crud/DeleteDialog` | Delete confirmation that names the record |
| `toast` from `sonner` | `toast.success()` and `toast.error()`, shown top-center |
| `utils/formatPrice` | All prices as `₹120.00` |
| `utils/formatTime` | `14:05` today, `16 Dec, 14:05` for other days |

## States
- Loading: `Loading…` in `text-muted-foreground`.
- Empty: say what is missing and what to do next.
- Error: `text-destructive` message with a "Try again" button.
- Status is always written in words ("Free", "Occupied", "Open", "Closed"), never colour alone.
- Disabled: submit buttons are disabled while a mutation is pending; "Place order" needs a table and at least one item.

## Accessibility and motion
- Every input has a label; icon-only buttons have an `aria-label` naming the record ("Edit Latte").
- Active nav links set `aria-current="page"`.
- `prefers-reduced-motion` turns off animations and transitions (rule at the end of `globals.css`).

## Screens
| Screen | Content |
|---|---|
| Dashboard | One-line summary, tables by seating area (free opens New order, occupied opens its newest open bill), open orders |
| New order | Category buttons, menu items, and the order: table select, quantities, total |
| Orders | Open orders, then closed orders, each with its total |
| Bill | Table, time, status, line items, total, "Mark closed" or "Reopen" |
| Menu / Categories / Tables / Seating areas | List with an Add button; add and edit in a dialog |
