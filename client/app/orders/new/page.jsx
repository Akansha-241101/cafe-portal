import PageHeader from "@/components/PageHeader";
import Cart from "./Cart";
import CartBar from "./CartBar";
import MenuPicker from "./MenuPicker";
import TablePicker from "./TablePicker";

export default function NewOrderPage() {
  return (
    <div className="space-y-4 max-lg:pb-16">
      <PageHeader
        heading="New order"
        description="Choose a table, add items, then place the order."
        actions={<TablePicker className="lg:hidden" />}
      />
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_20rem]">
        <MenuPicker />
        <aside
          aria-label="Current order"
          className="sticky top-8 hidden max-h-[calc(100dvh-4rem)] flex-col overflow-hidden rounded-xl border bg-card lg:flex"
        >
          <Cart />
        </aside>
      </div>
      <CartBar />
    </div>
  );
}
