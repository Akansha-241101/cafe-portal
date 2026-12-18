"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ReceiptText } from "lucide-react";
import BillActions from "@/components/bill/BillActions";
import Receipt from "@/components/bill/Receipt";
import ErrorMessage from "@/components/shared/ErrorMessage";
import LoadingMessage from "@/components/shared/LoadingMessage";
import OrderList from "@/components/shared/OrderList";
import PageHeader from "@/components/shared/PageHeader";
import Section from "@/components/shared/Section";
import StatusMessage from "@/components/shared/StatusMessage";
import { Button } from "@/components/ui/button";
import { ORDER_STATUS } from "@/constants/orderStatus";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { getBill, getOrders } from "@/services";

// Status code the server sends when the order does not exist
const NOT_FOUND = 404;

export default function OrderBillPage() {
  // Get the order id from the URL
  const { id } = useParams();

  // Get the bill using bill api
  const bill = useQuery({
    queryKey: QUERY_KEYS.BILL(id),
    queryFn: () => getBill(id),
  });

  // Get the orders using orders api
  const orders = useQuery({ queryKey: QUERY_KEYS.ORDERS, queryFn: getOrders });

  // While the data is loading, show the loading message
  if (bill.isPending) {
    return <LoadingMessage />;
  }

  // If the order does not exist, say so
  if (bill.error?.response?.status === NOT_FOUND) {
    return (
      <StatusMessage
        icon={ReceiptText}
        title={`There's no order #${id}`}
        action={
          <Button asChild size="lg">
            <Link href={ROUTES.ORDERS}>See all orders</Link>
          </Button>
        }
      />
    );
  }

  // If the data could not be loaded, show the error message
  if (bill.isLoadingError) {
    return <ErrorMessage title="Couldn't load this bill" />;
  }

  const { order, items, total } = bill.data;

  // A table can have more than one active bill, so show the others here.
  const otherOrders = (orders.data ?? []).filter(
    (row) =>
      row.table_id === order.table_id &&
      row.status === ORDER_STATUS.ACTIVE &&
      row.id !== order.id,
  );

  // Render the bill page
  return (
    <div className="max-w-4xl space-y-6">
      <PageHeader
        heading={`Bill for ${order.table_name}`}
        back={{ href: ROUTES.ORDERS, label: "Orders" }}
      />
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,28rem)_1fr]">
        <Receipt order={order} items={items} total={total} />
        <div className="space-y-8">
          <BillActions order={order} />
          {otherOrders.length > 0 && (
            <Section title={`Also active at ${order.table_name}`}>
              <OrderList orders={otherOrders} />
            </Section>
          )}
        </div>
      </div>
    </div>
  );
}
