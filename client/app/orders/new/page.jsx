import Cart from "@/components/new-order/Cart";
import CartBar from "@/components/new-order/CartBar";
import MenuPicker from "@/components/new-order/MenuPicker";
import TablePicker from "@/components/new-order/TablePicker";
import PageHeader from "@/components/shared/PageHeader";

export default function NewOrderPage() {
  return (
    <div className="space-y-4 max-lg:pb-16">
      <PageHeader
        heading="New order"
        description="Choose a table, add items, then place the order."
        actions={<TablePicker className="lg:hidden" />}
      />
      {/* Menu on the left, the order beside it on desktop */}
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_20rem]">
        <MenuPicker />
        <aside
          aria-label="Current order"
          className="sticky top-8 hidden max-h-[calc(100dvh-4rem)] flex-col overflow-hidden rounded-xl border bg-card lg:flex"
        >
          <Cart />
        </aside>
      </div>
      {/* On smaller screens, a bar at the bottom opens the order */}
      <CartBar />
    </div>
  );
}
