"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Coffee, Table2 } from "lucide-react";
import DashboardStats from "@/components/dashboard/DashboardStats";
import TableFloor from "@/components/dashboard/TableFloor";
import ErrorMessage from "@/components/shared/ErrorMessage";
import LoadingMessage from "@/components/shared/LoadingMessage";
import OrderList from "@/components/shared/OrderList";
import PageHeader from "@/components/shared/PageHeader";
import Section from "@/components/shared/Section";
import StatusMessage from "@/components/shared/StatusMessage";
import { Button } from "@/components/ui/button";
import { ORDER_STATUS } from "@/constants/orderStatus";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { getOrders, getTables } from "@/services";

const REFETCH_MS = 60_000; // 60 secs duration for refetch

export default function DashboardPage() {
  // Get the tables using tables api
  const tables = useQuery({ queryKey: QUERY_KEYS.TABLES, queryFn: getTables });

  // Get the orders using orders api
  const orders = useQuery({
    queryKey: QUERY_KEYS.ORDERS,
    queryFn: getOrders,
    refetchInterval: REFETCH_MS, // refreshes the data every 60 seconds
  });

  // If the tables or orders are still loading, show the loading message
  if (tables.isPending || orders.isPending) {
    return <LoadingMessage />;
  }

  // If there is an error in tables api or orders api, show the error message
  if (tables.isLoadingError || orders.isLoadingError) {
    return <ErrorMessage title="Couldn't load the dashboard" />;
  }

  // If no tables are set up, show the setup message
  if (tables.data.length === 0) {
    return (
      <StatusMessage
        icon={Table2}
        title="Set up your floor"
        text="Add your tables to start taking orders."
        action={
          <Button asChild size="lg">
            <Link href={ROUTES.TABLES}>Add tables</Link>
          </Button>
        }
      />
    );
  }

  // Get the active orders
  const activeOrders = orders.data.filter(
    (order) => order.status === ORDER_STATUS.ACTIVE,
  );

  // Render the dashboard page
  return (
    <div className="space-y-6">
      <PageHeader
        heading="Dashboard"
        description="Tap a free table to take an order, or an occupied one to see its bill."
      />
      <DashboardStats tables={tables.data} orders={orders.data} />
      <div className="grid items-start gap-8 xl:grid-cols-[1fr_20rem]">
        <TableFloor
          tables={tables.data}
          activeOrders={activeOrders}
          now={orders.dataUpdatedAt}
        />
        <Section title="Active orders" detail="Longest wait first">
          {activeOrders.length > 0 ? (
            <OrderList orders={activeOrders.toReversed()} />
          ) : (
            <StatusMessage
              icon={Coffee}
              title="No active orders"
              text="Tap a free table to start one."
            />
          )}
        </Section>
      </div>
    </div>
  );
}
