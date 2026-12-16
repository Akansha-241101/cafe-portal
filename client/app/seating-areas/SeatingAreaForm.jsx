import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import FormDialog from "@/components/crud/FormDialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { createSeatingArea, updateSeatingArea } from "@/services";

// Adds a seating area, or edits it when `area` has an id.
export default function SeatingAreaForm({ area, onClose }) {
  const queryClient = useQueryClient();
  const [name, setName] = useState(area.name ?? "");

  const save = useMutation({
    mutationFn: (data) =>
      area.id ? updateSeatingArea(area.id, data) : createSeatingArea(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SEATING_AREAS });
      toast.success("Seating area saved");
      onClose();
    },
    onError: (error) =>
      toast.error(
        error.response?.data?.error ?? "Couldn't save the seating area",
      ),
  });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return toast.error("Name is required");
    save.mutate({ name });
  };

  return (
    <FormDialog
      title={area.id ? "Edit seating area" : "Add seating area"}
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
