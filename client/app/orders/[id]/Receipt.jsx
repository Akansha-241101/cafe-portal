import { BRAND } from "@/brand_manifest";
import StatusBadge from "@/components/orders/StatusBadge";
import { formatPrice } from "@/utils/formatPrice";
import { formatTime } from "@/utils/formatTime";

// The bill, laid out like the paper receipt a guest would get.
export default function Receipt({ order, items, total }) {
  return (
    <div className="receipt-outline">
      <article
        aria-label={`Bill for ${order.table_name}`}
        className="receipt-edge rounded-t-xl bg-card px-6 pt-6 pb-10 font-mono text-sm"
      >
        <header className="flex flex-col items-center gap-2 border-b border-dashed pb-5 text-center">
          <p className="font-heading text-lg">{BRAND.name}</p>
          <p className="text-muted-foreground">
            {order.table_name} · Order #{order.id}
            <br />
            {formatTime(order.created_at)}
          </p>
          <StatusBadge status={order.status} />
        </header>
        <ul className="space-y-3 border-b border-dashed py-5">
          {items.map((row) => (
            <li key={row.id} className="flex justify-between gap-4">
              <div className="min-w-0">
                <p>{row.name}</p>
                <p className="text-muted-foreground">
                  {row.quantity} × {formatPrice(row.unit_price)}
                </p>
              </div>
              <p className="tabular-nums">{formatPrice(row.line_total)}</p>
            </li>
          ))}
        </ul>
        <p className="flex justify-between pt-5 text-xl font-semibold">
          <span>Total</span>
          <span className="tabular-nums">{formatPrice(total)}</span>
        </p>
      </article>
    </div>
  );
}
