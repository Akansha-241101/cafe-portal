import PageHeader from "@/components/PageHeader";
import Cart from "./Cart";
import MenuPicker from "./MenuPicker";

export default function NewOrderPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        heading="New order"
        description="Choose a table, tap items to add them, then place the order."
      />
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
        <MenuPicker />
        <Cart />
      </div>
    </div>
  );
}
