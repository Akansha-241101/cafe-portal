"use client";

import { useQuery } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ActionTable from "@/components/crud/ActionTable";
import DeleteDialog from "@/components/crud/DeleteDialog";
import LinkedResourceForm from "@/components/crud/LinkedResourceForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { useResourceCrud } from "@/hooks/useResourceCrud";
import { formatPrice } from "@/utils/formatPrice";
import { showToast } from "@/utils/showToast";
import {
  getMenuItems, createMenuItem, updateMenuItem, deleteMenuItem, getCategories,
} from "@/services";

const EMPTY_FORM = { name: "", price: "", category_id: "" };
const COLUMNS = [
  { key: "name", label: "Item", render: (r) => r.name },
  { key: "category", label: "Category", className: "hidden sm:table-cell", render: (r) => r.category_name },
  { key: "price", label: "Price", className: "text-right tabular-nums", render: (r) => formatPrice(r.price) },
];

const byCategoryThenName = (a, b) =>
  a.category_name.localeCompare(b.category_name) || a.name.localeCompare(b.name);

export default function MenuPage() {
  const crud = useResourceCrud({
    queryKey: QUERY_KEYS.MENU_ITEMS,
    emptyForm: EMPTY_FORM,
    listFn: getMenuItems,
    createFn: createMenuItem,
    updateFn: updateMenuItem,
    deleteFn: deleteMenuItem,
  });
  const categories = useQuery({ queryKey: QUERY_KEYS.CATEGORIES, queryFn: getCategories });
  const { form, setForm } = crud;

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price || !form.category_id) {
      return showToast("error", "Name, price and category are required");
    }
    crud.save.mutate({
      name: form.name,
      price: Number(form.price),
      category_id: Number(form.category_id),
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        heading="Menu"
        description="Items and prices shown when taking an order."
        actions={
          <Button type="button" size="lg" onClick={crud.startAdd}>
            <Plus aria-hidden="true" /> Add menu item
          </Button>
        }
      />
      <ActionTable
        columns={COLUMNS}
        list={crud.list}
        rows={[...(crud.list.data ?? [])].sort(byCategoryThenName)}
        emptyText="Nothing here yet. Add your first menu item."
        onEdit={(row) =>
          crud.startEdit(row.id, {
            name: row.name,
            price: String(row.price),
            category_id: String(row.category_id),
          })
        }
        onDelete={crud.startDelete}
      />
      <LinkedResourceForm
        crud={crud}
        itemLabel="menu item"
        parentKey="category_id"
        parentLabel="Category"
        parentHref={ROUTES.CATEGORIES}
        parents={categories}
        onSubmit={onSubmit}
      >
        <div className="space-y-2">
          <Label htmlFor="price">Price (₹)</Label>
          <Input
            id="price"
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
        </div>
      </LinkedResourceForm>
      <DeleteDialog crud={crud} />
    </div>
  );
}
