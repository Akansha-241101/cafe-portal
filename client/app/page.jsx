"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Coffee, Table2 } from "lucide-react";
import DashboardStats from "./DashboardStats";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import StatusMessage from "@/components/StatusMessage";
import OrderList from "@/components/orders/OrderList";
import TableFloor from "@/components/orders/TableFloor";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { getOrders, getTables } from "@/services";
import { useCartStore } from "@/store/useCartStore";
import { ORDER_STATUS } from "@/constants/orderStatus";

const REFRESH_MS = 60_000; // keeps waiting times and table status current

export default function DashboardPage() {
  const setTableId = useCartStore((state) => state.setTableId);
  const orders = useQuery({
    queryKey: QUERY_KEYS.ORDERS,
    queryFn: getOrders,
    refetchInterval: REFRESH_MS,
  });
  const tables = useQuery({ queryKey: QUERY_KEYS.TABLES, queryFn: getTables });

  const renderContent = () => {
    if (orders.isLoading || tables.isLoading) {
      return (
        <LoadingSkeleton
          count={10}
          className="grid-cols-2 sm:grid-cols-5"
          itemClassName="h-24"
        />
      );
    }
    if (!orders.data || !tables.data) {
      const retry = () => {
        orders.refetch();
        tables.refetch();
      };
      return (
        <StatusMessage title="Couldn't load the dashboard" onRetry={retry} />
      );
    }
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

    const activeOrders = orders.data.filter(
      (order) => order.status === ORDER_STATUS.ACTIVE,
    );
    // Free: start an order for that table. Occupied: show its newest bill.
    const getTileProps = (table, tableOrders) =>
      tableOrders.length > 0
        ? { href: ROUTES.ORDER_BILL(tableOrders[0].id) }
        : { href: ROUTES.ORDER_NEW, onClick: () => setTableId(table.id) };

    return (
      <>
        <DashboardStats tables={tables.data} orders={orders.data} />
        <div className="grid items-start gap-8 xl:grid-cols-[1fr_20rem]">
          <TableFloor
            tables={tables.data}
            activeOrders={activeOrders}
            now={orders.dataUpdatedAt}
            getTileProps={getTileProps}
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
      </>
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        heading="Dashboard"
        description="Tap a free table to take an order, or an occupied one to see its bill."
      />
      {renderContent()}
    </div>
  );
}
