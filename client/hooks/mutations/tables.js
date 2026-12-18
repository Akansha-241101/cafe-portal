import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { createTable, deleteTable, updateTable } from "@/services";

// Updates the table with this id, or creates a new one when there is no id.
export const useSaveTable = (id) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) =>
      id ? updateTable(id, payload) : createTable(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TABLES });
      toast.success("Table saved");
    },
    onError: (error) =>
      toast.error(
        error.response?.data?.error ?? "Couldn't save the table",
      ),
  });
};

export const useDeleteTable = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTable,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TABLES });
      toast.success("Table deleted");
    },
    onError: (error) =>
      toast.error(
        error.response?.data?.error ?? "Couldn't delete the table",
      ),
  });
};
