"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { UtensilsCrossed } from "lucide-react";
import FilterChips from "@/components/FilterChips";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import Section from "@/components/Section";
import StatusMessage from "@/components/StatusMessage";
import QuantityStepper from "@/components/orders/QuantityStepper";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { getMenuItems } from "@/services";
import { formatPrice } from "@/utils/formatPrice";

const ALL = "All";

export default function MenuPicker() {
  const [selected, setSelected] = useState(ALL);
  const menu = useQuery({
    queryKey: QUERY_KEYS.MENU_ITEMS,
    queryFn: getMenuItems,
  });

  if (menu.isLoading) {
    return <LoadingSkeleton count={10} className="sm:grid-cols-2" />;
  }
  if (!menu.data) {
    return (
      <StatusMessage title="Couldn't load the menu" onRetry={menu.refetch} />
    );
  }
  if (menu.data.length === 0) {
    return (
      <StatusMessage
        icon={UtensilsCrossed}
        title="The menu is empty"
        text="Add what you sell before taking an order."
        action={
          <Button asChild size="lg">
            <Link href={ROUTES.MENU}>Add menu items</Link>
          </Button>
        }
      />
    );
  }

  // Only categories that have items.
  const groups = Object.entries(
    Object.groupBy(menu.data, (item) => item.category_name),
  );
  const options = [ALL, ...groups.map(([name]) => name)];
  const visible = groups.filter(
    ([name]) => selected === ALL || name === selected,
  );

  return (
    <div className="min-w-0 space-y-4">
      <div className="sticky top-14 z-10 bg-background py-2 md:top-0">
        <FilterChips
          label="Menu category"
          options={options.map((name) => ({ value: name, label: name }))}
          value={selected}
          onChange={setSelected}
        />
      </div>
      {visible.map(([name, items]) => (
        <Section key={name} title={name}>
          <ul className="grid gap-2 sm:grid-cols-2">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex min-h-16 items-center justify-between gap-3 rounded-xl border bg-card py-2 pr-2 pl-4 text-sm"
              >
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
            ))}
          </ul>
        </Section>
      ))}
    </div>
  );
}
