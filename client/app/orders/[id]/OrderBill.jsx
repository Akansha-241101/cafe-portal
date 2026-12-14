"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getBill, updateOrder } from "../../../services";

export default function OrderBill() {
  const { id } = useParams();
  const qc = useQueryClient();
  const bill = useQuery({
    queryKey: ["bill", id],
    queryFn: () => getBill(id),
  });

  const close = useMutation({
    mutationFn: () => updateOrder(id, { status: "closed" }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["bill", id] });
      qc.invalidateQueries({ queryKey: ["orders"] });
    },
  });

  if (bill.isLoading) return <p>Loading bill…</p>;
  if (bill.error) return <p className="text-red-600">Failed to load bill</p>;

  const { order, items, total } = bill.data;

  return (
    <div className="rounded-lg bg-white p-6 shadow-md">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">
          Bill · Order #{order.id}
        </h2>
        <Link href="/orders" className="text-blue-700">
          Back
        </Link>
      </div>
      <p className="mb-4 text-sm text-gray-600">
        Table {order.table_id} · Status: {order.status}
      </p>
      <ul className="mb-4 space-y-2">
        {items.map((row) => (
          <li
            key={row.id}
            className="flex justify-between border-b border-gray-100 py-2 text-sm"
          >
            <span>
              {row.name} × {row.quantity}
            </span>
            <span>₹{Number(row.line_total).toFixed(2)}</span>
          </li>
        ))}
      </ul>
      <p className="mb-4 text-lg font-semibold">
        Total: ₹{Number(total).toFixed(2)}
      </p>
      {order.status === "open" ? (
        <button
          type="button"
          className="rounded bg-gray-800 px-4 py-2 text-white"
          onClick={() => close.mutate()}
        >
          Mark closed
        </button>
      ) : null}
    </div>
  );
}
