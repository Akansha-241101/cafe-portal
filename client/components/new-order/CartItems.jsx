import QuantityStepper from "@/components/new-order/QuantityStepper";
import { formatPrice } from "@/utils/formatPrice";

export default function CartItems({ items }) {
  // If nothing is added yet, say so
  if (items.length === 0) {
    return (
      <p className="border-t px-4 py-10 text-center text-muted-foreground">
        Items you add from the menu show up here.
      </p>
    );
  }

  return (
    <ul className="min-h-0 flex-1 divide-y overflow-y-auto border-t px-4">
      {items.map((item) => (
        <li
          key={item.menuItemId}
          className="flex items-center justify-between gap-3 py-3"
        >
          <div className="min-w-0">
            <p className="font-medium">{item.name}</p>
            <p className="text-muted-foreground tabular-nums">
              {formatPrice(item.unitPrice * item.quantity)}
            </p>
          </div>
          <QuantityStepper item={item} />
        </li>
      ))}
    </ul>
  );
}
