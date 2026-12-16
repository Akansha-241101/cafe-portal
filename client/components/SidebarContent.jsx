"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Coffee } from "lucide-react";
import { BRAND } from "@/brand_manifest";
import { NAV_GROUPS } from "@/constants/nav";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

// Brand and nav links, shared by the desktop sidebar and the mobile sheet.
// `onNavigate` lets the sheet close when a link is tapped.
export default function SidebarContent({ collapsed = false, onNavigate }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <Link
        href={ROUTES.DASHBOARD}
        onClick={onNavigate}
        className={cn(
          "flex h-16 shrink-0 items-center gap-3 border-b border-sidebar-border",
          collapsed ? "justify-center" : "px-5",
        )}
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Coffee className="size-5" aria-hidden="true" />
        </span>
        <span
          className={cn(
            "truncate text-lg font-semibold",
            collapsed && "sr-only",
          )}
        >
          {BRAND.name}
        </span>
      </Link>
      <nav
        aria-label="Main"
        className={cn(
          "flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto",
          collapsed ? "p-3" : "p-4",
        )}
      >
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="flex flex-col gap-1.5">
            <p
              className={cn(
                "px-4 text-xs text-muted-foreground",
                collapsed && "sr-only",
              )}
            >
              {group.label}
            </p>
            {group.items.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === ROUTES.DASHBOARD
                  ? pathname === item.href
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-4 text-sm font-medium transition-colors",
                    collapsed ? "justify-center py-4" : "py-2.5",
                    active
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-sidebar-foreground/75 hover:bg-secondary hover:text-secondary-foreground",
                  )}
                >
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  <span className={cn("truncate", collapsed && "sr-only")}>
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
    </div>
  );
}
