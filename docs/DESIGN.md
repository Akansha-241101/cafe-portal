# Design

The design system as it exists today. Brand values live in [`client/brand_manifest.js`](../client/brand_manifest.js); tokens live in `client/app/globals.css`.

## Direction
- A quiet, warm admin tool for cafe staff: coffee-brown and cream on neutral greys, little decoration.
- **Dark theme is the default.** Light mode: brown primary on near-white. Dark mode: cream primary on near-black.
- shadcn/ui `radix-nova` style, Lucide icons, `--radius: 0.5rem`.

## Tokens
- Use Tailwind token classes (`bg-primary`, `text-muted-foreground`, `border-border`…), never raw hex values in components.
- Brand colours and fonts in `globals.css` mirror the manifest. Change both together.
- Other tokens (`muted`, `accent`, `card`, `sidebar-*`, `chart-*`, shadows) are UI shades for shadcn components.
- Typography: system font stacks only (no web fonts). Page titles `text-xl font-semibold tracking-tight`; descriptions `text-sm text-muted-foreground`.

## Layout
- **Desktop (≥ md):** left sidebar, 256px wide, collapsing to 80px icon-only (state remembered). Header: collapse button, page title, theme toggle.
- **Mobile:** sidebar hidden; a horizontal scrolling nav strip sits under the header.
- Content is capped at `max-w-5xl`; forms at `max-w-xl` (name-only) or `max-w-2xl` (linked forms).

## Shared components
| Component | Use |
|---|---|
| `PageHeader` | Page title, description, optional actions |
| `crud/NameCrud` | Full screen for name-only resources (categories, seating areas) |
| `crud/LinkedResourceForm` | Name + extra fields + a shadcn `Select` for the parent record |
| `crud/ActionTable` | List table with edit/delete icon buttons and loading/empty/error states |
| `ConfirmationModal` | Every delete confirmation (destructive variant, spinner while pending) |
| `utils/showToast` | Success/error/info toasts (Sonner, top-center) |
| `utils/formatPrice` | All prices as `₹120.00` |

## States
- Loading: `Loading…` in `text-muted-foreground`.
- Empty: `Nothing here yet.` / `No orders yet.`
- Error: `text-destructive` message; dashboard counts show `—`.
- Disabled: submit buttons are disabled while a mutation is pending; "Place order" needs a table and at least one item.

## Accessibility and motion
- Every input has a label (visible, or `aria-label` for compact cart inputs); icon-only buttons have `aria-label`.
- Active nav links set `aria-current="page"`.
- `prefers-reduced-motion` turns off animations and transitions (rule at the end of `globals.css`).

## Screens
| Screen | Content |
|---|---|
| Dashboard | Five count cards linking to each section, plus the 5 most recent orders |
| Categories / Seating | Name form + list |
| Menu | Name, price, category form + list |
| Tables | Name, seating-area form + list |
| Orders | Place-order panel (table select, menu picker, cart quantities) + orders list |
| Bill | Line items, quantities, line totals, grand total, "Mark closed" for open orders |
