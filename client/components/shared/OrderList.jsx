import Link from "next/link";
import { ChevronRight } from "lucide-react";
import HeadingText from "@/components/shared/HeadingText";
import StatusBadge from "@/components/shared/StatusBadge";
import { ROUTES } from "@/constants/routes";
import { formatPrice } from "@/utils/formatPrice";
import { formatTime } from "@/utils/formatTime";

// Orders as rows; the whole row opens the bill. Pass `showStatus` when the
// list mixes active and closed orders.
export default function OrderList({ orders, showStatus = false }) {
  return (
    <ul className="divide-y overflow-hidden rounded-xl border bg-card">
      {orders.map((order) => (
        <li key={order.id}>
          <Link
            href={ROUTES.ORDER_BILL(order.id)}
            className="flex min-h-16 items-center gap-3 px-4 py-3 text-sm transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
          >
            <span className="min-w-0 flex-1">
              <span className="block truncate font-heading text-lg leading-tight">
                <HeadingText>{order.table_name}</HeadingText>
              </span>
              <span className="text-muted-foreground">
                #{order.id} · {formatTime(order.created_at)}
              </span>
            </span>
            <span className="flex flex-col items-end gap-1 sm:flex-row-reverse sm:items-center sm:gap-4">
              <span className="font-medium tabular-nums sm:min-w-24 sm:text-right">
                {formatPrice(order.total)}
              </span>
              {showStatus && <StatusBadge status={order.status} />}
            </span>
            <ChevronRight
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
