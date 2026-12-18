import QuantityStepper from "@/components/new-order/QuantityStepper";
import { formatPrice } from "@/utils/formatPrice";

export default function MenuItemCard({ item }) {
  return (
    <li className="flex min-h-16 items-center justify-between gap-3 rounded-xl border bg-card py-2 pr-2 pl-4 text-sm">
      <div className="min-w-0">
        <p className="font-medium">{item.name}</p>
        <p className="text-muted-foreground tabular-nums">
          {formatPrice(item.price)}
        </p>
      </div>
      <QuantityStepper
        item={{
          menuItemId: item.id,
          name: item.name,
          unitPrice: Number(item.price),
        }}
      />
    </li>
  );
}
