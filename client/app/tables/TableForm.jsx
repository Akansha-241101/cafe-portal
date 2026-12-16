import { useState } from "react";
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import FormDialog from "@/components/crud/FormDialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { createTable, getSeatingAreas, updateTable } from "@/services";

// Adds a table, or edits it when `table` has an id.
export default function TableForm({ table, onClose }) {
  const queryClient = useQueryClient();
  const [name, setName] = useState(table.name ?? "");
  const [areaId, setAreaId] = useState(String(table.seating_area_id ?? ""));

  const areas = useQuery({
    queryKey: QUERY_KEYS.SEATING_AREAS,
    queryFn: getSeatingAreas,
  });

  const save = useMutation({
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

  const onSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !areaId)
      return toast.error("Name and seating area are required");
    save.mutate({ name, seating_area_id: Number(areaId) });
  };

  return (
    <FormDialog
      title={table.id ? "Edit table" : "Add table"}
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
      <div className="space-y-2">
        <Label htmlFor="area">Seating area</Label>
        <Select value={areaId} onValueChange={setAreaId}>
          <SelectTrigger id="area" className="w-full">
            <SelectValue placeholder="Select seating area" />
          </SelectTrigger>
          <SelectContent>
            {areas.data?.map((area) => (
              <SelectItem key={area.id} value={String(area.id)}>
                {area.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {areas.error ? (
          <p className="text-destructive">Couldn&apos;t load seating areas.</p>
        ) : null}
        {areas.data?.length === 0 ? (
          <Link href={ROUTES.SEATING_AREAS} className="text-primary underline">
            Add a seating area first
          </Link>
        ) : null}
      </div>
    </FormDialog>
  );
}
