"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import TablePicker from "./TablePicker";
import QuantityStepper from "@/components/orders/QuantityStepper";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { createOrder } from "@/services";
import { getCartTotal, useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/utils/formatPrice";

// The order being built: table, items, total and "Place order". Shown beside
// the menu on desktop and inside CartBar's sheet on mobile.
export default function Cart() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { tableId, items, clear } = useCartStore();

  const place = useMutation({
    mutationFn: () =>
      createOrder({
        table_id: tableId,
        items: items.map((row) => ({
          menu_item_id: row.menuItemId,
          quantity: row.quantity,
        })),
      }),
    onSuccess: (order) => {
      clear();
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ORDERS });
      toast.success("Order placed");
      router.push(ROUTES.ORDER_BILL(order.id));
    },
    onError: () => toast.error("Couldn't place the order. Please try again."),
  });

  const clearWithUndo = () => {
    clear();
    toast("Order cleared", {
      action: {
        label: "Undo",
        onClick: () => useCartStore.setState({ tableId, items }),
      },
    });
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col text-sm">
      <div className="space-y-3 p-4">
        <div className="flex min-h-9 items-center justify-between">
          <h2 className="font-heading text-lg">This order</h2>
          {items.length > 0 ? (
            <Button
              type="button"
              variant="ghost"
              size="lg"
              className="max-lg:mr-8"
              disabled={place.isPending}
              onClick={clearWithUndo}
            >
              Clear
            </Button>
          ) : null}
        </div>
        <TablePicker className="w-full" />
      </div>
      {items.length === 0 ? (
        <p className="border-t px-4 py-10 text-center text-muted-foreground">
          Items you add from the menu show up here.
        </p>
      ) : (
        <ul className="min-h-0 flex-1 divide-y overflow-y-auto border-t px-4">
          {items.map((item) => (
            <li
              key={item.menuItemId}
              className="flex items-center justify-between gap-3 py-3"
            >
              <div className="min-w-0">
                <p className="font-medium">{item.name}</p>
                <p className="text-muted-foreground tabular-nums">
                  {formatPrice(item.unitPrice * item.quantity)}
                </p>
              </div>
              <QuantityStepper item={item} />
            </li>
          ))}
        </ul>
      )}
      <div className="space-y-3 border-t p-4">
        <p className="flex items-baseline justify-between font-heading text-xl">
          <span>Total</span>
          <span className="font-sans font-bold tabular-nums">
            {formatPrice(getCartTotal(items))}
          </span>
        </p>
        <Button
          type="button"
          size="lg"
          className="h-11 w-full text-base"
          disabled={!tableId || items.length === 0 || place.isPending}
          onClick={() => place.mutate()}
        >
          {place.isPending ? "Placing…" : "Place order"}
        </Button>
        {items.length > 0 && !tableId ? (
          <p className="text-center text-muted-foreground">
            Choose a table to place this order.
          </p>
        ) : null}
      </div>
    </div>
  );
}
