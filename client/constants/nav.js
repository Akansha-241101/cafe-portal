import {
  LayoutDashboard,
  Tags,
  UtensilsCrossed,
  Armchair,
  Table2,
  ClipboardList,
} from "lucide-react";

export const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/categories", label: "Categories", icon: Tags },
  { href: "/menu", label: "Menu", icon: UtensilsCrossed },
  { href: "/seating-areas", label: "Seating", icon: Armchair },
  { href: "/tables", label: "Tables", icon: Table2 },
  { href: "/orders", label: "Orders", icon: ClipboardList },
];
