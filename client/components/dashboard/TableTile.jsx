import Link from "next/link";
import HeadingText from "@/components/shared/HeadingText";
import { ROUTES } from "@/constants/routes";
import { useCartStore } from "@/store/useCartStore";
import { formatElapsed } from "@/utils/formatElapsed";
import { formatPrice } from "@/utils/formatPrice";
import { sumTotals } from "@/utils/sumTotals";

// One table on the dashboard. `orders` are its active orders, newest first.
// Free: starts an order for it. Occupied: opens its newest bill.
export default function TableTile({ table, orders, now }) {
  const setTableId = useCartStore((state) => state.setTableId);

  // Free table
  if (orders.length === 0) {
    return (
      <Link
        href={ROUTES.ORDER_NEW}
        onClick={() => setTableId(table.id)}
        className="flex min-h-24 flex-col justify-between gap-2 rounded-xl border border-dashed bg-card p-3 text-left text-sm transition-colors outline-none hover:border-primary/50 hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <span className="truncate font-heading text-xl">
          <HeadingText>{table.name}</HeadingText>
        </span>
        <span className="text-muted-foreground">Free</span>
      </Link>
    );
  }

  // Occupied table, with its waiting time and total
  return (
    <Link
      href={ROUTES.ORDER_BILL(orders[0].id)}
      className="flex min-h-24 flex-col justify-between gap-2 rounded-xl border border-transparent bg-secondary p-3 text-left text-sm text-secondary-foreground transition-colors outline-none hover:border-primary/50 focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <span className="flex w-full items-baseline justify-between gap-2">
        <span className="truncate font-heading text-xl">
          <HeadingText>{table.name}</HeadingText>
        </span>
        <span className="shrink-0 text-xs tabular-nums">
          {formatElapsed(orders.at(-1).created_at, now)}
        </span>
      </span>
      <span className="flex w-full flex-wrap justify-between gap-x-2">
        <span>Occupied</span>
        <span className="font-medium tabular-nums">
          {formatPrice(sumTotals(orders))}
        </span>
      </span>
    </Link>
  );
}
