"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import ResourceRow from "../components/ResourceRow";
import {
  getMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  getCategories,
} from "../../services";

const empty = { name: "", price: "", category_id: "" };

export default function MenuPage() {
  const qc = useQueryClient();
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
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
      setMessage(editingId ? "Updated" : "Added");
      setForm(empty);
      setEditingId(null);
    },
    onError: () => setMessage("Save failed"),
  });

  const remove = useMutation({
    mutationFn: deleteMenuItem,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["menu-items"] });
      setMessage("Deleted");
    },
    onError: () => setMessage("Delete failed"),
  });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price || !form.category_id) {
      return setMessage("Name, price, and category are required");
    }
    save.mutate();
  };

  return (
    <div className="rounded-lg bg-white p-6 shadow-md">
      <h2 className="mb-4 text-xl font-semibold text-gray-800">Menu</h2>
      {message ? <p className="mb-3 text-sm text-gray-600">{message}</p> : null}
      <form onSubmit={onSubmit} className="mb-6 grid gap-3 sm:grid-cols-2">
        <input
          className="rounded border border-gray-300 px-3 py-2"
          placeholder="Item name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="rounded border border-gray-300 px-3 py-2"
          placeholder="Price"
          type="number"
          min="0"
          step="0.01"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <select
          className="rounded border border-gray-300 px-3 py-2"
          value={form.category_id}
          onChange={(e) => setForm({ ...form, category_id: e.target.value })}
        >
          <option value="">Select category</option>
          {(categories.data ?? []).map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <div className="flex gap-2">
          <button type="submit" className="rounded bg-blue-600 px-4 py-2 text-white">
            {editingId ? "Update" : "Add"}
          </button>
          {editingId ? (
            <button type="button" className="rounded border px-4 py-2" onClick={() => { setEditingId(null); setForm(empty); }}>Cancel</button>
          ) : null}
        </div>
      </form>
      {items.isLoading ? <p>Loading…</p> : null}
      {items.error ? <p className="text-red-600">Failed to load</p> : null}
      <ul className="space-y-2">
        {(items.data ?? []).map((row) => (
          <ResourceRow
            key={row.id}
            label={`${row.name} — ₹${row.price} (${row.category_name})`}
            onEdit={() => {
              setEditingId(row.id);
              setForm({
                name: row.name,
                price: String(row.price),
                category_id: String(row.category_id),
              });
            }}
            onDelete={() => {
              if (confirm("Delete this item?")) remove.mutate(row.id);
            }}
          />
        ))}
      </ul>
    </div>
  );
}
