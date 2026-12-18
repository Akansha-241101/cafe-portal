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

const EMPTY_TITLES = {
  open: "No open orders",
  closed: "No closed orders yet",
  all: "No orders yet",
};

export default function OrdersPage() {
  const [filter, setFilter] = useState("open");
  const orders = useQuery({ queryKey: QUERY_KEYS.ORDERS, queryFn: getOrders });

  const renderContent = () => {
    if (orders.isLoading) return <LoadingSkeleton count={5} />;
    if (!orders.data) {
      return (
        <StatusMessage title="Couldn't load orders" onRetry={orders.refetch} />
      );
    }

    const open = orders.data.filter((order) => order.status === "open");
    const closed = orders.data.filter((order) => order.status === "closed");
    const visible = { open, closed, all: orders.data }[filter];

    return (
      <>
        <FilterChips
          label="Order status"
          options={[
            { value: "open", label: "Open", count: open.length },
            { value: "closed", label: "Closed", count: closed.length },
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
