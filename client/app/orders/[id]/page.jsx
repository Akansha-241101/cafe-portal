"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ReceiptText } from "lucide-react";
import BillActions from "./BillActions";
import Receipt from "./Receipt";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import StatusMessage from "@/components/StatusMessage";
import OrderList from "@/components/orders/OrderList";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { getBill, getOrders } from "@/services";
import { ORDER_STATUS } from "@/constants/orderStatus";

const NOT_FOUND = 404;

export default function OrderBillPage() {
  const { id } = useParams();
  const bill = useQuery({
    queryKey: QUERY_KEYS.BILL(id),
    queryFn: () => getBill(id),
  });
  const orders = useQuery({ queryKey: QUERY_KEYS.ORDERS, queryFn: getOrders });

  if (bill.isLoading) {
    return <LoadingSkeleton count={1} itemClassName="h-96 max-w-md" />;
  }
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
  if (!bill.data) {
    return (
      <StatusMessage title="Couldn't load this bill" onRetry={bill.refetch} />
    );
  }

  const { order, items, total } = bill.data;
  // A table can have more than one active bill, so show the others here.
  const otherOrders = (orders.data ?? []).filter(
    (row) =>
      row.table_id === order.table_id &&
      row.status === ORDER_STATUS.ACTIVE &&
      row.id !== order.id,
  );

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
          {otherOrders.length > 0 ? (
            <Section title={`Also active at ${order.table_name}`}>
              <OrderList orders={otherOrders} />
            </Section>
          ) : null}
        </div>
      </div>
    </div>
  );
}
