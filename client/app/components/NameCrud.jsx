"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import ConfirmationModal from "@/components/ConfirmationModal";
import PageHeader from "@/components/PageHeader";
import NameListCard from "./NameListCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { showToast } from "@/lib/showToast";

export default function NameCrud({
  title, description, queryKey, listFn, createFn, updateFn, deleteFn,
}) {
  const qc = useQueryClient();
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const { data = [], isLoading, error } = useQuery({
    queryKey: [queryKey],
    queryFn: listFn,
  });

  const save = useMutation({
    mutationFn: () =>
      editingId ? updateFn(editingId, { name }) : createFn({ name }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [queryKey] });
      showToast("success", editingId ? "Updated" : "Added");
      setName("");
      setEditingId(null);
    },
    onError: () => showToast("error", "Save failed"),
  });

  const remove = useMutation({
    mutationFn: deleteFn,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [queryKey] });
      showToast("success", "Deleted");
      setDeleteId(null);
    },
    onError: () => showToast("error", "Delete failed"),
  });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return showToast("error", "Name is required");
    save.mutate();
  };

  return (
    <div className="space-y-6">
      <PageHeader heading={title} description={description} />
      <Card className="max-w-xl">
        <CardContent className="pt-6">
          <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="w-full max-w-sm space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="flex gap-2">
              <Button type="submit" disabled={save.isPending}>{editingId ? "Update" : "Add"}</Button>
              {editingId ? (
                <Button type="button" variant="outline" onClick={() => { setEditingId(null); setName(""); }}>Cancel</Button>
              ) : null}
            </div>
          </form>
        </CardContent>
      </Card>
      <NameListCard
        data={data}
        isLoading={isLoading}
        error={error}
        onEdit={(row) => { setEditingId(row.id); setName(row.name); }}
        onDelete={setDeleteId}
      />
      <ConfirmationModal
        open={deleteId != null}
        onOpenChange={(open) => { if (!open) setDeleteId(null); }}
        title="Delete item?"
        description="This cannot be undone."
        confirmLabel="Delete"
        confirmVariant="destructive"
        loading={remove.isPending}
        onConfirm={() => remove.mutate(deleteId)}
      />
    </div>
  );
}
