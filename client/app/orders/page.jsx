"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ClipboardList } from "lucide-react";
import FilterChips from "@/components/FilterChips";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import PageHeader from "@/components/PageHeader";
import StatusMessage from "@/components/StatusMessage";
import OrderList from "@/components/orders/OrderList";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { getOrders } from "@/services";
import { ORDER_STATUS } from "@/constants/orderStatus";

const EMPTY_TITLES = {
  [ORDER_STATUS.ACTIVE]: "No active orders",
  [ORDER_STATUS.CLOSED]: "No closed orders yet",
  all: "No orders yet",
};

export default function OrdersPage() {
  const [filter, setFilter] = useState(ORDER_STATUS.ACTIVE);
  const orders = useQuery({ queryKey: QUERY_KEYS.ORDERS, queryFn: getOrders });

  const renderContent = () => {
    if (orders.isLoading) return <LoadingSkeleton count={5} />;
    if (!orders.data) {
      return (
        <StatusMessage title="Couldn't load orders" onRetry={orders.refetch} />
      );
    }

    const active = orders.data.filter(
      (order) => order.status === ORDER_STATUS.ACTIVE,
    );
    const closed = orders.data.filter(
      (order) => order.status === ORDER_STATUS.CLOSED,
    );
    const visible = {
      [ORDER_STATUS.ACTIVE]: active,
      [ORDER_STATUS.CLOSED]: closed,
      all: orders.data,
    }[filter];

    return (
      <>
        <FilterChips
          label="Order status"
          options={[
            {
              value: ORDER_STATUS.ACTIVE,
              label: "Active",
              count: active.length,
            },
            {
              value: ORDER_STATUS.CLOSED,
              label: "Closed",
              count: closed.length,
            },
            { value: "all", label: "All", count: orders.data.length },
          ]}
          value={filter}
          onChange={setFilter}
        />
        {visible.length > 0 ? (
          <OrderList orders={visible} showStatus={filter === "all"} />
        ) : (
          <StatusMessage
            icon={ClipboardList}
            title={EMPTY_TITLES[filter]}
            text="Orders you place show up here."
          />
        )}
      </>
    );
  };

  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader
        heading="Orders"
        description="Newest first. Tap an order to see its bill."
      />
      {renderContent()}
    </div>
  );
}
