import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { createSeatingArea, deleteSeatingArea, updateSeatingArea } from "@/services";

// Updates the seating area with this id, or creates a new one when there is no id.
export const useSaveSeatingArea = (id) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) =>
      id ? updateSeatingArea(id, payload) : createSeatingArea(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SEATING_AREAS });
      toast.success("Seating area saved");
    },
    onError: (error) =>
      toast.error(
        error.response?.data?.error ?? "Couldn't save the seating area",
      ),
  });
};

export const useDeleteSeatingArea = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSeatingArea,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SEATING_AREAS });
      toast.success("Seating area deleted");
    },
    onError: (error) =>
      toast.error(
        error.response?.data?.error ?? "Couldn't delete the seating area",
      ),
  });
};
