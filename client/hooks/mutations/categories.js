import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { createCategory, deleteCategory, updateCategory } from "@/services";

// Updates the category with this id, or creates a new one when there is no id.
export const useSaveCategory = (id) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) =>
      id ? updateCategory(id, payload) : createCategory(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CATEGORIES });
      toast.success("Category saved");
    },
    onError: (error) =>
      toast.error(
        error.response?.data?.error ?? "Couldn't save the category",
      ),
  });
};

export const useDeleteCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CATEGORIES });
      toast.success("Category deleted");
    },
    onError: (error) =>
      toast.error(
        error.response?.data?.error ?? "Couldn't delete the category",
      ),
  });
};
