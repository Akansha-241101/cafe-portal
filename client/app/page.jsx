"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import {
  getCategories, getMenuItems, getOrders, getSeatingAreas, getTables,
} from "@/services";

// Shows the count, "…" while loading, or "—" if the request failed.
function countLabel(query) {
  if (query.data) return query.data.length;
  return query.error ? "—" : "…";
}

export default function DashboardPage() {
  const categories = useQuery({ queryKey: QUERY_KEYS.CATEGORIES, queryFn: getCategories });
  const menu = useQuery({ queryKey: QUERY_KEYS.MENU_ITEMS, queryFn: getMenuItems });
  const areas = useQuery({ queryKey: QUERY_KEYS.SEATING_AREAS, queryFn: getSeatingAreas });
  const tables = useQuery({ queryKey: QUERY_KEYS.TABLES, queryFn: getTables });
  const orders = useQuery({ queryKey: QUERY_KEYS.ORDERS, queryFn: () => getOrders() });

  const counts = [
    { label: "Categories", query: categories, href: ROUTES.CATEGORIES },
    { label: "Menu items", query: menu, href: ROUTES.MENU },
    { label: "Seating areas", query: areas, href: ROUTES.SEATING_AREAS },
    { label: "Tables", query: tables, href: ROUTES.TABLES },
    { label: "Orders", query: orders, href: ROUTES.ORDERS },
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
                <p className="text-2xl font-semibold">{countLabel(item.query)}</p>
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
          {orders.error ? (
            <p className="text-sm text-destructive">Failed to load orders</p>
          ) : null}
          {!orders.isLoading && !orders.error && recent.length === 0 ? (
            <p className="text-sm text-muted-foreground">No orders yet.</p>
          ) : null}
          {recent.map((order) => (
            <div key={order.id} className="flex items-center justify-between text-sm">
              <span>
                #{order.id} · table {order.table_id} · {order.status}
              </span>
              <Button asChild variant="outline" size="sm">
                <Link href={ROUTES.ORDER_BILL(order.id)}>Bill</Link>
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
