"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Armchair } from "lucide-react";
import { toast } from "sonner";
import SeatingAreaForm from "./SeatingAreaForm";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import PageHeader from "@/components/PageHeader";
import StatusMessage from "@/components/StatusMessage";
import DeleteDialog from "@/components/crud/DeleteDialog";
import RecordList from "@/components/crud/RecordList";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { deleteSeatingArea, getSeatingAreas, getTables } from "@/services";
import { pluralize } from "@/utils/pluralize";

export default function SeatingAreasPage() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(null); // {} when adding, the row when editing
  const [deleting, setDeleting] = useState(null);

  const areas = useQuery({
    queryKey: QUERY_KEYS.SEATING_AREAS,
    queryFn: getSeatingAreas,
  });
  const tables = useQuery({
    queryKey: QUERY_KEYS.TABLES,
    queryFn: getTables,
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

  // How many tables belong to a seating area; undefined until they load.
  const countOf = (area) =>
    tables.data?.filter((row) => row.seating_area_id === area.id).length;
  const getDetail = (area) => {
    const count = countOf(area);
    return count === undefined ? null : pluralize(count, "table");
  };
  const inUseCount = deleting ? countOf(deleting) : 0;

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
      {areas.isLoading ? <LoadingSkeleton count={4} /> : null}
      {areas.error ? (
        <StatusMessage
          title="Couldn't load seating areas"
          onRetry={areas.refetch}
        />
      ) : null}
      {areas.data?.length === 0 ? (
        <StatusMessage
          icon={Armchair}
          title="No seating areas yet"
          text="Start with one, such as Indoor, then add tables to it."
        />
      ) : null}
      {areas.data?.length > 0 ? (
        <RecordList
          rows={areas.data}
          getDetail={getDetail}
          onEdit={setEditing}
          onDelete={setDeleting}
        />
      ) : null}
      {editing ? (
        <SeatingAreaForm area={editing} onClose={() => setEditing(null)} />
      ) : null}
      {deleting ? (
        <DeleteDialog
          name={deleting.name}
          blockedReason={
            inUseCount > 0
              ? `It still has ${pluralize(inUseCount, "table")}. Move or delete those first.`
              : undefined
          }
          pending={remove.isPending}
          onConfirm={() => remove.mutate(deleting.id)}
          onClose={() => setDeleting(null)}
        />
      ) : null}
    </div>
  );
}
