import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import FormDialog from "@/components/crud/FormDialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { createCategory, updateCategory } from "@/services";

// Adds a category, or edits it when `category` has an id.
export default function CategoryForm({ category, onClose }) {
  const queryClient = useQueryClient();
  const [name, setName] = useState(category.name ?? "");

  const save = useMutation({
    mutationFn: (data) =>
      category.id ? updateCategory(category.id, data) : createCategory(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CATEGORIES });
      toast.success("Category saved");
      onClose();
    },
    onError: (error) =>
      toast.error(error.response?.data?.error ?? "Couldn't save the category"),
  });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return toast.error("Name is required");
    save.mutate({ name });
  };

  return (
    <FormDialog
      title={category.id ? "Edit category" : "Add category"}
      pending={save.isPending}
      onSubmit={onSubmit}
      onClose={onClose}
    >
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
    </FormDialog>
  );
}
