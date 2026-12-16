"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import TableForm from "./TableForm";
import PageHeader from "@/components/PageHeader";
import ActionTable from "@/components/crud/ActionTable";
import DeleteDialog from "@/components/crud/DeleteDialog";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { deleteTable, getTables } from "@/services";

const COLUMNS = [
  { key: "name", label: "Table", render: (row) => row.name },
  {
    key: "area",
    label: "Seating area",
    render: (row) => row.seating_area_name,
  },
];

export default function TablesPage() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(null); // {} when adding, the row when editing
  const [deleting, setDeleting] = useState(null);

  const tables = useQuery({ queryKey: QUERY_KEYS.TABLES, queryFn: getTables });

  const remove = useMutation({
    mutationFn: deleteTable,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TABLES });
      toast.success("Table deleted");
      setDeleting(null);
    },
    onError: (error) =>
      toast.error(error.response?.data?.error ?? "Couldn't delete the table"),
  });

  return (
    <div className="space-y-6">
      <PageHeader
        heading="Tables"
        description="The tables you take orders for."
        actions={
          <Button type="button" size="lg" onClick={() => setEditing({})}>
            <Plus aria-hidden="true" /> Add table
          </Button>
        }
      />
      <ActionTable
        columns={COLUMNS}
        list={tables}
        emptyText="Nothing here yet. Add your first table."
        onEdit={setEditing}
        onDelete={setDeleting}
      />
      {editing ? (
        <TableForm table={editing} onClose={() => setEditing(null)} />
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
