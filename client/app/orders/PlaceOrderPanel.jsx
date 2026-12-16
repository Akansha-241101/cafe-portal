"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCartStore } from "@/store/useCartStore";
import { createOrder, getMenuItems, getTables } from "@/services";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { formatPrice } from "@/utils/formatPrice";
import { showToast } from "@/utils/showToast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

export default function PlaceOrderPanel() {
  const qc = useQueryClient();
  const { tableId, items, setTableId, addItem, setQuantity, removeItem, clear } =
    useCartStore();
  const tables = useQuery({ queryKey: QUERY_KEYS.TABLES, queryFn: getTables });
  const menu = useQuery({ queryKey: QUERY_KEYS.MENU_ITEMS, queryFn: getMenuItems });

  const place = useMutation({
    mutationFn: () =>
      createOrder({
        table_id: tableId,
        items: items.map((row) => ({
          menu_item_id: row.menuItemId,
          quantity: row.quantity,
        })),
      }),
    onSuccess: () => {
      clear();
      qc.invalidateQueries({ queryKey: QUERY_KEYS.ORDERS });
      showToast("success", "Order placed");
    },
    onError: () => showToast("error", "Place order failed"),
  });

  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle className="text-base">Place order</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select
          value={tableId ? String(tableId) : ""}
          onValueChange={(v) => setTableId(v)}
        >
          <SelectTrigger className="w-full max-w-sm" aria-label="Table">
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

        <div className="max-h-40 space-y-1 overflow-y-auto rounded-lg border p-2">
          {(menu.data ?? []).map((m) => (
            <button
              key={m.id}
              type="button"
              className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted"
              onClick={() =>
                addItem({
                  menuItemId: m.id,
                  name: m.name,
                  unitPrice: Number(m.price),
                })
              }
            >
              <span>{m.name}</span>
              <span className="text-muted-foreground">{formatPrice(m.price)}</span>
            </button>
          ))}
        </div>

        <ul className="space-y-2">
          {items.map((row) => (
            <li key={row.menuItemId} className="flex items-center gap-2 text-sm">
              <span className="flex-1 truncate">{row.name}</span>
              <Input
                className="w-16"
                type="number"
                min="1"
                aria-label={`Quantity for ${row.name}`}
                value={row.quantity}
                onChange={(e) => setQuantity(row.menuItemId, e.target.value)}
              />
              <Button type="button" variant="ghost" size="sm" onClick={() => removeItem(row.menuItemId)}>
                Remove
              </Button>
            </li>
          ))}
        </ul>

        <Button
          type="button"
          disabled={!tableId || items.length === 0 || place.isPending}
          onClick={() => place.mutate()}
        >
          Place order
        </Button>
      </CardContent>
    </Card>
  );
}
