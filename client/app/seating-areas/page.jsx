"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Armchair, Plus } from "lucide-react";
import { toast } from "sonner";
import SeatingAreaForm from "@/components/seating-areas/SeatingAreaForm";
import DeleteDialog from "@/components/shared/DeleteDialog";
import ErrorMessage from "@/components/shared/ErrorMessage";
import LoadingMessage from "@/components/shared/LoadingMessage";
import PageHeader from "@/components/shared/PageHeader";
import RecordList from "@/components/shared/RecordList";
import RecordRow from "@/components/shared/RecordRow";
import StatusMessage from "@/components/shared/StatusMessage";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { deleteSeatingArea, getSeatingAreas, getTables } from "@/services";
import { pluralize } from "@/utils/pluralize";

export default function SeatingAreasPage() {
  const queryClient = useQueryClient();

  // The open dialogs, null when closed
  const [editing, setEditing] = useState(null); // {} when adding, the area when editing
  const [deleting, setDeleting] = useState(null);

  // Get the seating areas using seating areas api
  const areas = useQuery({
    queryKey: QUERY_KEYS.SEATING_AREAS,
    queryFn: getSeatingAreas,
  });

  // Get the tables using tables api
  const tables = useQuery({
    queryKey: QUERY_KEYS.TABLES,
    queryFn: getTables,
  });

  // Delete the seating area, then refresh the list and close the dialog
  const deleteMutation = useMutation({
    mutationFn: deleteSeatingArea,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SEATING_AREAS });
      toast.success("Seating area deleted");
      setDeleting(null);
    },
    onError: (error) =>
      toast.error(error.response?.data?.error ?? "Couldn't delete the seating area"),
  });

  // While the data is loading, show the loading message
  if (areas.isPending || tables.isPending) {
    return <LoadingMessage />;
  }

  // If the data could not be loaded, show the error message
  if (areas.isLoadingError || tables.isLoadingError) {
    return <ErrorMessage title="Couldn't load seating areas" />;
  }

  // Count the tables in a seating area. One that has any cannot be deleted
  const countTables = (area) =>
    tables.data.filter((table) => table.seating_area_id === area.id).length;

  // Render the seating areas page
  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader
        heading="Seating areas"
        description="The parts of the cafe your tables are in."
        actions={
          <Button type="button" size="lg" onClick={() => setEditing({})}>
            <Plus aria-hidden="true" /> Add seating area
          </Button>
        }
      />
      {areas.data.length > 0 ? (
        <RecordList>
          {areas.data.map((area) => (
            <RecordRow
              key={area.id}
              name={area.name}
              detail={pluralize(countTables(area), "table")}
              onEdit={() => setEditing(area)}
              onDelete={() => setDeleting(area)}
            />
          ))}
        </RecordList>
      ) : (
        <StatusMessage
          icon={Armchair}
          title="No seating areas yet"
          text="Start with one, such as Indoor, then add tables to it."
        />
      )}
      {editing && (
        <SeatingAreaForm area={editing} onClose={() => setEditing(null)} />
      )}
      {deleting && (
        <DeleteDialog
          name={deleting.name}
          blockedReason={
            countTables(deleting) > 0 &&
            `It still has ${pluralize(countTables(deleting), "table")}. Move or delete those first.`
          }
          pending={deleteMutation.isPending}
          onConfirm={() => deleteMutation.mutate(deleting.id)}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}
