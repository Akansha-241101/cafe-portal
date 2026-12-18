"use client";

import Link from "next/link";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Check, Plus, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ORDER_STATUS } from "@/constants/orderStatus";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { updateOrder } from "@/services";
import { useCartStore } from "@/store/useCartStore";

// What to do next with a bill. Active: close it. Closed: serve the next guests.
export default function BillActions({ order }) {
  const queryClient = useQueryClient();

  // Used to choose the table before opening a new order
  const setTableId = useCartStore((state) => state.setTableId);

  // Close or reopen the order, then refresh the bill and the orders
  const statusMutation = useMutation({
    mutationFn: (status) => updateOrder(order.id, { status }),
    onSuccess: (updatedOrder) => {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.BILL(String(order.id)),
      });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ORDERS });
      toast.success(
        updatedOrder.status === ORDER_STATUS.CLOSED
          ? "Order closed"
          : "Order reopened",
      );
    },
    onError: () => toast.error("Couldn't update the order. Please try again."),
  });

  // Closed order: start a new one or reopen it
  if (order.status === ORDER_STATUS.CLOSED) {
    return (
      <div className="space-y-3">
        <Button asChild size="lg" className="h-11 w-full">
          <Link
            href={ROUTES.ORDER_NEW}
            onClick={() => setTableId(order.table_id)}
          >
            <Plus aria-hidden="true" /> New order for {order.table_name}
          </Link>
        </Button>
        <Button
          type="button"
          size="lg"
          variant="outline"
          className="h-11 w-full"
          disabled={statusMutation.isPending}
          onClick={() => statusMutation.mutate(ORDER_STATUS.ACTIVE)}
        >
          <RotateCcw aria-hidden="true" /> Reopen order
        </Button>
      </div>
    );
  }

  // Active order: close it or start another one
  return (
    <div className="space-y-3">
      <Button
        type="button"
        size="lg"
        className="h-11 w-full"
        disabled={statusMutation.isPending}
        onClick={() => statusMutation.mutate(ORDER_STATUS.CLOSED)}
      >
        <Check aria-hidden="true" /> Mark closed
      </Button>
      <Button asChild size="lg" variant="outline" className="h-11 w-full">
        <Link
          href={ROUTES.ORDER_NEW}
          onClick={() => setTableId(order.table_id)}
        >
          <Plus aria-hidden="true" /> New order for {order.table_name}
        </Link>
      </Button>
      <p className="text-sm text-muted-foreground">
        Close the order once the guests have paid. You can reopen it later.
      </p>
    </div>
  );
}
