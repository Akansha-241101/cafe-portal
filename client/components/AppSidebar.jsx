"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Coffee } from "lucide-react";
import { BRAND } from "@/brand_manifest";
import { NAV_GROUPS } from "@/constants/nav";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";
import { isActivePath } from "@/utils/isActivePath";

export default function AppSidebar({ collapsed }) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-screen shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[width] duration-300 md:flex",
        collapsed ? "w-20" : "w-60",
      )}
    >
      <Link
        href={ROUTES.DASHBOARD}
        aria-label={BRAND.name}
        className={cn(
          "flex h-14 shrink-0 items-center gap-2 border-b border-sidebar-border",
          collapsed ? "justify-center" : "px-5",
        )}
      >
        <Coffee className="size-5 shrink-0 text-primary" aria-hidden="true" />
        {!collapsed ? <span className="truncate font-semibold">{BRAND.name}</span> : null}
      </Link>
      <nav aria-label="Main" className="flex flex-1 flex-col gap-6 overflow-y-auto p-3">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="flex flex-col gap-1">
            <p className={cn("px-3 pb-1 text-xs text-muted-foreground", collapsed && "sr-only")}>
              {group.label}
            </p>
            {group.items.map((item) => {
              const Icon = item.icon;
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    collapsed && "justify-center",
                    active
                      ? "bg-secondary text-secondary-foreground"
                      : "text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  )}
                >
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  <span className={cn("truncate", collapsed && "sr-only")}>{item.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
}
