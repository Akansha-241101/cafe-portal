"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, UtensilsCrossed } from "lucide-react";
import { toast } from "sonner";
import MenuCategory from "@/components/menu/MenuCategory";
import MenuItemForm from "@/components/menu/MenuItemForm";
import DeleteDialog from "@/components/shared/DeleteDialog";
import ErrorMessage from "@/components/shared/ErrorMessage";
import LoadingMessage from "@/components/shared/LoadingMessage";
import PageHeader from "@/components/shared/PageHeader";
import StatusMessage from "@/components/shared/StatusMessage";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { deleteMenuItem, getMenuItems } from "@/services";

export default function MenuPage() {
  const queryClient = useQueryClient();

  // The open dialogs, null when closed
  const [editing, setEditing] = useState(null); // no id when adding, the item when editing
  const [deleting, setDeleting] = useState(null);

  // Get the menu items using menu items api
  const menuItems = useQuery({
    queryKey: QUERY_KEYS.MENU_ITEMS,
    queryFn: getMenuItems,
  });

  // Delete the menu item, then refresh the list and close the dialog
  const deleteMutation = useMutation({
    mutationFn: deleteMenuItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.MENU_ITEMS });
      toast.success("Menu item deleted");
      setDeleting(null);
    },
    onError: (error) =>
      toast.error(
        error.response?.data?.error ?? "Couldn't delete the menu item",
      ),
  });

  // While the data is loading, show the loading message
  if (menuItems.isPending) {
    return <LoadingMessage />;
  }

  // If the data could not be loaded, show the error message
  if (menuItems.isLoadingError) {
    return <ErrorMessage title="Couldn't load the menu" />;
  }

  // Group the menu items by category name
  const itemsByCategory = Object.groupBy(
    menuItems.data,
    (item) => item.category_name,
  );

  // Render the menu page
  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader
        heading="Menu"
        description="Items and prices shown when taking an order."
        actions={
          <Button type="button" size="lg" onClick={() => setEditing({})}>
            <Plus aria-hidden="true" /> Add menu item
          </Button>
        }
      />
      {menuItems.data.length === 0 && (
        <StatusMessage
          icon={UtensilsCrossed}
          title="No menu items yet"
          text="Add what you sell, with a price and a category."
        />
      )}
      {Object.entries(itemsByCategory).map(([categoryName, items]) => (
        <MenuCategory
          key={categoryName}
          name={categoryName}
          items={items}
          onAdd={() => setEditing({ category_id: items[0].category_id })}
          onEdit={setEditing}
          onDelete={setDeleting}
        />
      ))}
      {editing && (
        <MenuItemForm item={editing} onClose={() => setEditing(null)} />
      )}
      {deleting && (
        <DeleteDialog
          name={deleting.name}
          pending={deleteMutation.isPending}
          onConfirm={() => deleteMutation.mutate(deleting.id)}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}
