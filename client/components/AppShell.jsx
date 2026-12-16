"use client";

import { Menu } from "lucide-react";
import { BRAND } from "@/brand_manifest";
import { useSidebarCollapsed } from "@/hooks/useSidebarCollapsed";
import { Button } from "@/components/ui/button";
import AppSidebar from "./AppSidebar";
import MobileNav from "./MobileNav";
import ThemeModeToggle from "./ThemeModeToggle";

export default function AppShell({ children }) {
  const { collapsed, toggleCollapsed } = useSidebarCollapsed();

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <AppSidebar collapsed={collapsed} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-3 border-b border-border bg-card px-4 sm:px-6">
          <Button
            type="button"
            variant="ghost"
            size="icon-lg"
            className="hidden md:inline-flex"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={toggleCollapsed}
          >
            <Menu aria-hidden="true" />
          </Button>
          <p className="font-semibold md:hidden">{BRAND.name}</p>
          <ThemeModeToggle className="ml-auto" />
        </header>
        <MobileNav />
        <main className="flex-1 p-4 sm:p-6">
          <div className="mx-auto w-full max-w-5xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
