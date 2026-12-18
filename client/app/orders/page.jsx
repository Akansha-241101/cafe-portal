"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ClipboardList } from "lucide-react";
import OrderFilter from "@/components/orders/OrderFilter";
import ErrorMessage from "@/components/shared/ErrorMessage";
import LoadingMessage from "@/components/shared/LoadingMessage";
import OrderList from "@/components/shared/OrderList";
import PageHeader from "@/components/shared/PageHeader";
import StatusMessage from "@/components/shared/StatusMessage";
import { ORDER_FILTER } from "@/constants/orderStatus";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { getOrders } from "@/services";

// Message to show when a filter has no orders
const EMPTY_TITLES = {
  [ORDER_FILTER.ACTIVE]: "No active orders",
  [ORDER_FILTER.CLOSED]: "No closed orders yet",
  [ORDER_FILTER.ALL]: "No orders yet",
};

export default function OrdersPage() {
  const [filter, setFilter] = useState(ORDER_FILTER.ACTIVE);

  // Get the orders using orders api
  const orders = useQuery({ queryKey: QUERY_KEYS.ORDERS, queryFn: getOrders });

  // While the data is loading, show the loading message
  if (orders.isPending) {
    return <LoadingMessage />;
  }

  // If the data could not be loaded, show the error message
  if (orders.isLoadingError) {
    return <ErrorMessage title="Couldn't load orders" />;
  }

  // Get the orders that match the selected filter
  const showAll = filter === ORDER_FILTER.ALL;
  const visibleOrders = orders.data.filter(
    (order) => showAll || order.status === filter,
  );

  // Render the orders page
  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader
        heading="Orders"
        description="Newest first. Tap an order to see its bill."
      />
      <OrderFilter orders={orders.data} value={filter} onChange={setFilter} />
      {visibleOrders.length > 0 ? (
        <OrderList orders={visibleOrders} showStatus={showAll} />
      ) : (
        <StatusMessage
          icon={ClipboardList}
          title={EMPTY_TITLES[filter]}
          text="Orders you place show up here."
        />
      )}
    </div>
  );
}
