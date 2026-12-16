"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import SeatingAreaForm from "./SeatingAreaForm";
import PageHeader from "@/components/PageHeader";
import ActionTable from "@/components/crud/ActionTable";
import DeleteDialog from "@/components/crud/DeleteDialog";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { deleteSeatingArea, getSeatingAreas } from "@/services";

const COLUMNS = [{ key: "name", label: "Name", render: (row) => row.name }];

export default function SeatingAreasPage() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(null); // {} when adding, the row when editing
  const [deleting, setDeleting] = useState(null);

  const areas = useQuery({
    queryKey: QUERY_KEYS.SEATING_AREAS,
    queryFn: getSeatingAreas,
  });

  const remove = useMutation({
    mutationFn: deleteSeatingArea,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SEATING_AREAS });
      toast.success("Seating area deleted");
      setDeleting(null);
    },
    onError: (error) =>
      toast.error(
        error.response?.data?.error ?? "Couldn't delete the seating area",
      ),
  });

  return (
    <div className="space-y-6">
      <PageHeader
        heading="Seating areas"
        description="Parts of the cafe that tables belong to."
        actions={
          <Button type="button" size="lg" onClick={() => setEditing({})}>
            <Plus aria-hidden="true" /> Add seating area
          </Button>
        }
      />
      <ActionTable
        columns={COLUMNS}
        list={areas}
        emptyText="Nothing here yet. Add your first seating area."
        onEdit={setEditing}
        onDelete={setDeleting}
      />
      {editing ? (
        <SeatingAreaForm area={editing} onClose={() => setEditing(null)} />
      ) : null}
      {deleting ? (
        <DeleteDialog
          name={deleting.name}
          pending={remove.isPending}
          onConfirm={() => remove.mutate(deleting.id)}
          onClose={() => setDeleting(null)}
        />
      ) : null}
    </div>
  );
}
