import {
  LayoutDashboard,
  Tags,
  UtensilsCrossed,
  Armchair,
  Table2,
  ClipboardList,
} from "lucide-react";
import { ROUTES } from "./routes";

// "Service" is used all day; "Manage" is for occasional setup.
export const NAV_GROUPS = [
  {
    label: "Service",
    items: [
      { href: ROUTES.DASHBOARD, label: "Dashboard", icon: LayoutDashboard },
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
