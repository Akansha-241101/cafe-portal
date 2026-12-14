"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import ConfirmationModal from "@/components/ConfirmationModal";
import PageHeader from "@/components/PageHeader";
import ActionTable from "../components/ActionTable";
import LinkedResourceForm from "../components/LinkedResourceForm";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { showToast } from "@/lib/showToast";
import {
  getMenuItems, createMenuItem, updateMenuItem, deleteMenuItem, getCategories,
} from "../../services";

const empty = { name: "", price: "", category_id: "" };
const columns = [
  { key: "name", label: "Item", render: (r) => r.name },
  { key: "category", label: "Category", render: (r) => r.category_name },
  { key: "price", label: "Price", render: (r) => `₹${r.price}` },
];

export default function MenuPage() {
  const qc = useQueryClient();
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const items = useQuery({ queryKey: ["menu-items"], queryFn: getMenuItems });
  const categories = useQuery({ queryKey: ["categories"], queryFn: getCategories });

  const save = useMutation({
    mutationFn: () => {
      const payload = {
        name: form.name,
        price: Number(form.price),
        category_id: Number(form.category_id),
      };
      return editingId ? updateMenuItem(editingId, payload) : createMenuItem(payload);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["menu-items"] });
      showToast("success", editingId ? "Updated" : "Added");
      setForm(empty);
      setEditingId(null);
    },
    onError: () => showToast("error", "Save failed"),
  });

  const remove = useMutation({
    mutationFn: deleteMenuItem,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["menu-items"] });
      showToast("success", "Deleted");
      setDeleteId(null);
    },
    onError: () => showToast("error", "Delete failed"),
  });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price || !form.category_id) {
      return showToast("error", "Name, price, and category are required");
    }
    save.mutate();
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
          editing={Boolean(editingId)}
          onCancel={() => { setEditingId(null); setForm(empty); }}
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
        columns={columns}
        rows={items.data ?? []}
        isLoading={items.isLoading}
        error={items.error}
        onEdit={(row) => {
          setEditingId(row.id);
          setForm({ name: row.name, price: String(row.price), category_id: String(row.category_id) });
        }}
        onDelete={setDeleteId}
      />
      <ConfirmationModal
        open={deleteId != null}
        onOpenChange={(open) => { if (!open) setDeleteId(null); }}
        title="Delete menu item?"
        description="This cannot be undone."
        confirmLabel="Delete"
        confirmVariant="destructive"
        loading={remove.isPending}
        onConfirm={() => remove.mutate(deleteId)}
      />
    </div>
  );
}
