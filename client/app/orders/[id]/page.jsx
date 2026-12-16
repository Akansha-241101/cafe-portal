"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import PageHeader from "@/components/PageHeader";
import StatusMessage from "@/components/StatusMessage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { getBill, updateOrder } from "@/services";
import { formatPrice } from "@/utils/formatPrice";
import { formatTime } from "@/utils/formatTime";

export default function OrderBillPage() {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const bill = useQuery({
    queryKey: QUERY_KEYS.BILL(id),
    queryFn: () => getBill(id),
  });

  const changeStatus = useMutation({
    mutationFn: (status) => updateOrder(id, { status }),
    onSuccess: (order) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.BILL(id) });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ORDERS });
      toast.success(
        order.status === "closed" ? "Order closed" : "Order reopened",
      );
    },
    onError: () => toast.error("Couldn't update the order. Please try again."),
  });

  if (bill.isLoading) return <StatusMessage text="Loading bill…" />;
  if (bill.error) {
    return (
      <StatusMessage text="Couldn't load this bill." onRetry={bill.refetch} />
    );
  }

  const { order, items, total } = bill.data;
  const isOpen = order.status === "open";

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader
        heading={`Bill for ${order.table_name}`}
        description={`Order #${order.id} · Placed ${formatTime(order.created_at)}`}
        actions={
          <Badge
            variant={isOpen ? "secondary" : "outline"}
            className="capitalize"
          >
            {order.status}
          </Badge>
        }
      />
      <Card>
        <CardContent className="space-y-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead className="text-right">Qty</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="whitespace-normal">
                    {row.name}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {row.quantity}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatPrice(row.unit_price)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatPrice(row.line_total)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <p className="flex justify-between border-t px-2 pt-4 text-xl font-semibold">
            <span>Total</span>
            <span className="tabular-nums">{formatPrice(total)}</span>
          </p>
        </CardContent>
      </Card>
      <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
        <Button asChild variant="outline" size="lg">
          <Link href={ROUTES.DASHBOARD}>Back to dashboard</Link>
        </Button>
        <Button
          type="button"
          size="lg"
          variant={isOpen ? "default" : "outline"}
          disabled={changeStatus.isPending}
          onClick={() => changeStatus.mutate(isOpen ? "closed" : "open")}
        >
          {isOpen ? "Mark closed" : "Reopen"}
        </Button>
      </div>
    </div>
  );
}
