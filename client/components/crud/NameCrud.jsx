"use client";

import ConfirmationModal from "@/components/ConfirmationModal";
import PageHeader from "@/components/PageHeader";
import ActionTable from "./ActionTable";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useResourceCrud } from "@/hooks/useResourceCrud";
import { showToast } from "@/utils/showToast";

const EMPTY_FORM = { name: "" };
const COLUMNS = [{ key: "name", label: "Name", render: (row) => row.name }];

// Full CRUD screen for resources that only have a `name` (categories, seating areas).
export default function NameCrud({
  title, description, queryKey, listFn, createFn, updateFn, deleteFn,
}) {
  const crud = useResourceCrud({
    queryKey, emptyForm: EMPTY_FORM, listFn, createFn, updateFn, deleteFn,
  });
  const { form, editingId, save, remove } = crud;

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return showToast("error", "Name is required");
    save.mutate({ name: form.name });
  };

  return (
    <div className="space-y-6">
      <PageHeader heading={title} description={description} />
      <Card className="max-w-xl">
        <CardContent className="pt-6">
          <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="w-full max-w-sm space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                placeholder="Enter name"
                value={form.name}
                onChange={(e) => crud.setForm({ name: e.target.value })}
              />
            </div>
            <div className="flex gap-2">
              <Button type="submit" disabled={save.isPending}>{editingId ? "Update" : "Add"}</Button>
              {editingId ? (
                <Button type="button" variant="outline" onClick={crud.resetForm}>Cancel</Button>
              ) : null}
            </div>
          </form>
        </CardContent>
      </Card>
      <ActionTable
        columns={COLUMNS}
        rows={crud.list.data ?? []}
        isLoading={crud.list.isLoading}
        error={crud.list.error}
        onEdit={(row) => crud.startEdit(row.id, { name: row.name })}
        onDelete={crud.setDeleteId}
      />
      <ConfirmationModal
        open={crud.deleteId != null}
        onOpenChange={(open) => { if (!open) crud.setDeleteId(null); }}
        title="Delete item?"
        description="This cannot be undone."
        confirmLabel="Delete"
        confirmVariant="destructive"
        loading={remove.isPending}
        onConfirm={() => remove.mutate(crud.deleteId)}
      />
    </div>
  );
}
