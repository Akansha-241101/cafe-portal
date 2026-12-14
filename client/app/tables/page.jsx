"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import ConfirmationModal from "@/components/ConfirmationModal";
import PageHeader from "@/components/PageHeader";
import ActionTable from "../components/ActionTable";
import LinkedResourceForm from "../components/LinkedResourceForm";
import { showToast } from "@/lib/showToast";
import {
  getTables, createTable, updateTable, deleteTable, getSeatingAreas,
} from "../../services";

const empty = { name: "", seating_area_id: "" };
const columns = [
  { key: "name", label: "Table", render: (r) => r.name },
  { key: "area", label: "Seating area", render: (r) => r.seating_area_name },
];

export default function TablesPage() {
  const qc = useQueryClient();
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const tables = useQuery({ queryKey: ["tables"], queryFn: getTables });
  const areas = useQuery({ queryKey: ["seating-areas"], queryFn: getSeatingAreas });

  const save = useMutation({
    mutationFn: () => {
      const payload = {
        name: form.name,
        seating_area_id: Number(form.seating_area_id),
      };
      return editingId ? updateTable(editingId, payload) : createTable(payload);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tables"] });
      showToast("success", editingId ? "Updated" : "Added");
      setForm(empty);
      setEditingId(null);
    },
    onError: () => showToast("error", "Save failed"),
  });

  const remove = useMutation({
    mutationFn: deleteTable,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tables"] });
      showToast("success", "Deleted");
      setDeleteId(null);
    },
    onError: () => showToast("error", "Delete failed"),
  });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.seating_area_id) {
      return showToast("error", "Name and seating area are required");
    }
    save.mutate();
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
          editing={Boolean(editingId)}
          onCancel={() => { setEditingId(null); setForm(empty); }}
          pending={save.isPending}
        />
      </form>
      <ActionTable
        columns={columns}
        rows={tables.data ?? []}
        isLoading={tables.isLoading}
        error={tables.error}
        onEdit={(row) => {
          setEditingId(row.id);
          setForm({
            name: row.name,
            seating_area_id: String(row.seating_area_id),
          });
        }}
        onDelete={setDeleteId}
      />
      <ConfirmationModal
        open={deleteId != null}
        onOpenChange={(open) => { if (!open) setDeleteId(null); }}
        title="Delete table?"
        description="This cannot be undone."
        confirmLabel="Delete"
        confirmVariant="destructive"
        loading={remove.isPending}
        onConfirm={() => remove.mutate(deleteId)}
      />
    </div>
  );
}
