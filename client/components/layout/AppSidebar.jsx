"use client";

import Link from "next/link";
import { Coffee, PanelLeftClose, PanelLeftOpen, Plus } from "lucide-react";
import { BRAND } from "@/brand_manifest";
import SidebarLink from "@/components/layout/SidebarLink";
import { Button } from "@/components/ui/button";
import { NAV_ITEMS } from "@/constants/nav";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";
import { useSidebarStore } from "@/store/useSidebarStore";

// Desktop navigation. Below `md`, MobileNav takes over.
export default function AppSidebar() {
  const { collapsed, toggleCollapsed } = useSidebarStore();
  const ToggleIcon = collapsed ? PanelLeftOpen : PanelLeftClose;

  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-dvh shrink-0 flex-col overflow-hidden border-r border-sidebar-border bg-sidebar p-3 text-sidebar-foreground transition-[width] duration-200 md:flex",
        collapsed ? "w-16" : "w-60",
      )}
    >
      <Link
        href={ROUTES.DASHBOARD}
        className="mb-4 flex h-10 items-center gap-3 rounded-lg px-2.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <Coffee className="size-5 shrink-0 text-primary" aria-hidden="true" />
        <span
          className={cn(
            "truncate font-heading text-lg",
            collapsed && "sr-only",
          )}
        >
          {BRAND.name}
        </span>
      </Link>
      <Button asChild size="lg" title={collapsed ? "New order" : undefined}>
        <Link href={ROUTES.ORDER_NEW}>
          <Plus aria-hidden="true" />
          <span className={cn(collapsed && "sr-only")}>New order</span>
        </Link>
      </Button>
      <nav
        aria-label="Main"
        className="-mx-1 mt-6 min-h-0 flex-1 space-y-6 overflow-y-auto px-1"
      >
        {NAV_ITEMS.map((group) => (
          <div key={group.label} className="space-y-1">
            <p
              className={cn(
                "px-2.5 pb-1 text-xs text-muted-foreground",
                collapsed && "sr-only",
              )}
            >
              {group.label}
            </p>
            {/* "New order" is the button above, so it isn't repeated here. */}
            {group.items
              .filter((item) => item.href !== ROUTES.ORDER_NEW)
              .map((item) => (
                <SidebarLink
                  key={item.href}
                  item={item}
                  collapsed={collapsed}
                />
              ))}
          </div>
        ))}
      </nav>
      <div
        className={cn(
          "flex border-t border-sidebar-border pt-3",
          !collapsed && "justify-end",
        )}
      >
        <Button
          type="button"
          variant="ghost"
          size="icon-lg"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={toggleCollapsed}
        >
          <ToggleIcon aria-hidden="true" />
        </Button>
      </div>
    </aside>
  );
}
