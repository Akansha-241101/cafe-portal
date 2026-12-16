"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { showToast } from "@/utils/showToast";

// Uses the API's message for 4xx errors (e.g. duplicate name, record in use).
function errorMessage(error, fallback) {
  const { status, data } = error.response ?? {};
  return status < 500 && data?.error ? data.error : fallback;
}

// Shared list + add/edit/delete logic for the simple admin resources
// (categories, seating areas, menu items, tables). Pages keep only their UI.
export function useResourceCrud({
  queryKey,
  emptyForm,
  listFn,
  createFn,
  updateFn,
  deleteFn,
}) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState(emptyForm);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteRow, setDeleteRow] = useState(null);

  const list = useQuery({ queryKey, queryFn: listFn });

  const startAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFormOpen(true);
  };

  const startEdit = (id, values) => {
    setEditingId(id);
    setForm(values);
    setFormOpen(true);
  };

  const startDelete = (row) => {
    setDeleteRow(row);
    setDeleteOpen(true);
  };

  const save = useMutation({
    mutationFn: (payload) =>
      editingId ? updateFn(editingId, payload) : createFn(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
      showToast("success", editingId ? "Saved" : "Added");
      setFormOpen(false);
    },
    onError: (error) =>
      showToast("error", errorMessage(error, "Couldn't save. Please try again.")),
  });

  const remove = useMutation({
    mutationFn: () => deleteFn(deleteRow.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
      showToast("success", "Deleted");
      setDeleteOpen(false);
    },
    onError: (error) =>
      showToast("error", errorMessage(error, "Couldn't delete. Please try again.")),
  });

  return {
    list,
    form,
    setForm,
    formOpen,
    setFormOpen,
    isEditing: editingId != null,
    startAdd,
    startEdit,
    save,
    deleteOpen,
    setDeleteOpen,
    deleteRow,
    startDelete,
    remove,
  };
}
