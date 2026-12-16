"use client";

import { useQuery } from "@tanstack/react-query";
import ConfirmationModal from "@/components/ConfirmationModal";
import PageHeader from "@/components/PageHeader";
import ActionTable from "@/components/crud/ActionTable";
import LinkedResourceForm from "@/components/crud/LinkedResourceForm";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { useResourceCrud } from "@/hooks/useResourceCrud";
import { formatPrice } from "@/utils/formatPrice";
import { showToast } from "@/utils/showToast";
import {
  getMenuItems, createMenuItem, updateMenuItem, deleteMenuItem, getCategories,
} from "@/services";

const EMPTY_FORM = { name: "", price: "", category_id: "" };
const COLUMNS = [
  { key: "name", label: "Item", render: (r) => r.name },
  { key: "category", label: "Category", render: (r) => r.category_name },
  { key: "price", label: "Price", render: (r) => formatPrice(r.price) },
];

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
  const { form, setForm, save, remove } = crud;

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price || !form.category_id) {
      return showToast("error", "Name, price, and category are required");
    }
    save.mutate({
      name: form.name,
      price: Number(form.price),
      category_id: Number(form.category_id),
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader heading="Menu" description="Manage menu items and prices." />
      <form id="menu-form" onSubmit={onSubmit}>
        <LinkedResourceForm
          formId="menu-form"
          nameLabel="Name"
          nameValue={form.name}
          onNameChange={(e) => setForm({ ...form, name: e.target.value })}
          selectLabel="Category"
          selectPlaceholder="Select category"
          selectValue={form.category_id}
          onSelectChange={(v) => setForm({ ...form, category_id: v })}
          options={categories.data ?? []}
          editing={Boolean(crud.editingId)}
          onCancel={crud.resetForm}
          pending={save.isPending}
        >
          <div className="space-y-2">
            <Label htmlFor="item-price">Price</Label>
            <Input
              id="item-price"
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
            />
          </div>
        </LinkedResourceForm>
      </form>
      <ActionTable
        columns={COLUMNS}
        rows={crud.list.data ?? []}
        isLoading={crud.list.isLoading}
        error={crud.list.error}
        onEdit={(row) =>
          crud.startEdit(row.id, {
            name: row.name,
            price: String(row.price),
            category_id: String(row.category_id),
          })
        }
        onDelete={crud.setDeleteId}
      />
      <ConfirmationModal
        open={crud.deleteId != null}
        onOpenChange={(open) => { if (!open) crud.setDeleteId(null); }}
        title="Delete menu item?"
        description="This cannot be undone."
        confirmLabel="Delete"
        confirmVariant="destructive"
        loading={remove.isPending}
        onConfirm={() => remove.mutate(crud.deleteId)}
      />
    </div>
  );
}
