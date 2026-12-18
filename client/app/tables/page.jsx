"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Table2 } from "lucide-react";
import { toast } from "sonner";
import DeleteDialog from "@/components/shared/DeleteDialog";
import ErrorMessage from "@/components/shared/ErrorMessage";
import LoadingMessage from "@/components/shared/LoadingMessage";
import PageHeader from "@/components/shared/PageHeader";
import StatusMessage from "@/components/shared/StatusMessage";
import TableArea from "@/components/tables/TableArea";
import TableForm from "@/components/tables/TableForm";
import { Button } from "@/components/ui/button";
import { ORDER_STATUS } from "@/constants/orderStatus";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { deleteTable, getOrders, getTables } from "@/services";

export default function TablesPage() {
  const queryClient = useQueryClient();

  // The open dialogs, null when closed
  const [editing, setEditing] = useState(null); // no id when adding, the table when editing
  const [deleting, setDeleting] = useState(null);

  // Get the tables using tables api
  const tables = useQuery({ queryKey: QUERY_KEYS.TABLES, queryFn: getTables });

  // Get the orders using orders api
  const orders = useQuery({ queryKey: QUERY_KEYS.ORDERS, queryFn: getOrders });

  // Delete the table, then refresh the list and close the dialog
  const deleteMutation = useMutation({
    mutationFn: deleteTable,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TABLES });
      toast.success("Table deleted");
      setDeleting(null);
    },
    onError: (error) =>
      toast.error(error.response?.data?.error ?? "Couldn't delete the table"),
  });

  // While the data is loading, show the loading message
  if (tables.isPending || orders.isPending) {
    return <LoadingMessage />;
  }

  // If the data could not be loaded, show the error message
  if (tables.isLoadingError || orders.isLoadingError) {
    return <ErrorMessage title="Couldn't load tables" />;
  }

  // Group the tables by seating area name
  const tablesByArea = Object.groupBy(
    tables.data,
    (table) => table.seating_area_name,
  );

  // Get the active orders
  const activeOrders = orders.data.filter(
    (order) => order.status === ORDER_STATUS.ACTIVE,
  );

  // Check if a table has orders. One that has any cannot be deleted
  const hasOrders = (table) =>
    orders.data.some((order) => order.table_id === table.id);

  // Render the tables page
  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader
        heading="Tables"
        description="The tables you take orders for, by seating area."
        actions={
          <Button type="button" size="lg" onClick={() => setEditing({})}>
            <Plus aria-hidden="true" /> Add table
          </Button>
        }
      />
      {tables.data.length === 0 && (
        <StatusMessage
          icon={Table2}
          title="No tables yet"
          text="Add a table and say which seating area it is in."
        />
      )}
      {Object.entries(tablesByArea).map(([areaName, areaTables]) => (
        <TableArea
          key={areaName}
          name={areaName}
          tables={areaTables}
          activeOrders={activeOrders}
          onAdd={() =>
            setEditing({ seating_area_id: areaTables[0].seating_area_id })
          }
          onEdit={setEditing}
          onDelete={setDeleting}
        />
      ))}
      {editing && (
        <TableForm table={editing} onClose={() => setEditing(null)} />
      )}
      {deleting && (
        <DeleteDialog
          name={deleting.name}
          blockedReason={
            hasOrders(deleting) &&
            "It has orders, and their bills need to keep their table. You can rename it instead."
          }
          pending={deleteMutation.isPending}
          onConfirm={() => deleteMutation.mutate(deleting.id)}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}
