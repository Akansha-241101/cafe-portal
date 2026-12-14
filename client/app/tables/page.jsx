"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import ResourceRow from "../components/ResourceRow";
import {
  getTables,
  createTable,
  updateTable,
  deleteTable,
  getSeatingAreas,
} from "../../services";

const empty = { name: "", seating_area_id: "" };

export default function TablesPage() {
  const qc = useQueryClient();
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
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
      setMessage(editingId ? "Updated" : "Added");
      setForm(empty);
      setEditingId(null);
    },
    onError: () => setMessage("Save failed"),
  });

  const remove = useMutation({
    mutationFn: deleteTable,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tables"] });
      setMessage("Deleted");
    },
    onError: () => setMessage("Delete failed"),
  });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.seating_area_id) {
      return setMessage("Name and seating area are required");
    }
    save.mutate();
  };

  return (
    <div className="rounded-lg bg-white p-6 shadow-md">
      <h2 className="mb-4 text-xl font-semibold text-gray-800">Tables</h2>
      {message ? <p className="mb-3 text-sm text-gray-600">{message}</p> : null}
      <form onSubmit={onSubmit} className="mb-6 grid gap-3 sm:grid-cols-2">
        <input
          className="rounded border border-gray-300 px-3 py-2"
          placeholder="Table name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <select
          className="rounded border border-gray-300 px-3 py-2"
          value={form.seating_area_id}
          onChange={(e) => setForm({ ...form, seating_area_id: e.target.value })}
        >
          <option value="">Select seating area</option>
          {(areas.data ?? []).map((a) => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </select>
        <div className="flex gap-2">
          <button type="submit" className="rounded bg-blue-600 px-4 py-2 text-white">
            {editingId ? "Update" : "Add"}
          </button>
          {editingId ? (
            <button type="button" className="rounded border px-4 py-2" onClick={() => { setEditingId(null); setForm(empty); }}>
              Cancel
            </button>
          ) : null}
        </div>
      </form>
      {tables.isLoading ? <p>Loading…</p> : null}
      {tables.error ? <p className="text-red-600">Failed to load</p> : null}
      <ul className="space-y-2">
        {(tables.data ?? []).map((row) => (
          <ResourceRow
            key={row.id}
            label={`${row.name} (${row.seating_area_name})`}
            onEdit={() => {
              setEditingId(row.id);
              setForm({
                name: row.name,
                seating_area_id: String(row.seating_area_id),
              });
            }}
            onDelete={() => {
              if (confirm("Delete this table?")) remove.mutate(row.id);
            }}
          />
        ))}
      </ul>
    </div>
  );
}
