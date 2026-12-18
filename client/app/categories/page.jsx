"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Tags } from "lucide-react";
import { toast } from "sonner";
import CategoryForm from "./CategoryForm";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import PageHeader from "@/components/PageHeader";
import StatusMessage from "@/components/StatusMessage";
import DeleteDialog from "@/components/crud/DeleteDialog";
import RecordList from "@/components/crud/RecordList";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { deleteCategory, getCategories, getMenuItems } from "@/services";
import { pluralize } from "@/utils/pluralize";

export default function CategoriesPage() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(null); // {} when adding, the row when editing
  const [deleting, setDeleting] = useState(null);

  const categories = useQuery({
    queryKey: QUERY_KEYS.CATEGORIES,
    queryFn: getCategories,
  });
  const menu = useQuery({
    queryKey: QUERY_KEYS.MENU_ITEMS,
    queryFn: getMenuItems,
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

  // How many menu items belong to a category; undefined until they load.
  const countOf = (category) =>
    menu.data?.filter((row) => row.category_id === category.id).length;
  const getDetail = (category) => {
    const count = countOf(category);
    return count === undefined ? null : pluralize(count, "menu item");
  };
  const inUseCount = deleting ? countOf(deleting) : 0;

  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader
        heading="Categories"
        description="The sections of your menu."
        actions={
          <Button type="button" size="lg" onClick={() => setEditing({})}>
            <Plus aria-hidden="true" /> Add category
          </Button>
        }
      />
      {categories.isLoading ? <LoadingSkeleton count={4} /> : null}
      {categories.error ? (
        <StatusMessage
          title="Couldn't load categories"
          onRetry={categories.refetch}
        />
      ) : null}
      {categories.data?.length === 0 ? (
        <StatusMessage
          icon={Tags}
          title="No categories yet"
          text="Start with one, such as Coffee, then add menu items to it."
        />
      ) : null}
      {categories.data?.length > 0 ? (
        <RecordList
          rows={categories.data}
          getDetail={getDetail}
          onEdit={setEditing}
          onDelete={setDeleting}
        />
      ) : null}
      {editing ? (
        <CategoryForm category={editing} onClose={() => setEditing(null)} />
      ) : null}
      {deleting ? (
        <DeleteDialog
          name={deleting.name}
          blockedReason={
            inUseCount > 0
              ? `It still has ${pluralize(inUseCount, "menu item")}. Move or delete those first.`
              : undefined
          }
          pending={remove.isPending}
          onConfirm={() => remove.mutate(deleting.id)}
          onClose={() => setDeleting(null)}
        />
      ) : null}
    </div>
  );
}
