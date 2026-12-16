"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import CategoryForm from "./CategoryForm";
import PageHeader from "@/components/PageHeader";
import ActionTable from "@/components/crud/ActionTable";
import DeleteDialog from "@/components/crud/DeleteDialog";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { deleteCategory, getCategories } from "@/services";

const COLUMNS = [{ key: "name", label: "Name", render: (row) => row.name }];

export default function CategoriesPage() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(null); // {} when adding, the row when editing
  const [deleting, setDeleting] = useState(null);

  const categories = useQuery({
    queryKey: QUERY_KEYS.CATEGORIES,
    queryFn: getCategories,
  });

  const remove = useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CATEGORIES });
      toast.success("Category deleted");
      setDeleting(null);
    },
    onError: (error) =>
      toast.error(
        error.response?.data?.error ?? "Couldn't delete the category",
      ),
  });

  return (
    <div className="space-y-6">
      <PageHeader
        heading="Categories"
        description="Group menu items by category."
        actions={
          <Button type="button" size="lg" onClick={() => setEditing({})}>
            <Plus aria-hidden="true" /> Add category
          </Button>
        }
      />
      <ActionTable
        columns={COLUMNS}
        list={categories}
        emptyText="Nothing here yet. Add your first category."
        onEdit={setEditing}
        onDelete={setDeleting}
      />
      {editing ? (
        <CategoryForm category={editing} onClose={() => setEditing(null)} />
      ) : null}
      {deleting ? (
        <DeleteDialog
          name={deleting.name}
          pending={remove.isPending}
          onConfirm={() => remove.mutate(deleting.id)}
          onClose={() => setDeleting(null)}
        />
      ) : null}
    </div>
  );
}
