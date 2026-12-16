"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import TableGrid from "./TableGrid";
import NewOrderButton from "@/components/NewOrderButton";
import OrdersTable from "@/components/OrdersTable";
import PageHeader from "@/components/PageHeader";
import StatusMessage from "@/components/StatusMessage";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { getOrders, getTables } from "@/services";

export default function DashboardPage() {
  const orders = useQuery({ queryKey: QUERY_KEYS.ORDERS, queryFn: getOrders });
  const tables = useQuery({ queryKey: QUERY_KEYS.TABLES, queryFn: getTables });

  if (orders.isLoading || tables.isLoading)
    return <StatusMessage text="Loading…" />;
  if (orders.error || tables.error) {
    const retry = () => {
      orders.refetch();
      tables.refetch();
    };
    return (
      <StatusMessage text="Couldn't load the dashboard." onRetry={retry} />
    );
  }

  if (tables.data.length === 0) {
    return (
      <StatusMessage
        text="Welcome! Add your tables to start taking orders."
        action={
          <Button asChild size="lg">
            <Link href={ROUTES.TABLES}>Add tables</Link>
          </Button>
        }
      />
    );
  }

  const openOrders = orders.data.filter((order) => order.status === "open");
  const occupiedIds = new Set(openOrders.map((order) => order.table_id));
  const freeCount = tables.data.length - occupiedIds.size;

  return (
    <div className="space-y-6">
      <PageHeader
        heading="Dashboard"
        description={`${openOrders.length} open ${openOrders.length === 1 ? "order" : "orders"} · ${freeCount} of ${tables.data.length} tables free`}
        actions={<NewOrderButton />}
      />
      <TableGrid tables={tables.data} openOrders={openOrders} />
      <Card>
        <CardHeader>
          <CardTitle>
            <h2>Open orders</h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {openOrders.length > 0 ? (
            <OrdersTable orders={openOrders} />
          ) : (
            <StatusMessage text="No open orders. Tap a free table to start one." />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
