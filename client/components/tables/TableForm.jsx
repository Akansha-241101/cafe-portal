import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import FormDialog from "@/components/shared/FormDialog";
import NameField from "@/components/shared/NameField";
import SelectField from "@/components/shared/SelectField";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { createTable, getSeatingAreas, updateTable } from "@/services";

// Adds a table, or edits it when `table` has an id.
export default function TableForm({ table, onClose }) {
  const queryClient = useQueryClient();

  const [name, setName] = useState(table.name ?? "");
  const [areaId, setAreaId] = useState(String(table.seating_area_id ?? ""));

  // Errors only show after the first submit
  const [submitted, setSubmitted] = useState(false);

  // Get the seating areas for the select
  const areas = useQuery({
    queryKey: QUERY_KEYS.SEATING_AREAS,
    queryFn: getSeatingAreas,
  });

  // Update the table if it has an id, otherwise create a new one
  const saveMutation = useMutation({
    mutationFn: (data) =>
      table.id ? updateTable(table.id, data) : createTable(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TABLES });
      toast.success("Table saved");
      onClose();
    },
    onError: (error) =>
      toast.error(error.response?.data?.error ?? "Couldn't save the table"),
  });

  // Check which fields are not filled in correctly
  const nameMissing = !name.trim();
  const areaMissing = !areaId;

  // Check the form, then save
  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (nameMissing || areaMissing) return;
    saveMutation.mutate({ name, seating_area_id: Number(areaId) });
  };

  return (
    <FormDialog
      title={table.id ? "Edit table" : "Add table"}
      submitLabel={table.id ? "Save changes" : "Add table"}
      pending={saveMutation.isPending}
      onSubmit={onSubmit}
      onClose={onClose}
    >
      <NameField
        value={name}
        onChange={setName}
        placeholder="For example, T16"
        error={submitted && nameMissing ? "Enter a name." : undefined}
      />
      <SelectField
        id="area"
        label="Seating area"
        placeholder="Select seating area"
        list={areas}
        emptyLink={{
          href: ROUTES.SEATING_AREAS,
          label: "Add a seating area first",
        }}
        value={areaId}
        onChange={setAreaId}
        error={submitted && areaMissing ? "Select a seating area." : undefined}
      />
    </FormDialog>
  );
}
