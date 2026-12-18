import { Plus } from "lucide-react";
import RecordList from "@/components/shared/RecordList";
import RecordRow from "@/components/shared/RecordRow";
import Section from "@/components/shared/Section";
import { Button } from "@/components/ui/button";

export default function TableArea({
  name,
  tables,
  activeOrders,
  onAdd,
  onEdit,
  onDelete,
}) {
  // A table is occupied when it has an active order
  const isOccupied = (table) =>
    activeOrders.some((order) => order.table_id === table.id);

  return (
    <Section
      title={name}
      detail={String(tables.length)}
      action={
        <Button
          type="button"
          variant="ghost"
          size="lg"
          aria-label={`Add to ${name}`}
          onClick={onAdd}
        >
          <Plus aria-hidden="true" /> Add
        </Button>
      }
    >
      <RecordList>
        {tables.map((table) => (
          <RecordRow
            key={table.id}
            name={table.name}
            detail={isOccupied(table) ? "Occupied" : "Free"}
            onEdit={() => onEdit(table)}
            onDelete={() => onDelete(table)}
          />
        ))}
      </RecordList>
    </Section>
  );
}
