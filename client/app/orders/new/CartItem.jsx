import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/utils/formatPrice";

export default function CartItem({ item }) {
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const decrease = () => {
    if (item.quantity === 1) return removeItem(item.menuItemId);
    setQuantity(item.menuItemId, item.quantity - 1);
  };

  return (
    <li className="space-y-2 py-3">
      <div className="flex justify-between gap-3">
        <span className="font-medium">{item.name}</span>
        <span className="tabular-nums">
          {formatPrice(item.unitPrice * item.quantity)}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          aria-label={`Remove one ${item.name}`}
          onClick={decrease}
        >
          <Minus aria-hidden="true" />
        </Button>
        <span className="w-6 text-center tabular-nums">{item.quantity}</span>
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          aria-label={`Add one ${item.name}`}
          onClick={() => setQuantity(item.menuItemId, item.quantity + 1)}
        >
          <Plus aria-hidden="true" />
        </Button>
      </div>
    </li>
  );
}
