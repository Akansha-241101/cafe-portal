"use client";

import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/constants/nav";
import AppSidebar from "./AppSidebar";
import MobileNav from "./MobileNav";
import ThemeModeToggle from "./ThemeModeToggle";

function titleForPath(pathname) {
  if (pathname.startsWith("/orders/")) return "Bill";
  const match = NAV_ITEMS.find((item) =>
    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href),
  );
  return match?.label ?? "Admin";
}

export default function AppShell({ children }) {
  const pathname = usePathname();
  const title = titleForPath(pathname);

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border/60 bg-card px-4 sm:px-6">
          <div className="min-w-0">
            <p className="truncate text-sm text-muted-foreground md:hidden">
              Coffee Mustache Admin
            </p>
            <h1 className="truncate text-lg font-semibold tracking-tight">
              {title}
            </h1>
          </div>
          <ThemeModeToggle />
        </header>
        <MobileNav />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
