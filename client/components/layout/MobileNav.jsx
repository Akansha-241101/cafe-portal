"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Settings2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { MANAGE_ITEMS, MOBILE_TABS } from "@/constants/nav";
import { cn } from "@/lib/utils";
import { isActiveRoute } from "@/utils/isActiveRoute";
import SidebarLink from "./SidebarLink";

const TAB_CLASS =
  "flex flex-col items-center justify-center gap-1 text-xs font-medium outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50";

// Bottom tabs on mobile, within thumb reach. "Manage" opens the setup pages.
export default function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const tabColor = (active) =>
    active ? "text-primary" : "text-muted-foreground";

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-20 grid h-16 grid-cols-4 border-t bg-sidebar md:hidden"
    >
      {MOBILE_TABS.map((item) => {
        const active = isActiveRoute(pathname, item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(TAB_CLASS, tabColor(active))}
          >
            <Icon className="size-5" aria-hidden="true" /> {item.label}
          </Link>
        );
      })}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          className={cn(
            TAB_CLASS,
            tabColor(MANAGE_ITEMS.some((i) => isActiveRoute(pathname, i.href))),
          )}
        >
          <Settings2 className="size-5" aria-hidden="true" /> Manage
        </SheetTrigger>
        <SheetContent side="bottom" className="gap-0 rounded-t-2xl pb-6">
          <SheetHeader>
            <SheetTitle>Manage</SheetTitle>
            <SheetDescription>Set up the menu and the floor.</SheetDescription>
          </SheetHeader>
          <div className="space-y-1 px-2" onClick={() => setOpen(false)}>
            {MANAGE_ITEMS.map((item) => (
              <SidebarLink key={item.href} item={item} />
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </nav>
  );
}
