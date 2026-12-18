import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import FormDialog from "@/components/shared/FormDialog";
import NameField from "@/components/shared/NameField";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { createSeatingArea, updateSeatingArea } from "@/services";

// Adds a seating area, or edits it when `area` has an id.
export default function SeatingAreaForm({ area, onClose }) {
  const queryClient = useQueryClient();

  const [name, setName] = useState(area.name ?? "");

  // Errors only show after the first submit
  const [submitted, setSubmitted] = useState(false);

  // Update the seating area if it has an id, otherwise create a new one
  const saveMutation = useMutation({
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
      title={area.id ? "Edit seating area" : "Add seating area"}
      submitLabel={area.id ? "Save changes" : "Add seating area"}
      pending={saveMutation.isPending}
      onSubmit={onSubmit}
      onClose={onClose}
    >
      <NameField
        value={name}
        onChange={setName}
        placeholder="For example, Terrace"
        error={submitted && nameMissing ? "Enter a name." : undefined}
      />
    </FormDialog>
  );
}
