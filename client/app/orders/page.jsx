"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { getOrders } from "../../services";
import PlaceOrderPanel from "./PlaceOrderPanel";

export default function OrdersPage() {
  const { data = [], isLoading, error } = useQuery({
    queryKey: ["orders"],
    queryFn: () => getOrders(),
  });

  return (
    <div className="rounded-lg bg-white p-6 shadow-md">
      <h2 className="mb-4 text-xl font-semibold text-gray-800">Orders</h2>
      <PlaceOrderPanel />
      <h3 className="mb-3 text-lg font-medium">Recent orders</h3>
      {isLoading ? <p>Loading…</p> : null}
      {error ? <p className="text-red-600">Failed to load orders</p> : null}
      {!isLoading && data.length === 0 ? (
        <p className="text-gray-500">No orders yet.</p>
      ) : null}
      <ul className="space-y-2">
        {data.map((order) => (
          <li
            key={order.id}
            className="flex items-center justify-between rounded border border-gray-200 px-3 py-2"
          >
            <span>
              #{order.id} · table {order.table_id} · {order.status}
            </span>
            <Link className="text-blue-700" href={`/orders/${order.id}`}>
              View / Bill
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
