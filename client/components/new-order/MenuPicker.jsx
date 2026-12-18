"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { UtensilsCrossed } from "lucide-react";
import MenuItemCard from "@/components/new-order/MenuItemCard";
import ErrorMessage from "@/components/shared/ErrorMessage";
import FilterChips from "@/components/shared/FilterChips";
import LoadingMessage from "@/components/shared/LoadingMessage";
import Section from "@/components/shared/Section";
import StatusMessage from "@/components/shared/StatusMessage";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { getMenuItems } from "@/services";

const ALL = "All";

// The menu, filtered by category, where items are added to the order.
export default function MenuPicker() {
  const [selected, setSelected] = useState(ALL);

  // Get the menu items using menu items api
  const menuItems = useQuery({
    queryKey: QUERY_KEYS.MENU_ITEMS,
    queryFn: getMenuItems,
  });

  // While the data is loading, show the loading message
  if (menuItems.isPending) {
    return <LoadingMessage />;
  }

  // If the data could not be loaded, show the error message
  if (menuItems.isLoadingError) {
    return <ErrorMessage title="Couldn't load the menu" />;
  }

  // If the menu is empty, link to the menu page
  if (menuItems.data.length === 0) {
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

  // Group the menu items by category name
  const itemsByCategory = Object.groupBy(
    menuItems.data,
    (item) => item.category_name,
  );
  const categoryNames = Object.keys(itemsByCategory);

  // Get the categories that match the selected filter
  const visibleNames = categoryNames.filter(
    (name) => selected === ALL || name === selected,
  );

  return (
    <div className="min-w-0 space-y-4">
      <div className="sticky top-14 z-10 bg-background py-2 md:top-0">
        <FilterChips
          label="Menu category"
          options={[ALL, ...categoryNames].map((name) => ({
            value: name,
            label: name,
          }))}
          value={selected}
          onChange={setSelected}
        />
      </div>
      {visibleNames.map((name) => (
        <Section key={name} title={name}>
          <ul className="grid gap-2 sm:grid-cols-2">
            {itemsByCategory[name].map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </ul>
        </Section>
      ))}
    </div>
  );
}
