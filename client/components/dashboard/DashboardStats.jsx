import { Armchair, ClipboardList, LayoutGrid, Wallet } from "lucide-react";
import StatCard from "./StatCard";
import { formatPrice } from "@/utils/formatPrice";
import { sumTotals } from "@/utils/sumTotals";
import { ORDER_STATUS } from "@/constants/orderStatus";

// The four numbers a waiter checks first. Revenue counts closed bills.
export default function DashboardStats({ tables, orders }) {
  const activeOrders = orders.filter(
    (order) => order.status === ORDER_STATUS.ACTIVE,
  );
  const closedOrders = orders.filter(
    (order) => order.status === ORDER_STATUS.CLOSED,
  );
  const occupied = new Set(activeOrders.map((order) => order.table_id)).size;

  const stats = [
    {
      label: "Total tables",
      value: tables.length,
      caption: "On the floor",
      icon: LayoutGrid,
    },
    {
      label: "Free tables",
      value: tables.length - occupied,
      caption: `${occupied} occupied out of ${tables.length}`,
      icon: Armchair,
    },
    {
      label: "Active orders",
      value: activeOrders.length,
      caption: `${formatPrice(sumTotals(activeOrders))} to collect`,
      icon: ClipboardList,
    },
    {
      label: "Revenue",
      value: formatPrice(sumTotals(closedOrders)),
      caption: `From ${closedOrders.length} closed ${closedOrders.length === 1 ? "bill" : "bills"}`,
      icon: Wallet,
    },
  ];

  return (
    <dl className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </dl>
  );
}
