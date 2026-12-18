import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/useCartStore";

// Adds an item to the cart and changes how many. Only "plus" shows until the
// item is in the cart. `item`: { menuItemId, name, unitPrice }
export default function QuantityStepper({ item }) {
  const { items, addItem, setQuantity, removeItem } = useCartStore();

  // How many of this item are in the cart
  const quantity =
    items.find((row) => row.menuItemId === item.menuItemId)?.quantity ?? 0;

  // With one left, the minus button becomes a delete button
  const isLast = quantity === 1;

  return (
    <div className="flex shrink-0 items-center gap-1">
      {quantity > 0 && (
        <>
          <Button
            type="button"
            variant="outline"
            size="icon-lg"
            aria-label={isLast ? `Remove ${item.name}` : `One less ${item.name}`}
            onClick={() =>
              isLast
                ? removeItem(item.menuItemId)
                : setQuantity(item.menuItemId, quantity - 1)
            }
          >
            {isLast ? (
              <Trash2 aria-hidden="true" />
            ) : (
              <Minus aria-hidden="true" />
            )}
          </Button>
          <span
            aria-live="polite"
            className="w-7 text-center font-medium tabular-nums"
          >
            {quantity}
          </span>
        </>
      )}
      <Button
        type="button"
        variant="secondary"
        size="icon-lg"
        aria-label={`Add ${item.name}`}
        onClick={() => addItem(item)}
      >
        <Plus aria-hidden="true" />
      </Button>
    </div>
  );
}
