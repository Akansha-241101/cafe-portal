import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { createMenuItem, deleteMenuItem, updateMenuItem } from "@/services";

// Updates the menu item with this id, or creates a new one when there is no id.
export const useSaveMenuItem = (id) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) =>
      id ? updateMenuItem(id, payload) : createMenuItem(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.MENU_ITEMS });
      toast.success("Menu item saved");
    },
    onError: (error) =>
      toast.error(
        error.response?.data?.error ?? "Couldn't save the menu item",
      ),
  });
};

export const useDeleteMenuItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteMenuItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.MENU_ITEMS });
      toast.success("Menu item deleted");
    },
    onError: (error) =>
      toast.error(
        error.response?.data?.error ?? "Couldn't delete the menu item",
      ),
  });
};
