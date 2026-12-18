"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Tags } from "lucide-react";
import { toast } from "sonner";
import CategoryForm from "@/components/categories/CategoryForm";
import DeleteDialog from "@/components/shared/DeleteDialog";
import ErrorMessage from "@/components/shared/ErrorMessage";
import LoadingMessage from "@/components/shared/LoadingMessage";
import PageHeader from "@/components/shared/PageHeader";
import RecordList from "@/components/shared/RecordList";
import RecordRow from "@/components/shared/RecordRow";
import StatusMessage from "@/components/shared/StatusMessage";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { deleteCategory, getCategories, getMenuItems } from "@/services";
import { pluralize } from "@/utils/pluralize";

export default function CategoriesPage() {
  const queryClient = useQueryClient();

  // The open dialogs, null when closed
  const [editing, setEditing] = useState(null); // {} when adding, the category when editing
  const [deleting, setDeleting] = useState(null);

  // Get the categories using categories api
  const categories = useQuery({
    queryKey: QUERY_KEYS.CATEGORIES,
    queryFn: getCategories,
  });

  // Get the menu items using menu items api
  const menuItems = useQuery({
    queryKey: QUERY_KEYS.MENU_ITEMS,
    queryFn: getMenuItems,
  });

  // Delete the category, then refresh the list and close the dialog
  const deleteMutation = useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CATEGORIES });
      toast.success("Category deleted");
      setDeleting(null);
    },
    onError: (error) =>
      toast.error(error.response?.data?.error ?? "Couldn't delete the category"),
  });

  // While the data is loading, show the loading message
  if (categories.isPending || menuItems.isPending) {
    return <LoadingMessage />;
  }

  // If the data could not be loaded, show the error message
  if (categories.isLoadingError || menuItems.isLoadingError) {
    return <ErrorMessage title="Couldn't load categories" />;
  }

  // Count the menu items in a category. One that has any cannot be deleted
  const countItems = (category) =>
    menuItems.data.filter((item) => item.category_id === category.id).length;

  // Render the categories page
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
      {categories.data.length > 0 ? (
        <RecordList>
          {categories.data.map((category) => (
            <RecordRow
              key={category.id}
              name={category.name}
              detail={pluralize(countItems(category), "menu item")}
              onEdit={() => setEditing(category)}
              onDelete={() => setDeleting(category)}
            />
          ))}
        </RecordList>
      ) : (
        <StatusMessage
          icon={Tags}
          title="No categories yet"
          text="Start with one, such as Coffee, then add menu items to it."
        />
      )}
      {editing && (
        <CategoryForm category={editing} onClose={() => setEditing(null)} />
      )}
      {deleting && (
        <DeleteDialog
          name={deleting.name}
          blockedReason={
            countItems(deleting) > 0 &&
            `It still has ${pluralize(countItems(deleting), "menu item")}. Move or delete those first.`
          }
          pending={deleteMutation.isPending}
          onConfirm={() => deleteMutation.mutate(deleting.id)}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}
