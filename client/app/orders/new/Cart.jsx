"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import CartItem from "./CartItem";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { createOrder, getTables } from "@/services";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/utils/formatPrice";

export default function Cart() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { tableId, items, setTableId, clear } = useCartStore();
  const tables = useQuery({ queryKey: QUERY_KEYS.TABLES, queryFn: getTables });
  const total = items.reduce(
    (sum, row) => sum + row.unitPrice * row.quantity,
    0,
  );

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

  return (
    <Card className="lg:sticky lg:top-22">
      <CardHeader>
        <CardTitle>
          <h2>Order</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="table">Table</Label>
          <Select
            value={tableId ? String(tableId) : ""}
            onValueChange={setTableId}
          >
            <SelectTrigger id="table" className="w-full">
              <SelectValue placeholder="Select table" />
            </SelectTrigger>
            <SelectContent>
              {(tables.data ?? []).map((t) => (
                <SelectItem key={t.id} value={String(t.id)}>
                  {t.name} ({t.seating_area_name})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {tables.error ? (
            <p className="text-destructive">Couldn&apos;t load tables.</p>
          ) : null}
        </div>
        {items.length === 0 ? (
          <p className="py-4 text-center text-muted-foreground">
            No items yet. Tap the menu to add some.
          </p>
        ) : (
          <ul className="divide-y border-y">
            {items.map((item) => (
              <CartItem key={item.menuItemId} item={item} />
            ))}
          </ul>
        )}
        <p className="flex justify-between text-lg font-semibold">
          <span>Total</span>
          <span className="tabular-nums">{formatPrice(total)}</span>
        </p>
        <div className="flex gap-2">
          <Button
            type="button"
            size="lg"
            className="flex-1"
            disabled={!tableId || items.length === 0 || place.isPending}
            onClick={() => place.mutate()}
          >
            {place.isPending ? "Placing…" : "Place order"}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            disabled={(!tableId && items.length === 0) || place.isPending}
            onClick={clear}
          >
            Clear
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
