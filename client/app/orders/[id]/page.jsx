import { Suspense } from "react";
import OrderBill from "./OrderBill";

export default function OrderBillPage() {
  return (
    <Suspense fallback={<p>Loading bill…</p>}>
      <OrderBill />
    </Suspense>
  );
}
