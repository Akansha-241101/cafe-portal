"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  getCategories, getMenuItems, getOrders, getSeatingAreas, getTables,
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
    <div className="space-y-6">
      <PageHeader
        heading="Dashboard"
        description="Quick counts and recent orders."
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {counts.map((item) => (
          <Link key={item.href} href={item.href}>
            <Card className="transition-colors hover:bg-muted/40">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {item.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-semibold">{item.value ?? "…"}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent orders</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {orders.isLoading ? (
            <p className="text-sm text-muted-foreground">Loading…</p>
          ) : null}
          {!orders.isLoading && recent.length === 0 ? (
            <p className="text-sm text-muted-foreground">No orders yet.</p>
          ) : null}
          {recent.map((order) => (
            <div key={order.id} className="flex items-center justify-between text-sm">
              <span>
                #{order.id} · table {order.table_id} · {order.status}
              </span>
              <Button asChild variant="outline" size="sm">
                <Link href={`/orders/${order.id}`}>Bill</Link>
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
