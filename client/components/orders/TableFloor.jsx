import Section from "@/components/Section";
import TableTile from "./TableTile";

// Every table grouped by seating area, shared by the dashboard and the table
// picker. `getTileProps(table, orders)` decides what a tap does.
export default function TableFloor({ tables, activeOrders, now, getTileProps }) {
  const areas = Object.entries(
    Object.groupBy(tables, (table) => table.seating_area_name),
  );
  const ordersOf = (table) =>
    activeOrders.filter((order) => order.table_id === table.id);

  return (
    <div className="space-y-6">
      {areas.map(([area, areaTables]) => {
        const free = areaTables.filter((t) => ordersOf(t).length === 0).length;
        return (
          <Section
            key={area}
            title={area}
            detail={`${free} of ${areaTables.length} free`}
          >
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))]">
              {areaTables.map((table) => {
                const orders = ordersOf(table);
                return (
                  <TableTile
                    key={table.id}
                    table={table}
                    orders={orders}
                    now={now}
                    {...getTileProps(table, orders)}
                  />
                );
              })}
            </div>
          </Section>
        );
      })}
    </div>
  );
}
