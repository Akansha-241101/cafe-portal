import TablePickerTile from "@/components/new-order/TablePickerTile";
import Section from "@/components/shared/Section";

// Every table, grouped by seating area, as buttons that choose the table.
// Same layout as dashboard/TableFloor; when one changes, check the other.
export default function TablePickerFloor({
  tables,
  activeOrders,
  now,
  selectedTableId,
  onPick,
}) {
  // Group the tables by seating area name
  const tablesByArea = Object.groupBy(
    tables,
    (table) => table.seating_area_name,
  );

  return (
    <div className="space-y-6">
      {Object.entries(tablesByArea).map(([areaName, areaTables]) => {
        // Free tables have no active order
        const freeTables = areaTables.filter(
          (table) => !activeOrders.some((order) => order.table_id === table.id),
        );

        return (
          <Section
            key={areaName}
            title={areaName}
            detail={`${freeTables.length} of ${areaTables.length} free`}
          >
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))]">
              {areaTables.map((table) => (
                <TablePickerTile
                  key={table.id}
                  table={table}
                  orders={activeOrders.filter(
                    (order) => order.table_id === table.id,
                  )}
                  now={now}
                  selected={table.id === selectedTableId}
                  onPick={() => onPick(table)}
                />
              ))}
            </div>
          </Section>
        );
      })}
    </div>
  );
}
