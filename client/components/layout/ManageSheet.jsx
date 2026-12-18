"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Settings2 } from "lucide-react";
import SidebarLink from "@/components/layout/SidebarLink";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { isActiveRoute } from "@/utils/isActiveRoute";

// The "Manage" tab in the mobile bottom bar. Opens the setup pages in a sheet.
export default function ManageSheet({ items }) {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);

  // Highlight the tab when one of its pages is open
  const active = items.some((item) => isActiveRoute(pathname, item.href));

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className={cn(
          "flex flex-col items-center justify-center gap-1 text-xs font-medium outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50",
          active ? "text-primary" : "text-muted-foreground",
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
          {items.map((item) => (
            <SidebarLink key={item.href} item={item} />
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
