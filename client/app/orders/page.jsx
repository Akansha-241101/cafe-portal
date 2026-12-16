"use client";

import { useQuery } from "@tanstack/react-query";
import NewOrderButton from "@/components/NewOrderButton";
import OrdersTable from "@/components/OrdersTable";
import PageHeader from "@/components/PageHeader";
import StatusMessage from "@/components/StatusMessage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { getOrders } from "@/services";

export default function OrdersPage() {
  const orders = useQuery({ queryKey: QUERY_KEYS.ORDERS, queryFn: getOrders });

  const all = orders.data ?? [];
  const sections = [
    {
      title: "Open",
      emptyText: "No open orders.",
      rows: all.filter((o) => o.status === "open"),
    },
    {
      title: "Closed",
      emptyText: "No closed orders yet.",
      rows: all.filter((o) => o.status === "closed"),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        heading="Orders"
        description="Every order, newest first."
        actions={<NewOrderButton />}
      />
      {orders.isLoading ? <StatusMessage text="Loading…" /> : null}
      {orders.error ? (
        <StatusMessage text="Couldn't load orders." onRetry={orders.refetch} />
      ) : null}
      {orders.isSuccess
        ? sections.map((section) => (
            <Card key={section.title}>
              <CardHeader>
                <CardTitle>
                  <h2>
                    {section.title} ({section.rows.length})
                  </h2>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {section.rows.length > 0 ? (
                  <OrdersTable orders={section.rows} />
                ) : (
                  <StatusMessage text={section.emptyText} />
                )}
              </CardContent>
            </Card>
          ))
        : null}
    </div>
  );
}
