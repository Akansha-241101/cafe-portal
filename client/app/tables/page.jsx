"use client";

import { useQuery } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ActionTable from "@/components/crud/ActionTable";
import DeleteDialog from "@/components/crud/DeleteDialog";
import LinkedResourceForm from "@/components/crud/LinkedResourceForm";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { useResourceCrud } from "@/hooks/useResourceCrud";
import { showToast } from "@/utils/showToast";
import {
  getTables, createTable, updateTable, deleteTable, getSeatingAreas,
} from "@/services";

const EMPTY_FORM = { name: "", seating_area_id: "" };
const COLUMNS = [
  { key: "name", label: "Table", render: (r) => r.name },
  { key: "area", label: "Seating area", render: (r) => r.seating_area_name },
];

export default function TablesPage() {
  const crud = useResourceCrud({
    queryKey: QUERY_KEYS.TABLES,
    emptyForm: EMPTY_FORM,
    listFn: getTables,
    createFn: createTable,
    updateFn: updateTable,
    deleteFn: deleteTable,
  });
  const areas = useQuery({ queryKey: QUERY_KEYS.SEATING_AREAS, queryFn: getSeatingAreas });
  const { form } = crud;

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.seating_area_id) {
      return showToast("error", "Name and seating area are required");
    }
    crud.save.mutate({
      name: form.name,
      seating_area_id: Number(form.seating_area_id),
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        heading="Tables"
        description="The tables you take orders for."
        actions={
          <Button type="button" size="lg" onClick={crud.startAdd}>
            <Plus aria-hidden="true" /> Add table
          </Button>
        }
      />
      <ActionTable
        columns={COLUMNS}
        list={crud.list}
        emptyText="Nothing here yet. Add your first table."
        onEdit={(row) =>
          crud.startEdit(row.id, {
            name: row.name,
            seating_area_id: String(row.seating_area_id),
          })
        }
        onDelete={crud.startDelete}
      />
      <LinkedResourceForm
        crud={crud}
        itemLabel="table"
        parentKey="seating_area_id"
        parentLabel="Seating area"
        parentHref={ROUTES.SEATING_AREAS}
        parents={areas}
        onSubmit={onSubmit}
      />
      <DeleteDialog crud={crud} />
    </div>
  );
}
