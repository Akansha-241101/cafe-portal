import { cn } from "@/lib/utils";
import SidebarContent from "./SidebarContent";

// Desktop sidebar. Below `md`, MobileNav shows the same content in a sheet.
export default function AppSidebar({ collapsed }) {
  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-screen shrink-0 overflow-hidden border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[width] duration-300 md:block",
        collapsed ? "w-20" : "w-64",
      )}
    >
      <SidebarContent collapsed={collapsed} />
    </aside>
  );
}
