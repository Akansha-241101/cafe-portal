import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import FormDialog from "@/components/shared/FormDialog";
import NameField from "@/components/shared/NameField";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { createCategory, updateCategory } from "@/services";

// Adds a category, or edits it when `category` has an id.
export default function CategoryForm({ category, onClose }) {
  const queryClient = useQueryClient();

  const [name, setName] = useState(category.name ?? "");

  // Errors only show after the first submit
  const [submitted, setSubmitted] = useState(false);

  // Update the category if it has an id, otherwise create a new one
  const saveMutation = useMutation({
    mutationFn: (data) =>
      category.id ? updateCategory(category.id, data) : createCategory(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CATEGORIES });
      toast.success("Category saved");
      onClose();
    },
    onError: (error) =>
      toast.error(
        error.response?.data?.error ?? "Couldn't save the category",
      ),
  });

  // Check which fields are not filled in correctly
  const nameMissing = !name.trim();

  // Check the form, then save
  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (nameMissing) return;
    saveMutation.mutate({ name });
  };

  return (
    <FormDialog
      title={category.id ? "Edit category" : "Add category"}
      submitLabel={category.id ? "Save changes" : "Add category"}
      pending={saveMutation.isPending}
      onSubmit={onSubmit}
      onClose={onClose}
    >
      <NameField
        value={name}
        onChange={setName}
        placeholder="For example, Coffee"
        error={submitted && nameMissing ? "Enter a name." : undefined}
      />
    </FormDialog>
  );
}
