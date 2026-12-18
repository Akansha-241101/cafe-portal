import { formatPrice } from "@/utils/formatPrice";
import { sumTotals } from "@/utils/sumTotals";

// The three numbers a waiter checks first.
export default function DashboardStats({ tables, openOrders }) {
  const occupied = new Set(openOrders.map((order) => order.table_id)).size;
  const stats = [
    { label: "Free tables", value: tables.length - occupied },
    { label: "Open orders", value: openOrders.length },
    { label: "To collect", value: formatPrice(sumTotals(openOrders)) },
  ];

  return (
    <dl className="grid grid-cols-[1fr_1fr_auto] divide-x rounded-xl border bg-card sm:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse px-3 py-3 sm:px-4">
          <dt className="text-xs whitespace-nowrap text-muted-foreground sm:text-sm">{stat.label}</dt>
          <dd className="font-heading text-lg tabular-nums min-[375px]:text-2xl sm:text-3xl">
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
