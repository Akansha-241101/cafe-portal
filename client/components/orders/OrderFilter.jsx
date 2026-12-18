import FilterChips from "@/components/shared/FilterChips";
import { ORDER_FILTER } from "@/constants/orderStatus";

export default function OrderFilter({ orders, value, onChange }) {
  // Get the active orders
  const activeOrders = orders.filter(
    (order) => order.status === ORDER_FILTER.ACTIVE,
  );

  // Get the closed orders
  const closedOrders = orders.filter(
    (order) => order.status === ORDER_FILTER.CLOSED,
  );

  return (
    <FilterChips
      label="Order status"
      options={[
        {
          value: ORDER_FILTER.ACTIVE,
          label: "Active",
          count: activeOrders.length,
        },
        {
          value: ORDER_FILTER.CLOSED,
          label: "Closed",
          count: closedOrders.length,
        },
        { value: ORDER_FILTER.ALL, label: "All", count: orders.length },
      ]}
      value={value}
      onChange={onChange}
    />
  );
}
