import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";

// Tables grouped by seating area. A free table starts a new order for it;
// an occupied one opens the bill of its newest open order.
export default function TableGrid({ tables, openOrders }) {
  const setTableId = useCartStore((state) => state.setTableId);
  const areas = [...new Set(tables.map((table) => table.seating_area_name))];

  return (
    <div className="space-y-6">
      {areas.map((area) => (
        <section key={area} aria-label={area} className="space-y-3">
          <h2 className="text-sm font-medium text-muted-foreground">{area}</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {tables
              .filter((table) => table.seating_area_name === area)
              .map((table) => {
                // Orders arrive newest first, so find() returns the newest.
                const order = openOrders.find(
                  (row) => row.table_id === table.id,
                );
                return (
                  <Link
                    key={table.id}
                    href={
                      order ? ROUTES.ORDER_BILL(order.id) : ROUTES.ORDER_NEW
                    }
                    onClick={order ? undefined : () => setTableId(table.id)}
                    className={cn(
                      "flex min-h-20 flex-col justify-between gap-2 rounded-lg border p-3 text-sm transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                      order
                        ? "border-primary/40 bg-secondary text-secondary-foreground"
                        : "bg-card hover:bg-muted",
                    )}
                  >
                    <span className="text-base font-semibold">
                      {table.name}
                    </span>
                    <span className={cn(!order && "text-muted-foreground")}>
                      {order ? "Occupied" : "Free"}
                    </span>
                  </Link>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}
