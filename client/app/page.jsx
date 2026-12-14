"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  getCategories,
  getMenuItems,
  getOrders,
  getSeatingAreas,
  getTables,
} from "../services";

export default function DashboardPage() {
  const categories = useQuery({ queryKey: ["categories"], queryFn: getCategories });
  const menu = useQuery({ queryKey: ["menu-items"], queryFn: getMenuItems });
  const areas = useQuery({ queryKey: ["seating-areas"], queryFn: getSeatingAreas });
  const tables = useQuery({ queryKey: ["tables"], queryFn: getTables });
  const orders = useQuery({ queryKey: ["orders"], queryFn: () => getOrders() });

  const counts = [
    { label: "Categories", value: categories.data?.length, href: "/categories" },
    { label: "Menu items", value: menu.data?.length, href: "/menu" },
    { label: "Seating areas", value: areas.data?.length, href: "/seating-areas" },
    { label: "Tables", value: tables.data?.length, href: "/tables" },
    { label: "Orders", value: orders.data?.length, href: "/orders" },
  ];

  const recent = (orders.data ?? []).slice(0, 5);

  return (
    <div className="rounded-lg bg-white p-6 shadow-md">
      <h2 className="mb-4 text-xl font-semibold text-gray-800">Dashboard</h2>
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {counts.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded border border-gray-200 p-3 hover:bg-gray-50"
          >
            <p className="text-sm text-gray-500">{item.label}</p>
            <p className="text-2xl font-semibold text-gray-800">
              {item.value ?? "…"}
            </p>
          </Link>
        ))}
      </div>
      <h3 className="mb-2 text-lg font-medium">Recent orders</h3>
      {orders.isLoading ? <p>Loading…</p> : null}
      {!orders.isLoading && recent.length === 0 ? (
        <p className="text-gray-500">No orders yet.</p>
      ) : null}
      <ul className="space-y-2">
        {recent.map((order) => (
          <li key={order.id} className="flex justify-between text-sm">
            <span>
              #{order.id} · table {order.table_id} · {order.status}
            </span>
            <Link className="text-blue-700" href={`/orders/${order.id}`}>
              Bill
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
