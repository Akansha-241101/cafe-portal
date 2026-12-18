"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Table2 } from "lucide-react";
import { toast } from "sonner";
import TableForm from "./TableForm";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import PageHeader from "@/components/PageHeader";
import StatusMessage from "@/components/StatusMessage";
import DeleteDialog from "@/components/crud/DeleteDialog";
import GroupedRecords from "@/components/crud/GroupedRecords";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { deleteTable, getOrders, getTables } from "@/services";
import { ORDER_STATUS } from "@/constants/orderStatus";

export default function TablesPage() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(null); // no id when adding, the row when editing
  const [deleting, setDeleting] = useState(null);

  const tables = useQuery({ queryKey: QUERY_KEYS.TABLES, queryFn: getTables });
  const orders = useQuery({ queryKey: QUERY_KEYS.ORDERS, queryFn: getOrders });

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

  const ordersOf = (table) =>
    (orders.data ?? []).filter((order) => order.table_id === table.id);
  const getDetail = (table) => {
    if (!orders.data) return null;
    const occupied = ordersOf(table).some((order) => order.status === ORDER_STATUS.ACTIVE);
    return occupied ? "Occupied" : "Free";
  };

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
      {tables.isLoading ? <LoadingSkeleton count={6} /> : null}
      {tables.error ? (
        <StatusMessage title="Couldn't load tables" onRetry={tables.refetch} />
      ) : null}
      {tables.data?.length === 0 ? (
        <StatusMessage
          icon={Table2}
          title="No tables yet"
          text="Add a table and say which seating area it is in."
        />
      ) : null}
      {tables.data ? (
        <GroupedRecords
          rows={tables.data}
          groupKey="seating_area_name"
          getDetail={getDetail}
          onAdd={(table) =>
            setEditing({ seating_area_id: table.seating_area_id })
          }
          onEdit={setEditing}
          onDelete={setDeleting}
        />
      ) : null}
      {editing ? (
        <TableForm table={editing} onClose={() => setEditing(null)} />
      ) : null}
      {deleting ? (
        <DeleteDialog
          name={deleting.name}
          blockedReason={
            ordersOf(deleting).length > 0
              ? "It has orders, and their bills need to keep their table. You can rename it instead."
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
