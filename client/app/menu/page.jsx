"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, UtensilsCrossed } from "lucide-react";
import { toast } from "sonner";
import MenuItemForm from "./MenuItemForm";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import PageHeader from "@/components/PageHeader";
import StatusMessage from "@/components/StatusMessage";
import DeleteDialog from "@/components/crud/DeleteDialog";
import GroupedRecords from "@/components/crud/GroupedRecords";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { deleteMenuItem, getMenuItems } from "@/services";
import { formatPrice } from "@/utils/formatPrice";

export default function MenuPage() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(null); // no id when adding, the row when editing
  const [deleting, setDeleting] = useState(null);

  const menu = useQuery({
    queryKey: QUERY_KEYS.MENU_ITEMS,
    queryFn: getMenuItems,
  });

  const remove = useMutation({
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
      {menu.isLoading ? <LoadingSkeleton count={6} /> : null}
      {menu.error ? (
        <StatusMessage title="Couldn't load the menu" onRetry={menu.refetch} />
      ) : null}
      {menu.data?.length === 0 ? (
        <StatusMessage
          icon={UtensilsCrossed}
          title="No menu items yet"
          text="Add what you sell, with a price and a category."
        />
      ) : null}
      {menu.data ? (
        <GroupedRecords
          rows={menu.data}
          groupKey="category_name"
          getDetail={(item) => formatPrice(item.price)}
          onAdd={(item) => setEditing({ category_id: item.category_id })}
          onEdit={setEditing}
          onDelete={setDeleting}
        />
      ) : null}
      {editing ? (
        <MenuItemForm item={editing} onClose={() => setEditing(null)} />
      ) : null}
      {deleting ? (
        <DeleteDialog
          name={deleting.name}
          pending={remove.isPending}
          onConfirm={() => remove.mutate(deleting.id)}
          onClose={() => setDeleting(null)}
        />
      ) : null}
    </div>
  );
}
