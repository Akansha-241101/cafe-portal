import {
  LayoutDashboard,
  Tags,
  UtensilsCrossed,
  Armchair,
  Table2,
  ClipboardList,
} from "lucide-react";
import { ROUTES } from "./routes";

export const NAV_ITEMS = [
  { href: ROUTES.DASHBOARD, label: "Dashboard", icon: LayoutDashboard },
  { href: ROUTES.CATEGORIES, label: "Categories", icon: Tags },
  { href: ROUTES.MENU, label: "Menu", icon: UtensilsCrossed },
  { href: ROUTES.SEATING_AREAS, label: "Seating", icon: Armchair },
  { href: ROUTES.TABLES, label: "Tables", icon: Table2 },
  { href: ROUTES.ORDERS, label: "Orders", icon: ClipboardList },
];
