"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export default function NameCrud({
  title,
  queryKey,
  listFn,
  createFn,
  updateFn,
  deleteFn,
}) {
  const qc = useQueryClient();
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const { data = [], isLoading, error } = useQuery({
    queryKey: [queryKey],
    queryFn: listFn,
  });

  const save = useMutation({
    mutationFn: () =>
      editingId ? updateFn(editingId, { name }) : createFn({ name }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [queryKey] });
      setMessage(editingId ? "Updated" : "Added");
      setName("");
      setEditingId(null);
    },
    onError: () => setMessage("Save failed"),
  });

  const remove = useMutation({
    mutationFn: deleteFn,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [queryKey] });
      setMessage("Deleted");
    },
    onError: () => setMessage("Delete failed"),
  });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return setMessage("Name is required");
    save.mutate();
  };

  return (
    <div className="rounded-lg bg-white p-6 shadow-md">
      <h2 className="mb-4 text-xl font-semibold text-gray-800">{title}</h2>
      {message ? <p className="mb-3 text-sm text-gray-600">{message}</p> : null}
      <form onSubmit={onSubmit} className="mb-6 flex flex-col gap-3 sm:flex-row">
        <input
          className="flex-1 rounded border border-gray-300 px-3 py-2"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit" className="rounded bg-blue-600 px-4 py-2 text-white">
          {editingId ? "Update" : "Add"}
        </button>
        {editingId ? (
          <button
            type="button"
            className="rounded border px-4 py-2"
            onClick={() => {
              setEditingId(null);
              setName("");
            }}
          >
            Cancel
          </button>
        ) : null}
      </form>
      {isLoading ? <p>Loading…</p> : null}
      {error ? <p className="text-red-600">Failed to load</p> : null}
      {!isLoading && data.length === 0 ? (
        <p className="text-gray-500">Nothing here yet. Add the first one.</p>
      ) : null}
      <ul className="space-y-2">
        {data.map((row) => (
          <li
            key={row.id}
            className="flex items-center justify-between rounded border border-gray-200 px-3 py-2"
          >
            <span>{row.name}</span>
            <span className="flex gap-2">
              <button
                type="button"
                className="text-blue-700"
                onClick={() => {
                  setEditingId(row.id);
                  setName(row.name);
                  setMessage("");
                }}
              >
                Edit
              </button>
              <button
                type="button"
                className="text-red-600"
                onClick={() => {
                  if (confirm("Delete this item?")) remove.mutate(row.id);
                }}
              >
                Delete
              </button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
