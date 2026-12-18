import Link from "next/link";
import { cn } from "@/lib/utils";
import HeadingText from "@/components/HeadingText";
import { formatElapsed } from "@/utils/formatElapsed";
import { formatPrice } from "@/utils/formatPrice";
import { sumTotals } from "@/utils/sumTotals";

// One table on the floor. `orders` are its active orders, newest first.
// Renders a link when `href` is given, otherwise a button.
export default function TableTile({
  table,
  orders,
  now,
  href,
  selected = false,
  onClick,
}) {
  const occupied = orders.length > 0;
  const Element = href ? Link : "button";
  const elementProps = href
    ? { href }
    : { type: "button", "aria-pressed": selected };

  return (
    <Element
      {...elementProps}
      onClick={onClick}
      className={cn(
        "flex min-h-24 flex-col justify-between gap-2 rounded-xl border p-3 text-left text-sm transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        occupied
          ? "border-transparent bg-secondary text-secondary-foreground hover:border-primary/50"
          : "border-dashed bg-card hover:border-primary/50 hover:bg-muted",
        selected && "ring-2 ring-primary",
      )}
    >
      <span className="flex w-full items-baseline justify-between gap-2">
        <span className="truncate font-heading text-xl">
          <HeadingText>{table.name}</HeadingText>
        </span>
        {occupied ? (
          <span className="shrink-0 text-xs tabular-nums">
            {formatElapsed(orders.at(-1).created_at, now)}
          </span>
        ) : null}
      </span>
      <span className="flex w-full flex-wrap justify-between gap-x-2">
        <span className={cn(!occupied && "text-muted-foreground")}>
          {occupied ? "Occupied" : "Free"}
        </span>
        {occupied ? (
          <span className="font-medium tabular-nums">
            {formatPrice(sumTotals(orders))}
          </span>
        ) : null}
      </span>
    </Element>
  );
}
