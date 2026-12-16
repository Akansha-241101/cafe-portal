"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import MenuItemForm from "./MenuItemForm";
import PageHeader from "@/components/PageHeader";
import ActionTable from "@/components/crud/ActionTable";
import DeleteDialog from "@/components/crud/DeleteDialog";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { deleteMenuItem, getMenuItems } from "@/services";
import { formatPrice } from "@/utils/formatPrice";

const COLUMNS = [
  { key: "name", label: "Item", render: (row) => row.name },
  {
    key: "category",
    label: "Category",
    className: "hidden sm:table-cell",
    render: (row) => row.category_name,
  },
  {
    key: "price",
    label: "Price",
    className: "text-right tabular-nums",
    render: (row) => formatPrice(row.price),
  },
];

const byCategoryThenName = (a, b) =>
  a.category_name.localeCompare(b.category_name) ||
  a.name.localeCompare(b.name);

export default function MenuPage() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(null); // {} when adding, the row when editing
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
    <div className="space-y-6">
      <PageHeader
        heading="Menu"
        description="Items and prices shown when taking an order."
        actions={
          <Button type="button" size="lg" onClick={() => setEditing({})}>
            <Plus aria-hidden="true" /> Add menu item
          </Button>
        }
      />
      <ActionTable
        columns={COLUMNS}
        list={menu}
        rows={[...(menu.data ?? [])].sort(byCategoryThenName)}
        emptyText="Nothing here yet. Add your first menu item."
        onEdit={setEditing}
        onDelete={setDeleting}
      />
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
