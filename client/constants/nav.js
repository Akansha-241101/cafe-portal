import {
  Armchair,
  ClipboardList,
  LayoutDashboard,
  Plus,
  Table2,
  Tags,
  UtensilsCrossed,
} from "lucide-react";
import { ROUTES } from "./routes";

// Every navigation link, in two groups. "Service" is used all day, "Manage"
// is occasional setup. Keep this order: MobileNav reads the groups by position.
export const NAV_ITEMS = [
  {
    label: "Service",
    items: [
      { href: ROUTES.DASHBOARD, label: "Dashboard", icon: LayoutDashboard },
      { href: ROUTES.ORDER_NEW, label: "New order", icon: Plus },
      { href: ROUTES.ORDERS, label: "Orders", icon: ClipboardList },
    ],
  },
  {
    label: "Manage",
    items: [
      { href: ROUTES.MENU, label: "Menu", icon: UtensilsCrossed },
      { href: ROUTES.CATEGORIES, label: "Categories", icon: Tags },
      { href: ROUTES.TABLES, label: "Tables", icon: Table2 },
      { href: ROUTES.SEATING_AREAS, label: "Seating areas", icon: Armchair },
    ],
  },
];
