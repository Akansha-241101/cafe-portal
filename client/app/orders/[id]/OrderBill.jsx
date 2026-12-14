"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getBill, updateOrder } from "../../../services";
import { showToast } from "@/lib/showToast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

export default function OrderBill() {
  const { id } = useParams();
  const qc = useQueryClient();
  const bill = useQuery({ queryKey: ["bill", id], queryFn: () => getBill(id) });

  const close = useMutation({
    mutationFn: () => updateOrder(id, { status: "closed" }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["bill", id] });
      qc.invalidateQueries({ queryKey: ["orders"] });
      showToast("success", "Order closed");
    },
    onError: () => showToast("error", "Failed to close order"),
  });

  if (bill.isLoading) {
    return <p className="text-sm text-muted-foreground">Loading bill…</p>;
  }
  if (bill.error) {
    return <p className="text-sm text-destructive">Failed to load bill</p>;
  }

  const { order, items, total } = bill.data;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0">
        <div>
          <CardTitle>Bill · Order #{order.id}</CardTitle>
          <p className="mt-1 text-sm text-muted-foreground">
            Table {order.table_id} · {order.status}
          </p>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href="/orders">Back</Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item</TableHead>
              <TableHead>Qty</TableHead>
              <TableHead className="text-right">Line total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.quantity}</TableCell>
                <TableCell className="text-right">
                  ₹{Number(row.line_total).toFixed(2)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Separator />
        <p className="text-lg font-semibold">
          Total: ₹{Number(total).toFixed(2)}
        </p>
        {order.status === "open" ? (
          <Button type="button" onClick={() => close.mutate()} disabled={close.isPending}>
            Mark closed
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}
