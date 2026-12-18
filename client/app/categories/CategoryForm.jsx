import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import FormDialog from "@/components/crud/FormDialog";
import NameField from "@/components/crud/NameField";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { createCategory, updateCategory } from "@/services";

// Adds a category, or edits it when `category` has an id.
export default function CategoryForm({ category, onClose }) {
  const queryClient = useQueryClient();
  const [name, setName] = useState(category.name ?? "");
  const [submitted, setSubmitted] = useState(false);

  const save = useMutation({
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

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (name.trim()) save.mutate({ name });
  };

  return (
    <FormDialog
      title={category.id ? "Edit category" : "Add category"}
      submitLabel={category.id ? "Save changes" : "Add category"}
      pending={save.isPending}
      onSubmit={onSubmit}
      onClose={onClose}
    >
      <NameField
        value={name}
        onChange={setName}
        placeholder="For example, Coffee"
        error={submitted && !name.trim() ? "Enter a name." : undefined}
      />
    </FormDialog>
  );
}
