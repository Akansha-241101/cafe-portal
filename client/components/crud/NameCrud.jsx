"use client";

import { Plus } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ActionTable from "./ActionTable";
import DeleteDialog from "./DeleteDialog";
import FormDialog from "./FormDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useResourceCrud } from "@/hooks/useResourceCrud";
import { showToast } from "@/utils/showToast";

const EMPTY_FORM = { name: "" };
const COLUMNS = [{ key: "name", label: "Name", render: (row) => row.name }];

// Full CRUD screen for resources that only have a `name` (categories, seating areas).
export default function NameCrud({
  title, description, itemLabel, queryKey, listFn, createFn, updateFn, deleteFn,
}) {
  const crud = useResourceCrud({
    queryKey, emptyForm: EMPTY_FORM, listFn, createFn, updateFn, deleteFn,
  });
  const { form, isEditing, save } = crud;

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return showToast("error", "Name is required");
    save.mutate({ name: form.name });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        heading={title}
        description={description}
        actions={
          <Button type="button" size="lg" onClick={crud.startAdd}>
            <Plus aria-hidden="true" /> Add {itemLabel}
          </Button>
        }
      />
      <ActionTable
        columns={COLUMNS}
        list={crud.list}
        emptyText={`Nothing here yet. Add your first ${itemLabel}.`}
        onEdit={(row) => crud.startEdit(row.id, { name: row.name })}
        onDelete={crud.startDelete}
      />
      <FormDialog
        open={crud.formOpen}
        onOpenChange={crud.setFormOpen}
        title={`${isEditing ? "Edit" : "Add"} ${itemLabel}`}
        submitLabel={isEditing ? "Save" : "Add"}
        pending={save.isPending}
        onSubmit={onSubmit}
      >
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" value={form.name} onChange={(e) => crud.setForm({ name: e.target.value })} />
        </div>
      </FormDialog>
      <DeleteDialog crud={crud} />
    </div>
  );
}
