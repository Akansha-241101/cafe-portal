import { Armchair, ClipboardList, LayoutGrid, Wallet } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import { ORDER_STATUS } from "@/constants/orderStatus";
import { formatPrice } from "@/utils/formatPrice";
import { pluralize } from "@/utils/pluralize";
import { sumTotals } from "@/utils/sumTotals";

// The four numbers a waiter checks first. Revenue counts closed bills.
export default function DashboardStats({ tables, orders }) {
  // Get the active orders
  const activeOrders = orders.filter(
    (order) => order.status === ORDER_STATUS.ACTIVE,
  );

  // Get the closed orders
  const closedOrders = orders.filter(
    (order) => order.status === ORDER_STATUS.CLOSED,
  );

  // A table is occupied when it has an active order
  const occupiedTables = tables.filter((table) =>
    activeOrders.some((order) => order.table_id === table.id),
  );

  return (
    <dl className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      <StatCard
        label="Total tables"
        value={tables.length}
        caption="On the floor"
        icon={LayoutGrid}
      />
      <StatCard
        label="Free tables"
        value={tables.length - occupiedTables.length}
        caption={`${occupiedTables.length} occupied out of ${tables.length}`}
        icon={Armchair}
      />
      <StatCard
        label="Active orders"
        value={activeOrders.length}
        caption={`${formatPrice(sumTotals(activeOrders))} to collect`}
        icon={ClipboardList}
      />
      <StatCard
        label="Revenue"
        value={formatPrice(sumTotals(closedOrders))}
        caption={`From ${pluralize(closedOrders.length, "closed bill")}`}
        icon={Wallet}
      />
    </dl>
  );
}
