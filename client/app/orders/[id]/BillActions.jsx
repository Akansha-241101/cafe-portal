"use client";

import Link from "next/link";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Check, Plus, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { updateOrder } from "@/services";
import { useCartStore } from "@/store/useCartStore";

// What to do next with a bill. Open: close it. Closed: serve the next guests.
export default function BillActions({ order }) {
  const queryClient = useQueryClient();
  const setTableId = useCartStore((state) => state.setTableId);
  const isOpen = order.status === "open";

  const changeStatus = useMutation({
    mutationFn: (status) => updateOrder(order.id, { status }),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.BILL(String(order.id)),
      });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ORDERS });
      toast.success(
        updated.status === "closed" ? "Order closed" : "Order reopened",
      );
    },
    onError: () => toast.error("Couldn't update the order. Please try again."),
  });

  const newOrderLink = (
    <Button
      asChild
      size="lg"
      variant={isOpen ? "outline" : "default"}
      className="h-11 w-full"
    >
      <Link
        href={ROUTES.ORDER_NEW}
        onClick={() => setTableId(order.table_id)}
      >
        <Plus aria-hidden="true" /> New order for {order.table_name}
      </Link>
    </Button>
  );

  if (!isOpen) {
    return (
      <div className="space-y-3">
        {newOrderLink}
        <Button
          type="button"
          size="lg"
          variant="outline"
          className="h-11 w-full"
          disabled={changeStatus.isPending}
          onClick={() => changeStatus.mutate("open")}
        >
          <RotateCcw aria-hidden="true" /> Reopen order
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <Button
        type="button"
        size="lg"
        className="h-11 w-full"
        disabled={changeStatus.isPending}
        onClick={() => changeStatus.mutate("closed")}
      >
        <Check aria-hidden="true" /> Mark closed
      </Button>
      {newOrderLink}
      <p className="text-sm text-muted-foreground">
        Close the order once the guests have paid. You can reopen it later.
      </p>
    </div>
  );
}
