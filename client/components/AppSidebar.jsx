"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Coffee } from "lucide-react";
import { BRAND } from "@/brand_manifest";
import { NAV_ITEMS } from "@/constants/nav";
import { cn } from "@/lib/utils";
import { isActivePath } from "@/utils/isActivePath";

export default function AppSidebar({ collapsed }) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "hidden h-screen shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[width] duration-300 md:flex",
        collapsed ? "w-20" : "w-64",
      )}
    >
      <div
        className={cn(
          "flex h-16 items-center border-b border-sidebar-border",
          collapsed ? "justify-center px-2" : "gap-2 px-5",
        )}
      >
        <Coffee className="size-5 shrink-0 text-primary" aria-hidden="true" />
        {!collapsed ? (
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{BRAND.name}</p>
            <p className="truncate text-xs text-muted-foreground">Admin</p>
          </div>
        ) : null}
      </div>
      <nav className={cn("flex flex-1 flex-col gap-1.5", collapsed ? "p-3" : "p-4")}>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActivePath(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              title={collapsed ? item.label : undefined}
              className={cn(
                "relative flex items-center rounded-2xl text-sm font-medium transition",
                collapsed ? "justify-center px-3 py-3" : "gap-3 px-4 py-2.5",
                active
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-sidebar-foreground/75 hover:bg-secondary hover:text-secondary-foreground",
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              {collapsed ? (
                <span className="sr-only">{item.label}</span>
              ) : (
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
