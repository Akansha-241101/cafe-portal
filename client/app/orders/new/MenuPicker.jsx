"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import StatusMessage from "@/components/StatusMessage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { getMenuItems } from "@/services";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/utils/formatPrice";

export default function MenuPicker() {
  const menu = useQuery({
    queryKey: QUERY_KEYS.MENU_ITEMS,
    queryFn: getMenuItems,
  });
  const cartItems = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const [selected, setSelected] = useState(null);

  if (menu.isLoading) return <StatusMessage text="Loading menu…" />;
  if (menu.error) {
    return (
      <StatusMessage text="Couldn't load the menu." onRetry={menu.refetch} />
    );
  }
  if (menu.data.length === 0) {
    return (
      <StatusMessage
        text="The menu is empty."
        action={
          <Button asChild variant="outline">
            <Link href={ROUTES.MENU}>Add menu items</Link>
          </Button>
        }
      />
    );
  }

  // Only categories that have items; the first one is open by default.
  const categories = [
    ...new Set(menu.data.map((item) => item.category_name)),
  ].sort();
  const category = selected ?? categories[0];
  const items = menu.data.filter((item) => item.category_name === category);
  const quantityOf = (id) =>
    cartItems.find((row) => row.menuItemId === id)?.quantity;

  return (
    <section aria-label="Menu" className="space-y-4">
      <div role="group" aria-label="Category" className="flex flex-wrap gap-2">
        {categories.map((name) => (
          <Button
            key={name}
            type="button"
            size="lg"
            variant={name === category ? "secondary" : "outline"}
            aria-pressed={name === category}
            onClick={() => setSelected(name)}
          >
            {name}
          </Button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {items.map((item) => {
          const quantity = quantityOf(item.id);
          return (
            <button
              key={item.id}
              type="button"
              className="flex min-h-20 flex-col justify-between gap-2 rounded-lg border bg-card p-3 text-left text-sm transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
              onClick={() =>
                addItem({
                  menuItemId: item.id,
                  name: item.name,
                  unitPrice: Number(item.price),
                })
              }
            >
              <span className="font-medium">{item.name}</span>
              <span className="flex w-full items-center justify-between text-muted-foreground">
                {formatPrice(item.price)}
                {quantity ? <Badge>{quantity} added</Badge> : null}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
