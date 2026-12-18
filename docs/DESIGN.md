# Design

The design system as it exists today. Brand values live in [`client/brand_manifest.js`](../client/brand_manifest.js); tokens live in `client/app/globals.css`.

## Direction
- A quiet, warm admin tool for cafe staff: coffee-brown and cream accents on neutral greys and blacks, little decoration.
- **Dark theme is the default.** Light mode: brown primary on near-white. Dark mode: cream primary on neutral black surfaces, darkest at the page and stepping lighter: `background` #0a0a0a, `sidebar` #101010, `card`/`popover` #141414, `muted` #1c1c1c, `accent` (hover) #242424, `border` #2a2a2a, `input` #333333. No brown tint on surfaces.
- Built around the waiter's main journey: **see the floor → pick a table → add items → review → bill → close**. Each screen puts the next step first.
- Character comes from the cafe itself: serif headings like a menu board, and a bill that looks like a paper receipt.
- shadcn/ui `radix-nova` style, Lucide icons, `--radius: 0.5rem`.

## Tokens
- Use Tailwind token classes (`bg-primary`, `text-muted-foreground`, `border-border`…), never raw hex values in components.
- Brand colours and fonts in `globals.css` mirror the manifest. Change both together.
- Other tokens (`muted`, `accent`, `card`, `sidebar-*`, `chart-*`, shadows) are UI shades for shadcn components.
- Typography: Google fonts via `next/font` in `app/layout.jsx`, same pairing as the Dayflow project. Young Serif (`font-heading`, weight 400 only, so never add `font-semibold` to it) for page titles, section titles, dialog titles and table names; Merriweather (`font-sans`, the default) for everything else; mono only on the receipt lines. Young Serif has old-style digits that look odd, so numbers are always Merriweather: wrap heading text that can hold numbers in `HeadingText` (sets digit runs like "T3", "#12", "₹3,510.00" in `font-sans`), and set number-only values (stat values, cart total) in `font-sans font-bold`. One `h1` per page, in `PageHeader`; `h2` in `Section`.
- `secondary` marks an occupied table or the current page. `primary` is kept for the main action and the selected filter.

## Layout
- **Desktop (≥ md):** sticky left sidebar, 240px wide, collapsing to 64px icon-only (state remembered). It holds the "New order" button, the two nav groups (`constants/nav.js`) and the collapse button.
- **Header (all sizes):** sticky bar above the page (`AppHeader`). Right side: light/dark `Switch` (sun and moon icons either side), then the user `Avatar`. The avatar is a fixed demo user until auth exists. On mobile the brand also shows on the left.
- **Mobile:** the header on top and bottom tabs within thumb reach: Dashboard, New order, Orders, Manage. "Manage" opens the setup pages in a bottom `Sheet`.
- "New order" lives in the navigation, so pages don't repeat it.
- Content is capped at `max-w-6xl`; lists at `max-w-3xl`; the bill at `max-w-4xl`. Add/edit forms open in a dialog.
- Main actions use button size `lg` or `icon-lg`. On touch screens these, inputs and selects grow to at least 44px (rule in `globals.css`).

## Shared components
| Component | Use |
|---|---|
| `PageHeader` | Page title, description, optional back link and actions |
| `Section` | Titled block inside a page, with optional detail text and action |
| `StatusMessage` | Every empty and error message, with an optional icon, action or "Try again" |
| `LoadingSkeleton` | Placeholder blocks in the layout of the content that is loading |
| `FilterChips` | One-of-many filter: menu categories, order status |
| `layout/` | `AppShell`, `AppSidebar`, `SidebarLink`, `MobileNav`, `AppHeader`, `ThemeModeToggle` (switch), `UserAvatar` (demo) |
| `HeadingText` | Inside any heading that can show numbers: digit runs in Merriweather, letters in Young Serif |
| `app/StatCard` | Dashboard number: label, icon tile, value in Merriweather bold, caption. Four in a row on xl, two by two below |
| `orders/TableFloor`, `orders/TableTile` | Tables by seating area, on the dashboard and in the table picker |
| `orders/OrderList`, `orders/StatusBadge` | Order rows that open the bill; status in words and an icon |
| `orders/QuantityStepper` | Add an item and change its quantity, on the menu and in the cart |
| `crud/FormDialog` | Dialog around every add/edit form |
| `crud/FormField`, `crud/NameField`, `crud/SelectField` | Label, control and inline error |
| `crud/RecordList`, `crud/GroupedRecords` | Rows with edit and delete, plain or under a heading per parent |
| `crud/DeleteDialog` | Names the record; explains why when it is in use |
| `toast` from `sonner` | `toast.success()` and `toast.error()`, shown top-center |
| `utils/formatPrice` | All prices as `₹1,120.00` |
| `utils/formatTime`, `utils/formatElapsed` | `14:05` or `16 Dec, 14:05`; waiting time such as `25 min` |

## States
- Loading: skeleton blocks; the page title stays in place.
- Empty: say what is missing and what to do next.
- Error: a short message with a "Try again" button.
- Status is always written in words ("Free", "Occupied", "Active", "Closed"), never colour alone.
- Forms: errors appear next to the field after the first submit. Server errors appear as a toast and the dialog stays open.
- Disabled: submit buttons while a mutation is pending; "Place order" needs a table and at least one item, and says so.
- Prevent mistakes: "Clear" can be undone, closing an order can be reversed, and a record known to be in use explains that instead of offering "Delete".

## Accessibility and motion
- A "Skip to content" link comes first on every page.
- Every input has a label; icon-only buttons have an `aria-label` naming the record ("Edit Latte").
- Active nav links set `aria-current="page"`.
- `prefers-reduced-motion` turns off animations and transitions (rule at the end of `globals.css`).

## Screens
| Screen | Content |
|---|---|
| Dashboard | Four stat cards (total tables, free tables, active orders with money to collect, revenue from closed bills); tables by seating area with waiting time and total (free opens New order, occupied opens its newest active bill); active orders, longest wait first. Refreshes every minute |
| New order | Table picker, category chips, menu rows with quantity buttons; the order sits beside the menu on desktop and behind a "Review order" bar below `lg` |
| Orders | Open, closed or all, with counts; each row opens its bill |
| Bill | Receipt (1px `border` outline that follows the torn edge, via the `receipt-outline` utility) with items and total, then "Mark closed" and "New order for this table" (or "Reopen order"), then other active orders at the table |
| Menu / Tables | Grouped by category / seating area, each group with its own "Add"; tables show free or occupied |
| Categories / Seating areas | List showing how many items or tables each one has |
| Not found | Link back to the dashboard |
