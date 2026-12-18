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

const DASHBOARD = {
  href: ROUTES.DASHBOARD,
  label: "Dashboard",
  icon: LayoutDashboard,
};
const ORDERS = { href: ROUTES.ORDERS, label: "Orders", icon: ClipboardList };
const NEW_ORDER = { href: ROUTES.ORDER_NEW, label: "New order", icon: Plus };

export const MANAGE_ITEMS = [
  { href: ROUTES.MENU, label: "Menu", icon: UtensilsCrossed },
  { href: ROUTES.CATEGORIES, label: "Categories", icon: Tags },
  { href: ROUTES.TABLES, label: "Tables", icon: Table2 },
  { href: ROUTES.SEATING_AREAS, label: "Seating areas", icon: Armchair },
];

// Desktop sidebar. "Service" is used all day; "Manage" is occasional setup.
export const NAV_GROUPS = [
  { label: "Service", items: [DASHBOARD, ORDERS] },
  { label: "Manage", items: MANAGE_ITEMS },
];

// Mobile bottom tabs, followed by a "Manage" button.
export const MOBILE_TABS = [DASHBOARD, NEW_ORDER, ORDERS];
