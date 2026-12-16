"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { showToast } from "@/utils/showToast";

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
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const list = useQuery({ queryKey, queryFn: listFn });

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const startEdit = (id, values) => {
    setEditingId(id);
    setForm(values);
  };

  const save = useMutation({
    mutationFn: (payload) =>
      editingId ? updateFn(editingId, payload) : createFn(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
      showToast("success", editingId ? "Updated" : "Added");
      resetForm();
    },
    onError: () => showToast("error", "Save failed"),
  });

  const remove = useMutation({
    mutationFn: deleteFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
      showToast("success", "Deleted");
      setDeleteId(null);
    },
    onError: () => showToast("error", "Delete failed"),
  });

  return {
    list,
    form,
    setForm,
    editingId,
    startEdit,
    resetForm,
    save,
    remove,
    deleteId,
    setDeleteId,
  };
}
