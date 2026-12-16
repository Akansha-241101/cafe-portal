import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ROUTES } from "@/constants/routes";
import { formatPrice } from "@/utils/formatPrice";
import { formatTime } from "@/utils/formatTime";

export default function OrdersTable({ orders }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Table</TableHead>
          <TableHead className="hidden sm:table-cell">Order</TableHead>
          <TableHead>Placed</TableHead>
          <TableHead className="hidden sm:table-cell">Status</TableHead>
          <TableHead className="text-right">Total</TableHead>
          <TableHead className="text-right">Bill</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableCell className="font-medium">{order.table_name}</TableCell>
            <TableCell className="hidden text-muted-foreground sm:table-cell">
              #{order.id}
            </TableCell>
            <TableCell className="text-muted-foreground">
              {formatTime(order.created_at)}
            </TableCell>
            <TableCell className="hidden sm:table-cell">
              <Badge
                variant={order.status === "open" ? "secondary" : "outline"}
                className="capitalize"
              >
                {order.status}
              </Badge>
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {formatPrice(order.total)}
            </TableCell>
            <TableCell className="text-right">
              <Button asChild variant="outline" size="lg">
                <Link
                  href={ROUTES.ORDER_BILL(order.id)}
                  aria-label={`View bill for order ${order.id}`}
                >
                  View
                </Link>
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
