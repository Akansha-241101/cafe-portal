"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import CartItems from "@/components/new-order/CartItems";
import TablePicker from "@/components/new-order/TablePicker";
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

  // Get the chosen table and items from the cart
  const { tableId, items, clear } = useCartStore();

  // Place the order, then empty the cart and open the bill
  const placeOrderMutation = useMutation({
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

  // Empty the cart, with an "Undo" button that puts everything back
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
          {items.length > 0 && (
            <Button
              type="button"
              variant="ghost"
              size="lg"
              className="max-lg:mr-8"
              disabled={placeOrderMutation.isPending}
              onClick={clearWithUndo}
            >
              Clear
            </Button>
          )}
        </div>
        <TablePicker className="w-full" />
      </div>
      <CartItems items={items} />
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
          disabled={!tableId || items.length === 0 || placeOrderMutation.isPending}
          onClick={() => placeOrderMutation.mutate()}
        >
          {placeOrderMutation.isPending ? "Placing…" : "Place order"}
        </Button>
        {items.length > 0 && !tableId && (
          <p className="text-center text-muted-foreground">
            Choose a table to place this order.
          </p>
        )}
      </div>
    </div>
  );
}
