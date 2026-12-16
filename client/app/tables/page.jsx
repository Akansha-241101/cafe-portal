"use client";

import { useQuery } from "@tanstack/react-query";
import ConfirmationModal from "@/components/ConfirmationModal";
import PageHeader from "@/components/PageHeader";
import ActionTable from "@/components/crud/ActionTable";
import LinkedResourceForm from "@/components/crud/LinkedResourceForm";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { useResourceCrud } from "@/hooks/useResourceCrud";
import { showToast } from "@/utils/showToast";
import {
  getTables, createTable, updateTable, deleteTable, getSeatingAreas,
} from "@/services";

const EMPTY_FORM = { name: "", seating_area_id: "" };
const COLUMNS = [
  { key: "name", label: "Table", render: (r) => r.name },
  { key: "area", label: "Seating area", render: (r) => r.seating_area_name },
];

export default function TablesPage() {
  const crud = useResourceCrud({
    queryKey: QUERY_KEYS.TABLES,
    emptyForm: EMPTY_FORM,
    listFn: getTables,
    createFn: createTable,
    updateFn: updateTable,
    deleteFn: deleteTable,
  });
  const areas = useQuery({ queryKey: QUERY_KEYS.SEATING_AREAS, queryFn: getSeatingAreas });
  const { form, setForm, save, remove } = crud;

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.seating_area_id) {
      return showToast("error", "Name and seating area are required");
    }
    save.mutate({
      name: form.name,
      seating_area_id: Number(form.seating_area_id),
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader heading="Tables" description="Assign tables to seating areas." />
      <form id="table-form" onSubmit={onSubmit}>
        <LinkedResourceForm
          formId="table-form"
          nameLabel="Name"
          nameValue={form.name}
          onNameChange={(e) => setForm({ ...form, name: e.target.value })}
          selectLabel="Seating area"
          selectPlaceholder="Select seating area"
          selectValue={form.seating_area_id}
          onSelectChange={(v) => setForm({ ...form, seating_area_id: v })}
          options={areas.data ?? []}
          editing={Boolean(crud.editingId)}
          onCancel={crud.resetForm}
          pending={save.isPending}
        />
      </form>
      <ActionTable
        columns={COLUMNS}
        rows={crud.list.data ?? []}
        isLoading={crud.list.isLoading}
        error={crud.list.error}
        onEdit={(row) =>
          crud.startEdit(row.id, {
            name: row.name,
            seating_area_id: String(row.seating_area_id),
          })
        }
        onDelete={crud.setDeleteId}
      />
      <ConfirmationModal
        open={crud.deleteId != null}
        onOpenChange={(open) => { if (!open) crud.setDeleteId(null); }}
        title="Delete table?"
        description="This cannot be undone."
        confirmLabel="Delete"
        confirmVariant="destructive"
        loading={remove.isPending}
        onConfirm={() => remove.mutate(crud.deleteId)}
      />
    </div>
  );
}
