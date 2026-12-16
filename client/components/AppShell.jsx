"use client";

import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { BRAND } from "@/brand_manifest";
import { NAV_ITEMS } from "@/constants/nav";
import { ROUTES } from "@/constants/routes";
import { useSidebarCollapsed } from "@/hooks/useSidebarCollapsed";
import { isActivePath } from "@/utils/isActivePath";
import { Button } from "@/components/ui/button";
import AppSidebar from "./AppSidebar";
import MobileNav from "./MobileNav";
import ThemeModeToggle from "./ThemeModeToggle";

function titleForPath(pathname) {
  if (pathname.startsWith(`${ROUTES.ORDERS}/`)) return "Bill";
  const match = NAV_ITEMS.find((item) => isActivePath(pathname, item.href));
  return match?.label ?? "Admin";
}

export default function AppShell({ children }) {
  const pathname = usePathname();
  const title = titleForPath(pathname);
  const { collapsed, toggleCollapsed } = useSidebarCollapsed();

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <AppSidebar collapsed={collapsed} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center gap-3 border-b border-border/60 bg-card px-4 sm:px-6">
          <Button
            type="button"
            variant="secondary"
            size="icon"
            className="hidden rounded-xl border border-border md:inline-flex"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={toggleCollapsed}
          >
            <Menu className="size-4" aria-hidden="true" />
          </Button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm text-muted-foreground md:hidden">
              {BRAND.appName}
            </p>
            <h1 className="truncate text-lg font-semibold tracking-tight">
              {title}
            </h1>
          </div>
          <ThemeModeToggle />
        </header>
        <MobileNav />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="mx-auto w-full max-w-5xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
