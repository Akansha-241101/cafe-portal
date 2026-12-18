import HeadingText from "@/components/shared/HeadingText";
import { cn } from "@/lib/utils";
import { formatElapsed } from "@/utils/formatElapsed";
import { formatPrice } from "@/utils/formatPrice";
import { sumTotals } from "@/utils/sumTotals";

// One table in the picker. `orders` are its active orders, newest first.
// Same look as dashboard/TableTile; when one changes, check the other.
export default function TablePickerTile({
  table,
  orders,
  now,
  selected,
  onPick,
}) {
  // Free table
  if (orders.length === 0) {
    return (
      <button
        type="button"
        aria-pressed={selected}
        onClick={onPick}
        className={cn(
          "flex min-h-24 flex-col justify-between gap-2 rounded-xl border border-dashed bg-card p-3 text-left text-sm transition-colors outline-none hover:border-primary/50 hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50",
          selected && "ring-2 ring-primary",
        )}
      >
        <span className="w-full truncate font-heading text-xl">
          <HeadingText>{table.name}</HeadingText>
        </span>
        <span className="text-muted-foreground">Free</span>
      </button>
    );
  }

  // Occupied table, with its waiting time and total
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onPick}
      className={cn(
        "flex min-h-24 flex-col justify-between gap-2 rounded-xl border border-transparent bg-secondary p-3 text-left text-sm text-secondary-foreground transition-colors outline-none hover:border-primary/50 focus-visible:ring-3 focus-visible:ring-ring/50",
        selected && "ring-2 ring-primary",
      )}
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
    </button>
  );
}
