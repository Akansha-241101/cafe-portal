"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCartStore } from "../../store/useCartStore";
import { createOrder, getMenuItems, getTables } from "../../services";

export default function PlaceOrderPanel() {
  const qc = useQueryClient();
  const { tableId, items, setTableId, addItem, setQuantity, removeItem, clear } =
    useCartStore();
  const tables = useQuery({ queryKey: ["tables"], queryFn: getTables });
  const menu = useQuery({ queryKey: ["menu-items"], queryFn: getMenuItems });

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
      qc.invalidateQueries({ queryKey: ["orders"] });
    },
  });

  const canPlace = tableId && items.length > 0;

  return (
    <section className="mb-8 rounded border border-gray-200 p-4">
      <h3 className="mb-3 text-lg font-medium">Place order</h3>
      <select
        className="mb-3 w-full rounded border border-gray-300 px-3 py-2"
        value={tableId ?? ""}
        onChange={(e) => setTableId(e.target.value)}
      >
        <option value="">Select table</option>
        {(tables.data ?? []).map((t) => (
          <option key={t.id} value={t.id}>
            {t.name} ({t.seating_area_name})
          </option>
        ))}
      </select>

      <div className="mb-3 max-h-40 space-y-1 overflow-y-auto">
        {(menu.data ?? []).map((m) => (
          <button
            key={m.id}
            type="button"
            className="block w-full rounded border px-3 py-2 text-left hover:bg-gray-50"
            onClick={() =>
              addItem({
                menuItemId: m.id,
                name: m.name,
                unitPrice: Number(m.price),
              })
            }
          >
            {m.name} — ₹{m.price}
          </button>
        ))}
      </div>

      <ul className="mb-3 space-y-2">
        {items.map((row) => (
          <li key={row.menuItemId} className="flex items-center gap-2 text-sm">
            <span className="flex-1">{row.name}</span>
            <input
              className="w-16 rounded border px-2 py-1"
              type="number"
              min="1"
              value={row.quantity}
              onChange={(e) => setQuantity(row.menuItemId, e.target.value)}
            />
            <button
              type="button"
              className="text-red-600"
              onClick={() => removeItem(row.menuItemId)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      {place.isError ? <p className="mb-2 text-red-600">Place order failed</p> : null}
      {place.isSuccess ? <p className="mb-2 text-green-700">Order placed</p> : null}
      <button
        type="button"
        disabled={!canPlace || place.isPending}
        className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
        onClick={() => place.mutate()}
      >
        Place order
      </button>
    </section>
  );
}
