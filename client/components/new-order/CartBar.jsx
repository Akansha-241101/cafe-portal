"use client";

import Cart from "@/components/new-order/Cart";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { getCartTotal, useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/utils/formatPrice";
import { pluralize } from "@/utils/pluralize";

// Below `lg`: a bar above the tabs with the running total. Opens the order.
export default function CartBar() {
  // Get the items from the cart and count them
  const items = useCartStore((state) => state.items);
  const count = items.reduce((sum, row) => sum + row.quantity, 0);

  // Tapping a toast, such as "Undo" after "Clear", keeps the order open.
  const keepOpenForToast = (event) => {
    if (event.target.closest("[data-sonner-toaster]")) event.preventDefault();
  };

  return (
    <Sheet>
      {count > 0 && (
        <div className="fixed inset-x-0 bottom-16 z-10 border-t bg-background p-3 md:bottom-0 md:left-auto md:w-96 md:border-0 lg:hidden">
          <SheetTrigger asChild>
            <Button type="button" className="h-12 w-full px-4 text-base">
              <span>Review order</span>
              <span className="ml-auto tabular-nums">
                {pluralize(count, "item")} · {formatPrice(getCartTotal(items))}
              </span>
            </Button>
          </SheetTrigger>
        </div>
      )}
      <SheetContent
        side="bottom"
        className="max-h-[85dvh] gap-0 rounded-t-2xl lg:hidden"
        onInteractOutside={keepOpenForToast}
      >
        <SheetTitle className="sr-only">Review order</SheetTitle>
        <SheetDescription className="sr-only">
          Check the table and items, then place the order.
        </SheetDescription>
        <Cart />
      </SheetContent>
    </Sheet>
  );
}
